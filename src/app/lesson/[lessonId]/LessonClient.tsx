'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useSoundEffects, useSoundPreference } from '@/hooks/useSoundEffects';
import { LessonSessionHeader } from './LessonSessionHeader';
import type { Lesson, LessonSessionState, OrderItem } from '@/lib/lessons/types';
import { LessonFooter } from '@/components/lesson/LessonFooter';
import { LessonSummary } from '@/components/lesson/LessonSummary';
import { ExitConfirmModal } from '@/components/lesson/ExitConfirmModal';
import { LessonGameOver } from '@/components/lesson/LessonGameOver';
import { LessonStageContext } from '@/components/lesson/lesson-stage';
import { COMBO_MILESTONES, starsForMistakes } from '@/lib/lessons/game';

import { ConceptStep } from '@/components/lesson/renderers/ConceptStep';
import { MultipleChoiceStep } from '@/components/lesson/renderers/MultipleChoiceStep';
import { MatchingPairsStep } from '@/components/lesson/renderers/MatchingPairsStep';
import { OrderingStep } from '@/components/lesson/renderers/OrderingStep';
import { CodeCompletionStep } from '@/components/lesson/renderers/CodeCompletionStep';
import { CodeEditorStep } from '@/components/lesson/renderers/CodeEditorStep';
import { DebugStep } from '@/components/lesson/renderers/DebugStep';
import { OutputPredictionStep } from '@/components/lesson/renderers/OutputPredictionStep';
import { TerminalStep } from '@/components/lesson/renderers/TerminalStep';
import { CodeBlockBuilderStep } from '@/components/lesson/renderers/CodeBlockBuilderStep';
import { rememberTrailMascotReturn } from '@/app/trails/trailMascotProgress';
import styles from './LessonClient.module.css';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface LessonClientProps {
  lesson: Lesson;
  returnTo?: string;
  completedStepIds?: string[];
  user: {
    id: string;
    username: string;
    total_xp: number;
    streak: number;
  };
}

export function LessonClient({ lesson, returnTo, completedStepIds = [] }: LessonClientProps) {
  const { text } = useLocalizedText();
  const router = useRouter();
  const { playSound } = useSoundEffects(useSoundPreference());

  // Trail lessons play by game rules (real lives, timer, stars); others keep the classic flow.
  const gameMode = lesson.mode;
  const maxLives = gameMode?.lives ?? 5;
  const doneStepIds = useRef(new Set(completedStepIds));
  const recoveringPendingSteps = useRef(false);
  const firstPendingStep = useCallback(
    () =>
      Math.max(
        0,
        lesson.steps.findIndex((step) => !doneStepIds.current.has(step.id))
      ),
    [lesson.steps]
  );

  // Estado da Sessão da Lição
  const [sessionState, setSessionState] = useState<LessonSessionState>({
    currentStepIndex: Math.max(
      0,
      lesson.steps.findIndex((step) => !completedStepIds.includes(step.id))
    ),
    lives: maxLives,
    maxLives,
    earnedXp: 0,
    combo: 0,
    maxCombo: 0,
    correctAnswersCount: 0,
    wrongAnswersCount: 0,
    hintsUsedCount: 0,
    startedAt: Date.now(),
  });

  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [finalStars, setFinalStars] = useState<1 | 2 | 3 | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [xpPop, setXpPop] = useState<{ amount: number; key: number } | null>(null);
  const [comboBurst, setComboBurst] = useState<{ value: number; key: number } | null>(null);

  // Estados dos Exercícios
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [blankValues, setBlankValues] = useState<Record<string, string>>({});
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [editorCode, setEditorCode] = useState('');
  const [terminalCommand, setTerminalCommand] = useState('');
  const [selectedTokenIndices, setSelectedTokenIndices] = useState<number[]>([]);
  const [revealedHints, setRevealedHints] = useState(0);

  const handleToggleToken = (tokenIndex: number) => {
    if (answered) return;
    setSelectedTokenIndices((prev) =>
      prev.includes(tokenIndex) ? prev.filter((i) => i !== tokenIndex) : [...prev, tokenIndex]
    );
  };

  // Estados de Execução de Código
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [runOutput, setRunOutput] = useState<string | null>(null);
  const [runError, setRunError] = useState<string | null>(null);

  // Estados de Feedback da Verificação
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackDetails, setFeedbackDetails] = useState<string | undefined>(undefined);
  const [isVerifying, setIsVerifying] = useState(false);

  const currentStep = lesson.steps[sessionState.currentStepIndex];

  // Inicializa o estado do step ao avançar
  useEffect(() => {
    if (!currentStep) return;

    setSelectedOption(null);
    setBlankValues({});
    setMatchedPairs({});
    setSelectedTokenIndices([]);
    setRevealedHints(0);
    setRunOutput(null);
    setRunError(null);
    setAnswered(false);
    setIsCorrect(false);
    setFeedbackMessage('');
    setFeedbackDetails(undefined);
    setTerminalCommand('');

    if (currentStep.orderItems) {
      // Embaralha para o usuário ordenar
      const original = currentStep.orderItems;
      let shuffled = [...original].sort(() => Math.random() - 0.5);
      // The server hides the right order, so make sure the list at least moved.
      if (shuffled.length > 1 && shuffled.every((item, index) => item.id === original[index]!.id))
        shuffled = [...shuffled.slice(1), shuffled[0]!];
      setCurrentOrder(shuffled);
    } else {
      setCurrentOrder([]);
    }

    if (currentStep.codeTemplate) {
      setEditorCode(currentStep.codeTemplate);
    } else {
      setEditorCode('');
    }
  }, [sessionState.currentStepIndex, currentStep]);

  // Checa se o usuário preencheu a resposta necessária para habilitar "Verificar"
  const canVerify = useMemo(() => {
    if (!currentStep) return false;
    if (answered) return true;

    switch (currentStep.type) {
      case 'concept_explanation':
        return true;
      case 'multiple_choice':
      case 'output_prediction':
        return selectedOption !== null;
      case 'code_completion':
        if (!currentStep.blanks || currentStep.blanks.length === 0) return true;
        return currentStep.blanks.every((b) => Boolean((blankValues[b.id] || '').trim()));
      case 'ordering':
        return currentOrder.length > 0;
      case 'drag_drop':
        return selectedTokenIndices.length > 0;
      case 'matching':
        if (!currentStep.matchingPairs) return true;
        return Object.keys(matchedPairs).length === currentStep.matchingPairs.length;
      case 'terminal':
        return Boolean(terminalCommand.trim());
      case 'code_editor':
      case 'debug':
      case 'boss_challenge':
        return Boolean(editorCode.trim());
      default:
        return true;
    }
  }, [
    currentStep,
    answered,
    selectedOption,
    blankValues,
    currentOrder,
    matchedPairs,
    terminalCommand,
    editorCode,
    selectedTokenIndices,
  ]);

  // The robot follows the answer: watches it being picked, thinks with the server, reacts.
  const answering =
    canVerify &&
    Boolean(currentStep) &&
    !['concept_explanation', 'ordering', 'code_editor', 'debug', 'boss_challenge'].includes(
      currentStep.type
    );
  const mood = answered
    ? isCorrect
      ? 'happy'
      : 'oops'
    : isVerifying || isRunningCode
      ? 'effort'
      : runError
        ? 'oops'
        : answering
          ? 'prompt'
          : 'idle';
  const stage = useMemo(
    () => ({ language: lesson.language, mood }) as const,
    [lesson.language, mood]
  );

  const [savedComplete, setSavedComplete] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const saveFailedMessage = text(
    'Não foi possível salvar sua resposta. Verifique a conexão e tente de novo.',
    "Your answer wasn't saved. Check your connection and try again."
  );
  const runFailedMessage = text('Não foi possível executar o código.', 'Could not run the code.');
  const describeSaveError = (error: unknown) =>
    // fetch() rejects with a TypeError when the network drops: show guidance, not "Failed to fetch".
    error instanceof Error && !(error instanceof TypeError) && error.message
      ? error.message
      : saveFailedMessage;

  const handleOpenHint = () => {
    const total = currentStep?.hints?.length ?? 0;
    if (revealedHints >= total) return;
    setRevealedHints((count) => count + 1);
    setSessionState((prev) => ({ ...prev, hintsUsedCount: prev.hintsUsedCount + 1 }));
  };

  // Writing code is iterative: a failing submission breaks the combo but costs no heart.
  const registerMistake = useCallback(
    (costsLife = true) => {
      setSessionState((prev) => ({
        ...prev,
        lives: gameMode && costsLife ? Math.max(0, prev.lives - 1) : prev.lives,
        combo: 0,
        wrongAnswersCount: prev.wrongAnswersCount + 1,
      }));
    },
    [gameMode]
  );

  // Out of hearts: let the learner read the feedback, then show the game-over screen.
  useEffect(() => {
    if (!gameMode || sessionState.lives > 0 || gameOver) return;
    const timer = window.setTimeout(() => setGameOver(true), 1100);
    return () => window.clearTimeout(timer);
  }, [gameMode, sessionState.lives, gameOver]);

  // Timed steps: the countdown restarts on each step and on each retry.
  const timeLimit =
    currentStep?.type === 'concept_explanation' ? undefined : currentStep?.timeLimitSeconds;
  const timedOutRef = useRef(false);
  const remainingMsRef = useRef<number | null>(null);
  // A new step (or a retry) starts with a full clock.
  useEffect(() => {
    remainingMsRef.current = null;
  }, [sessionState.currentStepIndex, answered]);
  useEffect(() => {
    if (!timeLimit || answered || isCompleted || gameOver) {
      setTimeLeft(null);
      return;
    }
    // While the server checks the answer the clock is frozen, not running.
    if (isVerifying) return;
    timedOutRef.current = false;
    const budget = remainingMsRef.current ?? timeLimit * 1000;
    const deadline = Date.now() + budget;
    setTimeLeft(Math.ceil(budget / 1000));
    const interval = window.setInterval(() => {
      remainingMsRef.current = Math.max(0, deadline - Date.now());
      const left = Math.ceil(remainingMsRef.current / 1000);
      setTimeLeft(left);
      if (left === 0 && !timedOutRef.current) {
        timedOutRef.current = true;
        window.clearInterval(interval);
        playSound('quiz_incorrect');
        setAnswered(true);
        setIsCorrect(false);
        setFeedbackMessage(text('Tempo esgotado!', "Time's up!"));
        setFeedbackDetails(
          text('Tente de novo: o relógio recomeça.', 'Try again: the clock restarts.')
        );
        registerMistake();
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [
    timeLimit,
    answered,
    isCompleted,
    gameOver,
    isVerifying,
    sessionState.currentStepIndex,
    playSound,
    registerMistake,
    text,
  ]);

  const finishLesson = () => {
    playSound('lesson_completed');
    if (gameMode) {
      const stars = starsForMistakes(sessionState.wrongAnswersCount);
      setFinalStars(stars);
      void fetch('/api/trails/stars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId: lesson.id, stars }),
      }).catch(() => {});
    }
    setIsCompleted(true);
    router.refresh();
  };

  const restartAfterGameOver = () => {
    setGameOver(false);
    setAnswered(false);
    setIsCorrect(false);
    setFeedbackMessage('');
    setFeedbackDetails(undefined);
    setSaveError(null);
    setNotice(null);
    setSessionState((prev) => ({
      ...prev,
      currentStepIndex: firstPendingStep(),
      lives: maxLives,
      combo: 0,
      maxCombo: 0,
      correctAnswersCount: 0,
      wrongAnswersCount: 0,
      startedAt: Date.now(),
    }));
  };

  async function sendAnswer(action: 'run' | 'submit') {
    const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/attempt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        stepId: currentStep.id,
        action,
        selectedOption,
        code: editorCode,
        blanks: blankValues,
        order: currentOrder.map((item) => item.id),
        pairs: matchedPairs,
        command: terminalCommand,
        tokens: selectedTokenIndices.map((i) => currentStep.blockTokens?.[i] ?? ''),
      }),
    });
    const fallbackMessage = action === 'run' ? runFailedMessage : saveFailedMessage;
    const data = await response.json().catch(() => null);
    if (!response.ok)
      throw new Error(
        typeof data?.message === 'string' ? data.message : (data?.error?.message ?? fallbackMessage)
      );
    if (
      typeof data?.isCorrect !== 'boolean' ||
      typeof data.message !== 'string' ||
      typeof data.xpEarned !== 'number'
    ) {
      throw new Error(fallbackMessage);
    }
    return data as {
      isCorrect: boolean;
      message: string;
      details?: string;
      output?: string;
      xpEarned: number;
      lessonCompleted?: boolean;
      completedStepIds?: string[];
    };
  }

  // The server's saved progress is the source of truth for what is still pending.
  const syncDoneSteps = (stepId: string, correct: boolean, serverIds?: string[]) => {
    if (Array.isArray(serverIds)) doneStepIds.current = new Set(serverIds);
    else if (correct) doneStepIds.current.add(stepId);
  };

  const handleRunCode = async () => {
    if (!currentStep || isRunningCode) return;
    setIsRunningCode(true);
    setRunError(null);
    try {
      const result = await sendAnswer('run');
      setRunOutput(result.output ?? '');
      if (!result.isCorrect) setRunError(result.details ?? result.message);
      playSound(result.isCorrect ? 'quiz_correct' : 'quiz_incorrect');
    } catch (error) {
      setRunError(
        error instanceof Error && !(error instanceof TypeError) && error.message
          ? error.message
          : runFailedMessage
      );
    } finally {
      setIsRunningCode(false);
    }
  };

  const handleVerify = async () => {
    if (!currentStep || isVerifying || currentStep.type === 'concept_explanation') return;
    setIsVerifying(true);
    setSaveError(null);
    setNotice(null);
    try {
      const result = await sendAnswer('submit');
      setAnswered(true);
      setIsCorrect(result.isCorrect);
      setFeedbackMessage(result.message);
      setFeedbackDetails(result.details);
      setSavedComplete(Boolean(result.lessonCompleted));
      syncDoneSteps(currentStep.id, result.isCorrect, result.completedStepIds);
      if (result.isCorrect) {
        playSound('quiz_correct');
        const nextCombo = sessionState.combo + 1;
        if (result.xpEarned > 0) setXpPop({ amount: result.xpEarned, key: Date.now() });
        if ((COMBO_MILESTONES as readonly number[]).includes(nextCombo))
          setComboBurst({ value: nextCombo, key: Date.now() });
        setSessionState((prev) => ({
          ...prev,
          earnedXp: prev.earnedXp + result.xpEarned,
          combo: prev.combo + 1,
          maxCombo: Math.max(prev.maxCombo, prev.combo + 1),
          correctAnswersCount: prev.correctAnswersCount + 1,
        }));
      } else {
        playSound('quiz_incorrect');
        registerMistake(!['code_editor', 'debug', 'boss_challenge'].includes(currentStep.type));
      }
      return result;
    } catch (error) {
      setSaveError(describeSaveError(error));
      return undefined;
    } finally {
      setIsVerifying(false);
    }
  };

  const advanceLesson = (lessonCompleted: boolean) => {
    const nextIndex = sessionState.currentStepIndex + 1;
    if (!recoveringPendingSteps.current && nextIndex < lesson.steps.length) {
      setSessionState((prev) => ({ ...prev, currentStepIndex: nextIndex }));
      return;
    }
    if (lessonCompleted) {
      finishLesson();
      return;
    }

    const pendingIndex = lesson.steps.findIndex(
      (step) =>
        step.type !== 'concept_explanation' && !step.practice && !doneStepIds.current.has(step.id)
    );
    if (pendingIndex < 0 || pendingIndex === sessionState.currentStepIndex) {
      setSaveError(saveFailedMessage);
      return;
    }
    recoveringPendingSteps.current = true;
    setNotice(
      text(
        'Falta concluir esta atividade para terminar a lição.',
        'Finish this activity to complete the lesson.'
      )
    );
    setSessionState((prev) => ({ ...prev, currentStepIndex: pendingIndex }));
  };

  const handleContinue = async () => {
    if (currentStep?.type === 'concept_explanation') {
      if (isVerifying) return;
      setIsVerifying(true);
      setSaveError(null);
      setNotice(null);
      try {
        const result = await sendAnswer('submit');
        syncDoneSteps(currentStep.id, result.isCorrect, result.completedStepIds);
        advanceLesson(Boolean(result.lessonCompleted));
      } catch (error) {
        setSaveError(describeSaveError(error));
      } finally {
        setIsVerifying(false);
      }
      return;
    }

    if (!isCorrect) return;

    setAnswered(false);
    setIsCorrect(false);
    setFeedbackMessage('');
    setFeedbackDetails(undefined);

    advanceLesson(savedComplete);
  };

  // Tentar novamente a etapa atual
  const handleRetry = () => {
    setAnswered(false);
    setIsCorrect(false);
    // Matching: keep the pairs that were right and free only the wrong ones.
    const pairs = currentStep?.type === 'matching' ? currentStep.matchingPairs : undefined;
    if (pairs) {
      setMatchedPairs((previous) =>
        Object.fromEntries(
          Object.entries(previous).filter(([left, right]) =>
            pairs.some((pair) => pair.left === left && pair.right === right)
          )
        )
      );
    }
  };

  // Volta para a trilha de onde a lição foi aberta
  const handleReturnToTrails = () => {
    if (returnTo) {
      rememberTrailMascotReturn(returnTo, lesson.id);
      router.push(returnTo);
      return;
    }
    router.push('/trails');
  };

  if (isCompleted) {
    return (
      <div className={`${styles.surface} ${styles.completed}`}>
        <LessonSummary
          lesson={lesson}
          sessionState={sessionState}
          stars={finalStars}
          onFinish={handleReturnToTrails}
        />
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className={`${styles.surface} ${styles.completed}`}>
        <LessonGameOver
          lessonTitle={lesson.title}
          boss={gameMode?.kind === 'boss'}
          onRetry={restartAfterGameOver}
          onExit={handleReturnToTrails}
        />
      </div>
    );
  }

  return (
    <div className={styles.surface}>
      <LessonSessionHeader
        title={lesson.title}
        combo={sessionState.combo}
        earnedXp={sessionState.earnedXp}
        lives={sessionState.lives}
        maxLives={sessionState.maxLives}
        currentStepIndex={sessionState.currentStepIndex}
        totalSteps={lesson.steps.length}
        tagline={gameMode?.tagline}
        boss={gameMode?.kind === 'boss'}
        timeLeft={timeLeft}
        timeLimit={timeLimit}
        xpPop={xpPop}
        comboBurst={comboBurst}
        onExit={() => setExitModalOpen(true)}
      />

      {/* Área Central Interativa */}
      <main className={styles.lessonBody}>
        {currentStep && (
          <LessonStageContext value={stage}>
            <div key={currentStep.id} className={styles.stepContent}>
              {lesson.project && currentStep.type === 'concept_explanation' && (
                <section
                  className={styles.project}
                  aria-label={text('Plano do projeto', 'Project plan')}
                >
                  <h2>{text('Seu projeto', 'Your project')}</h2>
                  <p>{lesson.project.objective}</p>
                  <h3>{text('Requisitos', 'Requirements')}</h3>
                  <ul>
                    {lesson.project.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <h3>{text('Etapas', 'Steps')}</h3>
                  <ol>
                    {lesson.project.stages.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                  <h3>{text('Critérios de conclusão', 'Completion criteria')}</h3>
                  <ul>
                    {lesson.project.completion.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {currentStep.type === 'concept_explanation' && <ConceptStep step={currentStep} />}

              {currentStep.type === 'multiple_choice' && (
                <MultipleChoiceStep
                  answerCorrect={isCorrect}
                  step={currentStep}
                  selectedOption={selectedOption}
                  onSelectOption={setSelectedOption}
                  disabled={answered}
                  answered={answered}
                />
              )}

              {currentStep.type === 'matching' && (
                <MatchingPairsStep
                  step={currentStep}
                  matchedPairs={matchedPairs}
                  onUpdateMatches={setMatchedPairs}
                  disabled={answered}
                  answered={answered}
                />
              )}

              {currentStep.type === 'ordering' && (
                <OrderingStep
                  step={currentStep}
                  currentOrder={currentOrder}
                  onReorder={setCurrentOrder}
                  disabled={answered}
                />
              )}

              {currentStep.type === 'drag_drop' && (
                <CodeBlockBuilderStep
                  step={currentStep}
                  selectedTokenIndices={selectedTokenIndices}
                  onToggleToken={handleToggleToken}
                  disabled={answered}
                />
              )}

              {currentStep.type === 'code_completion' && (
                <CodeCompletionStep
                  step={currentStep}
                  blankValues={blankValues}
                  onUpdateBlank={(id, val) => setBlankValues((prev) => ({ ...prev, [id]: val }))}
                  disabled={answered}
                />
              )}

              {currentStep.type === 'output_prediction' && (
                <OutputPredictionStep
                  answerCorrect={isCorrect}
                  step={currentStep}
                  selectedOption={selectedOption}
                  onSelectOption={setSelectedOption}
                  disabled={answered}
                  answered={answered}
                />
              )}

              {currentStep.type === 'terminal' && (
                <TerminalStep
                  step={currentStep}
                  command={terminalCommand}
                  onChangeCommand={setTerminalCommand}
                  onSubmitCommand={handleVerify}
                  disabled={answered}
                />
              )}

              {(currentStep.type === 'code_editor' || currentStep.type === 'boss_challenge') && (
                <CodeEditorStep
                  step={currentStep}
                  code={editorCode}
                  onChangeCode={setEditorCode}
                  language={lesson.language}
                  onRunCode={handleRunCode}
                  isRunning={isRunningCode}
                  runOutput={runOutput}
                  runError={runError}
                  disabled={answered}
                />
              )}

              {currentStep.type === 'debug' && (
                <DebugStep
                  step={currentStep}
                  code={editorCode}
                  onChangeCode={setEditorCode}
                  language={lesson.language}
                  onRunCode={handleRunCode}
                  isRunning={isRunningCode}
                  runOutput={runOutput}
                  runError={runError}
                  disabled={answered}
                />
              )}
            </div>
          </LessonStageContext>
        )}
      </main>

      <LessonFooter
        errorMessage={saveError}
        onDismissError={() => setSaveError(null)}
        notice={notice}
        isConceptOnly={currentStep?.type === 'concept_explanation'}
        answered={answered}
        isCorrect={isCorrect}
        feedbackMessage={feedbackMessage}
        feedbackDetails={feedbackDetails}
        earnedXp={sessionState.earnedXp}
        combo={sessionState.combo}
        hints={currentStep?.hints}
        revealedHints={revealedHints}
        onOpenHint={handleOpenHint}
        canVerify={canVerify}
        isVerifying={isVerifying}
        onVerify={handleVerify}
        onContinue={handleContinue}
        onRetry={handleRetry}
      />

      {/* Modal de Confirmação de Saída */}
      <ExitConfirmModal
        isOpen={exitModalOpen}
        onConfirm={handleReturnToTrails}
        onCancel={() => setExitModalOpen(false)}
      />
    </div>
  );
}

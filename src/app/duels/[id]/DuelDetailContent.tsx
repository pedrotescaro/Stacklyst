'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, useReducedMotion, motion } from 'framer-motion';
import { ArrowLeft, Check, Play, Send, X } from 'lucide-react';
import { BotSheet } from '@/components/BotSheet';
import { Pills } from '@/components/Pills';
import { Sidebar } from '@/components/Sidebar';
import { CodeEditor } from '@/components/CodeEditor';
import { VersusStage } from '@/components/duels/VersusStage';
import { Bot } from '@/components/home/Bot';
import { DUEL_PROBLEMS, parseProblemFromJson, type DuelProblem } from '@/lib/duel-problems';
import { ACTIVE_DUEL_POLL_INTERVAL_MS, PENDING_DUEL_POLL_INTERVAL_MS } from '@/lib/duels/constants';
import { DuelJudgingRules } from '@/components/duels/DuelJudgingRules';
import { duelResultExplanation } from '@/lib/duels/result-presentation';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { DUEL_LANGUAGES, difficultyLabel } from '../labels';
import styles from './DuelDetailContent.module.css';

type DuelStatus = 'PENDING' | 'ACTIVE' | 'REVIEW_PENDING' | 'CLOSED' | 'EXPIRED';
type SubmissionStatus =
  | 'ACCEPTED'
  | 'WRONG_ANSWER'
  | 'COMPILE_ERROR'
  | 'RUNTIME_ERROR'
  | 'TIME_LIMIT_EXCEEDED'
  | 'JUDGE_UNAVAILABLE';

interface Player {
  id: string;
  username: string;
  avatar_url?: string | null;
  avatar_config?: unknown;
  total_xp?: number;
}

interface Submission {
  id: string;
  status: SubmissionStatus;
  passed_tests: number;
  total_tests: number;
  runtime_ms: number | null;
  complexity: string | null;
  complexity_score?: number;
  score: number;
  created_at: string;
}

interface TestResult {
  id: string;
  passed: boolean;
  error?: string;
}

interface Judgment {
  status: SubmissionStatus;
  passedTests: number;
  totalTests: number;
  publicPassedTests: number;
  publicTotalTests: number;
  runtimeMs: number | null;
  complexity: string;
  complexityConfidence: 'medium' | 'low' | null;
  complexityReason: string | null;
  complexityScore: number;
  score: number;
  publicResult: TestResult[];
  error?: string;
}

interface DuelData {
  id: string;
  challenger_id: string;
  opponent_id: string | null;
  winner_id: string | null;
  problem_title: string;
  problem_body: string;
  problem_id: string | null;
  language: string;
  status: DuelStatus;
  time_limit_seconds: number;
  match_deadline: string | null;
  started_at: string | null;
  finished_at: string | null;
  closed_reason: string | null;
  created_at: string;
  challenger: Player;
  opponent: Player | null;
  winner?: { id: string; username: string } | null;
  solutions: Array<{
    id: string;
    user_id: string;
    code: string;
    score: number;
    runtime_ms: number | null;
    complexity: string | null;
    submitted_at: string;
  }>;
  submissions: Submission[];
  evaluations: Array<{
    type: string;
    score_player1: number;
    score_player2: number;
    human_feedback: string | null;
    system_analysis?: unknown;
    created_at: string;
  }>;
}

interface DuelDetailContentProps {
  user: Player & { role?: 'USER' | 'EVALUATOR' | 'ADMIN' | 'RECRUITER' };
  initialDuel: DuelData;
}

const getSubmissionStatusLabels = (
  text: (pt: string, en: string) => string
): Record<SubmissionStatus, string> => ({
  ACCEPTED: text('Aceita', 'Accepted'),
  WRONG_ANSWER: text('Resposta incorreta', 'Wrong answer'),
  COMPILE_ERROR: text('Erro de compilação', 'Compile error'),
  RUNTIME_ERROR: text('Erro de execução', 'Runtime error'),
  TIME_LIMIT_EXCEEDED: text('Tempo excedido', 'Time limit exceeded'),
  JUDGE_UNAVAILABLE: text('Juiz indisponível', 'Judge unavailable'),
});

function secondsUntil(iso: string | null) {
  if (!iso) return 0;
  return Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 1000));
}

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function statusTone(status: SubmissionStatus) {
  if (status === 'ACCEPTED') return 'good';
  return status === 'JUDGE_UNAVAILABLE' ? 'warn' : 'bad';
}

/** Problem statements mark code with backticks. */
function Statement({ children }: { children: string }) {
  return (
    <p className={styles.statement}>
      {children
        .split('`')
        .map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))}
    </p>
  );
}

export function DuelDetailContent({ user, initialDuel }: DuelDetailContentProps) {
  const { text, locale } = useLocalizedText();
  const reduced = useReducedMotion();
  const STATUS_LABELS = getSubmissionStatusLabels(text);
  const router = useRouter();
  const [duel, setDuel] = useState(initialDuel);
  const [leftTab, setLeftTab] = useState<'problem' | 'submissions'>('problem');
  const [bottomTab, setBottomTab] = useState<'cases' | 'result' | 'console'>('cases');
  const [selectedTestCaseId, setSelectedTestCaseId] = useState<string | null>(null);
  const [mobilePane, setMobilePane] = useState<'problem' | 'code'>('problem');
  const [runningAction, setRunningAction] = useState<'run' | 'submit' | null>(null);
  const [judgment, setJudgment] = useState<Judgment | null>(null);
  const [consoleOutput, setConsoleOutput] = useState(
    text('Execute o código para ver o resultado.', 'Run code to see test output.')
  );
  const [actionError, setActionError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [now, setNow] = useState(Date.now());
  const refreshInFlight = useRef(false);

  const problem = useMemo<DuelProblem>(() => {
    const parsed = parseProblemFromJson(duel.problem_body);
    if (parsed) return parsed;
    return (
      DUEL_PROBLEMS.find(
        (item) => item.title.toLowerCase() === duel.problem_title.toLowerCase()
      ) ?? {
        id: duel.problem_id ?? 'legacy-duel',
        title: duel.problem_title,
        difficulty: 'Médio',
        description: duel.problem_body,
        functionName: 'solve',
        starters: { TS: '', JS: '', PYTHON: '' },
        testCases: [],
      }
    );
  }, [duel.problem_body, duel.problem_id, duel.problem_title]);

  const language = duel.language.toUpperCase();
  const ownSolution = duel.solutions.find((solution) => solution.user_id === user.id);
  const starter = ownSolution?.code || problem.starters[language] || problem.starters.TS || '';
  const [code, setCode] = useState(starter);
  const isParticipant = duel.challenger_id === user.id || duel.opponent_id === user.id;
  const editable = duel.status === 'ACTIVE' && isParticipant;
  const activeDeadline = duel.started_at
    ? new Date(duel.started_at).getTime() + duel.time_limit_seconds * 1000
    : null;
  const timeLeft = activeDeadline
    ? Math.max(0, Math.ceil((activeDeadline - now) / 1000))
    : secondsUntil(duel.match_deadline);
  const opponent = duel.challenger_id === user.id ? duel.opponent : duel.challenger;
  const selectedTestCase =
    problem.testCases.find((testCase) => testCase.id === selectedTestCaseId) ??
    problem.testCases[0] ??
    null;
  const selectedTestCaseIndex = selectedTestCase
    ? problem.testCases.findIndex((testCase) => testCase.id === selectedTestCase.id)
    : -1;
  const selectedTestResult = selectedTestCase
    ? judgment?.publicResult.find((item) => item.id === selectedTestCase.id)
    : undefined;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!editable) return;
    const saved = window.localStorage.getItem(`stacklyst-duel-draft:${duel.id}:${user.id}`);
    if (saved) setCode(saved);
  }, [duel.id, editable, user.id]);

  useEffect(() => {
    if (!editable) return;
    const timer = window.setTimeout(() => {
      window.localStorage.setItem(`stacklyst-duel-draft:${duel.id}:${user.id}`, code);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [code, duel.id, editable, user.id]);

  const refreshState = useCallback(async () => {
    if (refreshInFlight.current) return;
    refreshInFlight.current = true;

    try {
      const response = await fetch(`/api/duels/${duel.id}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (!response.ok) return;
      const data = await response.json();
      setDuel((current) => ({
        ...current,
        ...data,
        started_at: data.started_at ?? current.started_at,
        finished_at: data.finished_at ?? current.finished_at,
        opponent: data.opponent ?? current.opponent,
        submissions: data.submissions ?? current.submissions,
        evaluations: data.evaluations ?? current.evaluations,
      }));
    } catch {
      // A transient polling failure must not interrupt the waiting room. The
      // next interval retries while the local draft and countdown stay intact.
    } finally {
      refreshInFlight.current = false;
    }
  }, [duel.id]);

  useEffect(() => {
    if (!['PENDING', 'ACTIVE', 'REVIEW_PENDING'].includes(duel.status)) return;

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void refreshState();
    };
    refreshWhenVisible();

    const interval =
      duel.status === 'PENDING' ? PENDING_DUEL_POLL_INTERVAL_MS : ACTIVE_DUEL_POLL_INTERVAL_MS;
    const timer = window.setInterval(refreshWhenVisible, interval);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [duel.status, refreshState]);

  const evaluate = async (action: 'run' | 'submit') => {
    if (!editable || runningAction || !code.trim()) return;
    setRunningAction(action);
    setActionError(null);
    setJudgment(null);
    setBottomTab('result');
    try {
      const response = await fetch(
        `/api/duels/${duel.id}/${action === 'run' ? 'run' : 'solution'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        setBottomTab('console');
        setActionError(
          data.message ??
            data.error ??
            text('Não foi possível avaliar a solução.', 'Could not evaluate solution.')
        );
        setConsoleOutput(
          data.message ?? data.error ?? text('Falha na avaliação.', 'Evaluation failed.')
        );
        if (data.duel) setDuel((current) => ({ ...current, ...data.duel }));
        return;
      }

      const result = data.judgment as Judgment;
      setJudgment(result);
      setConsoleOutput(
        result.error ??
          `${result.publicPassedTests}/${result.publicTotalTests} ${text('testes públicos concluídos em', 'public tests completed in')} ${result.runtimeMs ?? 0} ms.`
      );
      if (action === 'submit' && data.submission) {
        setDuel((current) => ({
          ...current,
          submissions: [
            data.submission,
            ...current.submissions.filter((s) => s.id !== data.submission.id),
          ],
          ...(data.duel ?? {}),
        }));
        if (result.status === 'ACCEPTED') {
          window.localStorage.removeItem(`stacklyst-duel-draft:${duel.id}:${user.id}`);
        }
      }
      await refreshState();
    } catch {
      setBottomTab('console');
      setActionError(
        text(
          'Não foi possível conectar ao juiz. Tente novamente.',
          'Could not connect to judge. Please try again.'
        )
      );
      setConsoleOutput(
        text(
          'O serviço de avaliação não respondeu. Seu código continua salvo neste dispositivo.',
          'The evaluation service did not respond. Your draft is still saved on this device.'
        )
      );
    } finally {
      setRunningAction(null);
    }
  };

  const joinDuel = async () => {
    setJoining(true);
    setActionError(null);
    try {
      const response = await fetch(`/api/duels/${duel.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'join' }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error ?? text('Não foi possível entrar no duelo.', 'Could not join duel.')
        );
      setDuel((current) => ({ ...current, ...data.duel }));
      setMobilePane('code');
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : text('Não foi possível entrar no duelo.', 'Could not join duel.')
      );
    } finally {
      setJoining(false);
    }
  };

  const deleteDuel = async () => {
    setConfirmDelete(false);
    setDeleting(true);
    setActionError(null);
    const failed = text('Não foi possível excluir o duelo.', 'Could not delete duel.');
    try {
      const response = await fetch(`/api/duels/${duel.id}`, { method: 'DELETE' });
      if (response.ok) {
        router.push('/duels');
        router.refresh();
        return;
      }
      const data = await response.json().catch(() => ({}));
      setActionError(data.error ?? failed);
    } catch {
      setActionError(failed);
    }
    setDeleting(false);
  };

  if (duel.status === 'PENDING' || duel.status === 'EXPIRED') {
    const ownPending = duel.challenger_id === user.id;
    const expired = duel.status === 'EXPIRED';
    return (
      <div className="dd-platform-shell">
        <Sidebar user={user} />
        <main className={`dd-platform-body dd-platform-main ${styles.waiting}`}>
          <Link href="/duels" className={styles.back}>
            <ArrowLeft size={20} aria-hidden="true" /> {text('Voltar aos duelos', 'Back to duels')}
          </Link>
          <section className={styles.room}>
            <VersusStage
              you={user}
              rival={ownPending ? duel.opponent : duel.challenger}
              searching={!expired && ownPending}
              mood={expired ? 'sleep' : joining ? 'happy' : 'idle'}
            />
            <div className={styles.roomBody}>
              <h1>
                {expired
                  ? text('Este duelo foi encerrado', 'This duel has ended')
                  : ownPending
                    ? text('Aguardando um oponente', 'Waiting for an opponent')
                    : text(
                        `${duel.challenger.username} espera por você`,
                        `${duel.challenger.username} is waiting for you`
                      )}
              </h1>
              <p className={styles.problemName}>
                {problem.title} ·{' '}
                {DUEL_LANGUAGES.find((item) => item.id === language)?.label ?? language}
              </p>
              <p>
                {expired
                  ? text(
                      'Ninguém entrou em 24 horas, então o duelo não vai começar.',
                      'Nobody joined within 24 hours, so the duel will not start.'
                    )
                  : ownPending
                    ? text(
                        'O desafio abre sozinho quando alguém entrar. Depois disso, vocês têm 2 horas.',
                        'The challenge opens by itself when someone joins. You then have 2 hours.'
                      )
                    : text(
                        'O cronômetro de 2 horas começa assim que você entrar.',
                        'The 2-hour timer starts as soon as you join.'
                      )}
              </p>
              {!expired && (
                <div className={styles.window}>
                  <span>{text('Tempo para alguém entrar', 'Time left to join')}</span>
                  <strong>{formatTime(timeLeft)}</strong>
                </div>
              )}
              {!expired && ownPending && (
                <p role="status">
                  {text(
                    'Você não precisa atualizar a página.',
                    'There is no need to refresh the page.'
                  )}
                </p>
              )}
              {actionError && (
                <p className={styles.alert} role="alert">
                  {actionError}
                </p>
              )}
              {!expired && !ownPending && (
                <button
                  type="button"
                  className={styles.primary}
                  onClick={joinDuel}
                  disabled={joining}
                >
                  {joining
                    ? text('Entrando…', 'Joining…')
                    : text('Aceitar e entrar', 'Accept & join')}
                </button>
              )}
              {(ownPending || expired) && (
                <button
                  type="button"
                  className={styles.primary}
                  data-quiet=""
                  onClick={() => setConfirmDelete(true)}
                  disabled={deleting}
                >
                  {deleting
                    ? text('Excluindo…', 'Deleting…')
                    : text('Excluir duelo', 'Delete duel')}
                </button>
              )}
            </div>
          </section>
        </main>
        <AnimatePresence>
          {confirmDelete && (
            <BotSheet
              mood="oops"
              title={text('Excluir este duelo?', 'Delete this duel?')}
              onClose={() => setConfirmDelete(false)}
            >
              <p>
                {text(
                  'Ele sai da lista para sempre. Não dá para desfazer.',
                  'It leaves the list for good. This cannot be undone.'
                )}
              </p>
              <button type="button" data-primary="" onClick={() => setConfirmDelete(false)}>
                {text('Manter duelo', 'Keep duel')}
              </button>
              <button type="button" data-danger="" onClick={deleteDuel}>
                {text('Excluir para sempre', 'Delete for good')}
              </button>
            </BotSheet>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const outcome =
    duel.status === 'REVIEW_PENDING'
      ? duel.closed_reason === 'identical_code'
        ? text(
            'Códigos idênticos: revisão na fila de avaliações',
            'Identical code: queued for evaluation'
          )
        : text('Revisão pendente: análise em atualização', 'Review pending: analysis in progress')
      : duel.status === 'CLOSED'
        ? duel.winner_id === user.id
          ? text('Vitória confirmada', 'Victory confirmed')
          : duel.winner_id
            ? text('Duelo encerrado', 'Duel completed')
            : duel.closed_reason === 'technical_draw'
              ? text('Empate automático', 'Automatic draw')
              : text('Duelo encerrado sem vencedor', 'Duel closed without a winner')
        : null;

  const won = duel.status === 'CLOSED' && duel.winner_id === user.id;
  const lost = duel.status === 'CLOSED' && isParticipant && Boolean(duel.winner_id) && !won;
  const explanation = duelResultExplanation(duel.evaluations[0]?.system_analysis);
  const blocked = !editable || Boolean(runningAction) || !code.trim();
  const actions = (
    <>
      <button
        type="button"
        className={styles.primary}
        data-quiet=""
        onClick={() => void evaluate('run')}
        disabled={blocked}
      >
        <Play size={18} fill="currentColor" aria-hidden="true" />
        {runningAction === 'run' ? text('Executando…', 'Running…') : text('Executar', 'Run')}
      </button>
      <button
        type="button"
        className={styles.primary}
        onClick={() => void evaluate('submit')}
        disabled={blocked}
      >
        <Send size={18} aria-hidden="true" />
        {runningAction === 'submit' ? text('Enviando…', 'Submitting…') : text('Enviar', 'Submit')}
      </button>
    </>
  );

  return (
    <div className="dd-platform-shell dd-platform-shell--fullscreen dd-platform-shell--workspace h-dvh overflow-hidden bg-dd-bg selection:bg-blue-500/35 selection:text-white">
      <Sidebar user={user} />
      <main className={`dd-platform-body dd-platform-main ${styles.workspace}`}>
        <header className={styles.header}>
          <Link
            href="/duels"
            aria-label={text('Voltar aos duelos', 'Back to duels')}
            className={styles.round}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
          <div className={styles.heading}>
            <h1>{problem.title}</h1>
            <p>
              {user.username} vs. {opponent?.username ?? text('aguardando', 'waiting')}
            </p>
          </div>
          {duel.status === 'ACTIVE' && (
            <strong
              className={styles.timer}
              data-short={timeLeft <= 60 || undefined}
              aria-label={text(
                `Tempo restante: ${formatTime(timeLeft)}`,
                `Time left: ${formatTime(timeLeft)}`
              )}
              role="timer"
            >
              {formatTime(timeLeft)}
            </strong>
          )}
          {editable && <div className={styles.headerActions}>{actions}</div>}
        </header>

        {outcome && (
          <motion.div
            className={styles.outcome}
            data-tone={won ? 'won' : duel.status === 'REVIEW_PENDING' ? 'review' : undefined}
            role="status"
            initial={reduced ? false : { y: 24 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          >
            <div className={styles.outcomeBot}>
              <Bot mood={won ? 'happy' : lost ? 'effort' : 'idle'} />
            </div>
            <div>
              <p>
                <strong>{outcome}</strong>
                {duel.winner?.username && !won
                  ? text(` Venceu: ${duel.winner.username}.`, ` Winner: ${duel.winner.username}.`)
                  : ''}
              </p>
              {explanation && <p className={styles.explanation}>{explanation}</p>}
              {duel.status === 'REVIEW_PENDING' &&
                !isParticipant &&
                ['ADMIN', 'EVALUATOR'].includes(user.role ?? '') && (
                  <Link href={`/evaluations?duel=${encodeURIComponent(duel.id)}`}>
                    {text('Abrir na fila de avaliações', 'Open evaluation queue')}
                  </Link>
                )}
            </div>
          </motion.div>
        )}

        {actionError && (
          <p role="alert" className={styles.alert}>
            {actionError}
          </p>
        )}

        <Pills
          className={styles.panes}
          label={text('Área do duelo', 'Duel workspace')}
          value={mobilePane}
          options={[
            { id: 'problem', label: text('Problema', 'Problem') },
            { id: 'code', label: text('Código', 'Code') },
          ]}
          onChange={setMobilePane}
        />

        <div className={styles.columns}>
          <section
            className={styles.card}
            data-off={mobilePane !== 'problem' || undefined}
            aria-label={text('Problema', 'Problem')}
          >
            <Pills
              tabs
              className={styles.tabs}
              label={text('Detalhes do desafio', 'Challenge details')}
              value={leftTab}
              options={[
                { id: 'problem', label: text('Descrição', 'Description') },
                {
                  id: 'submissions',
                  label: `${text('Envios', 'Submissions')} ${duel.submissions.length}`,
                },
              ]}
              onChange={setLeftTab}
            />
            <div className={styles.scroll} tabIndex={0}>
              {leftTab === 'problem' ? (
                <article>
                  <h2>{problem.title}</h2>
                  <p className={styles.soft}>{difficultyLabel(problem.difficulty, text)}</p>
                  <Statement>{problem.description}</Statement>
                  {problem.constraints && problem.constraints.length > 0 && (
                    <>
                      <h3>{text('Restrições', 'Constraints')}</h3>
                      <ul className={styles.constraints}>
                        {problem.constraints.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <h3>{text('Exemplos', 'Examples')}</h3>
                  <ul className={styles.examples}>
                    {problem.testCases.map((testCase) => (
                      <li key={testCase.id}>
                        <span>{text('Entrada', 'Input')}</span>
                        <code>{testCase.inputDisplay}</code>
                        <span>{text('Saída', 'Output')}</span>
                        <code>{testCase.expectedDisplay}</code>
                      </li>
                    ))}
                  </ul>
                  <DuelJudgingRules />
                </article>
              ) : duel.submissions.length > 0 ? (
                <ol className={styles.submissions}>
                  {duel.submissions.map((submission) => (
                    <li key={submission.id}>
                      <p>
                        <strong data-tone={statusTone(submission.status)}>
                          {STATUS_LABELS[submission.status]}
                        </strong>
                        <strong>
                          {submission.passed_tests}/{submission.total_tests}{' '}
                          {text('testes', 'tests')}
                        </strong>
                      </p>
                      <p>
                        <span>
                          {submission.complexity ??
                            text('Complexidade não medida', 'Complexity not measured')}
                          {submission.runtime_ms !== null && ` · ${submission.runtime_ms} ms`}
                        </span>
                        <span>
                          {new Date(submission.created_at).toLocaleString(locale, {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </p>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className={styles.nothing}>
                  <div>
                    <Bot mood="prompt" />
                  </div>
                  <h2>{text('Nada enviado ainda', 'Nothing submitted yet')}</h2>
                  <p>
                    {text(
                      'Execute para testar à vontade. Envie quando estiver pronto.',
                      'Run it as often as you like. Submit when you are ready.'
                    )}
                  </p>
                </div>
              )}
            </div>
          </section>

          <div className={styles.work} data-off={mobilePane !== 'code' || undefined}>
            <section className={styles.card} aria-label={text('Código', 'Code')}>
              <p className={styles.editorHead}>
                <strong>
                  {DUEL_LANGUAGES.find((item) => item.id === language)?.label ?? language}
                </strong>
                <span>
                  {editable
                    ? text('Rascunho salvo aqui', 'Draft saved here')
                    : text('Somente leitura', 'Read-only')}
                </span>
              </p>
              <div className={styles.editor}>
                <CodeEditor
                  value={code}
                  onChange={setCode}
                  language={language}
                  height="100%"
                  readOnly={!editable}
                  ariaLabel={`${text('Editor de solução em', 'Solution editor in')} ${language}`}
                />
              </div>
            </section>
            <section className={styles.card} aria-label={text('Execução', 'Run')}>
              <Pills
                tabs
                className={styles.tabs}
                label={text('Resultados da execução', 'Execution results')}
                value={bottomTab}
                options={[
                  { id: 'cases', label: text('Casos', 'Cases') },
                  { id: 'result', label: text('Resultado', 'Result') },
                  { id: 'console', label: 'Console' },
                ]}
                onChange={setBottomTab}
              />
              <div className={styles.scroll} aria-live="polite" tabIndex={0}>
                {bottomTab === 'cases' && (
                  <div className={styles.cases}>
                    {problem.testCases.map((testCase, index) => {
                      const result = judgment?.publicResult.find((item) => item.id === testCase.id);
                      return (
                        <button
                          key={testCase.id}
                          type="button"
                          data-tone={result && (result.passed ? 'good' : 'bad')}
                          onClick={() => {
                            setSelectedTestCaseId(testCase.id);
                            setBottomTab('result');
                          }}
                        >
                          {result?.passed ? (
                            <Check
                              size={18}
                              strokeWidth={3}
                              aria-label={text('Passou', 'Passed')}
                            />
                          ) : result ? (
                            <X
                              size={18}
                              strokeWidth={3}
                              aria-label={text('Não passou', 'Failed')}
                            />
                          ) : null}
                          {text('Caso', 'Case')} {index + 1}
                        </button>
                      );
                    })}
                  </div>
                )}
                {bottomTab === 'result' && (
                  <>
                    {judgment && (
                      <div className={styles.verdict}>
                        <strong data-tone={statusTone(judgment.status)}>
                          {STATUS_LABELS[judgment.status]}
                        </strong>
                        <dl>
                          <Metric
                            label={text('Testes', 'Tests')}
                            value={`${judgment.passedTests}/${judgment.totalTests}`}
                          />
                          <Metric
                            label={text('Complexidade', 'Complexity')}
                            value={judgment.complexity}
                          />
                          <Metric
                            label={text('Execução', 'Runtime')}
                            value={judgment.runtimeMs === null ? '—' : `${judgment.runtimeMs} ms`}
                          />
                          <Metric
                            label={text('Pontos', 'Points')}
                            value={`${judgment.score}/1000`}
                          />
                        </dl>
                        {judgment.error && <p data-tone="bad">{judgment.error}</p>}
                        {(judgment.complexityReason ||
                          judgment.complexityConfidence !== 'medium') && (
                          <p>
                            {judgment.complexityConfidence === 'medium'
                              ? text(
                                  'Complexidade estimada pelo código. ',
                                  'Complexity estimated from the code. '
                                )
                              : text(
                                  'A complexidade não pôde ser comparada. ',
                                  'Complexity could not be compared. '
                                )}
                            {judgment.complexityReason}
                          </p>
                        )}
                      </div>
                    )}
                    {selectedTestCase ? (
                      <div className={styles.case}>
                        <p>
                          <strong>
                            {text('Caso', 'Case')} {selectedTestCaseIndex + 1}
                          </strong>
                          <strong
                            data-tone={
                              selectedTestResult && (selectedTestResult.passed ? 'good' : 'bad')
                            }
                          >
                            {selectedTestResult?.passed
                              ? text('Passou', 'Passed')
                              : selectedTestResult
                                ? text('Não passou', 'Failed')
                                : text('Ainda não executado', 'Not run yet')}
                          </strong>
                        </p>
                        <p className={styles.soft}>{selectedTestCase.description}</p>
                        <ul className={styles.examples}>
                          <li>
                            <span>{text('Entrada', 'Input')}</span>
                            <code>{selectedTestCase.inputDisplay}</code>
                            <span>{text('Esperado', 'Expected')}</span>
                            <code>{selectedTestCase.expectedDisplay}</code>
                          </li>
                        </ul>
                        {selectedTestResult?.error && (
                          <p data-tone="bad">{selectedTestResult.error}</p>
                        )}
                      </div>
                    ) : (
                      !judgment && (
                        <p className={styles.soft}>
                          {text(
                            'Execute o código para avaliar os casos públicos.',
                            'Run code to evaluate public test cases.'
                          )}
                        </p>
                      )
                    )}
                  </>
                )}
                {bottomTab === 'console' && (
                  <pre data-tone={actionError ? 'bad' : undefined}>{consoleOutput}</pre>
                )}
              </div>
            </section>
          </div>
        </div>

        {editable && <div className={styles.bottomActions}>{actions}</div>}
      </main>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

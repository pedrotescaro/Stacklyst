'use client';

import { useState, useEffect } from 'react';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Check, X, Loader2 } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { cn } from '@/lib/cn';

interface Quiz {
  id: string;
  question: string;
  options: string[];
  correct_index?: number;
}

interface QuizWidgetProps {
  quiz: Quiz;
  postId: string;
  attempted?: boolean;
  userAnswer?: number;
  onAttemptSuccess?: (selectedIndex: number, isCorrect: boolean, xpResult: any) => void;
}

type QuizState = 'unanswered' | 'correct' | 'incorrect';

export function QuizWidget({
  quiz,
  attempted = false,
  userAnswer,
  onAttemptSuccess,
}: QuizWidgetProps) {
  const { text } = useLocalizedText();
  const [correctIndex, setCorrectIndex] = useState(quiz.correct_index);
  const [state, setState] = useState<QuizState>(
    attempted ? (userAnswer === quiz.correct_index ? 'correct' : 'incorrect') : 'unanswered'
  );
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const updateSoundState = () => {
      setSoundEnabled(localStorage.getItem('stacklyst-sound') !== 'false');
    };

    updateSoundState();

    window.addEventListener('storage', updateSoundState);
    window.addEventListener('stacklyst-sound-changed', updateSoundState);

    return () => {
      window.removeEventListener('storage', updateSoundState);
      window.removeEventListener('stacklyst-sound-changed', updateSoundState);
    };
  }, []);

  const { playSound } = useSoundEffects(soundEnabled);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(userAnswer ?? null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSelect = async (index: number) => {
    if (state !== 'unanswered' || submitting) return;

    setSelectedIndex(index);
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch(`/api/quiz/${quiz.id}/attempt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selected_index: index }),
      });

      if (!res.ok) {
        throw new Error('Failed to submit quiz attempt');
      }

      const data = await res.json();
      const isCorrect = data.is_correct === true;
      setCorrectIndex(data.correct_index);
      setState(isCorrect ? 'correct' : 'incorrect');
      playSound(isCorrect ? 'quiz_correct' : 'quiz_incorrect');
      if (onAttemptSuccess) {
        onAttemptSuccess(index, isCorrect, data.xpResult);
      }
    } catch {
      setSelectedIndex(null);
      setSubmitError(
        text(
          'Não foi possível registrar sua resposta agora. Tente novamente.',
          'Couldn’t record your answer. Try again.'
        )
      );
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
  };

  const answered = state !== 'unanswered';
  return (
    <div className="min-w-0 text-dd-text">
      <div className="mb-4 flex items-start gap-3">
        <h3 className="flex-1 text-lg font-extrabold leading-snug tracking-tight [overflow-wrap:anywhere]">
          {quiz.question}
        </h3>
        <span className="shrink-0 rounded-full bg-dd-surface px-3 py-1 text-[13px] font-bold">
          +15 XP
        </span>
      </div>
      <div className="grid gap-2">
        {quiz.options.map((option, index) => {
          const selected = selectedIndex === index;
          const correct = answered && index === correctIndex;
          const wrong = state === 'incorrect' && selected;
          return (
            <button
              key={index}
              type="button"
              disabled={answered || submitting}
              aria-pressed={selected}
              onClick={() => handleSelect(index)}
              className={cn(
                'dd-focus-ring flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2 text-left text-base font-medium disabled:cursor-default motion-safe:transition-transform motion-safe:duration-[140ms] motion-safe:ease-[cubic-bezier(.16,1,.3,1)] motion-safe:enabled:active:scale-[.97]',
                correct
                  ? 'border-emerald-600 bg-emerald-500/10'
                  : wrong
                    ? 'border-rose-500 bg-rose-500/10'
                    : selected
                      ? 'border-dd-accent bg-dd-accent/10'
                      : 'border-dd-border enabled:hover:bg-dd-surface'
              )}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-dd-surface text-sm font-bold">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{option}</span>
              {correct ? (
                <Check aria-label={text('Resposta correta', 'Correct answer')} size={20} />
              ) : wrong ? (
                <X aria-label={text('Resposta incorreta', 'Incorrect answer')} size={20} />
              ) : submitting && selected ? (
                <Loader2
                  aria-label={text('Enviando', 'Submitting')}
                  className="motion-safe:animate-spin"
                  size={18}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      {submitError && (
        <p className="mt-3 text-[15px]" role="alert">
          {submitError}
        </p>
      )}
      <div role="status">
        {answered && (
          <p className="mt-4 text-base">
            <strong>
              {state === 'correct'
                ? text('Excelente trabalho!', 'Great job!')
                : text('Quase lá!', 'Almost there!')}
            </strong>{' '}
            {state === 'correct'
              ? text('Resposta correta (+15 XP)', 'Correct answer (+15 XP)')
              : correctIndex !== undefined &&
                text('A resposta certa era a opção ', 'The correct answer was ') +
                  String.fromCharCode(65 + correctIndex) +
                  '.'}
          </p>
        )}
      </div>
    </div>
  );
}

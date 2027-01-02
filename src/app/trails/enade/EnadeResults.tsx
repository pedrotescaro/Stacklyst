'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { BotMood } from '@/components/home/Bot';
import {
  formatDuration,
  gradeSession,
  SECTION_LABELS,
  type EnadeSession,
} from '@/lib/enade/simulator';
import type { QuestionPresentation } from '@/lib/enade/feedback';
import { discursiveSummary } from '@/lib/enade/discursive';
import { EnadePageViewer } from './EnadePageViewer';
import { EnadeStage } from './_components/EnadeStage';
import { QuestionExplanation, type QuestionStudyAids } from './_components/QuestionExplanation';
import ui from './_components/ui.module.css';
import styles from './EnadeResults.module.css';

type Outcome = 'correct' | 'incorrect' | 'blank' | 'other';

function outcome(q: QuestionPresentation): Outcome {
  return q.feedback === 'correct' || q.feedback === 'incorrect' || q.feedback === 'blank'
    ? q.feedback
    : 'other';
}

function outcomeLabel(q: QuestionPresentation) {
  switch (q.feedback) {
    case 'correct':
      return 'Correta';
    case 'incorrect':
      return 'Incorreta';
    case 'blank':
      return 'Em branco, conta como erro';
    case 'annulled':
      return 'Anulada';
    default:
      return 'Autoavaliação';
  }
}

const FILTERS: { value: Outcome | 'all'; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'incorrect', label: 'Erradas' },
  { value: 'blank', label: 'Em branco' },
  { value: 'correct', label: 'Certas' },
  { value: 'other', label: 'Sem nota' },
];

/** What the robot says about the score. Plain, and it never makes fun of a low one. */
function verdict(percent: number, total: number): { mood: BotMood; text: string } {
  if (!total) return { mood: 'idle', text: 'Sem questões com nota automática.' };
  if (percent >= 80) return { mood: 'happy', text: 'Mandou muito bem.' };
  if (percent >= 60) return { mood: 'happy', text: 'Bom resultado. Veja o que escapou.' };
  if (percent >= 40) return { mood: 'prompt', text: 'Está no caminho. Comece pelas erradas.' };
  return { mood: 'effort', text: 'Agora você sabe o que estudar. Comece pelas erradas.' };
}

/** Counts up to the score for the eyes; the final number is in the text from the start. */
function Score({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const count = animate(0, value, {
      duration: 0.5 + value / 140,
      delay: 0.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (next) => setShown(Math.round(next)),
    });
    return () => count.stop();
  }, [value, reduced]);
  return (
    <p className={styles.score}>
      <span aria-hidden="true">{reduced ? value : shown}%</span>
      <span className={ui.srOnly}>{value}%</span>
    </p>
  );
}

export function EnadeResults({
  session,
  result,
  questions,
  onRepeat,
  onReview,
  repeating = false,
  repeatError = '',
  aids = {},
}: {
  session: EnadeSession;
  result: ReturnType<typeof gradeSession>;
  questions: QuestionPresentation[];
  onRepeat: (wrongOnly: boolean) => void;
  onReview: (index: number) => void;
  repeating?: boolean;
  repeatError?: string;
  aids?: Record<string, QuestionStudyAids>;
}) {
  const [filter, setFilter] = useState<Outcome | 'all'>('all');
  const counts = questions.reduce<Record<string, number>>(
    (all, q) => ({ ...all, [outcome(q)]: (all[outcome(q)] ?? 0) + 1 }),
    { all: questions.length }
  );
  const { mood, text } = verdict(result.percent, result.total);
  const bySection = (['general', 'specific'] as const)
    .map((section) => {
      const scored = questions.filter(
        (q) => q.section === section && q.kind === 'objective' && !q.annulled
      );
      return {
        section,
        label: SECTION_LABELS[section],
        total: scored.length,
        correct: scored.filter((q) => q.feedback === 'correct').length,
      };
    })
    .filter((part) => part.total > 0);
  return (
    <section className={styles.results} aria-labelledby="results-title">
      <EnadeStage mood={mood}>
        <h2 id="results-title" className={styles.title}>
          Resultado do simulado
        </h2>
        {result.total > 0 && <Score value={result.percent} />}
        <p className={styles.verdict}>{text}</p>
        <p className={styles.count}>
          {result.correct} de {result.total} questões válidas
        </p>
      </EnadeStage>
      {session.finishReason === 'timeout' && (
        <p className={styles.notice}>
          O tempo terminou. As objetivas em branco foram contadas como erro.
        </p>
      )}
      <div className={styles.actions}>
        <button
          className={result.wrongIds.length ? ui.primary : ui.secondary}
          disabled={repeating || !result.wrongIds.length}
          onClick={() => onRepeat(true)}
        >
          Refazer só as que errei ({result.errors})
        </button>
        <button
          className={result.wrongIds.length ? ui.secondary : ui.primary}
          disabled={repeating}
          onClick={() => onRepeat(false)}
        >
          <RotateCcw size={17} aria-hidden="true" />
          Refazer tudo
        </button>
      </div>
      {repeatError && (
        <p className={styles.notice} role="alert">
          {repeatError}
        </p>
      )}

      <dl className={styles.metrics}>
        <div>
          <dt>Nota nas objetivas</dt>
          <dd>
            {result.total
              ? `${(result.percent / 10).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}/10`
              : '—'}
          </dd>
        </div>
        <div>
          <dt>Em branco</dt>
          <dd>{result.unanswered}</dd>
        </div>
        <div>
          <dt>Tempo total</dt>
          <dd>{formatDuration(result.elapsedMs)}</dd>
        </div>
        <div>
          <dt>Média por questão</dt>
          <dd>{formatDuration(result.averageMs)}</dd>
        </div>
      </dl>
      {bySection.length > 1 && (
        <ul className={styles.sections} aria-label="Acertos por parte da prova">
          {bySection.map((part) => (
            <li key={part.section}>
              <span>{part.label}</span>
              <strong>
                {part.correct}/{part.total}
              </strong>
              <span className={`${ui.meter} ${styles.sectionMeter}`} aria-hidden="true">
                <span style={{ width: `${(part.correct / part.total) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      )}

      <h3 className={styles.heading}>Sua prova inteira</h3>
      <ol className={styles.mosaic}>
        {questions.map((q, index) => (
          <li key={q.id}>
            <button
              type="button"
              data-outcome={outcome(q)}
              style={{ '--i': Math.min(index, 40) } as CSSProperties}
              aria-label={`Abrir questão ${index + 1}: ${outcomeLabel(q).toLowerCase()}`}
              title={outcomeLabel(q)}
              onClick={() => onReview(index)}
            >
              {index + 1}
            </button>
          </li>
        ))}
      </ol>

      <h3 className={styles.heading}>Correção comentada</h3>
      <div className={ui.filters} role="group" aria-label="Filtrar correção">
        {FILTERS.filter(({ value }) => counts[value]).map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={ui.chip}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label} {counts[value]}
          </button>
        ))}
      </div>
      <ol className={styles.list}>
        {questions.map((q, index) =>
          filter !== 'all' && outcome(q) !== filter ? null : (
            <li key={q.id}>
              <details>
                <summary>
                  <span className={styles.number} data-outcome={outcome(q)}>
                    {index + 1}
                  </span>
                  <span>
                    Enade {q.year} · {q.kind === 'discursive' ? 'Discursiva' : 'Questão'} {q.number}
                    <small>
                      {outcomeLabel(q)} · {SECTION_LABELS[q.section]}
                    </small>
                  </span>
                </summary>
                <div className={styles.detail}>
                  {q.kind === 'objective' && !q.annulled ? (
                    <>
                      <p>
                        <strong>Sua resposta:</strong>{' '}
                        {q.userLetter
                          ? `${q.userLetter} · ${q.options.find((o) => o.selected)?.text || 'Diagrama'}`
                          : 'Em branco'}
                      </p>
                      <p>
                        <strong>Resposta correta:</strong> {q.answerLetter} ·{' '}
                        {q.correctOption?.text || 'Diagrama'}
                      </p>
                      {q.correctOption?.image && (
                        <div className={styles.diagram}>
                          <EnadePageViewer
                            {...q.correctOption.image}
                            year={q.year}
                            label={`${q.correctOption.text ? 'Imagem' : 'Diagrama'} da resposta correta da questão ${q.number}`}
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    q.kind === 'discursive' && (
                      <p className={styles.discursive}>
                        <strong>Sua resposta:</strong>
                        {'\n'}
                        {discursiveSummary(q.selected) || 'Em branco'}
                      </p>
                    )
                  )}
                  <QuestionExplanation question={q} aids={aids[q.id]} />
                  <div className={styles.detailActions}>
                    <button className={ui.secondary} onClick={() => onReview(index)}>
                      Ver questão completa
                    </button>
                    <a
                      href={`/enade/${q.year}/${q.kind === 'discursive' ? 'padrao-resposta' : 'gabarito'}.pdf`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {q.kind === 'discursive' ? 'Padrão oficial' : 'Gabarito oficial'}
                    </a>
                  </div>
                </div>
              </details>
            </li>
          )
        )}
      </ol>
      <p className={styles.footnote}>
        Discursivas e anuladas não entram na nota. O gabarito é do Inep e os comentários são
        material de estudo da Stacklyst. Refazer cria uma tentativa nova; esta continua salva.
      </p>
    </section>
  );
}

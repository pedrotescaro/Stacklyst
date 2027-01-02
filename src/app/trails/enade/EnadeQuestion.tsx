'use client';
import { useEffect, useState } from 'react';
import { Check, Flag, Strikethrough } from 'lucide-react';
import { Bot } from '@/components/home/Bot';
import type { QuestionPresentation } from '@/lib/enade/feedback';
import { EnadePageViewer } from './EnadePageViewer';
import { EnadeStatement } from './EnadeStatement';
import { QuestionExplanation, type QuestionStudyAids } from './_components/QuestionExplanation';
import { FavoriteButton } from './_components/FavoriteButton';
import { DiscursiveAnswerField } from './_components/DiscursiveAnswerField';
import ui from './_components/ui.module.css';
import styles from './EnadeCourse.module.css';

const struckKey = (questionId: string) => `stacklyst-enade-struck:${questionId}`;

/**
 * Alternatives the student ruled out on this question, kept for the browser
 * session so going back to a question shows the same struck options.
 */
function useStruckOptions(questionId: string) {
  const [struck, setStruck] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(struckKey(questionId)) || '[]');
      setStruck(Array.isArray(saved) ? saved.filter((v) => typeof v === 'string') : []);
    } catch {
      setStruck([]);
    }
  }, [questionId]);
  const save = (next: string[]) => {
    setStruck(next);
    try {
      sessionStorage.setItem(struckKey(questionId), JSON.stringify(next));
    } catch {
      /* Storage can be unavailable; striking still works for this view. */
    }
  };
  const toggle = (option: string) =>
    save(struck.includes(option) ? struck.filter((v) => v !== option) : [...struck, option]);
  const clear = (option: string) => {
    if (struck.includes(option)) save(struck.filter((v) => v !== option));
  };
  return { struck, toggle, clear };
}

export function EnadeQuestion({
  question: q,
  aids,
  favorite,
  index,
  total,
  onAnswer,
  onMark,
  onCheckDiscursive,
}: {
  question: QuestionPresentation;
  aids?: QuestionStudyAids;
  favorite?: boolean;
  index: number;
  total: number;
  onAnswer: (id: string, value: string) => void;
  onMark: (id: string) => void;
  onCheckDiscursive: () => void;
}) {
  const { struck, toggle: toggleStruck, clear: unstrike } = useStruckOptions(q.id);
  if (!q.content) return null;
  return (
    <>
      <div className={styles.questionHeading}>
        <div className={styles.questionText}>
          <h2 id="question-title">
            {q.kind === 'discursive' ? 'Discursiva' : 'Questão'} {q.number}{' '}
            <span className={styles.editionLabel}>Enade {q.year}</span>
          </h2>
          <p className={styles.muted}>
            {index + 1} de {total} ·{' '}
            {q.section === 'general' ? 'Formação geral' : 'Componente específico'}
          </p>
          <div className={styles.questionTools}>
            <button
              className={styles.reviewButton}
              aria-pressed={q.marked}
              onClick={() => onMark(q.id)}
              disabled={q.readOnly}
            >
              <Flag size={16} aria-hidden="true" />
              {q.marked ? 'Marcada para revisão' : 'Marcar para revisar'}
            </button>
            {favorite !== undefined && (
              <FavoriteButton
                kind="QUESTION"
                refId={q.id}
                initial={favorite}
                label={`a questão ${q.number} do Enade ${q.year}`}
                compact
              />
            )}
          </div>
        </div>
        {/* It waits on top of the question and goes down to the answer once there is one.
            Before that its face never depends on the answer being right. */}
        {!q.reveal && (
          <div className={styles.questionBot} aria-hidden="true">
            <Bot mood={q.marked ? 'prompt' : 'idle'} />
          </div>
        )}
      </div>
      {q.annulled && <p className={styles.notice}>Anulada pelo Inep. Não conta na correção.</p>}
      <section className={styles.questionImages} aria-label="Imagem da questão">
        {q.content.images.map((image, part) => (
          <div key={image.src} className={styles.paper}>
            <EnadePageViewer
              {...image}
              year={q.year}
              label={`${q.kind === 'discursive' ? 'Discursiva' : 'Questão'} ${q.number}${q.content!.images.length > 1 ? ` · parte ${part + 1}` : ''}`}
            />
          </div>
        ))}
      </section>
      <EnadeStatement content={q.content} />
      <section className={styles.response} aria-label="Resposta da questão">
        {q.kind === 'objective' ? (
          <fieldset>
            <legend>Escolha uma alternativa</legend>
            {!q.readOnly && (
              <p className={styles.strikeHint}>
                <span className={styles.pointerOnly}>
                  Botão direito do mouse risca uma alternativa.
                </span>
                <span className={styles.touchOnly}>O ícone ao lado risca uma alternativa.</span>
              </p>
            )}
            <div
              className={styles.alternatives}
              data-compact={q.options.every((o) => o.text.length < 120 && !o.code && !o.image)}
            >
              {q.options.map((option) => {
                const isStruck = !option.selected && struck.includes(option.canonical);
                const canStrike = !option.disabled && !q.readOnly;
                return (
                  <div
                    key={option.canonical}
                    className={styles.alternative}
                    data-selected={option.selected}
                    data-correction={option.correction}
                    data-struck={isStruck}
                    onContextMenu={(event) => {
                      if (!canStrike) return;
                      event.preventDefault();
                      toggleStruck(option.canonical);
                    }}
                  >
                    <input
                      id={`${q.id}-${option.canonical}`}
                      type="radio"
                      name={q.id}
                      value={option.canonical}
                      disabled={option.disabled}
                      checked={option.selected}
                      onChange={() => {
                        unstrike(option.canonical);
                        onAnswer(q.id, option.canonical);
                      }}
                    />
                    <label htmlFor={`${q.id}-${option.canonical}`}>
                      <span className={styles.optionLetter}>{option.letter}</span>{' '}
                      <span className={option.code ? styles.codeOption : styles.optionText}>
                        {option.text || `Diagrama da alternativa ${option.letter}`}
                        {option.correction && (
                          <>
                            {' '}
                            <span className={styles.correctionLabel}>
                              {option.correction === 'correct'
                                ? 'Resposta correta'
                                : 'Sua resposta'}
                            </span>
                          </>
                        )}
                      </span>
                      {option.selected && (
                        <Check className={styles.selectedCheck} size={18} aria-hidden="true" />
                      )}
                    </label>
                    {canStrike && (
                      <button
                        type="button"
                        className={styles.strikeButton}
                        aria-pressed={isStruck}
                        aria-label={
                          isStruck
                            ? `Desfazer risco da alternativa ${option.letter}`
                            : `Riscar alternativa ${option.letter}`
                        }
                        title={isStruck ? 'Desfazer risco' : 'Riscar alternativa'}
                        onClick={() => toggleStruck(option.canonical)}
                      >
                        <Strikethrough size={16} aria-hidden="true" />
                      </button>
                    )}
                    {option.image && (
                      <div className={styles.optionImage}>
                        <EnadePageViewer
                          {...option.image}
                          year={q.year}
                          label={`${option.text ? 'Imagem' : 'Diagrama'} da alternativa ${option.letter} da questão ${q.number}`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ) : (
          <>
            <DiscursiveAnswerField
              key={q.id}
              questionId={q.id}
              statement={`${q.content.statement}\n${q.content.transcript}`}
              value={q.selected || ''}
              readOnly={q.readOnly}
              onAnswer={(value) => onAnswer(q.id, value)}
            />
            {q.showDiscursiveCheck && (
              <button
                className={`${ui.secondary} ${styles.checkDiscursive}`}
                onClick={onCheckDiscursive}
              >
                Conferir padrão de resposta
              </button>
            )}
          </>
        )}
        {q.reveal && (
          <div className={styles.correction} data-feedback={q.feedback}>
            <div className={styles.correctionBot} aria-hidden="true">
              <Bot
                mood={
                  q.feedback === 'correct'
                    ? 'happy'
                    : q.feedback === 'incorrect' || q.feedback === 'blank'
                      ? 'oops'
                      : 'idle'
                }
              />
            </div>
            <div className={styles.feedback} data-feedback={q.feedback} role="status">
              <h3>
                {q.feedback === 'correct'
                  ? 'Você acertou'
                  : q.feedback === 'incorrect'
                    ? 'Resposta incorreta'
                    : q.feedback === 'blank'
                      ? 'Questão em branco'
                      : q.feedback === 'annulled'
                        ? 'Questão anulada'
                        : 'Autoavaliação da discursiva'}
              </h3>
              {q.kind === 'objective' && !q.annulled && (
                <p>
                  Sua resposta: {q.userLetter || 'Em branco'} · Gabarito:{' '}
                  <strong>{q.answerLetter}</strong>
                </p>
              )}
              <QuestionExplanation question={q} aids={aids} />
              <a
                href={`/enade/${q.year}/${q.kind === 'discursive' ? 'padrao-resposta' : 'gabarito'}.pdf`}
                target="_blank"
                rel="noreferrer"
              >
                {q.kind === 'discursive'
                  ? 'Abrir padrão oficial do Inep'
                  : 'Consultar gabarito oficial do Inep'}
              </a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

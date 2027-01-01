'use client';

import { GameIcon } from '@/components/GameIcon';
import { Bot } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './LessonSummary.module.css';

interface LessonGameOverProps {
  lessonTitle: string;
  boss?: boolean;
  onRetry: () => void;
  onExit: () => void;
}

/** Shown when the learner runs out of lives. Saved progress is kept. */
export function LessonGameOver({
  lessonTitle,
  boss = false,
  onRetry,
  onExit,
}: LessonGameOverProps) {
  const { text } = useLocalizedText();
  return (
    <section className={styles.summary} aria-labelledby="lesson-game-over-title">
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.slump}>
          <Bot mood="oops" />
        </div>
        <span className={styles.noLives}>
          <GameIcon name="heart" off /> 0
        </span>
      </div>
      <h1 id="lesson-game-over-title">
        {boss
          ? text('O chefão venceu desta vez', 'The boss won this time')
          : text('Acabaram as vidas', 'Out of lives')}
      </h1>
      <p className={styles.description}>
        {text(
          `O que você já acertou em ${lessonTitle} continua salvo. Tente de novo com todas as vidas.`,
          `What you got right in ${lessonTitle} stays saved. Try again with every life back.`
        )}
      </p>
      <button type="button" onClick={onRetry} className={styles.finish}>
        {text('Tentar de novo', 'Try again')}
      </button>
      <button type="button" onClick={onExit} className={styles.secondary}>
        {text('Voltar para a trilha', 'Back to the trail')}
      </button>
    </section>
  );
}

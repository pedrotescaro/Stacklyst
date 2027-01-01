'use client';

import { Crown, Timer, X } from 'lucide-react';
import { GameIcon } from '@/components/GameIcon';
import { LessonLives } from '@/components/lesson/LessonLives';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './LessonClient.module.css';

export interface LessonSessionHeaderProps {
  title: string;
  combo: number;
  earnedXp: number;
  lives: number;
  maxLives: number;
  currentStepIndex: number;
  totalSteps: number;
  onExit: () => void;
  /** Rules of a game-mode lesson, shown on its first step. */
  tagline?: string;
  boss?: boolean;
  timeLeft?: number | null;
  timeLimit?: number;
  xpPop?: { amount: number; key: number } | null;
  comboBurst?: { value: number; key: number } | null;
}

/** The real lesson toolbar and step progress, without session or network state. */
export function LessonSessionHeader({
  title,
  combo,
  earnedXp,
  lives,
  maxLives,
  currentStepIndex,
  totalSteps,
  onExit,
  tagline,
  boss = false,
  timeLeft = null,
  timeLimit,
  xpPop = null,
  comboBurst = null,
}: LessonSessionHeaderProps) {
  const { text } = useLocalizedText();
  const steps = Math.max(1, totalSteps);
  const timerShare = timeLeft !== null && timeLimit ? timeLeft / timeLimit : null;
  return (
    <header className={styles.header}>
      <div className={styles.toolbar}>
        <button
          type="button"
          aria-label={text('Sair da lição', 'Exit lesson')}
          onClick={onExit}
          className={styles.iconButton}
        >
          <X size={26} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label={text('Progresso da lição', 'Lesson progress')}
          aria-valuemin={0}
          aria-valuemax={totalSteps}
          aria-valuenow={currentStepIndex}
        >
          <span style={{ width: `${Math.min(100, (currentStepIndex / steps) * 100)}%` }} />
        </div>
        {combo > 1 && (
          <span className={`${styles.chip} ${styles.comboChip}`}>
            <GameIcon name="flame" /> {combo}×
          </span>
        )}
        {(earnedXp > 0 || xpPop) && (
          <span className={styles.chip}>
            <GameIcon name="bolt" />
            {earnedXp} <span className="sr-only">XP</span>
            {xpPop && (
              <span key={xpPop.key} className={styles.xpPop} aria-hidden="true">
                +{xpPop.amount}
              </span>
            )}
          </span>
        )}
        <LessonLives lives={lives} maxLives={maxLives} />
      </div>
      <div className={styles.heading}>
        <h1>
          {boss && <Crown size={18} aria-hidden="true" className={styles.bossCrown} />}
          {title}
        </h1>
        <p>
          {text('Etapa', 'Step')} {Math.min(currentStepIndex + 1, totalSteps)} {text('de', 'of')}{' '}
          {totalSteps}
        </p>
      </div>
      {tagline && currentStepIndex === 0 && <p className={styles.tagline}>{tagline}</p>}
      {timerShare !== null && (
        <div
          className={styles.timerRow}
          data-urgent={timeLeft !== null && timeLeft <= 10 ? 'true' : undefined}
          role="timer"
          aria-label={text(`${timeLeft} segundos restantes`, `${timeLeft} seconds left`)}
        >
          <Timer size={20} aria-hidden="true" />
          <div className={styles.timerTrack}>
            <span style={{ width: `${Math.max(0, timerShare) * 100}%` }} />
          </div>
          <span className={styles.timerValue}>{timeLeft}s</span>
        </div>
      )}
      {comboBurst && (
        <div key={comboBurst.key} className={styles.comboBurst} role="status">
          <GameIcon name="flame" /> {comboBurst.value} {text('seguidas!', 'in a row!')}
        </div>
      )}
    </header>
  );
}

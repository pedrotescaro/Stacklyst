'use client';

import type { ReactNode } from 'react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './JourneyOverview.module.css';

/** Top of a trail: its name, how much is done and a way to switch. */
export function JourneyOverview({
  title,
  description,
  completedLessons,
  totalLessons,
  note,
  picker,
}: {
  title: string;
  description: string;
  completedLessons: number;
  totalLessons: number;
  /** Said once the trail is finished. */
  note?: ReactNode;
  /** Control that switches to another trail. */
  picker?: ReactNode;
}) {
  const { text } = useLocalizedText();
  const completed = Math.max(0, Math.min(totalLessons, completedLessons));
  const percentage = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
  const summary = text(
    `${completed} de ${totalLessons} lições`,
    `${completed} of ${totalLessons} lessons`
  );
  return (
    <div className={styles.overview}>
      <h1 id="journey-title" className={styles.title}>
        {title}
      </h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.progressRow}>
        <div
          role="progressbar"
          aria-label={text('Lições concluídas', 'Completed lessons')}
          aria-valuemin={0}
          aria-valuemax={Math.max(1, totalLessons)}
          aria-valuenow={completed}
          aria-valuetext={summary}
          className={styles.progress}
        >
          <span style={{ width: `${percentage}%` }} />
        </div>
        <span className={styles.summary}>{summary}</span>
      </div>
      {note && (
        <p role="status" className={styles.note}>
          {note}
        </p>
      )}
      {picker && <div className={styles.picker}>{picker}</div>}
    </div>
  );
}

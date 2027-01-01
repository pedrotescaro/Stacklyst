'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Check } from 'lucide-react';
import { GameIcon } from '@/components/GameIcon';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './StreakSummary.module.css';

const DAYS = [
  ['D', 'domingo', 'S', 'Sunday'],
  ['S', 'segunda-feira', 'M', 'Monday'],
  ['T', 'terça-feira', 'T', 'Tuesday'],
  ['Q', 'quarta-feira', 'W', 'Wednesday'],
  ['Q', 'quinta-feira', 'T', 'Thursday'],
  ['S', 'sexta-feira', 'F', 'Friday'],
  ['S', 'sábado', 'S', 'Saturday'],
] as const;

/** Streak, flame and the week. The right column and the flame's popover show the same thing. */
export function StreakSummary({
  title,
  message,
  activeToday,
  todayIndex,
  streakDays,
  weeklyActivity,
}: {
  title: ReactNode;
  message: ReactNode;
  activeToday: boolean;
  todayIndex: number | null;
  streakDays: ReadonlySet<number>;
  weeklyActivity?: ReadonlyMap<number, number>;
}) {
  const { text } = useLocalizedText();
  return (
    <>
      <div className={styles.head}>
        <div>
          {title}
          {message}
        </div>
        <GameIcon
          name="flame"
          off={!activeToday}
          className={styles.flame}
          data-active={activeToday}
          data-testid="streak-flame"
        />
      </div>
      <div
        className={styles.week}
        role="group"
        aria-label={text('Atividade semanal', 'Weekly activity')}
      >
        {DAYS.map(([label, name, labelEn, nameEn], index) => {
          const count = weeklyActivity?.get(index) ?? 0;
          const inStreak = streakDays.has(index);
          const active = count > 0 || inStreak;
          const today = todayIndex === index;
          const activity =
            count > 0
              ? text(
                  `${count} ${count === 1 ? 'atividade concluída' : 'atividades concluídas'}`,
                  `${count} ${count === 1 ? 'activity completed' : 'activities completed'}`
                )
              : inStreak
                ? text('dia da ofensiva', 'streak day')
                : text('sem atividade', 'no activity');
          return (
            <div key={name}>
              <span className={styles.label} data-today={today} aria-hidden="true">
                {text(label, labelEn)}
              </span>
              <span
                role="img"
                aria-label={`${text(name, nameEn)}: ${activity}${today ? text(', hoje', ', today') : ''}`}
                className={styles.day}
                data-active={active}
                data-today={today}
                style={{ '--day': index } as CSSProperties}
              >
                {active && <Check aria-hidden="true" strokeWidth={4} />}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

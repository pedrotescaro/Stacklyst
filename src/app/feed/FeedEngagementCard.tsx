'use client';

import { StreakSummary } from '@/components/StreakSummary';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { getRecentStreakDayIndexes } from '@/lib/streak';
import card from '@/components/RailCard.module.css';

interface FeedEngagementCardProps {
  streak: number;
  weeklyActivity: ReadonlyMap<number, number>;
  lastActiveAt: string | null;
  currentDate: string | null;
}

export function FeedEngagementCard({
  streak,
  weeklyActivity,
  lastActiveAt,
  currentDate,
}: FeedEngagementCardProps) {
  const { text } = useLocalizedText();
  const now = currentDate ? new Date(currentDate) : null;
  const lastActivity = lastActiveAt ? new Date(lastActiveAt) : null;
  const todayIndex = now?.getUTCDay() ?? null;
  // O streak entregue pelo servidor ja foi validado contra a ultima atividade.
  // A sessao resumida do cliente pode omitir last_active_at, entao usamos hoje
  // como ancora visual sem apagar uma ofensiva valida durante a hidratacao.
  const streakDayIndexes = getRecentStreakDayIndexes(streak, lastActivity ?? now, now);
  const hasActivityToday = todayIndex !== null && streakDayIndexes.has(todayIndex);

  return (
    <section aria-labelledby="feed-streak-title" className={card.card}>
      <StreakSummary
        title={
          <h2 id="feed-streak-title" className={card.title}>
            {text(`${streak} ${streak === 1 ? 'dia' : 'dias'} de ofensiva`, `${streak}-day streak`)}
          </h2>
        }
        message={
          <p className={card.text}>
            {hasActivityToday
              ? text('Garantida por hoje. Continue assim!', 'Secured for today. Keep it up!')
              : text(
                  'Faça uma atividade hoje para aumentar sua ofensiva!',
                  'Do an activity today to grow your streak!'
                )}
          </p>
        }
        activeToday={hasActivityToday}
        todayIndex={todayIndex}
        streakDays={streakDayIndexes}
        weeklyActivity={weeklyActivity}
      />
    </section>
  );
}

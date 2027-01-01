'use client';

import type { ReactNode } from 'react';
import { Popover } from '@base-ui/react/popover';
import { StreakSummary } from '@/components/StreakSummary';
import { getCalendarDayDifference, getRecentStreakDayIndexes } from '@/lib/streak';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { cn } from '@/lib/cn';
import card from './RailCard.module.css';

interface StreakPopoverProps {
  streak: number;
  children: ReactNode;
  triggerClassName: string;
  weeklyActivity?: ReadonlyMap<number, number>;
  lastActiveAt?: string | null;
  currentDate?: string | null;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
}

function safeDate<T extends Date | null>(value: string | null | undefined, fallback: T): Date | T {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export function StreakPopover({
  streak,
  children,
  triggerClassName,
  weeklyActivity,
  lastActiveAt,
  currentDate,
  side = 'bottom',
  align = 'end',
}: StreakPopoverProps) {
  const { isEnglish, text } = useLocalizedText();

  const normalizedStreak = Math.max(0, streak);
  const now = safeDate(currentDate, new Date()) ?? new Date();
  const lastActivity = safeDate(lastActiveAt, null);
  const todayIndex = now.getUTCDay();
  const streakDayIndexes = getRecentStreakDayIndexes(normalizedStreak, lastActivity, now);
  const isLastActivityToday =
    lastActivity !== null &&
    normalizedStreak > 0 &&
    getCalendarDayDifference(lastActivity, now) === 0;
  const hasActivityToday = (weeklyActivity?.get(todayIndex) ?? 0) > 0 || isLastActivityToday;
  const dayLabel = isEnglish
    ? normalizedStreak === 1
      ? 'day'
      : 'days'
    : normalizedStreak === 1
      ? 'dia'
      : 'dias';

  return (
    <div className="relative inline-block">
      <Popover.Root modal={false}>
        <Popover.Trigger
          openOnHover
          delay={60}
          closeDelay={200}
          aria-label={text(
            `Abrir detalhes da ofensiva: ${normalizedStreak} ${dayLabel}`,
            `Open streak details: ${normalizedStreak} ${dayLabel}`
          )}
          className={triggerClassName}
        >
          {children}
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Positioner
            side={side}
            align={align}
            sideOffset={10}
            collisionPadding={12}
            className="z-[120] outline-none"
          >
            <Popover.Popup
              className={cn(
                card.card,
                'w-[min(360px,calc(100vw-24px))] origin-[var(--transform-origin)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] outline-none transition-[transform,opacity] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0'
              )}
            >
              <StreakSummary
                title={
                  <Popover.Title className={card.title}>
                    {text(
                      `${normalizedStreak} ${dayLabel} de ofensiva`,
                      `${normalizedStreak}-day streak`
                    )}
                  </Popover.Title>
                }
                message={
                  <Popover.Description className={card.text}>
                    {hasActivityToday
                      ? text(
                          'Garantida por hoje. Continue assim!',
                          'Secured for today. Keep it up!'
                        )
                      : text(
                          'Faça uma atividade hoje para aumentar sua ofensiva!',
                          'Do an activity today to grow your streak!'
                        )}
                  </Popover.Description>
                }
                activeToday={hasActivityToday}
                todayIndex={todayIndex}
                streakDays={streakDayIndexes}
                weeklyActivity={weeklyActivity}
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

'use client';

import { useId } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight } from 'lucide-react';
import { getLanguageLabel } from '@/components/LanguageTag';
import { calculateLevel } from '@/lib/learning/rewards';
import {
  continueStudyingHref,
  pickContinueTrail,
  type ContinueStudyingTrail,
} from '@/lib/learning/continue-studying';
import { useLocalizedText } from '@/i18n/useLocalizedText';

/**
 * Inline study shortcut for screens without the right rail (phones and tablets),
 * so the feed always has a one-tap route back into the learner's course.
 */
export function FeedContinueStudying({ trails }: { trails: readonly ContinueStudyingTrail[] }) {
  const meterId = useId();
  const { text, locale } = useLocalizedText();
  const trail = pickContinueTrail(trails);
  const xp = Math.max(0, trail?.xp ?? 0);
  const { level, nextLevelXp } = calculateLevel(xp);
  const progress = Math.min(1, xp / nextLevelXp);

  return (
    <Link
      href={continueStudyingHref(trails)}
      data-testid="feed-continue-studying"
      aria-describedby={trail ? meterId : undefined}
      className="group mx-3 mt-3 flex min-h-[68px] items-center gap-3 rounded-[28px] bg-dd-surface px-4 py-3 text-dd-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent motion-safe:transition-transform motion-safe:duration-[140ms] motion-safe:ease-[cubic-bezier(.16,1,.3,1)] motion-safe:active:scale-[.97] sm:mx-5 xl:hidden"
    >
      <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center">
        {trail && (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            strokeWidth="2.5"
            className="absolute inset-0 size-full -rotate-90"
          >
            <circle cx="20" cy="20" r="18" stroke="currentColor" opacity=".14" />
            <circle
              cx="20"
              cy="20"
              r="18"
              stroke="var(--color-dd-accent)"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - progress}
              strokeLinecap="round"
            />
          </svg>
        )}
        <BookOpen size={18} strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-extrabold leading-tight tracking-[-.025em]">
          {trail
            ? text('Continuar estudando', 'Continue studying')
            : text('Comece sua primeira lição', 'Start your first lesson')}
        </span>
        {trail && (
          <span className="mt-0.5 block text-sm leading-snug text-dd-text/75">
            <span className="font-semibold">{getLanguageLabel(trail.language)}</span> ·{' '}
            {text('Nível', 'Level')} {level}
          </span>
        )}
      </span>
      <ChevronRight
        size={20}
        className="shrink-0 text-dd-text/70 motion-safe:transition-transform motion-safe:duration-[160ms] motion-safe:ease-out motion-safe:group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      {trail && (
        <span id={meterId} hidden>
          {xp.toLocaleString(locale)} {text('de', 'of')} {nextLevelXp.toLocaleString(locale)} XP
        </span>
      )}
    </Link>
  );
}

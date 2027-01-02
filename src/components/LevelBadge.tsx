'use client';

import { useLocalizedText } from '@/i18n/useLocalizedText';
import { cn } from '@/lib/cn';

export function getLevelFromTotalXp(totalXp: number) {
  return Math.max(1, Math.floor(Math.max(0, totalXp) / 1000) + 1);
}

export function LevelBadge({
  totalXp,
  minLevel = 1,
  className = '',
  variant = 'pill',
}: {
  totalXp: number;
  minLevel?: number;
  className?: string;
  variant?: 'pill' | 'badge';
}) {
  const { text } = useLocalizedText();
  const level = getLevelFromTotalXp(totalXp);
  if (level < minLevel) return null;

  return (
    <span
      role="img"
      aria-label={`${text('Nível', 'Level')} ${level}`}
      className={cn(
        'inline-flex shrink-0 items-center bg-dd-surface px-2 py-0.5 text-[13px] font-semibold leading-tight tabular-nums text-[color-mix(in_srgb,var(--color-dd-text)_72%,var(--color-dd-surface))]',
        variant === 'pill' ? 'rounded-full' : 'rounded-lg',
        className
      )}
    >
      {text('Nv.', 'Lvl')} {level}
    </span>
  );
}

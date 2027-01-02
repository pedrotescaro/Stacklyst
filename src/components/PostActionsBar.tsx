'use client';

import { useEffect, useRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from './PostActionsBar.module.css';

export const postActionClassName = styles.action;

/** Acknowledge state changes without animating previously saved or liked posts on mount. */
export function usePostActionFeedback(active: boolean) {
  const button = useRef<HTMLButtonElement>(null);
  const previous = useRef(active);
  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    const icon = button.current?.querySelector('svg');
    if (!icon?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = icon.animate(
      active
        ? [
            { transform: 'scale(.94)' },
            { transform: 'scale(1.16)', offset: 0.36 },
            { transform: 'scale(1)' },
          ]
        : [{ transform: 'scale(.9)' }, { transform: 'scale(1)' }],
      { duration: active ? 200 : 140, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
    return () => animation.cancel();
  }, [active]);
  return button;
}

/** Direct children are evenly spaced action slots; fewer actions need no placeholders. */
export function PostActionsBar({
  children,
  className,
  onClick,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(styles.bar, className)}
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
    >
      {children}
    </div>
  );
}

export function InteractionCount({ count }: { count: number }) {
  const { isEnglish } = useLanguage();
  const locale = isEnglish ? 'en-US' : 'pt-BR';
  const value = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const full = new Intl.NumberFormat(locale).format(value);
  let compact = full;
  for (const [minimum, divisor, suffix] of [
    [999_500_000_000, 1_000_000_000_000, 'T'],
    [999_500_000, 1_000_000_000, 'B'],
    [999_500, 1_000_000, 'M'],
    [1_000, 1_000, 'K'],
  ] as const) {
    if (value >= minimum) {
      const scaled = value / divisor;
      compact = `${new Intl.NumberFormat(locale, { maximumFractionDigits: scaled < 100 ? 1 : 0 }).format(scaled)}${suffix}`;
      break;
    }
  }
  return (
    <span className={styles.count} title={full}>
      <span className={styles.full} aria-hidden="true">
        {value >= 1_000_000 ? compact : full}
      </span>
      <span className={styles.compact} aria-hidden="true">
        {compact}
      </span>
      <span className={styles.srOnly}>{full}</span>
    </span>
  );
}

'use client';

import { useId, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './Pills.module.css';

interface PillsProps<T extends string> {
  label: string;
  value: T;
  options: readonly { id: T; label: ReactNode }[];
  onChange: (id: T) => void;
  /** Tabs show one panel at a time; the default is a plain choice. */
  tabs?: boolean;
  className?: string;
}

/** One choice out of a few. The dark pill slides to what was picked. */
export function Pills<T extends string>({
  label,
  value,
  options,
  onChange,
  tabs = false,
  className = '',
}: PillsProps<T>) {
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <div
      className={`${styles.pills} ${className}`}
      role={tabs ? 'tablist' : 'group'}
      aria-label={label}
    >
      {options.map((option) => {
        const on = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role={tabs ? 'tab' : undefined}
            aria-selected={tabs ? on : undefined}
            aria-pressed={tabs ? undefined : on}
            onClick={() => onChange(option.id)}
          >
            {on && (
              <motion.span
                layoutId={id}
                className={styles.pill}
                transition={
                  reduced ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 36 }
                }
              />
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

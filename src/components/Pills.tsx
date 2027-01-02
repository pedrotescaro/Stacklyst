'use client';

import { useId, useLayoutEffect, useRef, type ReactNode, type Ref } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import styles from './Pills.module.css';

interface PillsProps<T extends string> {
  label: string;
  value: T;
  options: readonly { id: T; label: ReactNode; panelId?: string; ref?: Ref<HTMLButtonElement> }[];
  onChange: (id: T) => void;
  /** Tabs show one panel at a time; the default is a plain choice. */
  tabs?: boolean;
  testId?: string;
  className?: string;
}

export function Pills<T extends string>(props: PillsProps<T>) {
  return <Choices {...props} />;
}

export function UnderlineTabs<T extends string>(props: Omit<PillsProps<T>, 'tabs'>) {
  return <Choices {...props} tabs underline />;
}

function Choices<T extends string>({
  label,
  value,
  options,
  onChange,
  tabs = false,
  className,
  testId,
  underline,
}: PillsProps<T> & { underline?: boolean }) {
  const id = useId();
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const selected = options.findIndex((option) => option.id === value);

  useLayoutEffect(() => {
    const row = track.current;
    if (!tabs || !row || row.scrollWidth <= row.clientWidth) return;
    const button = row.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!button) return;
    const edge = row.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    // Move only this strip. Selecting a panel must not scroll the page.
    if (item.left < edge.left) row.scrollLeft += item.left - edge.left;
    else if (item.right > edge.right) row.scrollLeft += item.right - edge.right;
  }, [tabs, selected]);

  return (
    <motion.div
      ref={track}
      data-testid={testId}
      layoutScroll
      className={cn(underline ? styles.underline : styles.pills, className)}
      role={tabs ? 'tablist' : 'group'}
      aria-label={label}
    >
      {options.map((option, index) => {
        const on = index === selected;
        return (
          <button
            key={option.id}
            ref={option.ref}
            type="button"
            role={tabs ? 'tab' : undefined}
            aria-selected={tabs ? on : undefined}
            aria-controls={tabs ? option.panelId : undefined}
            id={tabs && option.panelId ? option.panelId + '-tab' : undefined}
            aria-pressed={tabs ? undefined : on}
            tabIndex={tabs ? (index === Math.max(0, selected) ? 0 : -1) : undefined}
            onKeyDown={
              tabs
                ? (event) => {
                    if (event.altKey || event.ctrlKey || event.metaKey) return;
                    const length = options.length;
                    let next: number;
                    switch (event.key) {
                      case 'ArrowRight':
                        next = (index + 1) % length;
                        break;
                      case 'ArrowLeft':
                        next = (index + length - 1) % length;
                        break;
                      case 'Home':
                        next = 0;
                        break;
                      case 'End':
                        next = length - 1;
                        break;
                      default:
                        return;
                    }
                    event.preventDefault();
                    track.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
                    if (next !== selected) onChange(options[next].id);
                  }
                : undefined
            }
            onClick={() => onChange(option.id)}
          >
            {on && (
              <motion.span
                aria-hidden="true"
                layoutId={reduced ? undefined : id}
                className={underline ? styles.line : styles.pill}
                transition={{ duration: reduced ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
}

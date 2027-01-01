'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Check } from 'lucide-react';
import styles from './Onboarding.module.css';

/** Things on a screen arrive one after the other, six at most. */
export const order = (index: number) => ({ '--i': Math.min(index, 6) }) as CSSProperties;

/** `*word*` is selected, as if someone dragged the cursor over it in an editor. */
export function Title({ children }: { children: string }) {
  const [before, word, after] = children.split('*');
  return (
    <h1 className={`${styles.title} ${styles.enter}`} style={order(0)} tabIndex={-1}>
      {before}
      {word && <mark className={styles.mark}>{word}</mark>}
      {after}
    </h1>
  );
}

export function Support({ children }: { children: ReactNode }) {
  return (
    <p className={`${styles.support} ${styles.enter}`} style={order(1)}>
      {children}
    </p>
  );
}

interface OptionProps {
  type: 'radio' | 'checkbox';
  name: string;
  title: string;
  note?: string;
  /** What the robot says about it, shown here on phones, where it sits on the option. */
  reply?: string;
  tag?: string;
  icon?: ReactNode;
  checked: boolean;
  /** The robot lands on the edge of this one. Phones only. */
  landing?: boolean;
  index: number;
  onPick: () => void;
}

export function Option({
  type,
  name,
  title,
  note,
  reply,
  tag,
  icon,
  checked,
  landing,
  index,
  onPick,
}: OptionProps) {
  return (
    <div className={`${styles.optionPlace} ${styles.enter}`} style={order(index + 2)}>
      <label className={styles.option}>
        <input
          type={type}
          name={name}
          checked={checked}
          onChange={onPick}
          aria-label={[title, checked && tag].filter(Boolean).join(', ')}
        />
        {icon}
        <span className={styles.optionText} data-reply={checked && landing ? true : undefined}>
          <span className={styles.optionTitle}>{title}</span>
          {note && <span className={styles.optionNote}>{note}</span>}
          {reply && (
            <span className={styles.optionReply} aria-hidden="true">
              {reply}
            </span>
          )}
        </span>
        <Check className={styles.optionCheck} size={20} strokeWidth={3} aria-hidden="true" />
      </label>
      {tag && checked && (
        <span className={styles.tag} aria-hidden="true">
          {tag}
        </span>
      )}
      {landing && checked && <span data-slot className={styles.perch} />}
    </div>
  );
}

export function Stepper({
  label,
  value,
  less,
  more,
  atStart,
  atEnd,
  onChange,
}: {
  label: string;
  value: string;
  less: string;
  more: string;
  atStart: boolean;
  atEnd: boolean;
  onChange: (direction: 1 | -1) => void;
}) {
  return (
    <div className={styles.stepper}>
      <div>
        <span className={styles.stepperLabel}>{label}</span>
        <output className={styles.stepperValue}>{value}</output>
      </div>
      <button type="button" aria-label={less} disabled={atStart} onClick={() => onChange(-1)}>
        −
      </button>
      <button type="button" aria-label={more} disabled={atEnd} onClick={() => onChange(1)}>
        +
      </button>
    </div>
  );
}

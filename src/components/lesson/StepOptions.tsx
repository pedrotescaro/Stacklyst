'use client';

import { Check, X } from 'lucide-react';
import styles from './LessonStep.module.css';

interface StepOptionsProps {
  options: string[];
  selected: number | null;
  onSelect: (index: number) => void;
  disabled?: boolean;
  answered?: boolean;
  correct?: boolean;
  mono?: boolean;
  /** Short answers sit side by side. */
  pairs?: boolean;
}

/** Answers as the same chunky keys of the landing page quiz. */
export function StepOptions({
  options,
  selected,
  onSelect,
  disabled = false,
  answered = false,
  correct = false,
  mono = false,
  pairs = false,
}: StepOptionsProps) {
  return (
    <div className={styles.options} data-pairs={pairs || undefined} data-lesson-options="">
      {options.map((option, index) => {
        const chosen = selected === index;
        const result = answered && chosen ? (correct ? 'right' : 'wrong') : undefined;
        return (
          <button
            key={index}
            type="button"
            disabled={disabled}
            aria-pressed={chosen}
            data-result={result}
            data-mono={mono || undefined}
            onClick={() => onSelect(index)}
            className={styles.key}
          >
            <span>{option}</span>
            {result === 'right' && <Check aria-hidden="true" />}
            {result === 'wrong' && <X aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

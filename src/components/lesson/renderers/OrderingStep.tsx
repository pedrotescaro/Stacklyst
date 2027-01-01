'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import type { LessonStep, OrderItem } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { useLessonStage } from '../lesson-stage';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface OrderingStepProps {
  step: LessonStep;
  currentOrder: OrderItem[];
  onReorder: (newOrder: OrderItem[]) => void;
  disabled?: boolean;
}

export function OrderingStep({
  step,
  currentOrder,
  onReorder,
  disabled = false,
}: OrderingStepProps) {
  const { text } = useLocalizedText();
  const { mood } = useLessonStage();
  const reduced = useReducedMotion();
  const move = (index: number, by: -1 | 1) => {
    const target = index + by;
    if (disabled || target < 0 || target >= currentOrder.length) return;
    const next = [...currentOrder];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved!);
    onReorder(next);
  };

  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title || text('Coloque em ordem', 'Put it in order')}
        instruction={
          step.instruction ||
          text(
            'Reorganize as linhas na sequência correta de execução',
            'Rearrange the lines in the correct execution order'
          )
        }
      />
      <ol className={styles.order}>
        {currentOrder.map((item, index) => (
          <motion.li
            key={item.id}
            layout
            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 38 }}
            data-result={disabled ? (mood === 'happy' ? 'right' : 'wrong') : undefined}
          >
            <code>{item.text}</code>
            <button
              type="button"
              disabled={disabled || index === 0}
              onClick={() => move(index, -1)}
              aria-label={text('Mover para cima', 'Move up')}
            >
              <ArrowUp aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={disabled || index === currentOrder.length - 1}
              onClick={() => move(index, 1)}
              aria-label={text('Mover para baixo', 'Move down')}
            >
              <ArrowDown aria-hidden="true" />
            </button>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

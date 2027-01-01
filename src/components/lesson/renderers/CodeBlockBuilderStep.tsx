'use client';

import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { useLessonStage } from '../lesson-stage';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface CodeBlockBuilderStepProps {
  step: LessonStep;
  selectedTokenIndices: number[];
  onToggleToken: (tokenIndex: number) => void;
  disabled?: boolean;
}

/** Pieces fly between the bank and the line being built. */
export function CodeBlockBuilderStep({
  step,
  selectedTokenIndices,
  onToggleToken,
  disabled = false,
}: CodeBlockBuilderStepProps) {
  const { text } = useLocalizedText();
  const { mood } = useLessonStage();
  const reduced = useReducedMotion();
  const tokens = step.blockTokens ?? [];

  const piece = (index: number) => (
    <motion.button
      key={index}
      layoutId={`piece-${index}`}
      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 36 }}
      type="button"
      disabled={disabled}
      onClick={() => onToggleToken(index)}
      data-mono=""
      className={`${styles.key} ${styles.piece}`}
    >
      {tokens[index]}
    </motion.button>
  );

  return (
    <div className={styles.step}>
      <StepPrompt
        title={text('Monte o código', 'Build the code')}
        instruction={step.instruction || step.title}
      />
      <LayoutGroup id={step.id}>
        <div
          className={styles.line}
          data-result={disabled ? (mood === 'happy' ? 'right' : 'wrong') : undefined}
        >
          {selectedTokenIndices.length === 0 ? (
            <p>{text('Toque nas peças na ordem certa', 'Tap the pieces in the right order')}</p>
          ) : (
            selectedTokenIndices.map(piece)
          )}
        </div>
        <div className={styles.bank}>
          {tokens.map((token, index) =>
            selectedTokenIndices.includes(index) ? (
              <span key={index} className={styles.hole} aria-hidden="true">
                {token}
              </span>
            ) : (
              piece(index)
            )
          )}
        </div>
      </LayoutGroup>
    </div>
  );
}

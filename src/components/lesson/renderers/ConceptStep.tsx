'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { LessonText } from '../LessonText';
import { StepCode } from '../StepCode';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

export function ConceptStep({ step }: { step: LessonStep }) {
  const { text } = useLocalizedText();
  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title}
        instruction={step.conceptText}
        spoken={`${step.title}. ${step.conceptText ?? ''}`}
      >
        {step.codeSnippet && <StepCode code={step.codeSnippet} />}
      </StepPrompt>
      {step.tip && (
        <div className={styles.tip}>
          <strong>{text('Dica', 'Tip')}</strong>
          <LessonText text={step.tip} />
        </div>
      )}
    </div>
  );
}

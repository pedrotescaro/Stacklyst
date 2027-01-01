'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { useLessonStage } from '../lesson-stage';
import { Highlighted, StepCode } from '../StepCode';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface CodeCompletionStepProps {
  step: LessonStep;
  blankValues: Record<string, string>;
  onUpdateBlank: (blankId: string, value: string) => void;
  disabled?: boolean;
}

export function CodeCompletionStep({
  step,
  blankValues,
  onUpdateBlank,
  disabled = false,
}: CodeCompletionStepProps) {
  const { text } = useLocalizedText();
  const { mood } = useLessonStage();
  const blanks = step.blanks ?? [];

  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title || text('Complete o código', 'Complete the code')}
        instruction={
          step.instruction ||
          text(
            'Preencha o trecho faltante para tornar o código válido',
            'Fill in the missing part to make the code valid'
          )
        }
      >
        {step.codeSnippet && <StepCode code={step.codeSnippet} />}
      </StepPrompt>
      <StepCode>
        {step.completionPrefix && <Highlighted code={step.completionPrefix} />}
        {blanks.map((blank, index) => {
          const value = blankValues[blank.id] || '';
          return (
            <input
              key={blank.id}
              type="text"
              disabled={disabled}
              aria-label={text(`Lacuna ${index + 1}`, `Blank ${index + 1}`)}
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              placeholder={blank.placeholder}
              value={value}
              data-result={disabled ? (mood === 'happy' ? 'right' : 'wrong') : undefined}
              onChange={(event) => onUpdateBlank(blank.id, event.target.value)}
              style={{ width: `${Math.max(6, value.length, blank.placeholder.length) + 4}ch` }}
              className={styles.gap}
            />
          );
        })}
        {step.completionSuffix && <Highlighted code={step.completionSuffix} />}
      </StepCode>
    </div>
  );
}

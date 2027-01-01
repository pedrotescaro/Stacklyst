'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { StepCode } from '../StepCode';
import { StepOptions } from '../StepOptions';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface OutputPredictionStepProps {
  step: LessonStep;
  selectedOption: number | null;
  onSelectOption: (index: number) => void;
  disabled?: boolean;
  answered?: boolean;
  answerCorrect?: boolean;
}

export function OutputPredictionStep({
  step,
  selectedOption,
  onSelectOption,
  disabled = false,
  answered = false,
  answerCorrect = false,
}: OutputPredictionStepProps) {
  const { text } = useLocalizedText();
  const options = step.options ?? [];
  return (
    <div className={styles.step}>
      <StepPrompt
        title={text('O que aparece na tela?', 'What shows on the screen?')}
        instruction={step.instruction}
      >
        {step.codeSnippet && <StepCode code={step.codeSnippet} />}
      </StepPrompt>
      <StepOptions
        options={options}
        selected={selectedOption}
        onSelect={onSelectOption}
        disabled={disabled}
        answered={answered}
        correct={answerCorrect}
        mono
        pairs={options.every((option) => option.length <= 28)}
      />
    </div>
  );
}

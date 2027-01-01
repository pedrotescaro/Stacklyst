'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { StepCode } from '../StepCode';
import { StepOptions } from '../StepOptions';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface MultipleChoiceStepProps {
  step: LessonStep;
  selectedOption: number | null;
  onSelectOption: (index: number) => void;
  disabled?: boolean;
  answered?: boolean;
  answerCorrect?: boolean;
}

export function MultipleChoiceStep({
  step,
  selectedOption,
  onSelectOption,
  disabled = false,
  answered = false,
  answerCorrect = false,
}: MultipleChoiceStepProps) {
  const { text } = useLocalizedText();
  const instruction = step.instruction || step.conceptText || step.title;
  return (
    <div className={styles.step}>
      <StepPrompt
        title={
          step.variant === 'true_false'
            ? text('Verdadeiro ou falso?', 'True or false?')
            : step.variant === 'find_bug'
              ? text('Ache o bug', 'Find the bug')
              : text('Escolha a resposta certa', 'Pick the right answer')
        }
        instruction={instruction}
        spoken={`${step.instruction || step.title}. ${step.question || ''}`}
      >
        {step.codeSnippet && <StepCode code={step.codeSnippet} />}
      </StepPrompt>
      <div>
        {step.question && <h3 className={styles.question}>{step.question}</h3>}
        <StepOptions
          options={step.options ?? []}
          selected={selectedOption}
          onSelect={onSelectOption}
          disabled={disabled}
          answered={answered}
          correct={answerCorrect}
          mono={step.variant === 'find_bug'}
          pairs={step.variant === 'true_false'}
        />
      </div>
    </div>
  );
}

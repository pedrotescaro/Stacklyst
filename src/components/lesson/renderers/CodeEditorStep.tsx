'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { CodeRunner, type CodeRunnerProps } from '../CodeRunner';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface CodeEditorStepProps extends Omit<CodeRunnerProps, 'runLabel'> {
  step: LessonStep;
}

export function CodeEditorStep({ step, ...runner }: CodeEditorStepProps) {
  const { text } = useLocalizedText();
  return (
    <div className={styles.step}>
      <StepPrompt title={step.title} instruction={step.instruction}>
        {step.testCases && step.testCases.length > 0 && (
          <ul className={styles.cases} aria-label={text('Casos de teste', 'Test cases')}>
            {step.testCases.map((testCase) => (
              <li key={testCase.id}>
                <p>{testCase.description}</p>
                {testCase.expectedOutput && (
                  <div className={`whitespace-pre-wrap ${styles.expected}`}>
                    {testCase.expectedOutput}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </StepPrompt>
      <CodeRunner {...runner} runLabel={text('Testar Código', 'Test Code')} />
    </div>
  );
}

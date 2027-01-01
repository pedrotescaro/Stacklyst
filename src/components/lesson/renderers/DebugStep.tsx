'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { CodeRunner, type CodeRunnerProps } from '../CodeRunner';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface DebugStepProps extends Omit<CodeRunnerProps, 'runLabel'> {
  step: LessonStep;
}

export function DebugStep({ step, ...runner }: DebugStepProps) {
  const { text } = useLocalizedText();
  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title || text('Conserte o código', 'Fix the code')}
        instruction={
          step.instruction ||
          text(
            'Encontre os erros no código e faça os testes passarem',
            'Find the bugs in the code and make the tests pass'
          )
        }
      />
      <CodeRunner {...runner} runLabel={text('Testar Correção', 'Test Fix')} />
    </div>
  );
}

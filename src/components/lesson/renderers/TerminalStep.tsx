'use client';

import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface TerminalStepProps {
  step: LessonStep;
  command: string;
  onChangeCommand: (cmd: string) => void;
  onSubmitCommand: () => void;
  disabled?: boolean;
}

export function TerminalStep({
  step,
  command,
  onChangeCommand,
  onSubmitCommand,
  disabled = false,
}: TerminalStepProps) {
  const { text } = useLocalizedText();
  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title || text('Use o terminal', 'Use the terminal')}
        instruction={
          step.instruction ||
          text(
            'Digite o comando apropriado no terminal abaixo',
            'Type the appropriate command in the terminal below'
          )
        }
      />
      <div className="dd-code">
        <div className="dd-code-head">
          <span className="dd-code-language">Terminal</span>
        </div>
        <label className={styles.shell}>
          <span aria-hidden="true">$</span>
          <input
            type="text"
            disabled={disabled}
            autoFocus
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            aria-label={text('Comando', 'Command')}
            value={command}
            onChange={(event) => onChangeCommand(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              if (command.trim()) onSubmitCommand();
            }}
            placeholder={text('digite o comando...', 'type the command...')}
          />
        </label>
      </div>
    </div>
  );
}

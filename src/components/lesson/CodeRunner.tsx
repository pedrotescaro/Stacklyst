'use client';

import { useEffect, useRef } from 'react';
import { Loader2, Play } from 'lucide-react';
import { CodeEditor } from '@/components/CodeEditor';
import { CodeOutput } from '@/components/CodeBlockFrame';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { languageName } from './StepCode';
import styles from './LessonStep.module.css';

export interface CodeRunnerProps {
  code: string;
  onChangeCode: (code: string) => void;
  language: string;
  onRunCode: () => Promise<void>;
  runLabel: string;
  isRunning?: boolean;
  runOutput?: string | null;
  runError?: string | null;
  disabled?: boolean;
}

/** The code block of a post with an editor inside: write, run, read the answer below. */
export function CodeRunner({
  code,
  onChangeCode,
  language,
  onRunCode,
  runLabel,
  isRunning = false,
  runOutput = null,
  runError = null,
  disabled = false,
}: CodeRunnerProps) {
  const { text } = useLocalizedText();
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (runOutput === null && !runError) return;
    // The band takes 320 ms to open; before that its height is not known.
    const timer = window.setTimeout(
      () => result.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }),
      340
    );
    return () => window.clearTimeout(timer);
  }, [runOutput, runError]);
  const silent = runOutput === '' && !runError;
  return (
    <div className="dd-code" data-lesson-code="">
      <div className={`dd-code-head ${styles.runnerHead}`}>
        <span className="dd-code-language">{languageName(language)}</span>
        <button
          type="button"
          onClick={onRunCode}
          disabled={isRunning || disabled}
          className="dd-code-run"
        >
          {isRunning ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Play data-fill="" aria-hidden="true" />
          )}
          {isRunning ? text('Executando...', 'Running...') : runLabel}
        </button>
      </div>
      <div className={styles.editor}>
        <CodeEditor
          value={code}
          onChange={onChangeCode}
          language={language}
          height="240px"
          readOnly={disabled}
        />
      </div>
      <div ref={result} className={styles.result}>
        <CodeOutput
          output={
            silent
              ? text('O programa não mostrou nada.', 'The program printed nothing.')
              : runOutput || null
          }
        />
        <CodeOutput error={runError} />
      </div>
    </div>
  );
}

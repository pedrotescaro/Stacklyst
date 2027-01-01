'use client';

import { useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { Check, Copy, Loader2, Play } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CODE_LANGUAGES } from '@/lib/editor/languages';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import './MarkdownRenderer.css';
import './CodeBlockFrame.css';

/** Longer snippets get line numbers; short ones read better without them. */
export const NUMBERED_FROM_LINES = 6;

export interface CodeBlockFrameProps {
  language: string;
  /** Highlighted code nodes rendered inside the `<code>` element. */
  children: ReactNode;
  /** How many lines the whole snippet has, also while it is collapsed. */
  lines: number;
  canRun: boolean;
  running?: boolean;
  copied?: boolean;
  collapsed?: boolean;
  output?: string | null;
  error?: string | null;
  onRun?: (event: MouseEvent<HTMLButtonElement>) => void;
  onCopy?: (event: MouseEvent<HTMLButtonElement>) => void;
  onExpand?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/** The band that opens under the code with what the program printed. */
export function CodeOutput({ output, error }: { output?: string | null; error?: string | null }) {
  const { text } = useLocalizedText();
  return (
    <div aria-live="polite">
      {(output || error) && (
        <div className="dd-code-output" data-error={error ? '' : undefined}>
          <div>
            <span className="sr-only">
              {error ? text('Erro:', 'Error:') : text('Saída:', 'Output:')}
            </span>
            <pre>{error || output?.replace(/\n+$/, '')}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Presentational executable code block shared by the markdown renderer and
 * any read-only projection of a post. State, clipboard and the sandbox stay
 * with the caller; this component only draws the real block.
 */
export function CodeBlockFrame({
  language,
  children,
  lines,
  canRun,
  running = false,
  copied = false,
  collapsed = false,
  output = null,
  error = null,
  onRun,
  onCopy,
  onExpand,
  className,
}: CodeBlockFrameProps) {
  const { text } = useLocalizedText();
  const codeId = useId();
  const codeRef = useRef<HTMLPreElement>(null);
  const label =
    CODE_LANGUAGES.find((option) => option.value === language)?.label ??
    (language === 'text' ? text('Código', 'Code') : language);
  const copyLabel = copied ? text('Copiado', 'Copied') : text('Copiar', 'Copy');

  return (
    <div data-code-block className={cn('dd-code', className)}>
      <div className="dd-code-head">
        <span className="dd-code-language">{label}</span>
        <button
          type="button"
          onClick={onCopy}
          className="dd-code-copy"
          aria-label={copyLabel}
          title={copyLabel}
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </button>
        {canRun && (
          <button type="button" onClick={onRun} disabled={running} className="dd-code-run">
            {running ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Play data-fill="" aria-hidden="true" />
            )}
            {text('Executar', 'Run')}
          </button>
        )}
      </div>

      <pre
        id={codeId}
        ref={codeRef}
        tabIndex={onExpand ? -1 : undefined}
        className={cn('dd-code-body', collapsed && 'overflow-y-hidden')}
        data-collapsed={collapsed || undefined}
      >
        {lines >= NUMBERED_FROM_LINES && (
          <span className="dd-code-numbers" aria-hidden="true">
            {Array.from({ length: lines }, (_, index) => index + 1).join('\n')}
          </span>
        )}
        <code className={cn('hljs', `language-${language}`)}>{children}</code>
      </pre>

      {collapsed && (
        <div className="dd-code-more">
          <button
            type="button"
            aria-controls={codeId}
            aria-expanded={false}
            onClick={(event) => {
              onExpand?.(event);
              if (event.detail === 0) codeRef.current?.focus({ preventScroll: true });
            }}
            className="dd-markdown-disclosure"
          >
            {text('Ver código completo', 'View full code')}
          </button>
        </div>
      )}

      <CodeOutput output={output} error={error} />
    </div>
  );
}

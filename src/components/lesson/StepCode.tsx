'use client';

import { useMemo, type ReactNode } from 'react';
import hljs from 'highlight.js/lib/core';
import go from 'highlight.js/lib/languages/go';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import typescript from 'highlight.js/lib/languages/typescript';
import { NUMBERED_FROM_LINES } from '@/components/CodeBlockFrame';
import { useLessonStage } from './lesson-stage';

Object.entries({ go, java, javascript, python, rust, typescript }).forEach(([name, grammar]) =>
  hljs.registerLanguage(name, grammar)
);

/** Lesson language id → highlighter name and the name people read. */
const LANGUAGES: Record<string, readonly [string, string]> = {
  JS: ['javascript', 'JavaScript'],
  TS: ['typescript', 'TypeScript'],
  PYTHON: ['python', 'Python'],
  RUST: ['rust', 'Rust'],
  GO: ['go', 'Go'],
  JAVA: ['java', 'Java'],
};

export const languageName = (language: string) =>
  LANGUAGES[language.toUpperCase()]?.[1] ?? language;

/** Coloured code. Falls back to plain text for a language without a grammar. */
export function Highlighted({ code }: { code: string }) {
  const name = LANGUAGES[useLessonStage().language.toUpperCase()]?.[0];
  const html = useMemo(
    () => (name ? hljs.highlight(code, { language: name, ignoreIllegals: true }).value : null),
    [code, name]
  );
  // highlight.js escapes the source before it adds its own spans.
  return html === null ? <>{code}</> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Same block as the code of a post, without the buttons a question does not need. */
export function StepCode({ code, children }: { code?: string; children?: ReactNode }) {
  const { language } = useLessonStage();
  const lines = code?.replace(/\n+$/, '').split('\n').length ?? 0;
  return (
    <div className="dd-code" data-lesson-code="">
      <div className="dd-code-head">
        <span className="dd-code-language">{languageName(language)}</span>
      </div>
      <pre className="dd-code-body">
        {lines >= NUMBERED_FROM_LINES && (
          <span className="dd-code-numbers" aria-hidden="true">
            {Array.from({ length: lines }, (_, index) => index + 1).join('\n')}
          </span>
        )}
        <code className="hljs">
          {children ?? <Highlighted code={(code ?? '').replace(/\n+$/, '')} />}
        </code>
      </pre>
    </div>
  );
}

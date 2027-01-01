import type { ReactNode } from 'react';
import styles from './LessonStep.module.css';

/** Inline `code`, **bold** and ____ blanks. */
function inline(line: string): ReactNode[] {
  return line
    .split(/(`[^`]+`|\*\*[^*]+\*\*|__+)/g)
    .filter(Boolean)
    .map((token, index) => {
      if (/^__+$/.test(token)) return <span key={index} className={styles.blank} />;
      if (/^`[^`]+`$/.test(token)) return <code key={index}>{token.slice(1, -1)}</code>;
      if (/^\*\*[^*]+\*\*$/.test(token)) return <strong key={index}>{token.slice(2, -2)}</strong>;
      return token;
    });
}

/** Lesson copy: paragraphs, headings and bullet lists, one per line. */
export function LessonText({ text }: { text: string }) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return (
    <div className={styles.text}>
      {lines.map((line, index) => {
        if (/^#{1,4}\s+/.test(line) && lines.length > 1)
          return <h3 key={index}>{inline(line.replace(/^#{1,4}\s+/, ''))}</h3>;
        if (/^[-*•]\s+/.test(line))
          return (
            <p key={index} data-bullet="">
              {inline(line.replace(/^[-*•]\s+/, ''))}
            </p>
          );
        return <p key={index}>{inline(line.replace(/^#{1,4}\s+/, ''))}</p>;
      })}
    </div>
  );
}

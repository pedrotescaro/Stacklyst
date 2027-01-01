'use client';

import Link from 'next/link';
import { Bot } from '@/components/home/Bot';
import styles from '@/components/lesson/LessonSummary.module.css';
import { useLocalizedText } from '@/i18n/useLocalizedText';

const LOCKED_PREFIX = 'Conclua primeiro: ';

export function LessonLockedNotice({ message, returnTo }: { message: string; returnTo: string }) {
  const { text, isEnglish } = useLocalizedText();
  const localizedMessage =
    isEnglish && message.startsWith(LOCKED_PREFIX)
      ? `Complete first: ${message.slice(LOCKED_PREFIX.length)}`
      : message;

  return (
    <main className="grid min-h-dvh place-items-center bg-dd-bg p-6 text-dd-text">
      <section className={styles.summary}>
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.slump}>
            <Bot mood="prompt" />
          </div>
        </div>
        <h1>{text('Falta um passo antes', 'One step comes first')}</h1>
        <p className={styles.description}>{localizedMessage}</p>
        <Link href={returnTo} className={styles.finish}>
          {text('Voltar à trilha', 'Back to the trail')}
        </Link>
      </section>
    </main>
  );
}

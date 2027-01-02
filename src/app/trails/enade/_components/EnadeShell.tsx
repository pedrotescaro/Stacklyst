import type { ReactNode } from 'react';
import type { BotMood } from '@/components/home/Bot';
import { EnadeStage, RiseTitle, type StageTone } from './EnadeStage';
import styles from './EnadeShell.module.css';

/**
 * Page header and content column of a hub page. The navigation around it is the
 * persistent `EnadeFrame`, mounted once by the ENADE layout.
 */
export function EnadeShell({
  title,
  description,
  actions,
  tone,
  mood,
  letters,
  plain = false,
  children,
}: {
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  tone?: StageTone;
  mood?: BotMood;
  letters?: boolean;
  /** Only the text, for pages whose subject is the content right below. */
  plain?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      {title && (
        <header className={styles.header} data-plain={plain}>
          {plain ? (
            <>
              <h1>{title}</h1>
              {description && <div className={styles.description}>{description}</div>}
              {actions && <div className={styles.actions}>{actions}</div>}
            </>
          ) : (
            <EnadeStage tone={tone} mood={mood} letters={letters}>
              <RiseTitle>{title}</RiseTitle>
              {description && <div className={styles.description}>{description}</div>}
              {actions && <div className={styles.actions}>{actions}</div>}
            </EnadeStage>
          )}
        </header>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  );
}

import type { ReactNode } from 'react';
import type { BotMood } from '@/components/home/Bot';
import { PlatformBackLink } from '@/components/PlatformBackLink';
import { EnadeStage, RiseTitle, type StageTone } from '@/app/trails/enade/_components/EnadeStage';
import styles from './PageStage.module.css';

/**
 * Opening of a signed-in page: a way back, one flat colour, one title and the robot with a sign.
 * Links and buttons passed as `actions` take the colours of the stage.
 */
export function PageStage({
  title,
  lead,
  tone,
  mood,
  sign,
  signKey,
  back,
  actions,
  compact = false,
  children,
}: {
  title: string;
  lead?: ReactNode;
  tone?: StageTone;
  mood?: BotMood;
  sign?: ReactNode;
  /** The sign turns over when this changes. */
  signKey?: string;
  back?: ReactNode;
  actions?: ReactNode;
  /** For titles written by people, which can be long. */
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={styles.header} data-compact={compact || undefined}>
      {back ?? <PlatformBackLink className={stageBackClass} />}
      <EnadeStage
        tone={tone}
        mood={mood}
        sign={
          sign && (
            <div key={signKey} className={styles.sign}>
              {sign}
            </div>
          )
        }
      >
        <RiseTitle>{title}</RiseTitle>
        {lead && <div className={styles.lead}>{lead}</div>}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </EnadeStage>
    </header>
  );
}

export const stageBackClass = styles.back;

/** One big fact and what it means, for the robot's sign. */
export function SignFact({ value, children }: { value: string; children: ReactNode }) {
  return (
    <p className={styles.fact}>
      <strong>{value}</strong> <span>{children}</span>
    </p>
  );
}

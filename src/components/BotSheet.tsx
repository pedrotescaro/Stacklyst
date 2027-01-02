'use client';

import { useId, type ReactNode } from 'react';
import { Bot, type BotMood } from '@/components/home/Bot';
import { PlatformDialog } from '@/components/PlatformDialog';
import styles from './BotSheet.module.css';

interface BotSheetProps {
  title: string;
  mood?: BotMood;
  onClose: () => void;
  children: ReactNode;
}

/** A question from the robot. Wrap it in AnimatePresence to also animate the way out. */
export function BotSheet({ title, mood = 'idle', onClose, children }: BotSheetProps) {
  const titleId = useId();
  return (
    <PlatformDialog titleId={titleId} onClose={onClose} className={styles.sheet}>
      <div className={styles.bot}>
        <Bot mood={mood} />
      </div>
      <div className={styles.card}>
        <h2 id={titleId} data-dialog-initial-focus tabIndex={-1}>
          {title}
        </h2>
        {children}
      </div>
    </PlatformDialog>
  );
}

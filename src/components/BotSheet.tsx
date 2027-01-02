'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bot, type BotMood } from '@/components/home/Bot';
import styles from './BotSheet.module.css';

const FOCUSABLE = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled)';

interface BotSheetProps {
  title: string;
  mood?: BotMood;
  /** Escape and a click outside. */
  onClose: () => void;
  children: ReactNode;
}

/** A question from the robot. Wrap it in AnimatePresence to also animate the way out. */
export function BotSheet({ title, mood = 'idle', onClose, children }: BotSheetProps) {
  const titleId = useId();
  const reduced = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    // On the question, not on an answer: it may open while the person is typing.
    heading.current?.focus();
    // An answer may have moved the page: give the focus back without scrolling to it.
    return () => before?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className={styles.dialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
        if (event.key !== 'Tab') return;
        const items = [...(card.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
        const edge = event.shiftKey ? items[0] : items.at(-1);
        const start = event.shiftKey && document.activeElement === heading.current;
        if (document.activeElement !== edge && !start) return;
        event.preventDefault();
        (event.shiftKey ? items.at(-1) : items[0])?.focus();
      }}
    >
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
      />
      <motion.div
        className={styles.sheet}
        initial={{ opacity: 0, y: reduced ? 0 : 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : 20, transition: { duration: 0.14 } }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <div className={styles.bot}>
          <Bot mood={mood} />
        </div>
        <div className={styles.card} ref={card}>
          <h2 id={titleId} ref={heading} tabIndex={-1}>
            {title}
          </h2>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

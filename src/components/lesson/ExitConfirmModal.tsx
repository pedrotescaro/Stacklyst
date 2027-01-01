'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './LessonSummary.module.css';

interface ExitConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ExitConfirmModal({ isOpen, onConfirm, onCancel }: ExitConfirmModalProps) {
  return <AnimatePresence>{isOpen && <Sheet {...{ onConfirm, onCancel }} />}</AnimatePresence>;
}

function Sheet({ onConfirm, onCancel }: Omit<ExitConfirmModalProps, 'isOpen'>) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const stay = useRef<HTMLButtonElement>(null);
  const leave = useRef<HTMLButtonElement>(null);

  // Focus starts on the safe choice and goes back to where it was.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    stay.current?.focus();
    return () => before?.focus();
  }, []);

  return (
    <div
      className={styles.dialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-exit-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
        if (event.key !== 'Tab') return;
        event.preventDefault();
        (document.activeElement === stay.current ? leave : stay).current?.focus();
      }}
    >
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onCancel}
      />
      <motion.div
        className={styles.sheet}
        initial={{ opacity: 0, y: reduced ? 0 : 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : 20, transition: { duration: 0.14 } }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <div className={styles.sheetBot}>
          <Bot mood="oops" />
        </div>
        <div className={styles.sheetCard}>
          <h2 id="lesson-exit-title">{text('Sair da lição?', 'Leave the lesson?')}</h2>
          <p className={styles.description}>
            {text(
              'As etapas que você já acertou ficam salvas.',
              'The steps you already got right stay saved.'
            )}
          </p>
          <button ref={stay} type="button" onClick={onCancel} className={styles.finish}>
            {text('Continuar aprendendo', 'Keep learning')}
          </button>
          <button ref={leave} type="button" onClick={onConfirm} className={styles.secondary}>
            {text('Sair para a trilha', 'Exit to the trail')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

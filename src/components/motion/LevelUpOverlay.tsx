'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Bot } from '@/components/home/Bot';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import { useLocalizedText } from '@/i18n/useLocalizedText';

interface LevelUpOverlayProps {
  visible: boolean;
  level: number;
  title?: string;
  onDone?: () => void;
}

const titles = [
  [30, 'Visionário', 'Visionary'],
  [25, 'Arquiteto', 'Architect'],
  [20, 'Lenda', 'Legend'],
  [15, 'Mestre', 'Master'],
  [10, 'Especialista', 'Expert'],
  [8, 'Veterano', 'Veteran'],
  [5, 'Desenvolvedor', 'Developer'],
  [3, 'Praticante', 'Practitioner'],
  [2, 'Aprendiz', 'Apprentice'],
  [1, 'Iniciante', 'Beginner'],
] as const;

export function LevelUpOverlay({ visible, level, title, onDone }: LevelUpOverlayProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const [, pt, en] = titles.find(([minimum]) => level >= minimum) ?? titles[titles.length - 1];
  useEffect(() => {
    if (!visible || !onDone) return;
    const timer = window.setTimeout(onDone, 3400);
    return () => window.clearTimeout(timer);
  }, [level, visible, onDone]);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={level}
          role="status"
          className="fixed inset-x-0 top-[calc(5rem+env(safe-area-inset-top))] z-[200] pointer-events-none flex justify-center px-4"
          initial={reduced ? false : { y: -14, opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduced ? 0 : -8 }}
          transition={{ duration: reduced ? 0 : 0.26, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 rounded-[28px] border border-dd-border bg-dd-surface px-6 py-4 text-dd-text">
            <motion.div
              aria-hidden
              className="w-20 shrink-0"
              initial={false}
              animate={reduced ? {} : { y: [0, -10, 1, 0], rotate: [0, -8, 3, 0] }}
              transition={{ duration: 0.58, ease: 'easeOut' }}
            >
              <Bot mood="happy" />
            </motion.div>
            <div>
              <p className="text-xl font-extrabold tracking-tight">
                {text('Nível ' + level + ' desbloqueado!', 'Level ' + level + ' unlocked!')}
              </p>
              <p className="text-[15px]">
                {text(
                  'Você agora é um ',
                  /^[aeiou]/i.test(title || en) ? 'You’re now an ' : 'You’re now a '
                )}
                <strong>{title || text(pt, en)}</strong>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

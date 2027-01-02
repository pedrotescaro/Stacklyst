'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface NewPostsPillProps {
  count: number;
  onClick: () => void;
  visible: boolean;
  loading?: boolean;
}

export function NewPostsPill({ count, onClick, visible, loading = false }: NewPostsPillProps) {
  const reduced = useReducedMotion();
  const { text } = useLocalizedText();
  return (
    <AnimatePresence>
      {visible && count > 0 && (
        <motion.button
          type="button"
          onClick={onClick}
          disabled={loading}
          aria-live="polite"
          initial={reduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 z-40
                     bg-dd-accent text-[#07142E] min-h-11 text-sm font-bold
                     px-4 py-2 rounded-full  dd-focus-ring cursor-pointer
                     disabled:cursor-wait disabled:opacity-85"
        >
          <span className="flex items-center gap-2">
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'motion-safe:animate-spin' : ''}`} />
            {loading
              ? text('Atualizando feed...', 'Refreshing feed...')
              : text(
                  `Ver ${count} ${count === 1 ? 'novo post' : 'novos posts'}`,
                  `View ${count} ${count === 1 ? 'new post' : 'new posts'}`
                )}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

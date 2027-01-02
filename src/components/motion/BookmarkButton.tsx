'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { usePostActionFeedback, postActionClassName } from '@/components/PostActionsBar';

interface BookmarkButtonProps {
  isSaved: boolean;
  onToggle: () => void;
  className?: string;
  onViewAll?: () => void;
  appearance?: 'default' | 'post';
  disabled?: boolean;
}

export function BookmarkButton({
  isSaved,
  onToggle,
  className,
  onViewAll,
  appearance = 'default',
  disabled = false,
}: BookmarkButtonProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const actionRef = usePostActionFeedback(appearance === 'post' && isSaved);
  const [showToast, setShowToast] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const updateSoundState = () => {
      setSoundEnabled(localStorage.getItem('stacklyst-sound') !== 'false');
    };

    updateSoundState();

    window.addEventListener('storage', updateSoundState);
    window.addEventListener('stacklyst-sound-changed', updateSoundState);

    return () => {
      window.removeEventListener('storage', updateSoundState);
      window.removeEventListener('stacklyst-sound-changed', updateSoundState);
    };
  }, []);

  const { playSound } = useSoundEffects(soundEnabled);

  const handleClick = () => {
    if (disabled) return;
    const willSave = !isSaved;
    onToggle();
    if (willSave) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
      playSound('bookmark');
    }
  };

  return (
    <div className="relative">
      <motion.button
        ref={actionRef}
        type="button"
        onClick={handleClick}
        disabled={disabled}
        aria-pressed={isSaved}
        className={cn(
          appearance === 'post'
            ? postActionClassName
            : 'dd-touch dd-focus-ring w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0',
          isSaved
            ? 'text-dd-accent hover:bg-dd-accent/10'
            : 'text-dd-muted hover:text-dd-accent hover:bg-dd-accent/10',
          className
        )}
        whileTap={
          reduced ? undefined : appearance === 'post' ? { scale: 0.97 } : { scale: [1, 1.2, 1] }
        }
        transition={{ duration: reduced ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
        title={
          isSaved ? text('Remover dos salvos', 'Remove from bookmarks') : text('Salvar', 'Save')
        }
      >
        <Bookmark className={cn('w-[18px] h-[18px]', isSaved && 'fill-current')} />
      </motion.button>

      <AnimatePresence>
        {showToast && isSaved && !disabled && (
          <motion.div
            key="bookmark-toast"
            transition={{ duration: reduced ? 0 : 0.16 }}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-dd-surface border border-dd-border rounded-lg px-3 py-1.5 z-50"
          >
            <p className="text-[13px] font-bold text-dd-text">
              {text('Post salvo', 'Post saved')}
              {onViewAll && (
                <button
                  type="button"
                  onClick={onViewAll}
                  className="ml-2 text-dd-accent hover:underline"
                >
                  {text('Ver todos', 'View all')}
                </button>
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

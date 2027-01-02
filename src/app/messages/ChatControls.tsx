'use client';

import type { RefObject } from 'react';
import { X } from 'lucide-react';
import { AnchoredPopover } from '@/components/composer/AnchoredPopover';
import { EMOJI_CATEGORIES } from '@/lib/post-composer';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { cn } from '@/lib/cn';
import styles from './Messages.module.css';

export function EmojiGrid({
  title,
  anchorRef,
  panelRef,
  onClose,
  onSelect,
}: {
  title: string;
  anchorRef: RefObject<HTMLButtonElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onSelect: (emoji: string) => void;
}) {
  const { text } = useLocalizedText();
  return (
    <AnchoredPopover
      anchorRef={anchorRef}
      popoverRef={panelRef}
      label={title}
      width={312}
      maxHeight={340}
      className={cn(styles.popover, styles.emojiGrid)}
      onClose={onClose}
    >
      <div className="flex items-center justify-between pl-2">
        <strong>{title}</strong>
        <button
          type="button"
          className={styles.tool}
          aria-label={text('Fechar', 'Close')}
          onClick={() => {
            onClose();
            anchorRef.current?.focus();
          }}
        >
          <X size={18} />
        </button>
      </div>
      {EMOJI_CATEGORIES.map((category, i) => (
        <div key={category.name}>
          <p className="text-[13px] font-semibold text-dd-muted px-2 pt-1">
            {text(category.name, category.nameEn)}
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(44px,1fr))]">
            {category.emojis.map((emoji, j) => (
              <button
                type="button"
                autoFocus={!i && !j}
                key={emoji}
                onClick={() => onSelect(emoji)}
                className={styles.tool}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      ))}
    </AnchoredPopover>
  );
}

export function ChatSkeleton({
  label,
  conversation = false,
}: {
  label: string;
  conversation?: boolean;
}) {
  return (
    <div
      className={conversation ? styles.historySkeleton : styles.listSkeleton}
      role="status"
      aria-label={label}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} aria-hidden="true" />
      ))}
    </div>
  );
}

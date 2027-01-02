'use client';

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import styles from './PlatformDialog.module.css';

interface PlatformDialogProps {
  titleId: string;
  descriptionId?: string;
  busy?: boolean;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
  longForm?: boolean;
  className?: string;
}

const controls = 'button, a[href], input, textarea, select, [contenteditable="true"], [tabindex]';

/** The native modal makes the background inert, even for programmatic focus. */
export function PlatformDialog({
  titleId,
  descriptionId,
  busy,
  onClose,
  returnFocusRef,
  children,
  longForm,
  className,
}: PlatformDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const previous = document.activeElement;
    const trigger = returnFocusRef?.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (node.showModal) node.showModal();
    else node.open = true;
    (node.querySelector<HTMLElement>('[data-dialog-initial-focus]') ?? node).focus();
    return () => {
      node.close?.();
      document.body.style.overflow = overflow;
      const target = trigger?.isConnected ? trigger : previous;
      if (target instanceof HTMLElement) target.focus({ preventScroll: true });
    };
  }, [returnFocusRef]);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <div>
      <motion.dialog
        ref={dialog}
        className={styles.overlay}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        aria-busy={busy || undefined}
        onCancel={(event) => {
          event.preventDefault();
          if (!busy) onClose();
        }}
        onClick={(event) => {
          event.stopPropagation();
          if (event.target === event.currentTarget && !busy) onClose();
        }}
        onKeyDown={(event) => {
          if (event.defaultPrevented) return;
          if (event.key === 'Escape') {
            event.stopPropagation();
            event.preventDefault();
            if (!busy) onClose();
            return;
          }
          if (event.key !== 'Tab') return;
          const node = event.currentTarget;
          const items = Array.from(node.querySelectorAll<HTMLElement>(controls)).filter(
            (el) =>
              el.tabIndex >= 0 &&
              !el.matches(':disabled, [type="hidden"]') &&
              !el.closest('[hidden], [inert]') &&
              (typeof el.checkVisibility !== 'function' ||
                el.checkVisibility({ visibilityProperty: true }))
          );
          const first = items[0],
            last = items.at(-1);
          const active = document.activeElement;
          const start = !(active instanceof HTMLElement) || !items.includes(active);
          if (
            !first ||
            active === node ||
            (event.shiftKey ? active === first || start : active === last)
          ) {
            event.preventDefault();
            ((event.shiftKey ? last : first) ?? node).focus();
          }
        }}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.2, ease }}
      >
        <motion.div
          className={cn(styles.panel, className)}
          data-long-form={longForm || undefined}
          initial={reduced ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduced ? 0 : 10, opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.24, ease }}
        >
          {children}
        </motion.div>
      </motion.dialog>
    </div>,
    document.body
  );
}

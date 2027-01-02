'use client';

import {
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ClipboardEventHandler,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { platformButtonClass } from '../PlatformButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface ComposeModalProps {
  open: boolean;
  onClose: () => void;
  hasDraft: boolean;
  onDiscard?: () => void;
  onSaveDraft?: () => boolean;
  children: ReactNode;
  headerExtra?: ReactNode;
  mobileTitle?: string;
  composerLayout?: boolean;
  busy?: boolean;
  onPasteCapture?: ClipboardEventHandler<HTMLDivElement>;
  /** Accessible name for the dialog. */
  label?: string;
  /** On desktop, grow with the content instead of using a fixed height. */
  fitContent?: boolean;
}

export function ComposeModal({
  open,
  onClose,
  hasDraft,
  onDiscard,
  onSaveDraft,
  children,
  headerExtra,
  mobileTitle,
  composerLayout = false,
  busy = false,
  onPasteCapture,
  label,
  fitContent = false,
}: ComposeModalProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] as const };
  const enter = { opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.985 };
  const [discardWarning, setDiscardWarning] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const viewport = window.visualViewport;
    const container = dialogRef.current;
    if (!open || !viewport || !container) return;

    const updateViewport = () => {
      if (window.innerWidth < 768) {
        container.style.top = `${viewport.offsetTop}px`;
        container.style.height = `${viewport.height}px`;
        container.style.width = `${viewport.width}px`;
        container.style.left = `${viewport.offsetLeft}px`;
        container.style.bottom = 'auto';
      } else {
        container.style.removeProperty('top');
        container.style.removeProperty('height');
        container.style.removeProperty('bottom');
        container.style.removeProperty('width');
        container.style.removeProperty('left');
      }
    };
    updateViewport();
    viewport.addEventListener('resize', updateViewport);
    viewport.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);
    return () => {
      viewport.removeEventListener('resize', updateViewport);
      viewport.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      container.style.removeProperty('top');
      container.style.removeProperty('height');
      container.style.removeProperty('bottom');
      container.style.removeProperty('width');
      container.style.removeProperty('left');
    };
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== 'Tab' || !dialogRef.current) return;
      const elements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([type="file"]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (element) =>
          !element.closest('[inert]') &&
          element.getAttribute('aria-hidden') !== 'true' &&
          element.getClientRects().length > 0
      );
      if (!elements.length) return;
      if (event.shiftKey && document.activeElement === elements[0]) {
        event.preventDefault();
        elements[elements.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === elements[elements.length - 1]) {
        event.preventDefault();
        elements[0].focus();
      }
    };
    window.addEventListener('keydown', trapFocus);
    return () => {
      window.removeEventListener('keydown', trapFocus);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, mounted]);

  const handleClose = useCallback(() => {
    if (busy) return;
    if (hasDraft) {
      setDiscardWarning(true);
      return;
    }
    setDiscardWarning(false);
    onClose();
  }, [busy, hasDraft, onClose]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (discardWarning) setDiscardWarning(false);
        else handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, discardWarning, handleClose]);

  useEffect(() => {
    if (!discardWarning) return;
    const closeButton = closeRef.current;
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLButtonElement>('[role=alertdialog] button')?.focus();
    return () => {
      if (previous && previous !== document.body && previous.isConnected) previous.focus();
      else closeButton?.focus();
    };
  }, [discardWarning]);
  const handleDiscard = () => {
    setDiscardWarning(false);
    onDiscard?.();
    onClose();
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
          className={cn(
            'fixed inset-0 z-[200] flex justify-center',
            composerLayout
              ? 'items-stretch md:items-center md:p-6'
              : 'items-end sm:items-center sm:p-4'
          )}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="fixed inset-0 bg-black/65"
            onClick={handleClose}
          />
          <motion.div
            inert={discardWarning}
            role="dialog"
            aria-modal="true"
            aria-label={label ?? text('Criar nova publicação', 'Create new post')}
            initial={reduced ? false : enter}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={enter}
            transition={transition}
            className={cn(
              'relative z-10 w-full min-w-0 font-sans',
              composerLayout
                ? cn(
                    'post-composer-dialog flex h-full max-h-full flex-col overflow-hidden bg-dd-bg md:max-w-2xl md:rounded-[28px]',
                    fitContent ? 'md:h-auto md:max-h-[min(680px,90dvh)]' : 'md:h-[min(680px,90dvh)]'
                  )
                : 'max-h-[calc(100%-1rem)] max-w-xl space-y-4 overflow-y-auto overscroll-contain rounded-t-2xl border border-dd-border bg-dd-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:rounded-2xl sm:pb-4'
            )}
            onClick={(e) => e.stopPropagation()}
            onPasteCapture={discardWarning ? undefined : onPasteCapture}
          >
            <div
              className={cn(
                'flex shrink-0 items-center justify-between gap-3',
                composerLayout
                  ? 'px-3 pb-3 pt-[max(.75rem,env(safe-area-inset-top))] md:px-5 md:pt-4'
                  : 'pb-1'
              )}
            >
              <button
                ref={closeRef}
                onClick={handleClose}
                type="button"
                aria-label={text('Fechar rascunho', 'Close draft')}
                disabled={busy}
                className="dd-focus-ring dd-touch flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-dd-text hover:bg-dd-surface/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {mobileTitle && (
                <h2
                  className={cn(
                    'flex-1 text-lg font-extrabold tracking-[-.03em] text-dd-text',
                    composerLayout ? 'text-center md:text-left' : 'text-center md:sr-only'
                  )}
                >
                  {mobileTitle}
                </h2>
              )}
              {headerExtra}
              {mobileTitle && !headerExtra && (
                <span aria-hidden="true" className="w-11 shrink-0 md:hidden" />
              )}
            </div>

            {children}
          </motion.div>

          <AnimatePresence>
            {discardWarning && (
              <motion.div
                role="alertdialog"
                aria-modal="true"
                aria-label={text('Descartar rascunho?', 'Discard draft?')}
                initial={reduced ? false : enter}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={enter}
                transition={transition}
                className="absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-2xl rounded-t-3xl border border-dd-border bg-dd-surface px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
              >
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-dd-border" />
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-dd-text">
                      {text('Descartar rascunho?', 'Discard draft?')}
                    </p>
                    <p className="text-[15px] text-dd-muted">
                      {onSaveDraft
                        ? text(
                            'Salve neste navegador para continuar depois ou descarte o texto.',
                            'Save it in this browser to continue later, or discard the text.'
                          )
                        : text(
                            'Seu texto permanece aberto até você decidir descartá-lo.',
                            'Your text stays open until you decide to discard it.'
                          )}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {onSaveDraft && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!onSaveDraft()) {
                            setSaveError(true);
                            return;
                          }
                          setSaveError(false);
                          setDiscardWarning(false);
                          onClose();
                        }}
                        className={platformButtonClass()}
                      >
                        {text('Salvar rascunho', 'Save draft')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDiscardWarning(false)}
                      className={platformButtonClass('neutral')}
                    >
                      {text('Continuar', 'Continue')}
                    </button>
                    <button
                      type="button"
                      onClick={handleDiscard}
                      className={platformButtonClass('danger')}
                    >
                      {text('Descartar', 'Discard')}
                    </button>
                  </div>
                  {saveError && (
                    <p role="alert" className="text-[15px] text-red-400">
                      {text(
                        'Não foi possível salvar neste navegador. Continue editando ou descarte o texto.',
                        'Could not save in this browser. Keep editing or discard the text.'
                      )}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Tool({
  label,
  active,
  onClick,
  children,
  className,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn('composer-tool', active && 'is-active', className)}
    >
      {children}
      <span className="composer-tool-label">{label}</span>
    </button>
  );
}

export function useComposerPanel(panel: string | null, close: () => void) {
  const popover = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (panel && popover.current)
      popover.current.querySelector('button')?.focus({ preventScroll: true });
  }, [panel]);
  const dismiss = () => {
    close();
    toolbar.current
      ?.querySelector<HTMLButtonElement>(
        panel === 'audience' ? '.composer-audience' : '.composer-more'
      )
      ?.focus({ preventScroll: true });
  };
  return {
    popover,
    toolbar,
    dismiss,
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'Escape' || !popover.current || event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      dismiss();
    },
  };
}

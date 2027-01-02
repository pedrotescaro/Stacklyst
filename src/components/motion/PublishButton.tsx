'use client';

import { PlatformButton } from '../PlatformButton';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { cn } from '@/lib/cn';
import { XPFloatToast } from './XPFloatToast';

type PublishState = 'idle' | 'submitting' | 'success';

interface PublishButtonProps {
  disabled?: boolean;
  state: PublishState;
  xpReward?: number;
  className?: string;
  label?: string;
  form?: string;
}

export function PublishButton({
  disabled,
  state,
  xpReward = 15,
  className,
  label,
  form,
}: PublishButtonProps) {
  const { text } = useLocalizedText();
  const labels = {
    idle: text('Postar', 'Post'),
    submitting: text('Postando...', 'Posting...'),
    success: text('Postado ✓', 'Posted ✓'),
  };
  const isEmpty = disabled && state === 'idle';

  return (
    <div className="relative">
      <XPFloatToast amount={xpReward} visible={state === 'success'} />
      <PlatformButton
        type="submit"
        form={form}
        disabled={disabled || state !== 'idle'}
        className={cn(
          isEmpty && 'opacity-50 cursor-not-allowed pointer-events-none',
          state === 'submitting' && 'opacity-80 cursor-wait',
          className
        )}
      >
        <span>{label ?? labels[state]}</span>
      </PlatformButton>
    </div>
  );
}

export type { PublishState };

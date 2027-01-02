'use client';

import { useLocalizedText } from '@/i18n/useLocalizedText';

interface TypingIndicatorProps {
  username?: string;
}

export function TypingIndicator({ username }: TypingIndicatorProps) {
  const { text } = useLocalizedText();
  return (
    <div role="status" className="flex items-center gap-2 px-4 py-2">
      <div className="flex items-center gap-[3px]">
        <span className="dd-typing-dot" />
        <span className="dd-typing-dot" />
        <span className="dd-typing-dot" />
      </div>
      {username && (
        <span className="text-[13px] text-dd-muted font-medium">
          {username} {text('está digitando…', 'is typing…')}
        </span>
      )}
    </div>
  );
}

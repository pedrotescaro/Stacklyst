'use client';

import Link from 'next/link';
import { Bot } from './home/Bot';
import { PlatformButton, platformButtonClass } from './PlatformButton';
import { useLocalizedText } from '@/i18n/useLocalizedText';

type Action = { href: string; label: string };

export function RecoveryScreen({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: Action | (() => void);
  secondary?: Action;
}) {
  const { text } = useLocalizedText();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-dd-bg px-5 py-12 text-center text-dd-text">
      <div className="w-32" aria-hidden>
        <Bot mood="oops" />
      </div>
      <div className="max-w-md">
        <h1 className="text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-pretty text-base leading-relaxed text-dd-muted">{description}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {typeof primary === 'function' ? (
          <PlatformButton onClick={primary}>{text('Tentar novamente', 'Try again')}</PlatformButton>
        ) : (
          <Link className={platformButtonClass()} href={primary.href}>
            {primary.label}
          </Link>
        )}
        <Link className={platformButtonClass('neutral')} href={secondary?.href ?? '/'}>
          {secondary?.label ?? text('Voltar ao início', 'Back home')}
        </Link>
      </div>
    </main>
  );
}

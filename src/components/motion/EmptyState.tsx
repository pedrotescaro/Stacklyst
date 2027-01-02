'use client';

import { useState, type ReactNode } from 'react';
import { Bot } from '@/components/home/Bot';
import { PlatformButton } from '@/components/PlatformButton';
import styles from './EmptyState.module.css';
import { cn } from '@/lib/cn';
import { useLocalizedText } from '@/i18n/useLocalizedText';

type EmptyStateType =
  | 'feed'
  | 'search'
  | 'notifications'
  | 'dm'
  | 'bookmarks'
  | 'bookmark-search'
  | 'profile-posts'
  | 'generic';

interface EmptyStateProps {
  type: EmptyStateType;
  searchTerm?: string;
  className?: string;
  action?: ReactNode;
}

const STATES: Record<EmptyStateType, { title: [string, string]; desc: [string, string] }> = {
  feed: {
    title: ['Nenhum post ainda.', 'No posts yet.'],
    desc: ['Seja o primeiro a quebrar o silêncio.', 'Be the first to break the silence.'],
  },
  search: {
    title: ["Nenhum resultado para '{term}'.", "No results for '{term}'."],
    desc: [
      'Você pode ser o primeiro a falar sobre isso.',
      'You can be the first to talk about it.',
    ],
  },
  notifications: {
    title: ['Tudo lido.', 'All caught up.'],
    desc: [
      'Hora de fazer algo que valha uma notificação.',
      'Time to do something notification-worthy.',
    ],
  },
  dm: {
    title: ['Nenhuma mensagem ainda.', 'No messages yet.'],
    desc: ["Manda um 'Hello, World!'", "Send a 'Hello, World!'"],
  },
  bookmarks: {
    title: ['Guarde boas descobertas', 'Keep your discoveries'],
    desc: [
      'Use o marcador em um post ou resposta para encontrar o conteúdo aqui depois.',
      'Bookmark a post or reply to find it here later.',
    ],
  },
  'bookmark-search': {
    title: ['Nenhum item encontrado', 'No bookmarks found'],
    desc: [
      'Tente outra busca ou veja todos os seus itens salvos.',
      'Try another search or view all your bookmarks.',
    ],
  },
  'profile-posts': {
    title: ['Nenhuma postagem ainda.', 'No posts yet.'],
    desc: ['Quando postar algo, vai aparecer aqui.', 'Your posts will appear here.'],
  },
  generic: {
    title: ['Nada por aqui.', 'Nothing here yet.'],
    desc: ['Volte mais tarde.', 'Check back later.'],
  },
};

export function StateMessage({
  title,
  description,
  action,
  className,
  error = false,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
  error?: boolean;
}) {
  const [engaged, setEngaged] = useState(false);
  return (
    <div className={cn(styles.state, className)} role={error ? 'alert' : 'status'}>
      <div className={styles.mascot}>
        <Bot mood={engaged ? 'happy' : error ? 'oops' : 'prompt'} />
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      {action && (
        <div
          className={styles.action}
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
        >
          {action}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ type, searchTerm, className, action }: EmptyStateProps) {
  const { text } = useLocalizedText();
  const state = STATES[type] ?? STATES.generic;
  return (
    <StateMessage
      title={text(...state.title).replace('{term}', () => searchTerm ?? '')}
      description={text(...state.desc)}
      action={action}
      className={className}
    />
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title: string;
  description: string;
  onRetry: () => void;
}) {
  const { text } = useLocalizedText();
  return (
    <StateMessage
      error
      title={title}
      description={description}
      action={
        <PlatformButton onClick={onRetry}>{text('Tentar novamente', 'Try again')}</PlatformButton>
      }
    />
  );
}

'use client';

import { useEffect } from 'react';
import { RecoveryScreen } from '@/components/RecoveryScreen';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface ErrorProps {
  error: unknown;
  reset: () => void;
  retry?: () => void;
}

function isConnectionError({ name, message }: Error) {
  return (
    /^(NetworkError|ChunkLoadError)$/i.test(name) ||
    /^(failed to fetch(?: dynamically imported module\b.*)?|load failed|network request failed|networkerror when attempting to fetch resource\.?|network error|fetch failed)$/i.test(
      message.trim()
    ) ||
    /\b(?:loading (?:css )?chunk \S+ failed|failed to load chunk|ERR_(?:INTERNET_DISCONNECTED|CONNECTION_RESET|NETWORK_CHANGED|NAME_NOT_RESOLVED))\b/i.test(
      message
    )
  );
}

export default function RouteError({ error, reset, retry }: ErrorProps) {
  const { text } = useLocalizedText();
  useEffect(() => {
    console.error('Route error:', error);
  }, [error]);
  if (error instanceof Error) {
    if (isConnectionError(error))
      return (
        <RecoveryScreen
          title={text('Problema de conexão', 'Connection problem')}
          description={text(
            'Verifique sua conexão e tente novamente.',
            'Check your connection and try again.'
          )}
          primary={retry ?? reset}
        />
      );
    if (
      /\b(?:session|unauthorized|auth|authentication|401|invalid_refresh_token|jwt|token expired|invalid token)\b/i.test(
        error.message
      )
    )
      return (
        <RecoveryScreen
          title={text('Sessão expirada', 'Session expired')}
          description={text('Faça login novamente para continuar.', 'Sign in again to continue.')}
          primary={{ href: '/login', label: text('Fazer login', 'Sign in') }}
        />
      );
  }
  return (
    <RecoveryScreen
      title={text('Algo deu errado', 'Something went wrong')}
      description={text(
        'Não foi possível abrir esta página agora.',
        'We couldn’t open this page right now.'
      )}
      primary={retry ?? reset}
    />
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Wifi, WifiOff } from 'lucide-react';

type ConnectionState = 'online' | 'offline' | 'degraded' | 'restored';

export default function ConnectionBanner() {
  const { text } = useLocalizedText();
  const [connectionState, setConnectionState] = useState<ConnectionState>('online');
  const wasOfflineRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    };

    const showRestored = () => {
      clearHideTimer();
      wasOfflineRef.current = false;
      setConnectionState('restored');
      hideTimerRef.current = window.setTimeout(() => setConnectionState('online'), 2500);
    };

    const handleOffline = () => {
      clearHideTimer();
      wasOfflineRef.current = true;
      setConnectionState('offline');
    };

    const handleOnline = () => {
      clearHideTimer();
      if (!wasOfflineRef.current) {
        setConnectionState('online');
        return;
      }
      showRestored();
    };

    const handleAppConnectionState = (event: Event) => {
      const state = (event as CustomEvent<{ state?: 'degraded' | 'restored' }>).detail?.state;
      if (!state) return;

      if (state === 'restored') {
        showRestored();
        return;
      }

      clearHideTimer();
      wasOfflineRef.current = true;
      setConnectionState('degraded');
    };

    if (!navigator.onLine) handleOffline();
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    window.addEventListener('stacklyst:connection-state', handleAppConnectionState);

    return () => {
      clearHideTimer();
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('stacklyst:connection-state', handleAppConnectionState);
    };
  }, []);

  if (connectionState === 'online') return null;

  const restored = connectionState === 'restored';
  const degraded = connectionState === 'degraded';

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-[calc(9.5rem+env(safe-area-inset-bottom))] left-1/2 z-[100] flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 rounded-3xl bg-dd-text px-5 py-3 text-[15px] font-medium text-dd-bg md:bottom-5"
    >
      {restored ? (
        <Wifi size={20} aria-hidden className="shrink-0" />
      ) : (
        <WifiOff size={20} aria-hidden className="shrink-0" />
      )}
      {restored
        ? text('Conexão restabelecida.', 'Connection restored.')
        : degraded
          ? text(
              'Conexão instável. Tentando reconectar…',
              'Unstable connection. Trying to reconnect…'
            )
          : text(
              'Sem conexão. Mostrando o que já foi carregado.',
              'You’re offline. Showing previously loaded content.'
            )}
    </div>
  );
}

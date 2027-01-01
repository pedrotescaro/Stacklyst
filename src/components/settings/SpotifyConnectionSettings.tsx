'use client';

import { useCallback, useEffect, useState } from 'react';
import { SpotifyLogo } from '@/components/icons/SpotifyLogo';

import {
  disconnectSpotify,
  fetchSpotifyConnection,
  notifySpotifyConnectionChanged,
  type SpotifyConnectionStatus,
} from '@/lib/client/spotify-connection';
import styles from './Settings.module.css';

const OUTCOMES: Record<string, { tone: 'ok' | 'error'; text: string }> = {
  connected: { tone: 'ok', text: 'Conta Spotify conectada.' },
  denied: { tone: 'error', text: 'Você cancelou a conexão no Spotify.' },
  invalid_state: {
    tone: 'error',
    text: 'O pedido de conexão expirou ou veio de outra sessão. Tente de novo.',
  },
  not_allowed: {
    tone: 'error',
    text: 'O Spotify ainda não liberou esta conta para o Stacklyst. Enquanto o app estiver em modo de desenvolvimento no Spotify, cada conta precisa ser adicionada pelo responsável do Stacklyst.',
  },
  not_configured: {
    tone: 'error',
    text: 'A conexão com o Spotify não está configurada no servidor.',
  },
  rate_limited: {
    tone: 'error',
    text: 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  },
  revoked: { tone: 'error', text: 'O acesso foi revogado no Spotify. Conecte de novo.' },
  signed_out: {
    tone: 'error',
    text: 'Sua sessão expirou durante a conexão. Entre e tente de novo.',
  },
  wrong_host: {
    tone: 'error',
    text: 'Abra o Stacklyst pelo endereço cadastrado no Spotify para conectar. No ambiente local, use http://127.0.0.1:3000 em vez de localhost.',
  },
  error: { tone: 'error', text: 'Não foi possível conectar ao Spotify agora. Tente de novo.' },
};

/** Settings → Spotify: each person links their own Spotify account. */
export function SpotifyConnectionSettings() {
  const [status, setStatus] = useState<SpotifyConnectionStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<string | null>(null);
  const [error, setError] = useState('');

  const refresh = useCallback(async (signal?: AbortSignal) => {
    try {
      setStatus(await fetchSpotifyConnection(signal));
      setError('');
    } catch (failure) {
      if ((failure as Error)?.name !== 'AbortError')
        setError('Não foi possível verificar a conexão com o Spotify.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const result = params.get('spotify');
    if (result) {
      setOutcome(OUTCOMES[result] ? result : 'error');
      // Drop the one-time OAuth outcome so a reload does not repeat the message.
      params.delete('spotify');
      const query = params.toString();
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${query ? `?${query}` : ''}`
      );
      if (result === 'connected') notifySpotifyConnectionChanged();
    }
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, [refresh]);

  const disconnect = async () => {
    setBusy(true);
    setOutcome(null);
    try {
      await disconnectSpotify();
      await refresh();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Não foi possível desconectar.');
    } finally {
      setBusy(false);
    }
  };

  const message = outcome ? OUTCOMES[outcome] : null;

  return (
    <div className={styles.stack}>
      {message && (
        <p
          role={message.tone === 'ok' ? 'status' : 'alert'}
          className={message.tone === 'ok' ? styles.notice : styles.alert}
        >
          {message.text}
        </p>
      )}
      {error && (
        <p role="alert" className={styles.alert}>
          {error}
        </p>
      )}

      <section className={styles.spotify}>
        <div className={styles.spotifyHead}>
          <SpotifyLogo className="h-14 w-14 shrink-0" />
          <div>
            <h3>Spotify</h3>
            <p>
              {loading
                ? 'Verificando…'
                : !status?.configured
                  ? 'Indisponível neste servidor'
                  : status.connected
                    ? `Conectado${status.displayName ? ` como ${status.displayName}` : ''}`
                    : 'Não conectado'}
            </p>
          </div>
        </div>
        <p>
          {status?.connected && status.premium
            ? 'As músicas tocam inteiras aqui. Ao dar play, o Spotify pausa seus outros aparelhos.'
            : status?.connected && status.premium === false
              ? 'Sua conta é Spotify Free. Fora do site deles, só contas Premium tocam a música inteira, então aqui você ouve a prévia.'
              : 'Conecte sua conta e ouça as músicas inteiras dos perfis e posts. Sem ela, toca só a prévia.'}
        </p>
        {!loading && status?.configured && !status.connected && (
          // A plain link: the OAuth flow is a full-page redirect to Spotify.
          <a href="/api/spotify/connect">Conectar</a>
        )}
        {!loading && status?.connected && (
          <button type="button" disabled={busy} onClick={() => void disconnect()}>
            {busy ? 'Desconectando…' : 'Desconectar'}
          </button>
        )}
      </section>

      <section className={styles.card}>
        <h3>O que a gente vê</h3>
        <ul className={styles.facts}>
          <li>Sua senha, nunca. O login acontece no site do Spotify.</li>
          <li>Só o necessário para tocar músicas e os dados básicos da conta.</li>
          <li>
            A conexão fica criptografada neste navegador e some quando você sai ou desconecta. Dá
            para revogar também em spotify.com/account/apps.
          </li>
        </ul>
      </section>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { BlockUserButton } from '@/components/BlockUserButton';
import { Bot } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './settings/Settings.module.css';

type Entry = { blocked: { id: string; username: string }; createdAt: string };

export function BlockedUsersSettings() {
  const { text } = useLocalizedText();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    fetch('/api/users/blocked', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setEntries(await response.json());
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className={styles.stack}>
      {loading ? (
        <p role="status" className={styles.soft}>
          {text('Carregando bloqueios…', 'Loading blocks…')}
        </p>
      ) : error ? (
        <div role="alert" className={`${styles.card} ${styles.centered}`}>
          <div className={styles.cardBot}>
            <Bot mood="oops" />
          </div>
          <h3>
            {text('Não foi possível carregar seus bloqueios.', 'Could not load your blocks.')}
          </h3>
          <button
            type="button"
            className={styles.button}
            onClick={() => setAttempt((value) => value + 1)}
          >
            {text('Tentar novamente', 'Try again')}
          </button>
        </div>
      ) : entries.length === 0 ? (
        <div className={`${styles.card} ${styles.centered}`}>
          <div className={styles.cardBot}>
            <Bot mood="happy" />
          </div>
          <h3>{text('Você ainda não bloqueou ninguém.', 'You haven’t blocked anyone.')}</h3>
          <p>
            {text('Se precisar, dá para bloquear pelo perfil.', 'You can block from a profile.')}
          </p>
        </div>
      ) : (
        <ul className={`${styles.card} ${styles.blocked}`}>
          {entries.map(({ blocked }) => (
            <li key={blocked.id}>
              <strong>@{blocked.username}</strong>
              <BlockUserButton
                userId={blocked.id}
                username={blocked.username}
                blocked
                className={styles.button}
                onChanged={() =>
                  setEntries((current) => current.filter((item) => item.blocked.id !== blocked.id))
                }
              />
            </li>
          ))}
        </ul>
      )}
      <p className={styles.soft}>
        {text(
          'Quem está bloqueado não vê seu conteúdo nem fala com você, e vice-versa. Desbloquear não refaz o seguir e não remove um bloqueio feito pela outra pessoa.',
          'Blocked people cannot see your content or interact with you, and vice versa. Unblocking does not restore follows or remove a block placed by the other person.'
        )}
      </p>
    </div>
  );
}

'use client';

/* Spotify artwork is displayed directly from official catalog URLs. */
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Circle, Search } from 'lucide-react';
import type { ProfilePreferences } from '@/lib/profile-customization';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './ContextSelectors.module.css';

type Track = NonNullable<ProfilePreferences['music']>;
type SearchResponse = {
  configured: boolean;
  tracks: Track[];
  nextOffset?: number | null;
  total?: number;
  reason?: string;
  message?: string;
  retryAfter?: number;
  unavailable?: boolean;
};
const persistedTrack = (track: Track): Track => ({
  trackId: track.trackId,
  title: track.title,
  artist: track.artist,
  artworkUrl: track.artworkUrl,
  ...(track.album !== undefined ? { album: track.album } : {}),
  ...(track.durationMs !== undefined ? { durationMs: track.durationMs } : {}),
});
const duration = (milliseconds: number) =>
  `${Math.floor(milliseconds / 60000)}:${Math.floor(milliseconds / 1000) % 60 < 10 ? '0' : ''}${Math.floor(milliseconds / 1000) % 60}`;

export function MusicSelector({
  value,
  onChange,
  disabled = false,
  context = 'profile',
}: {
  value: ProfilePreferences['music'];
  onChange: (value: ProfilePreferences['music']) => void;
  disabled?: boolean;
  context?: 'profile' | 'post';
}) {
  const { text } = useLocalizedText();
  const [query, setQuery] = useState('');
  const [url, setUrl] = useState('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [nextOffset, setNextOffset] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [availability, setAvailability] = useState('');
  const [searchedQuery, setSearchedQuery] = useState('');
  const sequence = useRef(0);
  const debounce = useRef<number | null>(null);
  const request = useRef<AbortController | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      request.current?.abort();
    };
  }, []);
  const search = useCallback(
    async (term: string, offset = 0) => {
      if (disabled || term.length < 2) return;
      if (debounce.current !== null) window.clearTimeout(debounce.current);
      debounce.current = null;
      request.current?.abort();
      const current = ++sequence.current;
      const controller = new AbortController();
      request.current = controller;
      setBusy(true);
      setError('');
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(
          `/api/profile/music/search?q=${encodeURIComponent(term)}&offset=${offset}`,
          { signal: controller.signal, cache: 'no-store' }
        );
        const result = (await response.json()) as SearchResponse;
        if (!mounted.current || current !== sequence.current) return;
        if (!response.ok) {
          const retry = Number(response.headers.get('Retry-After') || result.retryAfter);
          throw new Error(
            response.status === 429
              ? text(
                  `O Spotify limitou as consultas. ${retry > 0 ? `Tente novamente em ${retry} segundos.` : 'Aguarde um pouco e tente novamente.'}`,
                  `Spotify has temporarily limited requests. ${retry > 0 ? `Try again in ${retry} seconds.` : 'Please wait and try again.'}`
                )
              : result.message ||
                  text(
                    'A pesquisa está indisponível. Você pode usar um link de faixa.',
                    'Search is unavailable. You can use a track link.'
                  )
          );
        }
        if (!result.configured || result.unavailable) {
          setTracks([]);
          setNextOffset(null);
          setAvailability(
            result.message ||
              text(
                'A busca por nome ainda não está disponível neste ambiente. Use o link oficial de uma faixa do Spotify.',
                'Search by name is unavailable here. Use an official Spotify track link.'
              )
          );
          return;
        }
        setAvailability('');
        setSearchedQuery(term);
        setTracks((previous) =>
          offset
            ? [
                ...previous,
                ...result.tracks.filter(
                  (track) => !previous.some((existing) => existing.trackId === track.trackId)
                ),
              ]
            : result.tracks
        );
        setNextOffset(typeof result.nextOffset === 'number' ? result.nextOffset : null);
      } catch (failure) {
        if (!mounted.current || current !== sequence.current) return;
        if (controller.signal.aborted) {
          if (request.current === controller)
            setError(
              text(
                'A consulta demorou mais que o esperado. Tente novamente ou use um link.',
                'The search took too long. Try again or use a link.'
              )
            );
        } else
          setError(
            failure instanceof Error
              ? failure.message
              : text('Não foi possível pesquisar o Spotify.', 'Could not search Spotify.')
          );
      } finally {
        window.clearTimeout(timeout);
        if (mounted.current && current === sequence.current) setBusy(false);
        if (request.current === controller) request.current = null;
      }
    },
    [disabled, text]
  );
  useEffect(() => {
    request.current?.abort();
    sequence.current++;
    setTracks([]);
    setNextOffset(null);
    setError('');
    setAvailability('');
    setSearchedQuery('');
    setBusy(false);
    const term = query.trim();
    if (disabled || term.length < 2) return;
    debounce.current = window.setTimeout(() => {
      debounce.current = null;
      void search(term);
    }, 350);
    return () => {
      if (debounce.current !== null) window.clearTimeout(debounce.current);
      debounce.current = null;
    };
  }, [query, disabled, search]);
  const resolve = async () => {
    if (!url.trim() || busy || disabled) return;
    if (debounce.current !== null) window.clearTimeout(debounce.current);
    debounce.current = null;
    request.current?.abort();
    const current = ++sequence.current;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setError('');
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/profile/music/resolve', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.message ||
            text('Não foi possível consultar essa faixa.', 'Could not look up this track.')
        );
      if (mounted.current && current === sequence.current) {
        onChange(persistedTrack(result));
        setUrl('');
      }
    } catch (failure) {
      if (mounted.current && current === sequence.current)
        setError(
          controller.signal.aborted
            ? text(
                'A consulta demorou. Sua música anterior continua selecionada.',
                'The request timed out. Your previous song is still selected.'
              )
            : failure instanceof Error
              ? failure.message
              : text('Não foi possível consultar o Spotify.', 'Could not reach Spotify.')
        );
    } finally {
      window.clearTimeout(timeout);
      if (mounted.current && current === sequence.current) setBusy(false);
      if (request.current === controller) request.current = null;
    }
  };
  return (
    <div className={styles.selector}>
      {value && (
        <div className={styles.selectedMusic}>
          <strong>{value.title || text('Faixa do Spotify', 'Spotify track')}</strong>
          {value.artist && <p className={styles.help}>{value.artist}</p>}
          <a
            href={`https://open.spotify.com/track/${value.trackId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {text('Abrir no Spotify', 'Open in Spotify')}
          </a>
          <div>
            <button
              className={styles.button}
              type="button"
              disabled={disabled || busy}
              onClick={() => onChange(null)}
            >
              {text('Remover música', 'Remove song')}
            </button>
          </div>
        </div>
      )}
      <label className={styles.field}>
        <span>{text('Pesquisar música ou artista', 'Search for a song or artist')}</span>
        <div className={styles.search}>
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            placeholder="Lady Gaga, Bad Romance…"
            aria-label={text('Pesquisar música ou artista', 'Search for a song or artist')}
            value={query}
            disabled={disabled}
            maxLength={100}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                if (!busy) void search(query.trim());
              }
            }}
            enterKeyHint="search"
          />
        </div>
      </label>
      {busy && (
        <p className={styles.help} role="status">
          {text('Consultando Spotify…', 'Searching Spotify…')}
        </p>
      )}
      {availability && (
        <p className={styles.help} role="status">
          {availability}
        </p>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <ul
        className={styles.results}
        aria-label={text('Músicas do Spotify', 'Spotify tracks')}
        aria-busy={busy}
      >
        {tracks.map((track) => (
          <li className={styles.trackResult} key={track.trackId}>
            <button
              className={styles.track}
              type="button"
              disabled={disabled || busy}
              onClick={() => onChange(persistedTrack(track))}
              aria-label={text(
                `Selecionar ${track.title}${track.artist ? ` de ${track.artist}` : ''}`,
                `Select ${track.title}${track.artist ? ` by ${track.artist}` : ''}`
              )}
              aria-pressed={value?.trackId === track.trackId}
            >
              {track.artworkUrl && (
                <img src={track.artworkUrl} width={42} height={42} alt="" loading="lazy" />
              )}
              <span className={styles.trackInfo}>
                <strong>{track.title || text('Faixa do Spotify', 'Spotify track')}</strong>
                {track.artist && <span>{track.artist}</span>}
                {(track.album || track.durationMs) && (
                  <span>
                    {[track.album, track.durationMs ? duration(track.durationMs) : null]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                )}
              </span>
              <span className={styles.trackCheck} aria-hidden="true">
                {value?.trackId === track.trackId ? <Check size={18} /> : <Circle size={18} />}
              </span>
            </button>
            <a
              className={styles.trackSource}
              href={`https://open.spotify.com/track/${track.trackId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={text(`Abrir ${track.title} no Spotify`, `Open ${track.title} in Spotify`)}
            >
              {text('Abrir no Spotify', 'Open in Spotify')}
            </a>
          </li>
        ))}
      </ul>
      {!busy &&
        !availability &&
        !error &&
        searchedQuery === query.trim() &&
        searchedQuery.length >= 2 &&
        tracks.length === 0 && (
          <p className={styles.help} role="status">
            {text(
              'Nenhuma faixa encontrada. Tente outra música ou artista.',
              'No tracks found. Try another song or artist.'
            )}
          </p>
        )}
      {nextOffset !== null && (
        <button
          className={styles.button}
          type="button"
          disabled={disabled || busy}
          onClick={() => void search(query.trim(), nextOffset)}
        >
          {text('Carregar mais músicas', 'Load more songs')}
        </button>
      )}
      {error && query.trim().length >= 2 && (
        <button
          className={styles.button}
          type="button"
          disabled={disabled || busy}
          onClick={() => void search(query.trim())}
        >
          {text('Tentar pesquisa novamente', 'Retry search')}
        </button>
      )}
      <label className={styles.field}>
        <span>{text('Ou cole um link do Spotify', 'Or paste a Spotify link')}</span>
        <input
          type="url"
          aria-label={text('Link alternativo do Spotify', 'Alternative Spotify link')}
          placeholder="https://open.spotify.com/track/…"
          maxLength={500}
          value={url}
          disabled={disabled || busy}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              void resolve();
            }
          }}
          enterKeyHint="done"
        />
      </label>
      <div className={styles.actions}>
        <button
          className={styles.button}
          type="button"
          disabled={disabled || busy || !url.trim()}
          onClick={() => void resolve()}
        >
          {text('Usar link da faixa', 'Use track link')}
        </button>
      </div>
      <p className={styles.help} style={{ marginTop: 12 }}>
        {context === 'post'
          ? text('A música será anexada ao publicar. ', 'The song will be attached when you post. ')
          : text(
              'A música muda só depois de salvar o perfil. ',
              'The song changes when you save your profile. '
            )}
        {text(
          'A reprodução usa o player oficial e não começa automaticamente.',
          'Playback uses the official player and starts only when you press play.'
        )}
      </p>
    </div>
  );
}

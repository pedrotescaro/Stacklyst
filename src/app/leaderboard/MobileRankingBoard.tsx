'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Trophy } from 'lucide-react';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { FeedRankingSwitcher, feedRankingSurfaceClassName } from '@/components/FeedRankingSwitcher';
import { Bot, type BotMood } from '@/components/home/Bot';
import { ProfileFlag, ProfileName, ProfileTitle } from '@/components/profile/ProfileIdentity';
import { getAuthorDisplayName, readProfileIdentity } from '@/lib/profile-style';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import {
  getTrailLanguageMetadata,
  TRAIL_LANGUAGE_CODES,
  type TrailLanguageCode,
} from '@/app/trails/TrailLanguageLogo';
import type { RankingPeriod } from '@/lib/learning/xp-periods';
import type { LeaderboardRow } from './LeaderboardClient';
import styles from './MobileRankingBoard.module.css';

type RankingScope = TrailLanguageCode | 'GLOBAL';
/** `null` counts every XP since the account was created. */
type PeriodFilter = RankingPeriod | null;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** One ranking entry: stands on a podium block when `featured`, otherwise a list row. */
function RankingPlayer({
  row,
  featured = false,
  you,
}: {
  row: LeaderboardRow;
  featured?: boolean;
  you: boolean;
}) {
  const { text, locale } = useLocalizedText();
  const name = getAuthorDisplayName(row);
  const identity = readProfileIdentity(row.avatar_config);
  const xp = Math.max(0, row.xp).toLocaleString(locale);
  return (
    <Link
      href={`/profile/${encodeURIComponent(row.username)}`}
      className={featured ? styles.podiumPlayer : styles.row}
      data-you={you}
      aria-label={text(
        `Classificação: ${row.rank}º lugar, ${name}, ${xp} XP${you ? ', você' : ''}`,
        `Ranking: rank ${row.rank}, ${name}, ${xp} XP${you ? ', you' : ''}`
      )}
    >
      {!featured && <span className={styles.rowRank}>{row.rank}</span>}
      <div className={featured ? styles.podiumAvatar : styles.rowAvatar}>
        <AuthorAvatar
          username={row.username}
          avatar_url={row.avatar_url}
          avatar_config={row.avatar_config}
          size="lg"
          className={featured ? (row.rank === 1 ? styles.firstAvatar : styles.featuredAvatar) : ''}
        />
      </div>
      <div className={styles.identity}>
        <div className={styles.nameLine}>
          <span className={styles.name}>
            <ProfileName config={row.avatar_config}>{name}</ProfileName>
          </span>
          {!!identity.flags?.length && (
            <span className={styles.flags}>
              {identity.flags.map((code) => (
                <ProfileFlag key={code} code={code} />
              ))}
            </span>
          )}
          {identity.title && <ProfileTitle title={identity.title} />}
          {you && <span className={styles.you}>{text('Você', 'You')}</span>}
        </div>
        {!featured && <span className={styles.username}>@{row.username}</span>}
      </div>
      <span className={styles.xp}>{xp} XP</span>
      {featured && <PodiumBlock rank={row.rank} />}
    </Link>
  );
}

function PodiumBlock({ rank }: { rank: number }) {
  return (
    <span className={styles.podiumBase} data-rank={rank} aria-hidden="true">
      <b>{rank}</b>
    </span>
  );
}

/** The title with the robot sitting on the podium card below it. */
export function RankingHeading({
  scope,
  period,
  mood,
}: {
  scope: RankingScope;
  period: PeriodFilter;
  mood: BotMood;
}) {
  const { text } = useLocalizedText();
  const language = scope === 'GLOBAL' ? '' : getTrailLanguageMetadata(scope).label;
  return (
    <div className={styles.head}>
      <div>
        <h2>
          {language
            ? text(`Quem mais ganhou XP em ${language}`, `Most XP in ${language}`)
            : text('Quem mais ganhou XP', 'Most XP earned')}
        </h2>
        <p>
          {period === 'daily'
            ? text('XP ganho hoje.', 'XP earned today.')
            : period === 'weekly'
              ? text(
                  'XP ganho desde segunda. Atividades antigas podem faltar.',
                  'XP earned since Monday. Older activities may be missing.'
                )
              : period === 'monthly'
                ? text(
                    'XP ganho desde o dia 1º. Atividades antigas podem faltar.',
                    'XP earned since the 1st. Older activities may be missing.'
                  )
                : text('Desde o início do Stacklyst.', 'Since Stacklyst began.')}
        </p>
      </div>
      <div className={styles.robot}>
        <Bot mood={mood} />
      </div>
    </div>
  );
}

/** When and which language: everything that changes the list, in one line. */
export function RankingFilters({
  scope,
  period,
  onScope,
  onPeriod,
}: {
  scope: RankingScope;
  period: PeriodFilter;
  onScope: (scope: RankingScope) => void;
  onPeriod: (period: PeriodFilter) => void;
}) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const pill = useId();
  const periods: [PeriodFilter, string][] = [
    [null, text('Geral', 'All time')],
    ['daily', text('Diário', 'Daily')],
    ['weekly', text('Semanal', 'Weekly')],
    ['monthly', text('Mensal', 'Monthly')],
  ];
  return (
    <div className={styles.filters}>
      <div
        className={styles.periods}
        role="group"
        aria-label={text('Período do ranking', 'Ranking period')}
      >
        {periods.map(([value, label]) => (
          <button
            type="button"
            key={label}
            aria-pressed={period === value}
            onClick={() => onPeriod(value)}
          >
            {period === value && (
              <motion.span
                layoutId={pill}
                className={styles.pill}
                transition={reduced ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }}
              />
            )}
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className={styles.language}>
        <select
          aria-label={text('Linguagem do ranking', 'Ranking language')}
          value={scope}
          onChange={(event) => onScope(event.target.value as RankingScope)}
        >
          <option value="GLOBAL">{text('Todas as linguagens', 'All languages')}</option>
          {TRAIL_LANGUAGE_CODES.map((code) => (
            <option key={code} value={code}>
              {getTrailLanguageMetadata(code).label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" size={18} />
      </div>
    </div>
  );
}

/** Podium and list. Rows slide to their new place when the order changes. */
export function RankingResults({
  rows,
  username,
}: {
  rows: LeaderboardRow[];
  username?: string | null;
}) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const rest = rows.filter((row) => row.rank > 3);
  return (
    <>
      <div className={styles.podium} role="group" aria-label={text('Pódio', 'Podium')}>
        {[2, 1, 3].map((rank) => {
          const row = rows.find((candidate) => candidate.rank === rank);
          return (
            <div key={rank} className={styles.podiumSlot} data-rank={rank} data-empty={!row}>
              {row ? (
                <RankingPlayer row={row} featured you={row.username === username} />
              ) : (
                <PodiumBlock rank={rank} />
              )}
            </div>
          );
        })}
      </div>
      {rest.length > 0 && (
        <div className={styles.list}>
          {rest.map((row) => (
            <motion.div
              key={row.username}
              layout={reduced ? false : 'position'}
              // Measure only when the order changes, not on every XP tick.
              layoutDependency={row.rank}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              data-rank={row.rank}
            >
              <RankingPlayer row={row} you={row.username === username} />
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}

export function MobileRankingBoard({
  initialLeaderboard,
  initialLanguage,
  initialGlobalLeaderboard,
  username,
}: {
  initialLeaderboard: LeaderboardRow[];
  initialLanguage: TrailLanguageCode;
  initialGlobalLeaderboard?: LeaderboardRow[];
  /** Whoever is looking: their place is highlighted. */
  username?: string | null;
}) {
  const { text } = useLocalizedText();
  const [scope, setScope] = useState<RankingScope>(
    initialGlobalLeaderboard ? 'GLOBAL' : initialLanguage
  );
  const [rows, setRows] = useState(initialGlobalLeaderboard ?? initialLeaderboard);
  const [loading, setLoading] = useState(!initialGlobalLeaderboard);
  const mounted = useRef(false);
  const [error, setError] = useState(false);
  const [request, setRequest] = useState(0);
  const [period, setPeriod] = useState<PeriodFilter>(null);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      if (initialGlobalLeaderboard) return;
    }
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(false);
      try {
        const params = new URLSearchParams();
        if (period) params.set('period', period);
        if (scope !== 'GLOBAL') params.set('language', scope);
        const url = `/api/leaderboard${params.size ? `?${params}` : ''}`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Leaderboard request failed');
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid leaderboard response');
        if (!controller.signal.aborted) setRows(data);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [scope, request, period, initialGlobalLeaderboard]);

  const onPodium = rows.some((row) => row.rank <= 3 && row.username === username);

  return (
    <section
      className={`${styles.board} ${feedRankingSurfaceClassName}`}
      aria-label={text('Ranking', 'Ranking')}
    >
      <FeedRankingSwitcher active="ranking" />
      <RankingFilters scope={scope} period={period} onScope={setScope} onPeriod={setPeriod} />
      <RankingHeading
        scope={scope}
        period={period}
        mood={error ? 'oops' : onPodium ? 'happy' : 'idle'}
      />
      <div aria-busy={loading} aria-live="polite">
        {loading && (error || rows.length === 0) ? (
          <p className={styles.message}>{text('Carregando classificação…', 'Loading ranking…')}</p>
        ) : error ? (
          <div className={styles.message} role="alert">
            <p>{text('Não foi possível carregar o ranking.', 'Could not load the ranking.')}</p>
            <button type="button" onClick={() => setRequest((previous) => previous + 1)}>
              {text('Tentar novamente', 'Try again')}
            </button>
          </div>
        ) : rows.length === 0 ? (
          <div className={styles.message}>
            <Trophy aria-hidden="true" size={24} />
            <p>
              {text(
                'Ainda não há participantes nesta classificação.',
                'There are no participants in this ranking yet.'
              )}
            </p>
          </div>
        ) : (
          <div className={styles.results} data-loading={loading}>
            <RankingResults rows={rows} username={username} />
          </div>
        )}
      </div>
    </section>
  );
}

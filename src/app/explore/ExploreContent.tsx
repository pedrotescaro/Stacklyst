'use client';

import { useCallback, useEffect, useRef, useState, type ComponentProps } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PlatformPageShell } from '@/components/PlatformPageShell';
import { ExploreSearchField } from '@/components/ExploreSearchField';
import { PostCard } from '@/components/PostCard';
import { PostSkeletonList } from '@/components/motion/PostSkeleton';
import { FollowButton } from '@/components/motion/FollowButton';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { ProfileFlag } from '@/components/profile/ProfileIdentity';
import { WhoToFollow } from '@/components/WhoToFollow';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import type { FollowProfileIdentity } from '@/lib/follow-recommendations';
import { Pills } from '@/components/Pills';
import { PlatformButton } from '@/components/PlatformButton';
import { StateMessage, ErrorState } from '@/components/motion/EmptyState';
import { exploreSearchUrl, type ExploreTab } from '@/lib/explore-search';
import styles from './ExploreContent.module.css';

type ExplorePost = ComponentProps<typeof PostCard>['post'];
type ShellUser = NonNullable<ComponentProps<typeof PlatformPageShell>['user']>;

interface PersonResult {
  id: string;
  username: string;
  display_name?: string;
  avatar_url: string | null;
  identity?: FollowProfileIdentity;
  is_following?: boolean;
}

interface PopularHashtag {
  tag: string;
  count: number;
}

interface Page<T> {
  items: T[];
  nextCursor: string | null;
}

const MIN_QUERY_LENGTH = 2;
const SEARCH_DEBOUNCE_MS = 300;

export function ExploreContent({
  user,
  initialQuery,
  initialTab,
}: {
  user: ShellUser & {
    id: string;
    username: string;
    total_xp: number;
    streak?: number;
    last_active_at?: string | null;
    trails?: Array<{ id: string; language: string; xp: number; level: number }>;
  };
  initialQuery: string;
  initialTab: ExploreTab;
}) {
  const { text } = useLocalizedText();
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<ExploreTab>(initialTab);

  // Commit the typed text after a short pause and keep it in the URL so back/forward work.
  useEffect(() => {
    const next = input.trim();
    if (next === query) return;
    const timer = window.setTimeout(() => setQuery(next), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [input, query]);

  useEffect(() => {
    // The native history API keeps the URL shareable without a server round-trip per search.
    const next = exploreSearchUrl(query, tab);
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next);
    }
  }, [query, tab]);

  const searching = query.length > 0;
  const resultQuery = tab === 'people' ? query.replace(/^@/, '') : query;

  const openQuery = (value: string) => {
    setInput(value);
    setQuery(value);
    setTab('posts');
    window.scrollTo({ top: 0 });
  };

  const clearSearch = () => {
    setInput('');
    setQuery('');
    setTab('posts');
    inputRef.current?.focus();
  };

  return (
    <PlatformPageShell
      user={user}
      className={styles.surface}
      railProps={{ hideSearch: true, hideWhoToFollow: true }}
    >
      <h1 className={styles.heading}>{text('Explorar', 'Explore')}</h1>
      <div className={styles.top}>
        <form
          role="search"
          className={styles.searchRow}
          onSubmit={(event) => {
            event.preventDefault();
            setQuery(input.trim());
          }}
        >
          {searching && (
            <button
              type="button"
              className={styles.back}
              onClick={clearSearch}
              aria-label={text('Voltar para Explorar', 'Back to Explore')}
            >
              <ArrowLeft size={22} aria-hidden="true" />
            </button>
          )}
          <ExploreSearchField
            inputRef={inputRef}
            value={input}
            onChange={setInput}
            onClear={clearSearch}
          />
        </form>

        {searching && (
          <Pills<ExploreTab>
            tabs
            label={text('Resultados', 'Results')}
            value={tab}
            onChange={setTab}
            options={[
              {
                id: 'posts',
                label: text('Postagens', 'Posts'),
                panelId: 'explore-results',
                buttonProps: { id: 'explore-tab-posts' },
              },
              {
                id: 'people',
                label: text('Pessoas', 'People'),
                panelId: 'explore-results',
                buttonProps: { id: 'explore-tab-people' },
              },
            ]}
            className={styles.tabs}
          />
        )}
      </div>

      {searching ? (
        <div id="explore-results" role="tabpanel" aria-labelledby={`explore-tab-${tab}`}>
          {resultQuery.length < MIN_QUERY_LENGTH ? (
            <StateMessage
              title={text('Continue digitando', 'Keep typing')}
              description={text(
                `Use pelo menos ${MIN_QUERY_LENGTH} caracteres para pesquisar.`,
                `Use at least ${MIN_QUERY_LENGTH} characters to search.`
              )}
            />
          ) : tab === 'posts' ? (
            <PostResults key={query} query={query} viewerUsername={user.username} />
          ) : (
            <PeopleResults key={resultQuery} query={resultQuery} viewerId={user.id} />
          )}
        </div>
      ) : (
        <div className={styles.home}>
          <PopularHashtags onSelect={(tag) => openQuery(`#${tag}`)} />
          <WhoToFollow viewerId={user.id} limit={10} className={styles.whoToFollow} />
        </div>
      )}
    </PlatformPageShell>
  );
}

/** Loads cursor pages from an endpoint and appends the next one when the sentinel scrolls in. */
function usePagedSearch<T>(buildUrl: (cursor: string | null) => string) {
  const [items, setItems] = useState<T[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const busy = useRef(false);
  const buildRef = useRef(buildUrl);
  buildRef.current = buildUrl;

  const load = useCallback(async (from: string | null) => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(buildRef.current(from), { cache: 'no-store' });
      if (!response.ok) throw new Error('Search failed');
      const page: Page<T> = await response.json();
      setItems((current) => (from ? [...current, ...page.items] : page.items));
      setCursor(page.nextCursor);
      setDone(!page.nextCursor);
    } catch {
      setError(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(null);
  }, [load]);

  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = sentinel.current;
    if (!node || done || error || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && cursor) void load(cursor);
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [cursor, done, error, load]);

  return { items, setItems, loading, error, done, retry: () => load(cursor), sentinel };
}

function PostResults({ query, viewerUsername }: { query: string; viewerUsername: string }) {
  const { text } = useLocalizedText();
  const { items, setItems, loading, error, retry, sentinel } = usePagedSearch<ExplorePost>(
    (cursor) => {
      const params = new URLSearchParams({ search: query, limit: '10' });
      if (cursor) params.set('cursor', cursor);
      return `/api/posts?${params}`;
    }
  );

  if (!loading && !error && items.length === 0) {
    return (
      <StateMessage
        title={text(`Nada encontrado para “${query}”`, `No results for “${query}”`)}
        description={text(
          'Tente outra palavra, uma hashtag ou procure em Pessoas.',
          'Try another word, a hashtag, or look in People.'
        )}
      />
    );
  }

  return (
    <>
      <ul className={styles.postList} aria-label={text('Postagens encontradas', 'Posts found')}>
        {items.map((post) => (
          <li key={post.id} className={styles.postItem}>
            <PostCard
              post={post}
              isOwner={post.author.username === viewerUsername}
              flat
              onDelete={(postId) =>
                setItems((current) => current.filter((item) => item.id !== postId))
              }
              onEdit={(postId, updated) =>
                setItems((current) =>
                  current.map((item) => (item.id === postId ? { ...item, ...updated } : item))
                )
              }
            />
          </li>
        ))}
      </ul>
      {loading && (
        <PostSkeletonList
          count={items.length ? 2 : 4}
          variant="feed"
          label={text('Carregando postagens', 'Loading posts')}
        />
      )}
      {error && <RetryRow onRetry={retry} initial={!items.length} />}
      <div ref={sentinel} aria-hidden="true" />
    </>
  );
}

function PeopleResults({ query, viewerId }: { query: string; viewerId: string }) {
  const { text } = useLocalizedText();
  const { items, setItems, loading, error, retry, sentinel } = usePagedSearch<PersonResult>(
    (cursor) => {
      const params = new URLSearchParams({ q: query, type: 'users', limit: '15' });
      if (cursor) params.set('cursor', cursor);
      return `/api/search?${params}`;
    }
  );

  const toggleFollow = async (person: PersonResult) => {
    const response = await fetch(`/api/users/${encodeURIComponent(person.id)}/follow`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Follow failed');
    const data: { following?: boolean } = await response.json();
    setItems((current) =>
      current.map((item) =>
        item.id === person.id ? { ...item, is_following: Boolean(data.following) } : item
      )
    );
  };

  if (!loading && !error && items.length === 0) {
    return (
      <StateMessage
        title={text('Ninguém encontrado', 'No one found')}
        description={text(
          `Nenhum perfil corresponde a “${query}”.`,
          `No profiles match “${query}”.`
        )}
      />
    );
  }

  return (
    <>
      <ul className={styles.people} aria-label={text('Pessoas encontradas', 'People found')}>
        {items.map((person) => {
          const name = person.display_name || person.username;
          return (
            <li key={person.id} className={styles.person}>
              <Link
                href={`/profile/${encodeURIComponent(person.username)}`}
                className={styles.identity}
                title={name}
              >
                <AuthorAvatar
                  username={person.username}
                  avatar_url={person.avatar_url}
                  avatar_config={person.identity}
                  size="lg"
                />
                <span className={styles.copy}>
                  <span className={styles.nameRow}>
                    <span className={styles.name}>{name}</span>
                    {Boolean(person.identity?.flags.length) && (
                      <span className={styles.flags}>
                        {person.identity?.flags.map((flag) => (
                          <ProfileFlag key={flag} code={flag} />
                        ))}
                      </span>
                    )}
                  </span>
                  <span className={styles.handle}>@{person.username}</span>
                </span>
              </Link>
              {person.id !== viewerId && (
                <FollowButton
                  appearance="explore"
                  className={styles.follow}
                  isFollowing={Boolean(person.is_following)}
                  onToggle={() => toggleFollow(person)}
                />
              )}
            </li>
          );
        })}
        {loading &&
          [0, 1, 2].map((index) => (
            <li key={`skeleton-${index}`} className={styles.person} aria-hidden="true">
              <span className={styles.avatarSkeleton} />
              <span className={styles.lineSkeleton}>
                <span />
                <span />
              </span>
            </li>
          ))}
      </ul>
      {error && <RetryRow onRetry={retry} initial={!items.length} />}
      <div ref={sentinel} aria-hidden="true" />
    </>
  );
}

function RetryRow({ onRetry, initial }: { onRetry: () => void; initial: boolean }) {
  const { text } = useLocalizedText();
  const title = text('Não foi possível carregar os resultados.', 'Could not load the results.');
  if (initial) {
    return (
      <ErrorState
        title={title}
        description={text(
          'Tente a mesma busca em instantes.',
          'Try this search again in a moment.'
        )}
        onRetry={onRetry}
      />
    );
  }
  return (
    <div className={styles.retryRow} role="alert">
      <p>{title}</p>
      <PlatformButton variant="neutral" onClick={onRetry}>
        {text('Tentar novamente', 'Try again')}
      </PlatformButton>
    </div>
  );
}

function PopularHashtags({ onSelect }: { onSelect: (tag: string) => void }) {
  const { text, locale } = useLocalizedText();
  const [tags, setTags] = useState<PopularHashtag[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/explore/hashtags?limit=12', { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Hashtags unavailable');
        return response.json() as Promise<{ items: PopularHashtag[] }>;
      })
      .then((data) => setTags(Array.isArray(data.items) ? data.items : []))
      .catch((failure: unknown) => {
        if ((failure as Error).name !== 'AbortError') setError(true);
      });
    return () => controller.abort();
  }, []);

  if (error || (tags && tags.length === 0)) return null;

  return (
    <section className={styles.section} aria-labelledby="explore-hashtags-title">
      <h2 id="explore-hashtags-title">{text('Hashtags populares', 'Popular hashtags')}</h2>
      {tags ? (
        <ul className={styles.chips}>
          {tags.map(({ tag, count }, index) => (
            <li key={tag} className={index < 4 ? styles.leader : styles.topic}>
              <button
                type="button"
                className={styles.chip}
                onClick={() => onSelect(tag)}
                aria-label={text(
                  `#${tag}, ${count} ${count === 1 ? 'postagem' : 'postagens'}`,
                  `#${tag}, ${count} ${count === 1 ? 'post' : 'posts'}`
                )}
              >
                {index < 4 && (
                  <span className={styles.rank} aria-hidden="true">
                    {index + 1}
                  </span>
                )}
                <span className={styles.chipTag}>#{tag}</span>
                <span className={styles.chipCount}>
                  {count.toLocaleString(locale)}
                  {index < 4 &&
                    (count === 1 ? text(' postagem', ' post') : text(' postagens', ' posts'))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.chips} aria-hidden="true">
          {['100%', '100%', '100%', '100%', 96, 72, 110, 88].map((width, index) => (
            <span key={index} className={styles.chipSkeleton} style={{ width }} />
          ))}
        </div>
      )}
    </section>
  );
}

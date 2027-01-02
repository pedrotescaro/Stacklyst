'use client';

import { useEffect, useRef, useState } from 'react';
import { FeedPreferencesEditor } from '@/components/FeedPreferencesEditor';
import { Pills, UnderlineTabs } from '@/components/Pills';
import styles from './FeedControls.module.css';
import { Check, ChevronDown } from 'lucide-react';
import { FeedRankingSwitcher } from '@/components/FeedRankingSwitcher';
import { cn } from '@/lib/cn';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { feedDisplayName, type FeedDefinition } from '@/lib/feed-preferences';

type FeedFilter = 'for-you' | 'following';
type FollowingSort = 'recent' | 'popular';

interface FeedControlsProps {
  filter: FeedFilter;
  onFilterChange: (filter: FeedFilter) => void;
  sort: FollowingSort;
  onSortChange: (sort: FollowingSort) => void;
  feeds?: FeedDefinition[];
  activeFeedId?: string;
  onFeedSelect?: (id: string) => void;
}

export function FeedControls({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  feeds,
  activeFeedId,
  onFeedSelect,
}: FeedControlsProps) {
  const { text } = useLocalizedText();
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  function closeMenu() {
    setSortOpen(false);
    sortRef.current?.querySelector('button')?.focus();
  }

  useEffect(() => {
    if (!sortOpen) return;
    sortRef.current?.querySelector<HTMLButtonElement>('[aria-checked=true]')?.focus();
    const close = (event: PointerEvent) => {
      if (!sortRef.current?.contains(event.target as Node)) setSortOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, [sortOpen]);

  const options = feeds
    ? feeds
        .filter((feed) => feed.visible)
        .map((feed) => ({ id: feed.id, label: feedDisplayName(feed, text) }))
    : [
        { id: 'following', label: text('Seguindo', 'Following') },
        { id: 'for-you', label: text('Para você', 'For you') },
      ];
  const props = {
    label: text('Filtros do feed', 'Feed filters'),
    testId: 'feed-tabs',
    value: feeds ? (activeFeedId ?? filter) : filter,
    options,
    className: styles.tabs,
    onChange: (id: string) => {
      setSortOpen(false);
      if (feeds) onFeedSelect?.(id);
      else if (id === 'following' || id === 'for-you') onFilterChange(id);
    },
  };
  return (
    <div className={styles.bar}>
      <FeedRankingSwitcher active="feed" />
      {options.length > 4 ? <UnderlineTabs {...props} /> : <Pills tabs {...props} />}
      {filter === 'following' && (
        <div
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setSortOpen(false);
          }}
          ref={sortRef}
          className="relative shrink-0"
        >
          <button
            type="button"
            aria-label={text('Ordenar publicações seguidas', 'Sort followed posts')}
            aria-expanded={sortOpen}
            aria-haspopup="menu"
            onClick={() => setSortOpen(!sortOpen)}
            className="dd-focus-ring flex h-11 w-11 items-center justify-center rounded-full text-dd-muted hover:bg-dd-surface hover:text-dd-text"
          >
            <ChevronDown
              className={cn('h-4 w-4 motion-safe:transition-transform', sortOpen && 'rotate-180')}
            />
          </button>
          {sortOpen && (
            <div
              role="menu"
              onKeyDown={(e) => {
                if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
                e.preventDefault();
                const items = Array.from(e.currentTarget.querySelectorAll('button'));
                const index =
                  e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? 1
                      : 1 - items.indexOf(document.activeElement as HTMLButtonElement);
                items[index]?.focus();
              }}
              aria-label={text('Ordenação', 'Sort order')}
              className="absolute right-0 top-full z-50 mt-1 w-40 rounded-2xl border border-dd-border bg-dd-surface p-1"
            >
              {(['recent', 'popular'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={sort === value}
                  onClick={() => {
                    onSortChange(value);
                    closeMenu();
                  }}
                  className="dd-focus-ring flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-[15px] text-dd-text hover:bg-dd-bg"
                >
                  {value === 'recent' ? text('Recente', 'Recent') : text('Popular', 'Popular')}
                  {sort === value && <Check className="h-4 w-4 text-dd-accent" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <FeedPreferencesEditor />
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FeedEngagementCard } from '@/app/feed/FeedEngagementCard';
import { MyStudies } from '@/components/MyStudies';
import { WhoToFollow } from '@/components/WhoToFollow';
import { ExploreSearchField } from '@/components/ExploreSearchField';
import { cn } from '@/lib/cn';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { exploreSearchUrl } from '@/lib/explore-search';

interface FeedRightSidebarProps {
  user?: any;
  weeklyActivity?: Map<number, number>;
  currentDate?: string;
  className?: string;
  /** Pages with their own search (Explore) hide the rail search box. */
  hideSearch?: boolean;
  /** Pages that already list follow suggestions hide the rail widget. */
  hideWhoToFollow?: boolean;
}

export function FeedRightSidebar({
  user,
  weeklyActivity: externalWeeklyActivity,
  currentDate: externalCurrentDate,
  className,
  hideSearch = false,
  hideWhoToFollow = false,
}: FeedRightSidebarProps) {
  const router = useRouter();
  const { text } = useLocalizedText();
  const [searchInput, setSearchInput] = useState('');
  const [internalWeeklyActivity, setInternalWeeklyActivity] = useState<Map<number, number>>(
    new Map()
  );
  const [internalCurrentDate, setInternalCurrentDate] = useState<string | null>(null);

  // Weekly activity state
  const weeklyActivity = externalWeeklyActivity ?? internalWeeklyActivity;
  const currentDate = externalCurrentDate ?? internalCurrentDate;

  useEffect(() => {
    setInternalCurrentDate(new Date().toISOString());
  }, []);

  // Fetch weekly activity if not passed externally
  useEffect(() => {
    if (externalWeeklyActivity !== undefined) return;
    let active = true;
    const fetchWeekly = async () => {
      try {
        const res = await fetch('/api/quiz/weekly-activity');
        if (res.ok && active) {
          const data = await res.json();
          const counts = new Map<number, number>();
          (data.weekDays as Array<{ index: number; count: number }> | undefined)?.forEach((d) => {
            counts.set(d.index, d.count);
          });
          setInternalWeeklyActivity(counts);
          if (typeof data.today === 'string') {
            setInternalCurrentDate(data.today);
          }
        }
      } catch (err) {
        console.error('Error loading weekly activity in sidebar:', err);
      }
    };
    fetchWeekly();
    return () => {
      active = false;
    };
  }, [externalWeeklyActivity]);

  const currentStreak = user?.streak_days ?? user?.streak ?? 0;
  const currentLastActiveAt = user?.last_active_at ?? user?.lastActiveAt ?? null;

  return (
    <aside
      data-testid="secondary-column"
      className={cn(
        'sticky top-0 hidden h-screen w-[360px] xl:w-[380px] shrink-0 space-y-4 overflow-y-auto p-5 scrollbar-none xl:block',
        className
      )}
    >
      {!hideSearch && (
        <form
          action="/explore"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            if (searchInput.trim()) router.push(exploreSearchUrl(searchInput));
          }}
        >
          <ExploreSearchField value={searchInput} onChange={setSearchInput} compact />
        </form>
      )}

      {user && (
        <FeedEngagementCard
          streak={currentStreak}
          weeklyActivity={weeklyActivity}
          lastActiveAt={currentLastActiveAt}
          currentDate={currentDate}
        />
      )}

      {user && !hideWhoToFollow && <WhoToFollow viewerId={user.id} />}

      <MyStudies trails={user?.trails ?? []} />

      {/* Sidebar Footer Info */}
      <footer className="px-6 py-2 text-[13px] leading-relaxed text-[color-mix(in_srgb,var(--color-dd-text)_62%,var(--color-dd-bg))]">
        <div className="flex flex-wrap gap-x-2.5 gap-y-1">
          <Link href="/terms" className="hover:text-dd-text hover:underline transition-colors">
            {text('Termos de Serviço', 'Terms of Service')}
          </Link>
          <Link href="/privacy" className="hover:text-dd-text hover:underline transition-colors">
            {text('Privacidade', 'Privacy')}
          </Link>
          <Link href="/guidelines" className="hover:text-dd-text hover:underline transition-colors">
            {text('Diretrizes', 'Guidelines')}
          </Link>
          <Link href="/about" className="hover:text-dd-text hover:underline transition-colors">
            {text('Sobre', 'About')}
          </Link>
          <span>© 2026 Stacklyst</span>
        </div>
      </footer>
    </aside>
  );
}

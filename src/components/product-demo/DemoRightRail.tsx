'use client';

import { FeedEngagementCard } from '@/app/feed/FeedEngagementCard';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { ExploreSearchField } from '@/components/ExploreSearchField';
import { LevelBadge } from '@/components/LevelBadge';
import { MyStudies } from '@/components/MyStudies';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import card from '@/components/RailCard.module.css';
import follow from '@/components/WhoToFollow.module.css';
import { DEMO_NOW, DEMO_PEOPLE, DEMO_USER, DEMO_WEEKLY_ACTIVITY } from './demo-data';

const noop = () => {};
const SUGGESTIONS = [
  { ...DEMO_PEOPLE.pat, cover: 'linear-gradient(135deg, #0062c4, #0083fe)' },
  { ...DEMO_PEOPLE.nina, cover: 'linear-gradient(135deg, #07142e, #0062c4)' },
] as const;

/**
 * Projection of `FeedRightSidebar` (search, streak card, follow suggestions,
 * study progress and footer links) with fixed data: the real rail fetches the
 * weekly activity and the suggestions. It stays put between scenes, so nothing in it
 * plays an entrance.
 */
export function DemoRightRail({ trailXp }: { trailXp: number }) {
  const { text } = useLocalizedText();
  return (
    <aside
      data-testid="secondary-column"
      className="sticky top-0 flex h-full w-[380px] shrink-0 flex-col gap-4 overflow-hidden p-5 [&>*]:shrink-0 [&_*]:animate-none!"
    >
      <div className="flex w-full">
        <ExploreSearchField value="" onChange={noop} compact />
      </div>

      <FeedEngagementCard
        streak={DEMO_USER.streak}
        weeklyActivity={DEMO_WEEKLY_ACTIVITY}
        lastActiveAt={DEMO_USER.last_active_at}
        currentDate={DEMO_NOW}
      />

      <section className={card.card} aria-labelledby="demo-rail-follow-title">
        <h2 id="demo-rail-follow-title" className={card.title}>
          {text('Quem seguir', 'Who to follow')}
        </h2>
        <ul className={follow.list}>
          {SUGGESTIONS.map((person) => (
            <li key={person.id} className={follow.card}>
              <span className={follow.identity}>
                <span className={follow.banner} style={{ background: person.cover }} />
                <span className={follow.avatar}>
                  <AuthorAvatar username={person.username} size="md" className="!h-13 !w-13" />
                </span>
                <span className={follow.copy}>
                  <span className={follow.nameRow}>
                    <span className={follow.name}>{person.name}</span>
                    <LevelBadge totalXp={person.total_xp} />
                  </span>
                  <span className={follow.handle}>@{person.username}</span>
                  <span className={follow.reason}>
                    {text('Também explora JavaScript', 'Also explores JavaScript')}
                  </span>
                </span>
              </span>
              <button type="button" className={follow.follow} tabIndex={-1}>
                {text('Seguir', 'Follow')}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <MyStudies trails={[{ language: 'JS', xp: trailXp }]} />

      <footer className="px-6 py-2 text-[13px] leading-relaxed text-[color-mix(in_srgb,var(--color-dd-text)_62%,var(--color-dd-bg))]">
        <div className="flex flex-wrap gap-x-2.5 gap-y-1">
          <span>{text('Termos de Serviço', 'Terms of Service')}</span>
          <span>{text('Privacidade', 'Privacy')}</span>
          <span>{text('Diretrizes', 'Guidelines')}</span>
          <span>{text('Sobre', 'About')}</span>
          <span>© 2026 Stacklyst</span>
        </div>
      </footer>
    </aside>
  );
}

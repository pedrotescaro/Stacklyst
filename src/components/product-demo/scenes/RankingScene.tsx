'use client';

import type { MotionValue } from 'framer-motion';
import {
  RankingFilters,
  RankingHeading,
  RankingResults,
} from '@/app/leaderboard/MobileRankingBoard';
import { FeedRankingSwitcher, feedRankingSurfaceClassName } from '@/components/FeedRankingSwitcher';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import boardStyles from '@/app/leaderboard/MobileRankingBoard.module.css';
import { DemoShell } from '../DemoShell';
import { DemoRightRail } from '../DemoRightRail';
import { Cascade, CascadeItem, useCounter } from '../demo-motion';
import { DEMO_USER, demoRanking } from '../demo-data';
import { usePhase } from '../timeline';

const noop = () => {};

/** Beats: XP counter reaches the next level, then the rows reorder. */
export const RANKING_MARKS = [2.4, 3.8] as const;
export const RANKING_START_XP = DEMO_USER.total_xp + DEMO_USER.lesson_xp;
export const RANKING_END_XP = 1500;

export function RankingScene({ clock, mobile }: { clock: MotionValue<number>; mobile: boolean }) {
  const { text } = useLocalizedText();
  const phase = usePhase(clock, RANKING_MARKS);
  const userXp = useCounter(
    clock,
    RANKING_START_XP,
    RANKING_END_XP,
    RANKING_MARKS[0],
    RANKING_MARKS[0] + 1
  );
  // Until the server re-ranks, the row keeps its place with the fresh XP.
  const rows =
    phase >= 2
      ? demoRanking(userXp)
      : demoRanking(RANKING_START_XP).map((row) =>
          row.username === DEMO_USER.username ? { ...row, xp: userXp } : row
        );
  const climbed = phase >= 2;

  return (
    <DemoShell route="ranking" mobile={mobile} rail={<DemoRightRail trailXp={userXp} />}>
      <h1 className="sr-only">{text('Ranking de XP', 'XP ranking')}</h1>
      <Cascade
        as="section"
        className={`${boardStyles.board} ${feedRankingSurfaceClassName}`}
        aria-label={text('Ranking', 'Ranking')}
      >
        <CascadeItem>
          <FeedRankingSwitcher active="ranking" />
          <RankingFilters scope="GLOBAL" period={null} onScope={noop} onPeriod={noop} />
        </CascadeItem>
        <CascadeItem>
          <RankingHeading scope="GLOBAL" period={null} mood={climbed ? 'happy' : 'idle'} />
          <RankingResults rows={rows} username={DEMO_USER.username} />
        </CascadeItem>
      </Cascade>
    </DemoShell>
  );
}

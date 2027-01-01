import Link from 'next/link';
import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Bot } from '@/components/home/Bot';
import { GameIcon } from '@/components/GameIcon';
import { Coin } from '@/components/mundinho/PixelArt';
import { TrailCourseSelector } from '@/app/trails/TrailCourseSelector';
import type { TrailCourseOption } from '@/app/trails/TrailCourseSelector';
import type { TrailCourseCode } from '@/app/trails/TrailLanguageLogo';
import { StreakPopover } from '@/components/StreakPopover';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './TrailResources.module.css';
import cards from './TrailsProgressSidebar.module.css';

export interface TrailDailyProgress {
  xpEarned: number;
  correctAnswers: number;
  trailActivities: number;
}

interface TrailsProgressSidebarProps {
  activeLanguage: TrailCourseCode;
  courses: TrailCourseOption[];
  onSelectCourse: (language: TrailCourseCode) => void;
  totalXp: number;
  gems?: number;
  streak: number;
  lastActiveAt?: string | null;
  globalRank: number;
  totalParticipants: number;
  username: string;
  avatarUrl?: string | null;
  dailyProgress: TrailDailyProgress;
  weeklyActivity?: ReadonlyMap<number, number>;
  variant?: 'trails' | 'profile';
  allowAddingCourses?: boolean;
}

function formatMetric(value: number, locale = 'pt-BR') {
  return Math.max(0, value).toLocaleString(locale);
}

function clampProgress(value: number, goal: number) {
  return Math.min(Math.max(0, value), goal);
}

function MissionProgress({
  label,
  progress,
  goal,
  icon,
}: {
  label: string;
  progress: number;
  goal: number;
  icon: ReactNode;
}) {
  const current = clampProgress(progress, goal);
  const completed = current >= goal;
  const percentage = goal > 0 ? (current / goal) * 100 : 0;

  return (
    <li className={cards.mission} data-done={completed}>
      <span aria-hidden="true" className={cards.missionIcon}>
        {completed ? <Check size={22} strokeWidth={3.5} /> : icon}
      </span>
      <div className={cards.missionBody}>
        <p>
          <span>{label}</span>
          <span className={cards.count}>
            {current}/{goal}
          </span>
        </p>
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={current}
          className={cards.meter}
        >
          <div style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </li>
  );
}

/** Podium with the learner on it: blocks rise once and the robot stands on theirs. */
function Podium({ rank }: { rank: number }) {
  // Second, first and third place, left to right. Out of the podium it waits beside it.
  const spot = rank === 1 ? 'first' : rank === 2 ? 'second' : rank === 3 ? 'third' : 'floor';
  return (
    <div className={cards.podium} data-spot={spot} aria-hidden="true">
      <span>2</span>
      <span>1</span>
      <span>3</span>
      <div className={cards.robot}>
        <Bot mood={rank <= 3 ? 'happy' : 'idle'} />
      </div>
    </div>
  );
}

export function TrailsProgressSidebar({
  activeLanguage,
  courses,
  onSelectCourse,
  totalXp,
  gems = 0,
  streak,
  lastActiveAt,
  globalRank,
  totalParticipants,
  dailyProgress,
  weeklyActivity,
  variant = 'trails',
  allowAddingCourses = true,
}: TrailsProgressSidebarProps) {
  const { locale, text } = useLocalizedText();
  const rankMessage =
    globalRank <= 3
      ? text('Você está no pódio. Continue assim!', 'You are on the podium. Keep it up!')
      : text(
          globalRank === 4
            ? 'Falta 1 posição para o pódio.'
            : `Faltam ${globalRank - 3} posições para o pódio.`,
          `${globalRank - 3} ${globalRank - 3 === 1 ? 'place' : 'places'} away from the podium.`
        );

  return (
    <aside
      data-testid={variant === 'profile' ? 'profile-progress-sidebar' : 'trails-progress-sidebar'}
      aria-label={
        variant === 'profile'
          ? text('Progresso e missões do perfil', 'Profile progress and missions')
          : text('Progresso e missões da trilha', 'Trail progress and missions')
      }
      className={[
        'sticky top-0 hidden h-screen w-[380px] shrink-0 flex-col gap-4 overflow-y-auto border-l border-dd-border p-5 scrollbar-none xl:flex',
      ].join(' ')}
    >
      <div className={styles.resources} data-testid="trail-rail-resources">
        <div className={styles.resource}>
          <TrailCourseSelector
            activeLanguage={activeLanguage}
            courses={courses}
            onSelectCourse={onSelectCourse}
            variant="rail"
            allowAddingCourses={allowAddingCourses}
          />
        </div>

        <StreakPopover
          streak={streak}
          lastActiveAt={lastActiveAt}
          weeklyActivity={weeklyActivity}
          triggerClassName={`${styles.resource} ${styles.streak}`}
        >
          <GameIcon name="flame" data-testid="streak-flame" className="h-6 w-6 shrink-0" />
          <span className="truncate text-xs font-black text-dd-text">{formatMetric(streak)}</span>
        </StreakPopover>

        <div
          title={`${formatMetric(totalXp, locale)} ${text('XP total', 'total XP')}`}
          className={styles.resource}
        >
          <GameIcon name="bolt" className="h-6 w-6 shrink-0" />
          <span className="truncate text-xs font-black text-dd-text">{formatMetric(totalXp)}</span>
        </div>

        <div
          title={`${formatMetric(gems, locale)} ${text('gemas', 'gems')}`}
          className={styles.resource}
        >
          <Coin className="h-6 w-6 shrink-0 drop-shadow-[0_2px_6px_rgba(250,204,21,0.5)]" />
          <span className="truncate text-xs font-black text-dd-text">{formatMetric(gems)}</span>
        </div>
      </div>

      <section aria-labelledby="trail-ranking-title" className={cards.card}>
        <h2 id="trail-ranking-title" className={cards.title}>
          {text('Classificação', 'Ranking')}
        </h2>
        <Podium rank={globalRank} />
        <p className={cards.rank}>
          {text(`${globalRank}º lugar`, `Rank ${globalRank}`)}
          <span>
            {text('de', 'of')} {Math.max(totalParticipants, globalRank).toLocaleString(locale)}
          </span>
        </p>
        <p className={cards.text}>{rankMessage}</p>
        <Link href="/ranking" className={cards.button}>
          {text('Ver ranking', 'View ranking')}
        </Link>
      </section>

      <section aria-labelledby="daily-missions-title" className={cards.card}>
        <h2 id="daily-missions-title" className={cards.title}>
          {text('Desafios diários', 'Daily challenges')}
        </h2>
        <ul className={cards.missions}>
          <MissionProgress
            label={text('Ganhe 30 XP em trilhas', 'Earn 30 XP in trails')}
            progress={dailyProgress.xpEarned}
            goal={30}
            icon={<GameIcon name="bolt" />}
          />
          <MissionProgress
            label={text('Acerte 3 exercícios', 'Get 3 exercises right')}
            progress={dailyProgress.correctAnswers}
            goal={3}
            icon={<GameIcon name="target" />}
          />
          <MissionProgress
            label={text('Responda 1 exercício da trilha', 'Complete 1 trail exercise')}
            progress={dailyProgress.trailActivities}
            goal={1}
            icon={<GameIcon name="flame" />}
          />
        </ul>
      </section>
    </aside>
  );
}

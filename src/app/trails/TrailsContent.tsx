'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ChevronRight, MapPinned } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { TrailResourceBar } from './TrailResourceBar';
import { TrailsProgressSidebar, type TrailDailyProgress } from './TrailsProgressSidebar';
import type { TrailCourseOption } from './TrailCourseSelector';
import type { TrailLanguageCode, TrailCourseCode } from './TrailLanguageLogo';
import { getCourseKnowledgeNodes, getCourseLearningPaths } from './trailCourseKnowledge';
import type { KnowledgeMapData } from '@/lib/learning/types';
import { LearningJourney } from './LearningJourney';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { localizeKnowledgeMap } from '@/lib/learning/catalogEnglish';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TrailsContentProps {
  user: {
    id: string;
    username: string;
    avatar_url: string | null;
    total_xp: number;
    streak: number;
    last_active_at?: string | null;
  };
  knowledgeMap: KnowledgeMapData;
  initialCourses: TrailCourseOption[];
  initialActiveLanguage: TrailLanguageCode;
  gems: number;
  globalRank: number;
  totalParticipants: number;
  dailyProgress: TrailDailyProgress;
  initialPathSlug?: string;
  initialSectionNumber?: number;
  jumpUnlockIds?: readonly string[];
  completedLessonIds?: readonly string[];
  lessonStars?: Readonly<Record<string, number>>;
  completedBossIds?: readonly string[];
}
export function TrailsContent({
  user,
  knowledgeMap: sourceKnowledgeMap,
  initialCourses,
  initialActiveLanguage,
  gems,
  globalRank,
  totalParticipants,
  dailyProgress,
  initialPathSlug,
  lessonStars,
  completedBossIds,
}: TrailsContentProps) {
  const router = useRouter();
  const [selectedCourses, setSelectedCourses] = useState(initialCourses);
  const { text, language } = useLocalizedText();
  const knowledgeMap = useMemo(
    () => localizeKnowledgeMap(sourceKnowledgeMap, language),
    [sourceKnowledgeMap, language]
  );
  const [activeLanguage, setActiveLanguage] = useState(initialActiveLanguage);
  const [pathId, setPathId] = useState(initialPathSlug ?? '');
  const nodes = useMemo(
    () => getCourseKnowledgeNodes(knowledgeMap.nodes, activeLanguage),
    [knowledgeMap.nodes, activeLanguage]
  );
  const paths = useMemo(
    () => getCourseLearningPaths(knowledgeMap.paths, nodes),
    [knowledgeMap.paths, nodes]
  );
  const path =
    paths.find((p) => p.id === pathId || p.slug === pathId) ??
    paths.find((p) => p.id === `foundations-${activeLanguage.toLowerCase()}`) ??
    paths[0];
  // Fresh server state on return and when another device has changed progress.
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === 'visible') router.refresh();
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [router]);
  function selectCourse(language: TrailCourseCode) {
    if (language === 'ENADE') {
      router.push('/trails/enade');
      return;
    }
    setSelectedCourses((current) =>
      current.map((c) => (c.language === language ? { ...c, started: true } : c))
    );
    setActiveLanguage(language);
    setPathId(`foundations-${language.toLowerCase()}`);
    void fetch('/api/trails/course-preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        activeLanguage: language,
        startedLanguages: [
          ...new Set(
            selectedCourses
              .filter((c) => c.started)
              .map((c) => c.language)
              .concat(language)
          ),
        ],
      }),
    });
  }
  const lessonsDone = (item: { completedNodes: number; totalNodes: number }) =>
    text(
      `${item.completedNodes} de ${item.totalNodes} lições`,
      `${item.completedNodes} of ${item.totalNodes} lessons`
    );
  return (
    <div className="dd-platform-shell relative min-h-screen bg-dd-bg">
      <Sidebar user={user} />
      <div className="dd-platform-body mx-auto flex w-full min-w-0 flex-grow xl:max-w-[1660px]">
        <main className="dd-platform-main min-w-0 flex-1 pb-20">
          <header className="sticky top-0 z-30 flex min-h-16 flex-wrap items-center justify-between gap-x-3 bg-dd-bg px-4 py-2">
            <Link
              href="/trails"
              className="dd-focus-ring inline-flex min-h-11 items-center gap-2 rounded-full pr-4 text-[15px] font-bold text-dd-text transition-colors hover:text-dd-accent"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              {text('Todas as trilhas', 'All trails')}
            </Link>
            <div className="min-w-0 xl:hidden">
              <TrailResourceBar
                activeLanguage={activeLanguage}
                courses={selectedCourses}
                onSelectCourse={selectCourse}
                streak={user.streak}
                lastActiveAt={user.last_active_at}
                totalXp={user.total_xp}
                gems={gems}
              />
            </div>
          </header>
          {path ? (
            <LearningJourney
              key={`${user.id}:${path.id}`}
              userId={user.id}
              nodes={nodes}
              path={path}
              language={activeLanguage}
              stars={lessonStars}
              completedBossIds={completedBossIds}
              pathPicker={
                paths.length > 1 && (
                  <Select
                    value={path.id}
                    onValueChange={(value) => {
                      if (typeof value === 'string' && value) setPathId(value);
                    }}
                  >
                    <SelectTrigger
                      aria-label={text('Trocar de trilha', 'Switch trail')}
                      className="min-h-12 w-auto justify-center gap-2 rounded-full border-0 bg-dd-surface px-5 text-base font-bold text-dd-text transition-colors hover:bg-dd-border"
                    >
                      <SelectValue>{text('Trocar de trilha', 'Switch trail')}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {paths.map((item) => (
                        <SelectItem
                          key={item.id}
                          value={item.id}
                          label={`${item.title} · ${lessonsDone(item)}`}
                          className="min-h-14"
                        >
                          <span className="grid min-w-0 gap-0.5">
                            <span className="break-words font-bold text-dd-text">{item.title}</span>
                            <span className="text-sm tabular-nums text-dd-muted">
                              {lessonsDone(item)}
                            </span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )
              }
            />
          ) : (
            <div className="p-8 text-dd-muted">
              <MapPinned className="mb-3" />
              <p>
                {text(
                  'Nenhum conteúdo publicado nesta linguagem.',
                  'No content published in this language.'
                )}
              </p>
            </div>
          )}
          <div className="mx-auto max-w-3xl px-4 sm:px-8">
            <Link
              href="/trails/enade"
              className="dd-focus-ring flex min-h-14 items-center justify-between gap-3 rounded-2xl px-1 text-[15px] font-semibold text-dd-muted transition-colors hover:text-dd-text"
            >
              {text('Simulados do ENADE', 'ENADE practice exams')}
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </main>
        <TrailsProgressSidebar
          activeLanguage={activeLanguage}
          courses={selectedCourses}
          onSelectCourse={selectCourse}
          totalXp={user.total_xp}
          gems={gems}
          streak={user.streak}
          lastActiveAt={user.last_active_at}
          globalRank={globalRank}
          totalParticipants={totalParticipants}
          username={user.username}
          avatarUrl={user.avatar_url}
          dailyProgress={dailyProgress}
        />
      </div>
    </div>
  );
}

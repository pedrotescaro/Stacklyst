'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { JourneyOverview } from '@/app/trails/JourneyOverview';
import { JourneyPath, type JourneyStop } from '@/app/trails/JourneyPath';
import { TrailResourceBar } from '@/app/trails/TrailResourceBar';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { useIsomorphicLayoutEffect } from '@/components/home/scroll';
import { useDemoStill } from '../../DemoPrewarm';
import { Cascade, CascadeItem } from '../../demo-motion';
import { DEMO_COURSES, DEMO_USER, demoCopy } from '../../demo-data';

const noop = () => {};

export interface TrailJourneyProps {
  /** Whether the third lesson of unit 1 is already completed. */
  thirdCompleted: boolean;
  totalXp: number;
  gems: number;
  /** Brings the current lesson into view (the real page scrolls to it). */
  focusNode: boolean;
  /** The robot's way from the completed lesson to the next one. */
  robotProgress: MotionValue<number>;
}

const CURRENT_ID = 'learn-js-variables';
const NEXT_ID = 'learn-js-booleans';

/** `TrailsContent` with demo data: the header, the title and the very same path. */
export function TrailJourney({
  thirdCompleted,
  totalXp,
  gems,
  focusNode,
  robotProgress,
}: TrailJourneyProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const still = useDemoStill();
  const { course, lessons, nextUnit } = demoCopy(text).trails;
  const content = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  // Mirrors `scrollIntoView` on the real page: slides the column up to the lesson.
  useIsomorphicLayoutEffect(() => {
    const element = content.current;
    const node = element?.querySelector(`#${CURRENT_ID}`);
    if (!element || !node || !focusNode) {
      setOffset(0);
      return;
    }
    const box = element.getBoundingClientRect();
    const scale = element.offsetWidth ? box.width / element.offsetWidth : 1;
    const top = (node.getBoundingClientRect().top - box.top) / scale;
    const viewport = element.parentElement?.clientHeight ?? 800;
    setOffset(Math.min(0, viewport * 0.36 - top));
  }, [focusNode]);

  const stop = (
    { id, title }: { id: string; title: string },
    state: JourneyStop['state'],
    completedExercises: number
  ): JourneyStop => ({
    id,
    title,
    kind: 'lesson',
    state,
    started: completedExercises > 0,
    exercises: 2,
    completedExercises,
  });
  const units = [
    {
      title: course.unitTitles[0]!,
      stops: lessons.map((lesson, index) =>
        index < 2 || thirdCompleted ? stop(lesson, 'done', 2) : stop(lesson, 'current', 1)
      ),
    },
    {
      title: course.unitTitles[1]!,
      stops: nextUnit.map((lesson, index) =>
        stop(lesson, thirdCompleted && index === 0 ? 'current' : 'locked', 0)
      ),
    },
  ];

  return (
    <motion.div
      ref={content}
      animate={{ y: offset }}
      // The column slides on its own layer instead of repainting the scene.
      style={{ willChange: 'transform' }}
      transition={reduced || still ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      data-testid="demo-journey"
    >
      <Cascade>
        <CascadeItem
          as="header"
          className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 bg-dd-bg px-4 py-2"
        >
          <span className="inline-flex min-h-11 items-center gap-2 pr-4 text-[15px] font-bold text-dd-text">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            {text('Todas as trilhas', 'All trails')}
          </span>
          <div className="min-w-0 xl:hidden">
            <TrailResourceBar
              activeLanguage="JS"
              courses={[...DEMO_COURSES]}
              onSelectCourse={noop}
              streak={DEMO_USER.streak}
              lastActiveAt={DEMO_USER.last_active_at}
              totalXp={totalXp}
              gems={gems}
            />
          </div>
        </CascadeItem>
        <section
          aria-labelledby="journey-title"
          className="mx-auto w-full max-w-3xl px-4 pb-24 sm:px-8"
        >
          <CascadeItem>
            <JourneyOverview
              title={course.title}
              description={course.description}
              completedLessons={thirdCompleted ? 3 : 2}
              totalLessons={course.totalLessons}
              picker={
                <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-dd-surface px-5 text-base font-bold text-dd-text">
                  {text('Trocar de trilha', 'Switch trail')}
                  <ChevronDown className="size-4 text-dd-muted" aria-hidden="true" />
                </span>
              }
            />
          </CascadeItem>
          <CascadeItem>
            <JourneyPath
              units={units}
              pathId="demo-foundations-js"
              robotAt={thirdCompleted ? NEXT_ID : CURRENT_ID}
              robotFrom={thirdCompleted ? CURRENT_ID : undefined}
              robotProgress={robotProgress}
            />
          </CascadeItem>
        </section>
      </Cascade>
    </motion.div>
  );
}

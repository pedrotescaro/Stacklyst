'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'framer-motion';
import type { KnowledgeMapNode, LearningPathSummary } from '@/lib/learning/types';
import { isKnowledgeCompleted } from '@/lib/learning/progress';
import { learningBossId } from '@/lib/learning/boss-ids';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { JourneyOverview } from './JourneyOverview';
import { JourneyPath, type JourneyUnit } from './JourneyPath';

const HOP_SECONDS = 0.95;
/** Gives the page time to scroll to the lesson before the robot leaves. */
const HOP_DELAY = 0.7;

export function getJourneyItems(path: LearningPathSummary, nodes: KnowledgeMapNode[]) {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  return path.nodeIds.flatMap((id) => {
    const node = byId.get(id);
    return node ? [node] : [];
  });
}

function nodeHref(node: KnowledgeMapNode, returnTo: string) {
  const exercise = node.exercises.find((e) => !e.completed) ?? node.exercises[0];
  return node.lessonId
    ? `/lesson/${node.lessonId}?returnTo=${encodeURIComponent(returnTo)}`
    : exercise
      ? `/lesson/${exercise.slug}?mode=workspace&returnTo=${encodeURIComponent(returnTo)}`
      : undefined;
}

const store = {
  get(key: string) {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null; // Position memory is optional.
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      /* Navigation works without storage. */
    }
  },
};

/** The learner's trail: what it is, how far along they are and one obvious next lesson. */
export function LearningJourney({
  nodes,
  path,
  language,
  userId,
  stars = {},
  completedBossIds = [],
  pathPicker,
}: {
  nodes: KnowledgeMapNode[];
  path: LearningPathSummary;
  language: string;
  userId: string;
  /** Best star rating per lesson id (1–3). */
  stars?: Readonly<Record<string, number>>;
  /** Unit bosses already defeated. */
  completedBossIds?: readonly string[];
  /** Control that switches to another trail of the same language. */
  pathPicker?: ReactNode;
}) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const items = useMemo(() => getJourneyItems(path, nodes), [path, nodes]);
  const next = items.find(
    (node) => !isKnowledgeCompleted(node.status) && node.status !== 'NOT_STARTED'
  );
  const robotAt = next?.id ?? items.at(-1)?.id ?? '';
  const finished = items.length > 0 && items.every((node) => isKnowledgeCompleted(node.status));
  const returnTo = `/trails?view=map&path=${path.slug}&language=${language}`;
  const scrollKey = `learning-scroll:${userId}:${path.id}`;
  const robotKey = `mascot-position:learning:${userId}:${language}:${path.id}`;

  const units = useMemo<JourneyUnit[]>(() => {
    const defeated = new Set(completedBossIds);
    return [...new Set(items.map((node) => node.category))].map((title) => {
      const unitItems = items.filter((node) => node.category === title);
      const bossId = learningBossId(unitItems[0]!.id);
      const unlocked = unitItems.every((node) => isKnowledgeCompleted(node.status));
      return {
        title,
        stops: unitItems.map((node) => ({
          id: node.id,
          title: node.title,
          kind: node.activityKind ?? 'lesson',
          state: isKnowledgeCompleted(node.status)
            ? 'done'
            : node.id === next?.id
              ? 'current'
              : node.status === 'NOT_STARTED' || !nodeHref(node, returnTo)
                ? 'locked'
                : 'open',
          started: node.status === 'IN_PROGRESS',
          exercises: node.exercises.length,
          completedExercises: node.completedExercises,
          stars: stars[node.id],
          missing: node.prerequisites
            .filter((item) => item.relation === 'REQUIRED' && !item.completed)
            .map((item) => item.title),
          href: nodeHref(node, returnTo),
        })),
        boss: {
          id: bossId,
          state: defeated.has(bossId) ? 'done' : unlocked ? 'open' : 'locked',
          stars: stars[bossId],
          href: `/lesson/${bossId}?returnTo=${encodeURIComponent(returnTo)}`,
        },
      };
    });
  }, [items, next?.id, returnTo, stars, completedBossIds]);

  // Coming back from a lesson, the robot hops from where it was to the new one.
  const [robotFrom, setRobotFrom] = useState<string>();
  const progress = useMotionValue(1);
  useEffect(() => {
    if (!robotAt) return;
    const ids = items.map((node) => node.id);
    const previous = store.get(robotKey);
    // Going back to the page returns to the lesson that was open, or to the next one.
    if (store.get(scrollKey))
      document
        .getElementById(robotAt)
        ?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
    const hops =
      previous && ids.includes(previous) ? ids.indexOf(robotAt) - ids.indexOf(previous) : 0;
    if (reduced || !previous || hops <= 0) {
      store.set(robotKey, robotAt);
      return;
    }
    progress.set(0);
    setRobotFrom(previous);
    const run = animate(progress, 1, {
      duration: Math.min(hops, 5) * HOP_SECONDS,
      delay: HOP_DELAY,
      ease: 'linear',
      onComplete: () => {
        store.set(robotKey, robotAt);
        setRobotFrom(undefined);
      },
    });
    return () => {
      run.stop();
      progress.set(1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs when the learner moves forward
  }, [robotAt, robotKey]);

  return (
    <section
      aria-labelledby="journey-title"
      className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-8"
    >
      <JourneyOverview
        title={path.title}
        description={path.description}
        completedLessons={path.completedNodes}
        totalLessons={items.length}
        picker={pathPicker}
        note={
          finished &&
          text(
            'Trilha concluída. Você pode revisar qualquer lição.',
            'Trail completed. You can review any lesson.'
          )
        }
      />
      <JourneyPath
        units={units}
        pathId={path.id}
        robotAt={robotAt}
        robotFrom={robotFrom}
        robotProgress={progress}
        finished={finished}
        onOpen={(id) => store.set(scrollKey, id)}
      />
    </section>
  );
}

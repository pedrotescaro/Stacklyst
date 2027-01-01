'use client';

import { useMemo, useState } from 'react';
import { useMotionValueEvent, type MotionValue } from 'framer-motion';

/**
 * Scenes of the walkthrough, in story order. Each scene has its own clock, in
 * seconds; beats inside a scene are marks on that clock. The visitor's scroll
 * turns the clocks: `screens` is how many screen heights a scene lasts.
 */
export const SCENES = [
  { id: 'feed', duration: 9.5, screens: 0.95 },
  { id: 'trails', duration: 25, screens: 2.7 },
  { id: 'ranking', duration: 8, screens: 0.8 },
  { id: 'profile', duration: 9.5, screens: 0.9 },
] as const;
export type SceneId = (typeof SCENES)[number]['id'];

/** Stagger between cascading elements inside a scene, in seconds. */
export const CASCADE_STAGGER = 0.05;

/** Height of the whole walkthrough, in screens. */
export const TOUR_SCREENS = SCENES.reduce((sum, scene) => sum + scene.screens, 0);
/** Share of each scene's scroll in which its last state stands still. */
const REST = 0.1;

/**
 * Where a scroll position (0 to 1) falls in the walkthrough: the scene on
 * screen and the clock of every scene. Scenes behind are finished and scenes
 * ahead have not started, so going back up plays the same story in reverse.
 */
export function tourAt(progress: number) {
  const position = Math.max(0, Math.min(1, progress)) * TOUR_SCREENS;
  let start = 0;
  let index = 0;
  const times = SCENES.map((scene, i) => {
    if (i > 0 && position >= start - 1e-6) index = i;
    const time = ((position - start) / (scene.screens * (1 - REST))) * scene.duration;
    start += scene.screens;
    return Math.max(0, Math.min(scene.duration, time));
  });
  return { index, times };
}

/** Smoothstep between two clock marks, clamped to [0, 1]. */
export function smooth(from: number, to: number, time: number) {
  const p = Math.max(0, Math.min(1, (time - from) / (to - from)));
  return p * p * (3 - 2 * p);
}

/** Linear progress between two clock marks, clamped to [0, 1]. */
export function ramp(from: number, to: number, time: number) {
  return Math.max(0, Math.min(1, (time - from) / (to - from)));
}

/** Number of marks already reached by the clock. */
export function phaseAt(marks: readonly number[], time: number) {
  let phase = 0;
  for (const mark of marks) if (time >= mark) phase++;
  return phase;
}

/**
 * Discrete beat index derived from a scene clock. Only re-renders when the
 * beat changes, so continuous values stay on MotionValues.
 */
export function usePhase(clock: MotionValue<number>, marks: readonly number[]) {
  const [phase, setPhase] = useState(() => phaseAt(marks, clock.get()));
  useMotionValueEvent(clock, 'change', (time) => {
    const next = phaseAt(marks, time);
    setPhase((previous) => (previous === next ? previous : next));
  });
  return phase;
}

/**
 * Named beats: `reached('lesson')` is true once the clock passed that mark.
 * `marks` must be a module-level constant so the sorted order is stable.
 */
export function useBeats<T extends Record<string, number>>(clock: MotionValue<number>, marks: T) {
  const sorted = useMemo(
    () => Object.entries(marks).sort((left, right) => left[1] - right[1]),
    [marks]
  );
  const phase = usePhase(
    clock,
    sorted.map(([, mark]) => mark)
  );
  return (name: keyof T) => phase > sorted.findIndex(([key]) => key === name);
}

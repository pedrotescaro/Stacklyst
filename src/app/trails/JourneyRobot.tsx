'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { Bot, type BotMood } from '@/components/home/Bot';
import { clamp, mix } from '@/components/home/scroll';
import styles from './JourneyPath.module.css';

interface Point {
  x: number;
  y: number;
}

/** Longer walks skip the first blocks instead of dragging on. */
const MAX_HOPS = 5;

/** Where the robot is `p` (0 to 1) of the way along its blocks, one hop per block. */
export function hopAt(points: readonly Point[], p: number) {
  if (points.length < 2) return { ...(points[0] ?? { x: 0, y: 0 }), squash: 0 };
  const hops = points.length - 1;
  const at = clamp(p) * hops;
  const index = Math.min(hops - 1, Math.floor(at));
  const t = at - index;
  const [from, to] = [points[index]!, points[index + 1]!];
  const height = 34 + Math.abs(to.y - from.y) * 0.16;
  return {
    x: mix(from.x, to.x, t),
    y: mix(from.y, to.y, t * t * (3 - 2 * t)) - height * 4 * t * (1 - t),
    // Crouches as it leaves and lands, stretches in the air.
    squash: 0.16 * (1 - Math.min(1, Math.min(t, 1 - t) / 0.16)) - 0.07 * Math.sin(Math.PI * t),
  };
}

/** Spots from `from` to `at` in reading order. A closed unit counts as one stop. */
function readSpots(container: HTMLElement, at: string, from?: string): Point[] {
  const all = Array.from(container.querySelectorAll<HTMLElement>('[data-robot-spot]'));
  const end = all.findIndex((spot) => spot.dataset.robotSpot === at);
  if (end < 0) return [];
  const start = from ? all.findIndex((spot) => spot.dataset.robotSpot === from) : end;
  const walk = all.slice(start >= 0 && start < end ? start : end, end + 1);
  const box = container.getBoundingClientRect();
  // The walkthrough draws the page scaled down; measures come back to page pixels.
  const scale = container.offsetWidth ? box.width / container.offsetWidth : 1;
  const seen = new Set<Element>();
  return walk.flatMap((spot) => {
    const unit = spot.closest<HTMLElement>('[data-open]');
    const element =
      unit?.dataset.open === 'false'
        ? (unit.querySelector<HTMLElement>('[data-robot-unit]') ?? spot)
        : spot;
    if (seen.has(element)) return [];
    seen.add(element);
    const rect = element.getBoundingClientRect();
    return [{ x: (rect.left - box.left) / scale, y: (rect.top - box.top) / scale }];
  });
}

/** The Stacklyst robot on the trail: it hops block by block and says where the learner is. */
export function JourneyRobot({
  containerRef,
  at,
  from,
  progress,
  lookX,
  lookY,
  mood,
  says,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  at: string;
  from?: string;
  progress: MotionValue<number>;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  mood: BotMood | null;
  says: string;
}) {
  const reduced = useReducedMotion();
  const points = useRef<Point[]>([]);
  // The hop runs on motion values: no React render per frame.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const jump = useMotionValue(0);
  const [placed, setPlaced] = useState(false);
  const [walking, setWalking] = useState(false);
  const [poked, setPoked] = useState(0);
  const [cheering, setCheering] = useState(false);
  const wasWalking = useRef(false);

  const place = (p: number) => {
    if (!points.current.length) return;
    const next = hopAt(points.current, p);
    x.set(next.x);
    y.set(next.y);
    scaleY.set(1 - next.squash * (p > 0 && p < 1 ? 1 : 0));
    scaleX.set(1 + next.squash * (p > 0 && p < 1 ? 0.8 : 0));
    setWalking(p < 1 && points.current.length > 1);
  };

  // Not a layout effect: the container is attached after the effects of its children.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      points.current = readSpots(container, at, from).slice(-(MAX_HOPS + 1));
      place(progress.get());
      setPlaced(points.current.length > 0);
    };
    measure();
    // Opening a unit moves the blocks a little every frame; the robot rides along.
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `place` only reads refs and motion values
  }, [at, from, containerRef, progress]);
  useMotionValueEvent(progress, 'change', place);

  // Drops onto its block when the page opens.
  useEffect(() => {
    if (!placed || reduced) return;
    jump.set(-46);
    const run = animate(jump, 0, { type: 'spring', stiffness: 320, damping: 15 });
    return () => run.stop();
  }, [placed, reduced, jump]);

  // Glad to arrive, then back to waiting.
  useEffect(() => {
    if (walking) wasWalking.current = true;
    else if (wasWalking.current) {
      wasWalking.current = false;
      setCheering(true);
    }
  }, [walking]);
  useEffect(() => {
    if (!cheering && !poked) return;
    const timer = window.setTimeout(() => {
      setCheering(false);
      setPoked(0);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [cheering, poked]);

  return (
    <motion.div
      className={styles.robot}
      data-testid="trail-robot"
      data-walking={walking}
      aria-hidden="true"
      style={{ x, y, opacity: placed ? 1 : 0 }}
    >
      <span className={styles.says} data-hidden={walking}>
        {says}
      </span>
      <motion.div className={styles.robotBody} style={{ scaleX, scaleY }}>
        <motion.div
          style={{ y: jump }}
          onClick={() => {
            setPoked((count) => count + 1);
            if (!reduced)
              animate(jump, [0, -34, 0], { duration: 0.46, ease: ['easeOut', 'easeIn'] });
          }}
        >
          <Bot
            mood={mood ?? (walking ? 'effort' : cheering || poked ? 'happy' : 'idle')}
            lookX={lookX}
            lookY={lookY}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

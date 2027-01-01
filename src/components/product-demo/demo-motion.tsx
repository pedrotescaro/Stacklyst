'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from 'framer-motion';
import { cn } from '@/lib/cn';
import { CASCADE_STAGGER, ramp, smooth } from './timeline';
import { useDemoStill } from './DemoPrewarm';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const cascadeContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: CASCADE_STAGGER, delayChildren: 0.05 } },
};
const cascadeItem: Variants = {
  hidden: { opacity: 1, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE_OUT } },
};
const staticItem: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0, transition: { duration: 0 } },
};

type CascadeTag = 'div' | 'section' | 'article' | 'header' | 'main' | 'footer';

/**
 * Elements inside a scene settle one after another. They only move, already visible: fading each
 * one in left a fast scroll looking at an empty column.
 */
export function Cascade({
  children,
  className,
  as = 'div',
  ...rest
}: { children: ReactNode; className?: string; as?: CascadeTag } & Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'className'
>) {
  const Component = motion[as];
  return (
    <Component
      {...(rest as object)}
      className={className}
      variants={cascadeContainer}
      initial="hidden"
      animate="show"
    >
      {children}
    </Component>
  );
}

export function CascadeItem({
  children,
  className,
  as = 'div',
  ...rest
}: { children?: ReactNode; className?: string; as?: CascadeTag } & Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'className'
>) {
  const reduced = useReducedMotion();
  const still = useDemoStill();
  const Component = motion[as];
  return (
    <Component
      {...(rest as object)}
      className={cn('demo-cascade-item', className)}
      variants={reduced || still ? staticItem : cascadeItem}
    >
      {children}
    </Component>
  );
}

/** Scene-level crossfade: the next screen comes up from below, as the page does. */
export const sceneTransitionVariants: Variants = {
  enter: (forward: boolean) => ({ opacity: 0, y: forward ? 28 : -28 }),
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE_OUT } },
  exit: (forward: boolean) => ({
    opacity: 0,
    y: forward ? -20 : 20,
    transition: { duration: 0.24, ease: 'easeOut' },
  }),
};
export const staticSceneVariants: Variants = {
  enter: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0, transition: { duration: 0 } },
  exit: { opacity: 0, y: 0, transition: { duration: 0 } },
};

/** Something being typed between two clock marks, character by character. */
export function TypedText({
  clock,
  text,
  from,
  to,
  placeholder = '',
  className,
}: {
  clock: MotionValue<number>;
  text: string;
  from: number;
  to: number;
  placeholder?: string;
  className?: string;
}) {
  const typed = useTransform(clock, (time) =>
    time < from ? placeholder : text.slice(0, Math.round(text.length * ramp(from, to, time)))
  );
  return <motion.span className={className}>{typed}</motion.span>;
}

/**
 * Integer that counts from `from` to `to` between two clock marks. Rendered
 * as React state so real components receive a plain number; updates are
 * limited to whole-number changes.
 */
export function useCounter(
  clock: MotionValue<number>,
  from: number,
  to: number,
  start: number,
  end: number
) {
  const valueAt = (time: number) => Math.round(from + (to - from) * smooth(start, end, time));
  const [value, setValue] = useState(() => valueAt(clock.get()));
  useMotionValueEvent(clock, 'change', (time) => {
    const next = valueAt(time);
    setValue((previous) => (previous === next ? previous : next));
  });
  return value;
}

export type Heading = 'down' | 'up' | 'left' | 'right';
/** How long a character keeps stepping after the scroll stops moving it. */
const STEP_TAIL_MS = 140;

/**
 * Which way a character faces and whether it is stepping. It walks only while
 * `progress` moves, and turns around when the scroll goes back.
 */
export function useWalk(
  progress: MotionValue<number>,
  pointAt: (progress: number) => Point | null,
  rest: Heading = 'down'
) {
  const [pose, setPose] = useState<{ heading: Heading; walking: boolean }>({
    heading: rest,
    walking: false,
  });
  const last = useRef(progress.get());
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useMotionValueEvent(progress, 'change', (p) => {
    const from = pointAt(last.current);
    const to = pointAt(p);
    last.current = p;
    if (!from || !to) return;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    if (!dx && !dy) return;
    const heading: Heading =
      Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    setPose((now) => (now.walking && now.heading === heading ? now : { heading, walking: true }));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setPose((now) => ({ ...now, walking: false })),
      STEP_TAIL_MS
    );
  });
  return pose;
}

export interface Point {
  x: number;
  y: number;
}

/** Cubic bezier through four points. */
export function cubicPoint(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

/** Point along a polyline at progress `p` in [0, 1], by arc length. */
export function polylinePoint(points: readonly Point[], p: number): Point {
  if (points.length === 1) return points[0];
  const lengths = points
    .slice(1)
    .map((point, index) => Math.hypot(point.x - points[index].x, point.y - points[index].y));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let distance = Math.max(0, Math.min(1, p)) * total;
  for (let index = 0; index < lengths.length; index++) {
    if (distance <= lengths[index] || index === lengths.length - 1) {
      const t = lengths[index] ? distance / lengths[index] : 1;
      const from = points[index];
      const to = points[index + 1];
      return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
    }
    distance -= lengths[index];
  }
  return points[points.length - 1];
}

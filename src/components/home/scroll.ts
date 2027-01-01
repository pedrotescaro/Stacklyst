'use client';

import { useEffect, useLayoutEffect, type RefObject } from 'react';
import {
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';

/*
 * Every scene on the landing page is a function of the scroll position, so it
 * plays forwards going down and backwards going up. This file is the only place
 * that turns the scroll into progress.
 */

export const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const between = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Evens out wheel steps without making the page itself lag behind the finger. */
const SOFT = { stiffness: 260, damping: 40, mass: 0.4 };

/** Does not change when a phone hides its address bar, unlike `innerHeight`. */
export const viewHeight = () => document.documentElement.clientHeight;

/**
 * Distance from the top of the document as if nothing were pinned or moved:
 * offsets ignore transforms, and pinned boxes (`data-hold`) start their parent.
 */
export function pageTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    if (node.dataset.hold === undefined) top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

const listeners = new Set<() => void>();
let observer: ResizeObserver | null = null;
const notify = () => listeners.forEach((listener) => listener());

/** One observer for the whole page: any change in its height moves every scene. */
export function onPageLayout(listener: () => void) {
  if (!listeners.size) {
    observer = new ResizeObserver(notify);
    observer.observe(document.body);
    window.addEventListener('resize', notify);
  }
  listeners.add(listener);
  listener();
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    observer?.disconnect();
    observer = null;
    window.removeEventListener('resize', notify);
  };
}

/**
 * Progress (0 to 1) between two meeting points. Each is `[element, view]`: the
 * height on the element, and the height on the screen where the two meet, so
 * `[0, 1]` is "its top reaches the bottom of the screen".
 */
export function useSpan(
  ref: RefObject<HTMLElement | null>,
  [fromElement, fromView]: readonly [number, number],
  [toElement, toView]: readonly [number, number]
): MotionValue<number> {
  const { scrollY } = useScroll();
  const start = useMotionValue(0);
  const end = useMotionValue(0);
  useIsomorphicLayoutEffect(
    () =>
      onPageLayout(() => {
        const element = ref.current;
        if (!element) return;
        const top = pageTop(element);
        const height = element.offsetHeight;
        const view = viewHeight();
        start.set(top + height * fromElement - view * fromView);
        end.set(top + height * toElement - view * toView);
      }),
    [ref, start, end, fromElement, fromView, toElement, toView]
  );
  const raw = useTransform([scrollY, start, end], ([y, a, b]: number[]) =>
    b > a ? between(y, a, b) : 0
  );
  return useSpring(raw, SOFT);
}

/** From -1 (moving up fast) to 1 (moving down fast), back to 0 at rest. */
export function useScrollGaze() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  return useTransform(velocity, (v) => clamp(v / 1400, -1, 1));
}

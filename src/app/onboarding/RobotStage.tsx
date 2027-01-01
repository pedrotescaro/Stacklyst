'use client';

import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';
import { Bot, type BotMood } from '@/components/home/Bot';
import { clamp, mix, useIsomorphicLayoutEffect } from '@/components/home/scroll';
import styles from './Onboarding.module.css';

/** Drawn once at this width and only scaled, so its strokes stay sharp while it flies. */
const BASE = 440;
/** Where the chin is in the drawing: 222 of 240. */
const CHIN = 0.925;

/* A jump, in seconds: it crouches, crosses the screen, lands and settles. */
const CROUCH = 0.11;
const LAND = 0.47;
const SETTLE = 0.76;

interface Place {
  /** Middle of the chin. */
  x: number;
  y: number;
  size: number;
}

/** Offsets ignore transforms, so the entrance animation of the page does not shift the target. */
function placeOf(slot: HTMLElement, stage: HTMLElement): Place {
  let x = slot.offsetWidth / 2;
  let y = slot.offsetHeight;
  let node: HTMLElement | null = slot;
  while (node && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, size: slot.offsetWidth };
}

interface RobotStageProps {
  step: string;
  mood: BotMood;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  /** How hard it is being held down, from 0 to 1. */
  pressure: MotionValue<number>;
  /** Every new number is one hop on the spot. */
  hop: number;
  still: boolean;
  children: ReactNode;
}

/**
 * The same robot through the whole conversation. Each screen marks where it stands with
 * `data-slot` (the last visible one wins) and it jumps there from wherever it is.
 */
export function RobotStage({
  step,
  mood,
  lookX,
  lookY,
  pressure,
  hop,
  still,
  children,
}: RobotStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef<Place | null>(null);
  const flight = useRef<AnimationPlaybackControls | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);
  const squash = useMotionValue(0);
  const lift = useMotionValue(0);
  const opacity = useMotionValue(0);
  const top = useTransform([y, lift], ([a, b]: number[]) => a + b);
  const scaleX = useTransform(
    [scale, squash, pressure],
    ([s, q, p]: number[]) => s * (1 + q * 0.7 + p * 0.09)
  );
  const scaleY = useTransform(
    [scale, squash, pressure],
    ([s, q, p]: number[]) => s * (1 - q - p * 0.15)
  );

  const place = useCallback(() => {
    const root = stage.current;
    if (!root) return;
    const slots = [
      ...root.querySelectorAll<HTMLElement>(`[data-step="${step}"] [data-slot]`),
    ].filter((slot) => slot.getClientRects().length);
    const slot = slots.at(-1);
    if (!slot) return;
    const to = placeOf(slot, root);
    const last = target.current;
    if (last && Math.abs(last.x - to.x) < 1 && Math.abs(last.y - to.y) < 1 && last.size === to.size)
      return;
    target.current = to;
    flight.current?.stop();

    const from: Place = {
      x: x.get() + BASE / 2,
      y: y.get() + BASE * CHIN,
      size: scale.get() * BASE,
    };
    const draw = (at: Place) => {
      x.set(at.x - BASE / 2);
      y.set(at.y - BASE * CHIN);
      scale.set(at.size / BASE);
    };
    if (!last) {
      draw(to);
      if (still) opacity.set(1);
      else {
        lift.set(to.size * 0.9);
        flight.current = animate(lift, 0, { duration: 0.72, ease: [0.22, 1, 0.36, 1] });
        opacity.set(1);
      }
      return;
    }
    lift.set(0);
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    if (still || distance < 40) {
      rotate.set(0);
      squash.set(0);
      if (still) return draw(to);
      flight.current = animate(0, 1, {
        duration: 0.24,
        ease: [0.77, 0, 0.175, 1],
        onUpdate: (t) =>
          draw({
            x: mix(from.x, to.x, t),
            y: mix(from.y, to.y, t),
            size: mix(from.size, to.size, t),
          }),
      });
      return;
    }
    const arc = Math.min(110, 30 + distance * 0.18);
    const side = clamp((to.x - from.x) / 130, -1, 1);
    flight.current = animate(0, SETTLE, {
      duration: SETTLE,
      ease: 'linear',
      onUpdate: (time) => {
        const t = clamp((time - CROUCH) / (LAND - CROUCH));
        // Gentle take-off, quick landing.
        const k = t * t * (3 - 2 * t);
        draw({
          x: mix(from.x, to.x, k),
          y: mix(from.y, to.y, k) - arc * 4 * t * (1 - t),
          size: mix(from.size, to.size, k),
        });
        rotate.set(Math.sin(Math.PI * t) * 9 * side);
        if (time < CROUCH) squash.set(0.1 * Math.sin((Math.PI / 2) * (time / CROUCH)));
        else if (time < LAND) squash.set(mix(0.1, -0.05, clamp(t * 4)));
        else {
          const after = (time - LAND) / (SETTLE - LAND);
          squash.set(0.13 * Math.cos(after * Math.PI * 1.5) * (1 - after));
        }
      },
    });
  }, [step, still, x, y, scale, rotate, squash, lift, opacity]);

  // An answer may move the slot without changing the step, so it is checked on every render.
  useIsomorphicLayoutEffect(place);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const observer = new ResizeObserver(() => place());
    observer.observe(root);
    return () => observer.disconnect();
  }, [place]);
  useEffect(
    () => () => {
      flight.current?.stop();
      target.current = null;
    },
    []
  );

  const lastHop = useRef(hop);
  useEffect(() => {
    if (lastHop.current === hop) return;
    lastHop.current = hop;
    if (still) return;
    const height = scale.get() * BASE * 0.11;
    const run = animate(lift, [0, -height, 0], {
      duration: 0.4,
      times: [0, 0.42, 1],
      ease: ['easeOut', 'easeIn'],
    });
    return () => {
      run.stop();
      lift.set(0);
    };
  }, [hop, still, lift, scale]);

  return (
    <div ref={stage} className={styles.stage}>
      {children}
      <motion.div
        className={styles.robot}
        style={{
          x,
          y: top,
          scaleX,
          scaleY,
          rotate,
          opacity,
          width: BASE,
          originX: 0.5,
          originY: CHIN,
        }}
      >
        <Bot mood={mood} lookX={lookX} lookY={lookY} />
      </motion.div>
    </div>
  );
}

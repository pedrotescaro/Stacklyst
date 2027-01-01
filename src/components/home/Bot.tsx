'use client';

import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { clamp, useScrollGaze } from './scroll';
import styles from './Bot.module.css';

export type BotMood = 'idle' | 'happy' | 'prompt' | 'effort' | 'oops' | 'sleep';

/**
 * The face is a small screen, so the eyes are glyphs: ^ ^, > _, > <, x x.
 * Every eye shares the commands M L L and every mouth M Q Q Z, which lets one
 * expression turn into another by moving its points.
 */
const eye = (cx: number, points: [number, number][]) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${cx + x} ${138 + y}`).join(' ');
const OPEN: [number, number][] = [
  [0, -9],
  [0, 0],
  [0, 9],
];
const CARET: [number, number][] = [
  [-13, 6],
  [0, -9],
  [13, 6],
];
const RIGHT: [number, number][] = [
  [-8, -12],
  [8, 0],
  [-8, 12],
];
const LEFT = RIGHT.map(([x, y]) => [-x, y]) as [number, number][];
const DASH: [number, number][] = [
  [-13, 9],
  [0, 9],
  [13, 9],
];
const mouth = (width: number, top: number, bottom: number, y = 162) =>
  `M${120 - width} ${y} Q120 ${y + top} ${120 + width} ${y} Q120 ${y + bottom} ${120 - width} ${y} Z`;

const FACES: Record<
  BotMood,
  { left: string; right: string; weight: number; mouth: string; band: number }
> = {
  idle: { left: eye(88, OPEN), right: eye(152, OPEN), weight: 22, mouth: mouth(10, 9, 9), band: 0 },
  happy: {
    left: eye(88, CARET),
    right: eye(152, CARET),
    weight: 12,
    mouth: mouth(14, 3, 30, 158),
    band: -7,
  },
  prompt: {
    left: eye(88, RIGHT),
    right: eye(152, DASH),
    weight: 12,
    mouth: mouth(9, 8, 8, 164),
    band: -3,
  },
  effort: {
    left: eye(88, RIGHT),
    right: eye(152, LEFT),
    weight: 12,
    mouth: mouth(9, -5, -5, 166),
    band: 5,
  },
  oops: {
    left: eye(88, OPEN),
    right: eye(152, OPEN),
    weight: 17,
    mouth: mouth(9, -9, -9, 168),
    band: 7,
  },
  sleep: {
    left: eye(88, DASH),
    right: eye(152, DASH),
    weight: 11,
    mouth: mouth(6, 4, 4, 166),
    band: 8,
  },
};

export interface BotProps {
  mood?: BotMood;
  /** Where the face looks, from -1 to 1 on each axis. */
  lookX?: MotionValue<number>;
  lookY?: MotionValue<number>;
  className?: string;
}

/** The Stacklyst mascot. Decorative: what it reacts to is always written nearby. */
export function Bot({ mood = 'idle', lookX, lookY, className = '' }: BotProps) {
  const reduced = useReducedMotion();
  const face = FACES[mood];
  const still = useMotionValue(0);
  // The headset arrives a moment after the head, which keeps it from feeling rigid.
  const faceX = useSpring(useTransform(lookX ?? still, [-1, 1], [-11, 11]), {
    stiffness: 180,
    damping: 22,
  });
  // Looks where the page is going: down while scrolling down, up while going back.
  const gaze = useScrollGaze();
  const eyesY = useTransform([lookY ?? still, gaze], ([look, scroll]: number[]) =>
    clamp(look + scroll * 1.3, -1.3, 1.3)
  );
  const faceY = useSpring(useTransform(eyesY, [-1.3, 1.3], reduced ? [0, 0] : [-13, 13]), {
    stiffness: 180,
    damping: 22,
  });
  const bandX = useSpring(
    useTransform(faceX, (v) => v * -0.35),
    { stiffness: 90, damping: 12 }
  );
  const bandY = useSpring(
    useTransform(gaze, (v) => (reduced ? 0 : v * -9)),
    { stiffness: 170, damping: 9 }
  );
  const squash = useMotionValue(0);
  const scaleY = useTransform(squash, (v) => 1 - v);
  const scaleX = useTransform(squash, (v) => 1 + v * 0.8);
  const [blink, setBlink] = useState(false);
  const previous = useRef(mood);

  // Changing expression comes with a small squash that keeps its volume.
  useEffect(() => {
    if (previous.current === mood) return;
    previous.current = mood;
    if (reduced) return;
    const run = animate(squash, [squash.get(), 0.09, -0.05, 0], {
      duration: 0.46,
      times: [0, 0.28, 0.62, 1],
      ease: 'easeInOut',
    });
    return () => run.stop();
  }, [mood, reduced, squash]);

  useEffect(() => {
    if (reduced || (mood !== 'idle' && mood !== 'oops')) return;
    let timer = 0;
    const next = () => {
      timer = window.setTimeout(
        () => {
          setBlink(true);
          timer = window.setTimeout(() => {
            setBlink(false);
            next();
          }, 120);
        },
        2600 + Math.random() * 2800
      );
    };
    next();
    return () => {
      window.clearTimeout(timer);
      setBlink(false);
    };
  }, [mood, reduced]);

  const morph = reduced
    ? { duration: 0 }
    : ({ type: 'spring', stiffness: 420, damping: 30 } as const);

  return (
    <svg
      viewBox="0 0 240 240"
      className={`${styles.bot} ${className}`}
      aria-hidden="true"
      data-mood={mood}
    >
      <motion.g
        style={{ scaleX, scaleY, originX: '120px', originY: '222px', transformBox: 'view-box' }}
      >
        <g className={styles.breathe}>
          <motion.g style={{ x: bandX, y: bandY }}>
            <motion.path
              className={styles.phones}
              d="M26 126C26 52 60 20 120 20S214 52 214 126"
              fill="none"
              strokeWidth="15"
              strokeLinecap="round"
              initial={false}
              animate={{ y: face.band }}
              transition={
                reduced ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 11 }
              }
            />
          </motion.g>
          <path
            className={styles.shell}
            d="M120 56C184 56 212 82 212 140C212 200 184 222 120 222S28 200 28 140C28 82 56 56 120 56Z"
          />
          <path
            className={styles.shade}
            d="M208 108C211 117 212 128 212 140C212 200 184 222 120 222C80 222 54 213 40 192C58 202 82 206 112 206C172 206 206 178 208 108Z"
          />
          <rect className={styles.screen} x="48" y="96" width="144" height="92" rx="42" />
          <motion.g style={{ x: faceX, y: faceY }}>
            <g className={styles.eyes} data-blink={blink}>
              {(['left', 'right'] as const).map((side) => (
                <motion.path
                  key={side}
                  className={styles.glyph}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ d: face[side], strokeWidth: face.weight }}
                  transition={morph}
                />
              ))}
            </g>
            <motion.path
              className={`${styles.glyph} ${styles.mouth}`}
              strokeWidth="6"
              strokeLinejoin="round"
              initial={false}
              animate={{ d: face.mouth }}
              transition={morph}
            />
          </motion.g>
          <g className={styles.cups}>
            <rect x="8" y="108" width="34" height="66" rx="17" />
            <rect x="198" y="108" width="34" height="66" rx="17" />
          </g>
        </g>
      </motion.g>
    </svg>
  );
}

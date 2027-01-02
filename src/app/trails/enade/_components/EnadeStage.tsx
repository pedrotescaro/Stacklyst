'use client';

import { useEffect, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { Bot, type BotMood } from '@/components/home/Bot';
import { clamp } from '@/components/home/scroll';
import styles from './EnadeStage.module.css';

export type StageTone = 'blue' | 'sky' | 'ink';

/** The five alternatives of every question, as the blocks of the landing page. */
const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function Letter({ letter, index }: { letter: string; index: number }) {
  const reduced = useReducedMotion();
  const [hops, setHops] = useState(0);
  return (
    <span
      className={styles.falling}
      data-letter={letter}
      style={{ '--i': index } as CSSProperties}
      aria-hidden="true"
    >
      <motion.span
        key={hops}
        className={styles.letter}
        animate={hops && !reduced ? { y: [0, -34, 0], rotate: [0, 8, 0] } : undefined}
        transition={{ duration: 0.5, times: [0, 0.45, 1], ease: ['easeOut', 'easeIn'] }}
        onClick={() => setHops((value) => value + 1)}
      >
        {letter}
      </motion.span>
    </span>
  );
}

/** Title whose words come up from behind a line when the page opens. */
export function RiseTitle({
  children,
  as: Tag = 'h1',
  id,
  className = '',
}: {
  children: string;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}) {
  const words = children.split(' ');
  return (
    <Tag id={id} className={`${styles.title} ${className}`} aria-label={children}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className={styles.mask}>
            <span className={styles.word} style={{ '--i': Math.min(index, 6) } as CSSProperties}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Opening of a page: one flat colour, one title and the robot leaning on the bottom edge.
 * It follows the pointer and is glad when someone is about to start something.
 */
export function EnadeStage({
  tone = 'blue',
  mood = 'idle',
  letters = false,
  sign,
  children,
}: {
  tone?: StageTone;
  mood?: BotMood;
  letters?: boolean;
  /** What the robot holds up in front of it. */
  sign?: ReactNode;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const jump = useMotionValue(0);
  const [near, setNear] = useState(false);
  const [poked, setPoked] = useState(0);

  useEffect(() => {
    if (!poked) return;
    const timer = window.setTimeout(() => setPoked(0), 1800);
    return () => window.clearTimeout(timer);
  }, [poked]);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    lookX.set(clamp(((event.clientX - box.left) / box.width) * 2 - 1.5, -1, 1));
    lookY.set(clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1));
    setNear(event.target instanceof Element && !!event.target.closest('a, button'));
  };
  const rest = () => {
    lookX.set(0);
    lookY.set(0);
    setNear(false);
  };

  return (
    <div className={styles.frame}>
      <div
        className={styles.stage}
        data-tone={tone}
        data-letters={letters}
        data-sign={sign ? true : undefined}
        onPointerMove={follow}
        onPointerLeave={rest}
        onFocus={(event) => setNear(event.target.matches('a, button'))}
        onBlur={() => setNear(false)}
      >
        <div className={styles.copy}>{children}</div>
        <div className={styles.scene}>
          {letters && LETTERS.map((letter, i) => <Letter key={letter} letter={letter} index={i} />)}
          <div className={styles.bot}>
            <motion.div
              style={{ y: jump }}
              onClick={() => {
                setPoked((count) => count + 1);
                if (!reduced)
                  animate(jump, [0, -30, 0], { duration: 0.46, ease: ['easeOut', 'easeIn'] });
              }}
            >
              <Bot mood={near || poked ? 'happy' : mood} lookX={lookX} lookY={lookY} />
              {sign && <div className={styles.sign}>{sign}</div>}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

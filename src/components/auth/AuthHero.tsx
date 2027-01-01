'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'framer-motion';
import { Bot, type BotMood } from '@/components/home/Bot';
import { clamp } from '@/components/home/scroll';
import styles from './Auth.module.css';

/** The blocks from the landing page: one falls next to the robot per finished field. */
const BLOCKS = [
  { glyph: '{ }', side: 'left', level: 0, tone: 3 },
  { glyph: 'fn()', side: 'right', level: 0, tone: 2 },
  { glyph: 'if', side: 'left', level: 1, tone: 1 },
  { glyph: 'log()', side: 'right', level: 1, tone: 0 },
] as const;

export interface AuthHeroProps {
  line: string;
  /** What the robot reacts to in the form. Winking, as in the logo, when nothing happens. */
  mood?: BotMood;
  /** How much is written in the focused field, from 0 to 1; `null` follows the pointer. */
  reading?: number | null;
  /** One entry per field, true when it is filled in. */
  done?: readonly boolean[];
}

/** Decorative half of the account pages: everything it shows is also written in the form. */
export default function AuthHero({
  line,
  mood = 'prompt',
  reading = null,
  done = [],
}: AuthHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const [poked, setPoked] = useState(false);

  useEffect(() => {
    if (reading !== null) {
      // The form is on its left; the eyes move along the line while someone types.
      lookX.set(-1 + reading * 0.9);
      lookY.set(0.35);
      return;
    }
    const follow = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (event.pointerType !== 'mouse' || !box?.width) return;
      lookX.set(clamp((event.clientX - box.left - box.width / 2) / 700, -1, 1));
      lookY.set(clamp((event.clientY - box.top - box.height / 2) / 500, -1, 1));
    };
    window.addEventListener('pointermove', follow);
    return () => window.removeEventListener('pointermove', follow);
  }, [reading, lookX, lookY]);

  useEffect(() => {
    if (!poked) return;
    const timer = window.setTimeout(() => setPoked(false), 1100);
    return () => window.clearTimeout(timer);
  }, [poked]);

  return (
    <aside className={styles.hero} data-testid="auth-visual-hero" aria-hidden="true">
      <p className={styles.line}>{line}</p>
      <div className={styles.floor}>
        {done.map((on, index) => {
          const { glyph, side, level, tone } = BLOCKS[index];
          return (
            <div
              key={glyph}
              className={styles.falling}
              data-side={side}
              data-level={level}
              data-on={on || undefined}
            >
              <div className={styles.block} data-tone={tone}>
                {glyph}
              </div>
            </div>
          );
        })}
        <div ref={ref} className={styles.bot} onClick={() => setPoked(true)}>
          <Bot mood={poked ? 'happy' : mood} lookX={lookX} lookY={lookY} />
        </div>
      </div>
    </aside>
  );
}

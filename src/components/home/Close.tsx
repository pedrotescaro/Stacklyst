'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Bot } from './Bot';
import { ScrollTitle } from './ScrollTitle';
import { between, useSpan } from './scroll';
import { useStill } from './useStill';
import shared from './Home.module.css';
import styles from './Close.module.css';

/** The blocks from the opening come back and pile up around the mascot. */
const PILE = [
  { glyph: '{ }', side: 'left', level: 0, tone: 3, from: 0.28, lean: -2 },
  { glyph: 'fn()', side: 'right', level: 0, tone: 2, from: 0.36, lean: 2 },
  { glyph: 'if', side: 'left', level: 1, tone: 1, from: 0.5, lean: 3 },
  { glyph: 'log()', side: 'right', level: 1, tone: 0, from: 0.58, lean: -3 },
] as const;

function Falling({
  glyph,
  side,
  level,
  tone,
  from,
  lean,
  progress,
  still,
}: (typeof PILE)[number] & { progress: MotionValue<number>; still: boolean }) {
  // Speeds up like a real fall, then settles with one small bounce.
  const fall = (p: number) => {
    if (still) return 0;
    const t = between(p, from, from + 0.3);
    if (t < 0.72) return 1 - (t / 0.72) ** 2;
    return Math.sin(((t - 0.72) / 0.28) * Math.PI) * 0.05;
  };
  const y = useTransform(progress, (p) => `${fall(p) * -95}vh`);
  const rotate = useTransform(progress, (p) => lean + fall(p) * (side === 'left' ? -70 : 70));
  const [hops, setHops] = useState(0);
  return (
    <motion.div
      className={styles.falling}
      data-side={side}
      data-level={level}
      style={{ y, rotate }}
      aria-hidden="true"
    >
      <motion.div
        key={hops}
        className={styles.block}
        data-tone={tone}
        animate={hops && !still ? { y: [0, -54, 0], rotate: [0, 8, 0] } : undefined}
        transition={{ duration: 0.5, times: [0, 0.45, 1], ease: ['easeOut', 'easeIn'] }}
        onClick={() => setHops((value) => value + 1)}
      >
        {glyph}
      </motion.div>
    </motion.div>
  );
}

export function Close({ initialUser }: { initialUser: unknown }) {
  const { text } = useLocalizedText();
  const ref = useRef<HTMLElement>(null);
  const reduced = useStill();
  const [up, setUp] = useState(false);
  const [near, setNear] = useState(false);
  const progress = useSpan(ref, [0, 0.6], [1, 1]);
  const y = useTransform(progress, [0.05, 0.75], reduced ? ['0%', '0%'] : ['105%', '0%']);
  useMotionValueEvent(progress, 'change', (p) => setUp(p > 0.75));
  const watch = {
    onPointerEnter: () => setNear(true),
    onPointerLeave: () => setNear(false),
    onFocus: () => setNear(true),
    onBlur: () => setNear(false),
  };

  return (
    <section ref={ref} className={styles.section}>
      <div className={`${shared.wrap} ${styles.copy}`}>
        <ScrollTitle className={styles.title}>{text('Bora codar?', 'Ready to code?')}</ScrollTitle>
        <Link href={initialUser ? '/feed' : '/register'} className={styles.action} {...watch}>
          {initialUser
            ? text('Abrir meu feed', 'Open my feed')
            : text('Criar conta', 'Create account')}
        </Link>
      </div>
      <div className={styles.window}>
        {PILE.map((block) => (
          <Falling key={block.glyph} progress={progress} still={reduced} {...block} />
        ))}
        <motion.div className={styles.bot} style={{ y }}>
          <Bot mood={near || reduced ? 'happy' : up ? 'prompt' : 'idle'} />
        </motion.div>
      </div>
    </section>
  );
}

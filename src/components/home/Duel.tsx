'use client';

import { useRef, useState } from 'react';
import {
  motion,
  motionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Bot } from './Bot';
import { useSpan } from './scroll';
import { useLeave } from './Sheet';
import { useStill } from './useStill';
import styles from './Duel.module.css';

/* The verdict follows docs/quality/duel-judging-policy.md: tests, then Big-O. */
const TYPING = [0.06, 0.5] as const;
const TESTS = 0.56;
const GROWTH = 0.68;
const VERDICT = [0.76, 0.88] as const;

function Code({ source, share }: { source: string; share: number }) {
  const shown = Math.round(source.length * share);
  return (
    <pre className={styles.code}>
      {/* The whole program keeps its place, so typing never moves the layout. */}
      <code>
        <span className="sr-only">{source}</span>
        <span aria-hidden="true">{source.slice(0, shown)}</span>
        {share > 0 && share < 1 && <i className={styles.caret} aria-hidden="true" />}
        <span className={styles.pending} aria-hidden="true">
          {source.slice(shown)}
        </span>
      </code>
    </pre>
  );
}

function Scene({
  progress,
  arrive,
}: {
  progress: MotionValue<number>;
  arrive: MotionValue<number>;
}) {
  const { text } = useLocalizedText();
  const [state, setState] = useState(() => read(progress.get()));
  useMotionValueEvent(progress, 'change', (p) => {
    const next = read(p);
    setState((last) => (last.typed === next.typed && last.phase === next.phase ? last : next));
  });
  const lean = useTransform(progress, [...VERDICT], [50, 60]);
  const share = useTransform(lean, (v) => `${v}%`);
  const look = useTransform(progress, [0, 0.2, 0.35, 0.5, 0.7, 0.86], [0, -1, 1, -1, 0, 1]);
  // The two halves close in from the sides while the scene slides up.
  const fromLeft = useTransform(arrive, [0.25, 1], ['-60%', '0%']);
  const fromRight = useTransform(arrive, [0.25, 1], ['60%', '0%']);
  const botDrop = useTransform(arrive, [0.7, 1], ['60%', '0%']);
  const down = useTransform(progress, [0, 0.1], [0, 0.9]);
  // The next sheet is black too: what stands on black fades before being cut by it.
  const reduced = useStill();
  const leave = useLeave();
  const fade = useTransform(leave, [0.42, 0.62], reduced ? [1, 1] : [1, 0]);

  const sum = text('soma', 'sum');
  const loop = `function ${sum}(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++)\n    total += i;\n  return total;\n}`;
  const formula = `function ${sum}(n) {\n  return n * (n + 1) / 2;\n}`;
  // The shorter program is finished first.
  const quick = Math.min(1, state.typed * 1.6);

  const facts = (growth: string) => (
    <dl className={styles.facts}>
      <div data-on={state.phase >= 1}>
        <dt>{text('Testes', 'Tests')}</dt>
        <dd>
          5/5 <Check strokeWidth={3.5} aria-hidden="true" />
        </dd>
      </div>
      <div data-on={state.phase >= 2}>
        <dt>{text('Custo', 'Cost')}</dt>
        <dd>{growth}</dd>
      </div>
    </dl>
  );

  return (
    <div className={styles.stage}>
      <motion.div className={styles.head} style={{ opacity: fade }}>
        <h2 className={styles.title}>
          {text('Um problema. Dois códigos.', 'One problem. Two answers.')}
        </h2>
        <p className={styles.problem}>
          {text(
            'O desafio: somar os números de 1 até n.',
            'The challenge: add the numbers from 1 to n.'
          )}
        </p>
      </motion.div>
      <motion.div className={styles.arena} style={{ '--share': share } as never}>
        <div className={styles.bot}>
          <motion.div style={{ y: botDrop, opacity: fade }}>
            <Bot mood={state.phase === 3 ? 'happy' : 'idle'} lookX={look} lookY={down} />
          </motion.div>
        </div>
        <motion.div className={styles.winner} style={{ x: fromLeft }}>
          <p className={styles.player}>@loop_leo</p>
          <Code source={formula} share={quick} />
          {facts('O(1)')}
          <p className={styles.verdict} data-on={state.phase === 3}>
            {text(
              'Leo vence: faz uma conta só, não importa o n.',
              'Leo wins: one calculation, whatever n is.'
            )}
          </p>
        </motion.div>
        <motion.div className={styles.other} data-lost={state.phase === 3} style={{ x: fromRight }}>
          <p className={styles.player}>@byte_bia</p>
          <Code source={loop} share={state.typed} />
          {facts('O(n)')}
        </motion.div>
      </motion.div>
    </div>
  );
}

function read(p: number) {
  const typed = Math.min(1, Math.max(0, (p - TYPING[0]) / (TYPING[1] - TYPING[0])));
  return {
    typed: Math.round(typed * 120) / 120,
    phase: p >= VERDICT[0] ? 3 : p >= GROWTH ? 2 : p >= TESTS ? 1 : 0,
  };
}

/** Two solutions race on scroll and the judge explains who wins and why. */
export function Duel() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useStill();
  const smooth = useSpan(ref, [0, 0], [1, 1]);
  const arrive = useSpan(ref, [0, 0.9], [0, 0]);
  const [end] = useState(() => motionValue(1));
  return (
    <section ref={ref} id="duelos" className={reduced ? undefined : styles.track}>
      <div className={reduced ? undefined : styles.sticky} data-hold={reduced ? undefined : ''}>
        <Scene
          key={String(reduced)}
          progress={reduced ? end : smooth}
          arrive={reduced ? end : arrive}
        />
      </div>
    </section>
  );
}

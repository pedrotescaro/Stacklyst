'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  motion,
  motionValue,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { LEARNING_XP } from '@/lib/learning/rewards';
import { Bot, type BotMood } from './Bot';
import {
  between,
  clamp,
  easeInOut as ease,
  mix,
  useIsomorphicLayoutEffect,
  useSpan,
} from './scroll';
import { useStill } from './useStill';
import styles from './Journey.module.css';

/*
 * Opening and trail are one scene: the stack that holds the mascot up in the
 * hero comes apart as the page scrolls, and its four blocks become the trail.
 * Everything is a function of the scroll position, so it also plays backwards.
 */

const BLOCKS = 4;
/** Scroll marks (0 to 1) at which the mascot leaves for, and lands on, each step. */
const HOPS = [
  [0.44, 0.52],
  [0.6, 0.68],
  [0.76, 0.84],
] as const;

type Box = { x: number; y: number };
interface Layout {
  width: number;
  height: number;
  block: { w: number; h: number };
  bot: number;
  stack: Box[];
  trail: Box[];
  compact: boolean;
}

/** `copyEnd` is where the opening text stops, so the stack only uses what is left. */
function layoutFor(width: number, height: number, copyEnd = height * 0.45): Layout {
  const compact = width < 820;
  if (compact) {
    const w = Math.min(270, width * 0.5);
    const bottom = height - 26;
    const free = bottom - copyEnd - 16;
    const bot = Math.max(72, Math.min(190, width * 0.34, free * 0.36));
    const h = Math.max(36, Math.min(76, width * 0.15, (free - bot * 0.925 - 18) / BLOCKS));
    const left = width / 2 - w / 2;
    const lane = Math.min(width, 560);
    const start = width / 2 - lane / 2 + 24;
    // Room above the first step for the title, the XP total and the mascot.
    const top = Math.max(height * 0.39, 236 + bot * 0.58);
    const step = (height - top - h - 48) / 3;
    return {
      width,
      height,
      compact,
      block: { w, h },
      bot,
      stack: [10, -8, 12, 0].map((dx, i) => ({
        x: left + dx,
        y: bottom - h * (BLOCKS - i) - 6 * (3 - i),
      })),
      trail: [0, 1, 2, 3].map((i) => ({
        x: i % 2 ? start + 34 : start,
        y: top + step * i,
      })),
    };
  }
  const w = Math.min(300, width * 0.215);
  const h = Math.min(92, height * 0.108);
  const centre = width * 0.735;
  const floor = height - Math.max(40, height * 0.075);
  const edge = Math.max(48, (width - 1240) / 2);
  const span = width - edge * 2 - w;
  const rise = [0.75, 0.56, 0.7, 0.49];
  return {
    width,
    height,
    compact,
    block: { w, h },
    bot: Math.min(280, height * 0.31, width * 0.2),
    stack: [16, -14, 20, 0].map((dx, i) => ({
      x: centre - w / 2 + dx,
      y: floor - h * (BLOCKS - i) - 9 * (3 - i),
    })),
    trail: rise.map((y, i) => ({ x: edge + (span / 3) * i, y: height * y })),
  };
}

/** Smooth path through the middle of every trail block. */
function trailPath({ trail, block }: Layout) {
  const points = trail.map(({ x, y }) => ({ x: x + block.w / 2, y: y + block.h / 2 }));
  return points
    .map((point, i) => {
      if (!i) return `M${point.x} ${point.y}`;
      const last = points[i - 1];
      const middle = (last.x + point.x) / 2;
      return Math.abs(point.x - last.x) > block.w / 2
        ? `C${middle} ${last.y} ${middle} ${point.y} ${point.x} ${point.y}`
        : `L${point.x} ${point.y}`;
    })
    .join('');
}

function Block({
  index,
  layout,
  progress,
  done,
  active,
  glyph,
  label,
  xp,
  ready,
}: {
  index: number;
  layout: Layout;
  progress: MotionValue<number>;
  done: boolean;
  active: boolean;
  glyph: string;
  label: string;
  xp: number;
  ready: boolean;
}) {
  const reduced = useStill();
  // The top block leaves first, so nothing passes through the one above it.
  const travel = useTransform(progress, (p) =>
    ease(between(p, 0.12 + index * 0.025, 0.3 + index * 0.025))
  );
  const from = layout.stack[index];
  const to = layout.trail[index];
  const x = useTransform(travel, (t) => mix(from.x, to.x, t));
  const y = useTransform(
    travel,
    (t) =>
      mix(from.y, to.y, t) - Math.sin(Math.PI * t) * layout.height * (layout.compact ? 0.02 : 0.08)
  );
  const rotate = useTransform(travel, (t) => Math.sin(Math.PI * t) * (index % 2 ? 7 : -7));
  const caption = useTransform(progress, (p) =>
    between(p, 0.33 + index * 0.02, 0.4 + index * 0.02)
  );

  return (
    <motion.li className={styles.blockSlot} style={{ x, y, rotate, width: layout.block.w }}>
      <motion.div
        initial={reduced ? false : { y: -layout.height }}
        animate={ready || reduced ? { y: 0 } : undefined}
        transition={{
          type: 'spring',
          stiffness: 210,
          damping: 21,
          delay: 0.05 + (3 - index) * 0.09,
        }}
      >
        <div
          className={styles.block}
          data-tone={index}
          data-done={done}
          data-active={active}
          style={{ height: layout.block.h }}
        >
          <span className={styles.glyph}>{glyph}</span>
          <span className={styles.tick} aria-hidden="true">
            <Check strokeWidth={4} />
          </span>
        </div>
      </motion.div>
      <motion.div className={styles.caption} style={{ opacity: caption }}>
        <strong>{label}</strong>
        <span>{xp} XP</span>
      </motion.div>
    </motion.li>
  );
}

function Stage({
  progress,
  initialUser,
  ready,
  title = 'h1',
  only,
}: {
  progress: MotionValue<number>;
  initialUser: unknown;
  ready: boolean;
  title?: 'h1' | 'h2';
  /** Reduced motion shows the two ends of the scene as separate, still panels. */
  only?: 'hero' | 'trail';
}) {
  const { text } = useLocalizedText();
  const reduced = useStill();
  const ref = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState(() => layoutFor(1440, 900));
  const [step, setStep] = useState(() => (only === 'trail' ? 3 : -1));
  const [hopping, setHopping] = useState(false);
  const [onBlue, setOnBlue] = useState(only === 'trail');
  const [poked, setPoked] = useState(false);
  const [landed, setLanded] = useState(false);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const copy = hero.current;
    const measure = () =>
      setLayout(
        layoutFor(
          node.clientWidth,
          node.clientHeight,
          copy ? copy.offsetTop + copy.offsetHeight : undefined
        )
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    if (copy) observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setLanded(true), 900);
    return () => window.clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (!poked) return;
    const timer = window.setTimeout(() => setPoked(false), 1100);
    return () => window.clearTimeout(timer);
  }, [poked]);

  const sync = (p: number) => {
    const reached = p < 0.34 ? -1 : HOPS.filter(([, land]) => p >= land).length;
    setStep(reached);
    setOnBlue(p > 0.13);
    setHopping(HOPS.some(([leave, land]) => p > leave && p < land));
  };
  useMotionValueEvent(progress, 'change', sync);

  const copyOpacity = useTransform(progress, [0.05, 0.13], [1, 0]);
  const copyY = useTransform(progress, [0.05, 0.15], [0, -70]);
  const heroEvents = useTransform(progress, (p) => (p > 0.1 ? 'none' : 'auto'));
  const heroVisibility = useTransform(progress, (p) => (p > 0.14 ? 'hidden' : 'visible'));
  const trailOpacity = useTransform(progress, [0.25, 0.33], [0, 1]);
  const trailY = useTransform(progress, [0.25, 0.35], [50, 0]);
  const floodX = layout.stack[0].x + layout.block.w / 2;
  const floodY = layout.stack[0].y;
  const flood = useTransform(progress, (p) => {
    const reach = Math.hypot(
      Math.max(floodX, layout.width - floodX),
      Math.max(floodY, layout.height - floodY)
    );
    return `circle(${ease(between(p, 0.08, 0.27)) * (reach + 20)}px at ${floodX}px ${floodY}px)`;
  });

  // The mascot rides the first block, then hops from step to step.
  const place = (p: number) => {
    const travel = ease(between(p, 0.12, 0.3));
    const base = {
      x: mix(layout.stack[0].x, layout.trail[0].x, travel),
      y:
        mix(layout.stack[0].y, layout.trail[0].y, travel) -
        Math.sin(Math.PI * travel) * layout.height * (layout.compact ? 0.02 : 0.08),
    };
    let lift = 0;
    let tilt = Math.sin(Math.PI * travel) * -7;
    HOPS.forEach(([leave, land], i) => {
      const t = between(p, leave, land);
      if (t <= 0) return;
      const glide = t * t * (3 - 2 * t);
      base.x = mix(layout.trail[i].x, layout.trail[i + 1].x, glide);
      base.y = mix(layout.trail[i].y, layout.trail[i + 1].y, glide);
      lift = Math.sin(Math.PI * t) * layout.height * (layout.compact ? 0.05 : 0.09);
      tilt = Math.sin(Math.PI * t * 2) * 9;
    });
    const shrink = layout.compact ? mix(1, 0.62, travel) : mix(1, 0.72, travel);
    return { x: base.x, y: base.y - lift, tilt, scale: shrink };
  };
  const seat = layout.compact ? 0.22 : 0.5;
  const botX = useTransform(progress, (p) => {
    const travel = ease(between(p, 0.12, 0.3));
    return place(p).x + layout.block.w * mix(0.5, seat, travel) - layout.bot / 2;
  });
  // The drawing has a small margin under the head; this seats it on the block.
  const botY = useTransform(progress, (p) => place(p).y - layout.bot * 0.925);
  const botTilt = useTransform(progress, (p) => place(p).tilt);
  const botScale = useTransform(progress, (p) => place(p).scale);

  const drawn = useTransform(progress, (p) => {
    const landedSteps = HOPS.reduce((sum, [leave, land]) => sum + between(p, leave, land), 0);
    return landedSteps / HOPS.length;
  });
  const pathIn = useTransform(progress, [0.31, 0.4], [0, 1]);

  const steps = [
    { glyph: 'log()', label: text('Responder', 'Answer'), xp: LEARNING_XP.recall },
    { glyph: 'if', label: text('Completar o código', 'Complete the code'), xp: LEARNING_XP.guided },
    { glyph: 'fn()', label: text('Escrever do zero', 'Write from scratch'), xp: LEARNING_XP.code },
    { glyph: '{ }', label: text('Fazer um projeto', 'Build a project'), xp: LEARNING_XP.project },
  ];
  const total = steps.slice(0, step + 1).reduce((sum, item) => sum + item.xp, 0);

  const mood: BotMood = poked
    ? 'happy'
    : hopping
      ? 'effort'
      : step === 3
        ? 'happy'
        : step >= 0
          ? 'prompt'
          : 'idle';

  const Title = motion[title];
  const path = trailPath(layout);

  return (
    <div
      ref={ref}
      className={styles.stage}
      data-compact={layout.compact}
      data-blue={onBlue}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const eyesX = botX.get() + layout.bot / 2;
        const eyesY = botY.get() + layout.bot * 0.6;
        lookX.set(clamp((event.clientX - box.left - eyesX) / 900 + 0.5) * 2 - 1);
        lookY.set(clamp((event.clientY - box.top - eyesY) / 700 + 0.5) * 2 - 1);
      }}
      onPointerLeave={() => {
        lookX.set(0);
        lookY.set(0);
      }}
    >
      <motion.div className={styles.flood} style={{ clipPath: flood }} aria-hidden="true" />

      {only !== 'trail' && (
        <motion.div
          ref={hero}
          className={styles.hero}
          style={{ opacity: copyOpacity, y: copyY, pointerEvents: heroEvents }}
        >
          <Title className={styles.title}>
            <span>{text('Escreva código.', 'Write code.')}</span>
            <span>{text('Suba de nível.', 'Level up.')}</span>
          </Title>
          <p className={styles.lead}>
            {text(
              'Stacklyst é a rede social de quem programa. Aprenda em trilhas, duele com outros devs e poste código que roda.',
              'Stacklyst is the social network for people who code. Learn on trails, duel other devs and post code that runs.'
            )}
          </p>
          {/* Hidden once scrolled past, so Tab never lands on an invisible link. */}
          <motion.div className={styles.actions} style={{ visibility: heroVisibility }}>
            <Link href={initialUser ? '/feed' : '/register'} className={styles.primary}>
              {initialUser
                ? text('Abrir meu feed', 'Open my feed')
                : text('Criar conta', 'Create account')}
            </Link>
            {!initialUser && (
              <Link href="/login" className={styles.secondary}>
                {text('Já tenho conta', 'Log in')}
              </Link>
            )}
          </motion.div>
        </motion.div>
      )}

      {only !== 'hero' && (
        <motion.div className={styles.trailCopy} style={{ opacity: trailOpacity, y: trailY }}>
          <h2 className={styles.trailTitle}>
            {text('Da primeira linha ao projeto.', 'From first line to project.')}
          </h2>
          <p className={styles.total}>
            <strong>{total}</strong> XP
          </p>
        </motion.div>
      )}

      <svg
        className={styles.path}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        aria-hidden="true"
      >
        <motion.path d={path} style={{ opacity: pathIn }} className={styles.pathBase} />
        <motion.path
          d={path}
          style={{ opacity: pathIn, pathLength: drawn }}
          className={styles.pathDone}
        />
      </svg>

      <ol className={styles.blocks} aria-label={text('Etapas de uma trilha', 'Steps of a trail')}>
        {steps.map((item, index) => (
          <Block
            key={item.glyph}
            index={index}
            layout={layout}
            progress={progress}
            done={step > index || (step === 3 && index === 3)}
            active={step === index}
            ready={ready}
            {...item}
          />
        ))}
      </ol>

      <motion.div
        className={styles.bot}
        style={{ x: botX, y: botY, rotate: botTilt, scale: botScale, width: layout.bot }}
      >
        <motion.button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.poke}
          initial={reduced ? false : { y: -layout.height }}
          animate={
            !(ready || reduced) ? undefined : poked && !reduced ? { y: [0, -46, 0] } : { y: 0 }
          }
          transition={
            poked
              ? { duration: 0.5, times: [0, 0.45, 1], ease: ['easeOut', 'easeIn'] }
              : landed
                ? { type: 'spring', stiffness: 400, damping: 30 }
                : { type: 'spring', stiffness: 190, damping: 17, delay: 0.5 }
          }
          onClick={() => setPoked(true)}
        >
          <Bot mood={mood} lookX={lookX} lookY={lookY} />
        </motion.button>
      </motion.div>
    </div>
  );
}

export function Journey({ initialUser, ready }: { initialUser: unknown; ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useStill();
  const smooth = useSpan(ref, [0, 0], [1, 1]);
  const [still] = useState(() => ({ start: motionValue(0), end: motionValue(1) }));
  // Phones grow past the scene when their address bar hides; match what is above.
  const [flooded, setFlooded] = useState(false);
  useMotionValueEvent(smooth, 'change', (p) => setFlooded(p > 0.24));

  if (reduced) {
    return (
      <section ref={ref} id="inicio">
        <Stage progress={still.start} initialUser={initialUser} ready only="hero" />
        <Stage progress={still.end} initialUser={initialUser} ready title="h2" only="trail" />
      </section>
    );
  }
  return (
    <section ref={ref} className={styles.journey} data-flooded={flooded} id="inicio">
      <div className={styles.sticky} data-hold="">
        <Stage progress={smooth} initialUser={initialUser} ready={ready} />
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  animate,
  motion,
  motionValue,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { BrandLogo } from '@/components/BrandLogo';
import { BadgeArt } from '@/components/credentials/BadgeArt';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { credentialBadgePalette } from '@/lib/credentials/badge-art';
import { SAMPLE_AWARDS } from './awards';
import { ScrollTitle } from './ScrollTitle';
import { useLeave } from './Sheet';
import { between, easeInOut, easeOut, mix, useIsomorphicLayoutEffect, useSpan } from './scroll';
import { useStill } from './useStill';
import shared from './Home.module.css';
import styles from './Proof.module.css';

/*
 * Six badges roll in like coins, step aside into a tray, and the chosen one is
 * pressed onto its certificate. Scroll moves the scene; the choice is always
 * the visitor's.
 */

const ROLL = [0.06, 0.36] as const;
const TRAY = [0.46, 0.62] as const;
const PAPER = [0.54, 0.76] as const;
const STAMP = [0.77, 0.86] as const;
/** A badge drawing is 240 by 260. */
const TALL = 260 / 240;

interface Spot {
  x: number;
  y: number;
}
interface Layout {
  width: number;
  height: number;
  size: number;
  big: Spot[];
  tray: Spot[];
  /** Badge size in the tray, relative to its size when it rolls in. */
  shrink: number;
  paper: { x: number; y: number; width: number; height: number };
}

const PAPER_RATIO = 1.42;

/** `copyEnd` is where the text stops. Spots are the centres of the badges. */
function layoutFor(width: number, height: number, copyEnd = height * 0.55): Layout {
  const compact = width < 820;
  if (compact) {
    const top = copyEnd + 22;
    const size = Math.min((width - 40) / 3.15, (height - top - 24) / (2 * TALL + 0.1), 190);
    const column = Math.min((width - 40) / 3, size * 1.15);
    const small = Math.min((Math.min(width, 520) - 32) / 6, 76);
    const trayY = height - 22 - (small * TALL) / 2;
    const free = trayY - (small * TALL) / 2 - 26 - top;
    const paperWidth = Math.min(width - 40, free * PAPER_RATIO, 520);
    const paperHeight = paperWidth / PAPER_RATIO;
    const rows = size * TALL * 2 + 10;
    const first = top + (height - top - 24 - rows) / 2 + (size * TALL) / 2;
    return {
      width,
      height,
      size,
      big: SAMPLE_AWARDS.map((_, i) => ({
        x: width / 2 + ((i % 3) - 1) * column,
        y: first + Math.floor(i / 3) * (size * TALL + 10),
      })),
      tray: SAMPLE_AWARDS.map((_, i) => ({ x: width / 2 + (i - 2.5) * small, y: trayY })),
      shrink: (small * 0.88) / size,
      paper: {
        x: (width - paperWidth) / 2,
        y: top + (free - paperHeight) / 2,
        width: paperWidth,
        height: paperHeight,
      },
    };
  }
  const edge = Math.max(48, (width - 1240) / 2);
  const left = width * 0.5;
  const area = width - edge - left;
  const size = Math.min(area / 3.2, (height - 190) / 2.45, 210);
  const column = area / 3;
  const row = size * TALL + 26;
  const middle = height / 2 + 26;
  const small = Math.min((width * 0.44 - edge) / 6, 92);
  const paperWidth = Math.min(area, (height - 230) * PAPER_RATIO, 620);
  const paperHeight = paperWidth / PAPER_RATIO;
  return {
    width,
    height,
    size,
    big: SAMPLE_AWARDS.map((_, i) => ({
      x: left + column * ((i % 3) + 0.5),
      y: middle + (Math.floor(i / 3) - 0.5) * row,
    })),
    tray: SAMPLE_AWARDS.map((_, i) => ({
      x: edge + small * (i + 0.46),
      y: copyEnd + 34 + (small * TALL) / 2,
    })),
    shrink: (small * 0.92) / size,
    paper: {
      x: left + (area - paperWidth) / 2,
      y: middle - paperHeight / 2,
      width: paperWidth,
      height: paperHeight,
    },
  };
}

function Coin({
  index,
  layout,
  progress,
  picked,
  onPick,
}: {
  index: number;
  layout: Layout;
  progress: MotionValue<number>;
  picked: boolean;
  onPick: () => void;
}) {
  const { text } = useLocalizedText();
  const reduced = useStill();
  const award = SAMPLE_AWARDS[index];
  const big = layout.big[index];
  const tray = layout.tray[index];
  // The nearest column to the text arrives first, so nothing rolls through a neighbour.
  const delay = (index % 3) * 0.05 + (index > 2 ? 0.025 : 0);
  const rolled = (p: number) => easeOut(between(p, ROLL[0] + delay, ROLL[1] + delay));
  // The front row leaves first and opens the way for the one behind it.
  const wait = (index > 2 ? 0 : 0.05) + (index % 3) * 0.012;
  const moved = (p: number) => easeInOut(between(p, TRAY[0] + wait, TRAY[1] + wait));
  const distance = (p: number) => (1 - rolled(p)) * (layout.width - big.x + layout.size);

  const x = useTransform(
    progress,
    (p) => mix(big.x, tray.x, moved(p)) + distance(p) - layout.size / 2
  );
  const y = useTransform(progress, (p) => {
    const t = moved(p);
    const arc = Math.sin(Math.PI * t) * layout.height * 0.06;
    return mix(big.y, tray.y, t) - arc - (layout.size * TALL) / 2;
  });
  // Turns exactly as much as a coin of this size would over that distance.
  const rotate = useTransform(progress, (p) => (distance(p) / (layout.size / 2)) * (180 / Math.PI));
  const scale = useTransform(progress, (p) => mix(1, layout.shrink, moved(p)));
  const visibility = useTransform(progress, (p) => (rolled(p) > 0 ? 'visible' : 'hidden'));

  const tiltX = useSpring(0, { stiffness: 260, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 260, damping: 18 });
  const spin = useMotionValue(0);
  const turn = useTransform([tiltY, spin], ([a, b]: number[]) => a + b);

  return (
    <motion.li
      className={styles.slot}
      style={{ x, y, rotate, scale, visibility, width: layout.size }}
    >
      <motion.button
        type="button"
        className={styles.coin}
        aria-pressed={picked}
        aria-label={text(award.title[0], award.title[1])}
        style={{ rotateX: tiltX, rotateY: turn, transformPerspective: 700 }}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse' || reduced) return;
          const box = event.currentTarget.getBoundingClientRect();
          tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 44);
          tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -44);
        }}
        onPointerLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
        onClick={() => {
          onPick();
          if (reduced) return;
          spin.jump(0);
          animate(spin, 360, { type: 'spring', stiffness: 90, damping: 15 });
        }}
      >
        <BadgeArt language={award.language} kind={award.kind} size={layout.size} />
      </motion.button>
    </motion.li>
  );
}

function Scene({ progress }: { progress: MotionValue<number> }) {
  const { text } = useLocalizedText();
  const reduced = useStill();
  const leave = useLeave();
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState(() => layoutFor(1440, 900));
  const [picked, setPicked] = useState(0);
  const award = SAMPLE_AWARDS[picked];
  const palette = credentialBadgePalette(award.language);

  useIsomorphicLayoutEffect(() => {
    const node = stage.current;
    const words = copy.current;
    if (!node || !words) return;
    const measure = () =>
      setLayout(
        layoutFor(node.clientWidth, node.clientHeight, words.offsetTop + words.offsetHeight)
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    observer.observe(words);
    return () => observer.disconnect();
  }, []);

  // Pressing the badge pushes the paper down for a moment.
  const push = useMotionValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced) return;
    const run = animate(push, [0, 0, 1, 0], {
      duration: 0.62,
      times: [0, 0.28, 0.42, 1],
      ease: 'easeOut',
    });
    return () => run.stop();
  }, [picked, push, reduced]);

  const { paper } = layout;
  const paperY = useTransform(
    [progress, leave],
    ([p, l]: number[]) =>
      mix(layout.height * 1.05, paper.y, easeOut(between(p, ...PAPER))) - l * layout.height * 0.1
  );
  const paperTurn = useTransform(
    [progress, leave],
    ([p, l]: number[]) => mix(16, -3, easeOut(between(p, ...PAPER))) - l * 5
  );
  const paperScale = useTransform([progress, push], ([p, hit]: number[]) => {
    const press = Math.sin(Math.PI * between(p, STAMP[1] - 0.02, STAMP[1] + 0.06));
    return 1 - Math.max(press, hit) * 0.035;
  });
  const paperVisibility = useTransform(progress, (p) => (p > PAPER[0] ? 'visible' : 'hidden'));
  const sealScale = useTransform(progress, (p) => mix(2.4, 1, between(p, ...STAMP) ** 2));
  const sealOpacity = useTransform(progress, (p) => between(p, STAMP[0], STAMP[0] + 0.03));
  const sealTurn = useTransform(progress, (p) => mix(-40, 8, between(p, ...STAMP)));

  return (
    <div ref={stage} className={styles.stage}>
      <div ref={copy} className={styles.copy}>
        <ScrollTitle className={shared.title}>
          {text('Terminou? Tem prova.', 'Finished? Prove it.')}
        </ScrollTitle>
        <p className={shared.lead}>
          {text(
            'Cada conquista dá uma badge e um certificado com página pública. Escolha uma.',
            'Every achievement earns a badge and a certificate with a public page. Pick one.'
          )}
        </p>
      </div>

      <motion.div
        className={styles.paper}
        aria-live="polite"
        style={
          {
            x: paper.x,
            y: paperY,
            rotate: paperTurn,
            scale: paperScale,
            visibility: paperVisibility,
            width: paper.width,
            height: paper.height,
            '--unit': `${paper.width / 100}px`,
            '--tint': palette.rim,
          } as unknown as CSSProperties
        }
      >
        <div className={styles.words}>
          <BrandLogo size={Math.max(15, Math.round(paper.width * 0.042))} />
          <p className={styles.kind}>{text(award.label[0], award.label[1])}</p>
          <p className={styles.name}>Sam Stack</p>
          <p className={styles.course}>{text(award.title[0], award.title[1])}</p>
          <p className={styles.sample}>{text('Certificado de exemplo', 'Sample certificate')}</p>
        </div>
        <div className={styles.field}>
          <motion.div style={{ scale: sealScale, opacity: sealOpacity, rotate: sealTurn }}>
            <motion.div
              key={picked}
              initial={reduced ? false : { scale: 2.2, rotate: -50, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 330, damping: 23 }}
            >
              <BadgeArt
                language={award.language}
                kind={award.kind}
                title={text(award.title[0], award.title[1])}
                size={paper.width * 0.31}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <ul className={styles.coins} aria-label={text('Badges de exemplo', 'Sample badges')}>
        {SAMPLE_AWARDS.map((item, index) => (
          <Coin
            key={item.title[0]}
            index={index}
            layout={layout}
            progress={progress}
            picked={picked === index}
            onPick={() => setPicked(index)}
          />
        ))}
      </ul>
    </div>
  );
}

export function Proof() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useStill();
  const progress = useSpan(ref, [0, 0.55], [1, 1]);
  const [end] = useState(() => motionValue(1));
  return (
    <section ref={ref} id="certificado" className={reduced ? undefined : styles.track}>
      <div className={reduced ? undefined : styles.sticky} data-hold={reduced ? undefined : ''}>
        <Scene key={String(reduced)} progress={reduced ? end : progress} />
      </div>
    </section>
  );
}

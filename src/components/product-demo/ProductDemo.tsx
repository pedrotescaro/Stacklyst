'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { DemoViewport } from './DemoViewport';
import { SCENES, tourAt } from './timeline';
import './product-demo.css';

const MOBILE_QUERY = '(max-width: 767px)';

function subscribeMobile(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}
const noSubscription = () => () => {};

/**
 * The real product screens, played by the scroll: `progress` (0 to 1) picks the
 * scene and turns its clock, forwards going down and backwards going up. There
 * is nothing to press, and nothing moves on its own.
 */
export default function ProductDemo({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const clocks = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const inView = useInView(ref, { amount: 0.05 });
  // The server cannot know the preference, so the first render matches its markup.
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && Boolean(prefersReduced);
  const mobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false
  );
  const [index, setIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const last = useRef(0);
  const { t } = useLanguage();
  // Warm-up only makes sense before the walkthrough has ever been on screen.
  const [started, setStarted] = useState(false);
  if (inView && !started) setStarted(true);

  const play = (position: number) => {
    const tour = tourAt(position);
    // Reduced motion still follows the scroll, but shows each scene finished.
    SCENES.forEach((scene, i) => clocks[i].set(reduced ? scene.duration : tour.times[i]));
    if (position !== last.current) setForward(position > last.current);
    last.current = position;
    setIndex(tour.index);
  };
  useMotionValueEvent(progress, 'change', play);
  useEffect(() => {
    play(progress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- later changes arrive as events
  }, [reduced, progress]);

  return (
    <div
      ref={ref}
      className="product-demo"
      role="group"
      aria-label={t.demo.sectionLabel}
      data-active={inView}
    >
      <p className="sr-only">{t.demo.summary}</p>
      <ul className="sr-only">
        {SCENES.map(({ id }) => (
          <li key={id}>
            {t.demo.scenes[id].title}: {t.demo.scenes[id].caption}
          </li>
        ))}
      </ul>
      <DemoViewport
        clock={clocks[index]}
        scene={SCENES[index].id}
        forward={forward}
        mobile={mobile}
        prewarm={!started}
      />
    </div>
  );
}

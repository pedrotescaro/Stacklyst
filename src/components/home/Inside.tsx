'use client';

import { useRef, type CSSProperties } from 'react';
import { motion, useTransform } from 'framer-motion';
import ProductDemo from '@/components/product-demo/ProductDemo';
import { TOUR_SCREENS } from '@/components/product-demo/timeline';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { ScrollTitle } from './ScrollTitle';
import { useSpan } from './scroll';
import { useStill } from './useStill';
import shared from './Home.module.css';
import styles from './Inside.module.css';

/** The real product screens: they stand up, wait in place and follow the scroll. */
export function Inside() {
  const { text } = useLocalizedText();
  const { t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const reduced = useStill();
  // The screen lies on its back and is standing before the first scene starts.
  const arrive = useSpan(track, [0, 1], [0, 0.04]);
  const scale = useTransform(arrive, [0, 1], reduced ? [1, 1] : [0.78, 1]);
  const rotateX = useTransform(arrive, [0, 1], reduced ? [0, 0] : [48, 0]);
  const tour = useSpan(track, [0, 0], [1, 1]);
  return (
    <section id="platform" className={`${shared.section} ${styles.section}`}>
      <div className={`${shared.wrap} ${styles.copy}`}>
        <ScrollTitle className={shared.title}>
          {text('Por dentro, é assim.', 'Here’s the inside.')}
        </ScrollTitle>
        <p className={styles.notice}>{t.demo.notice}</p>
      </div>
      <div
        ref={track}
        className={styles.track}
        style={{ '--screens': TOUR_SCREENS } as CSSProperties}
      >
        <div className={styles.stage} data-hold="">
          <motion.div
            className={styles.demo}
            style={{ scale, rotateX, transformPerspective: 1300 }}
          >
            <ProductDemo progress={tour} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

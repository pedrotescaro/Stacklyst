'use client';

import { useRef } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useSpan } from './scroll';
import { useStill } from './useStill';
import styles from './ScrollTitle.module.css';

function Word({
  word,
  index,
  count,
  progress,
}: {
  word: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const from = (index / count) * 0.5;
  const y = useTransform(progress, [from, from + 0.5], ['112%', '0%']);
  const rotate = useTransform(progress, [from, from + 0.5], [9, 0]);
  return (
    <span className={styles.mask}>
      <motion.span className={styles.word} style={{ y, rotate }}>
        {word}
      </motion.span>
    </span>
  );
}

/** Section title whose words come up from behind a line, one after the other. */
export function ScrollTitle({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useStill();
  const progress = useSpan(ref, [0, 0.98], [0, 0.62]);
  const words = children.split(' ');
  return (
    <h2 ref={ref} className={className} aria-label={children}>
      {reduced
        ? children
        : words.map((word, index) => (
            <span key={`${word}-${index}`} aria-hidden="true">
              <Word word={word} index={index} count={words.length} progress={progress} />
              {index < words.length - 1 ? ' ' : ''}
            </span>
          ))}
    </h2>
  );
}

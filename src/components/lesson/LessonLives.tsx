'use client';

import { useEffect, useRef, useState } from 'react';
import { GameIcon } from '@/components/GameIcon';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './LessonLives.module.css';

/** One heart and how many are left. Losing one shakes it and drops a "-1". */
export function LessonLives({ lives, maxLives }: { lives: number; maxLives: number }) {
  const { text } = useLocalizedText();
  const previous = useRef(lives);
  const [lost, setLost] = useState(0);

  useEffect(() => {
    if (lives < previous.current) setLost((count) => count + 1);
    previous.current = lives;
  }, [lives]);

  return (
    <span
      role="img"
      aria-label={text(
        `${lives} de ${maxLives} vidas restantes`,
        `${lives} of ${maxLives} lives left`
      )}
      className={styles.lives}
      data-state={lives === 0 ? 'empty' : lives === 1 ? 'last' : undefined}
    >
      <span key={lost} className={styles.heart} data-hit={lost > 0 || undefined}>
        <GameIcon name="heart" off={lives === 0} />
      </span>
      <b>{lives}</b>
      {lost > 0 && (
        <span key={`lost-${lost}`} className={styles.minus}>
          −1
        </span>
      )}
    </span>
  );
}

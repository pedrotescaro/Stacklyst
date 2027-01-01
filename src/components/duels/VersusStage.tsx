'use client';

import { useEffect } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'framer-motion';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { Bot, type BotMood } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './VersusStage.module.css';

export interface DuelPlayer {
  username: string;
  avatar_url?: string | null;
  avatar_config?: unknown;
  total_xp?: number;
}

interface VersusStageProps {
  you: DuelPlayer;
  /** Nobody on the other side yet. */
  rival?: DuelPlayer | null;
  /** The robot looks for someone, from side to side. */
  searching?: boolean;
  mood?: BotMood;
}

/** You on the blue side, your rival on the white one, the robot on the line between them. */
export function VersusStage({ you, rival, searching = false, mood }: VersusStageProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const look = useMotionValue(0);

  useEffect(() => {
    if (!searching || reduced) {
      const back = animate(look, rival ? 0.7 : 0, { duration: 0.3 });
      return () => back.stop();
    }
    const search = animate(look, [0, 1, 1, -1, -1, 0], {
      duration: 3.2,
      times: [0, 0.18, 0.45, 0.62, 0.86, 1],
      ease: 'easeInOut',
      repeat: Infinity,
    });
    return () => search.stop();
  }, [look, reduced, rival, searching]);

  return (
    <div className={styles.stage}>
      <div className={styles.you}>
        <AuthorAvatar
          username={you.username}
          avatar_url={you.avatar_url}
          avatar_config={you.avatar_config}
          size="lg"
          className={styles.avatar}
          decorative
        />
        <strong>{you.username}</strong>
        <span>{you.total_xp === undefined ? text('Você', 'You') : `${you.total_xp} XP`}</span>
      </div>
      <div className={styles.rival}>
        {rival ? (
          <AuthorAvatar
            username={rival.username}
            avatar_url={rival.avatar_url}
            avatar_config={rival.avatar_config}
            size="lg"
            className={styles.avatar}
            decorative
          />
        ) : (
          <span className={styles.unknown} aria-hidden="true">
            ?
          </span>
        )}
        <strong>{rival?.username ?? text('Seu rival', 'Your rival')}</strong>
        <span>
          {rival
            ? rival.total_xp === undefined
              ? text('Rival', 'Rival')
              : `${rival.total_xp} XP`
            : searching
              ? text('Procurando…', 'Searching…')
              : text('Quem será?', 'Who will it be?')}
        </span>
      </div>
      <div className={styles.bot}>
        <Bot mood={mood ?? 'idle'} lookX={look} />
      </div>
    </div>
  );
}

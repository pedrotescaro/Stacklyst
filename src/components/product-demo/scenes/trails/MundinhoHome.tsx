'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useIsomorphicLayoutEffect } from '@/components/home/scroll';
import { AdventureHome } from '@/components/mundinho/AdventureHome';
import { levelProgress, type Avatar, type Course } from '@/lib/mundinho/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { useDemoStill } from '../../DemoPrewarm';
import '@/components/mundinho/mundinho.css';

const noop = () => {};

export interface MundinhoHomeProps {
  avatar: Avatar;
  language: 'JS' | 'PYTHON';
  coins: number;
  streak: number;
  totalXp: number;
  courses: Course[];
  /** Scrolls down to the World card. */
  showWorld?: boolean;
  /** Highlights "Entrar no Mundinho" while the walkthrough presses it. */
  enterPressed?: boolean;
}

/** First screen of /trails, drawn by the same component as the real page. */
export function MundinhoHome({
  avatar,
  language,
  coins,
  streak,
  totalXp,
  courses,
  showWorld = false,
  enterPressed = false,
}: MundinhoHomeProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const still = useDemoStill();
  const content = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const element = content.current;
    const world = element?.querySelector('[aria-labelledby="home-world"]');
    if (!element || !world || !showWorld) return setOffset(0);
    const box = element.getBoundingClientRect();
    const scale = element.offsetWidth ? box.width / element.offsetWidth : 1;
    setOffset(-((world.getBoundingClientRect().top - box.top) / scale - 72));
  }, [showWorld]);

  return (
    <motion.div
      ref={content}
      className="adventure adventure-home"
      animate={{ y: offset }}
      style={{ willChange: 'transform' }}
      transition={reduced || still ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="ad-page-heading">
        <div className="ad-heading-text">
          <h1>{text('Trilhas de aprendizagem', 'Learning trails')}</h1>
          <p className="ad-subtitle">
            {text(
              'Escolha uma linguagem e siga uma lição de cada vez.',
              'Pick a language and take one lesson at a time.'
            )}
          </p>
        </div>
      </header>
      <AdventureHome
        language={language}
        courses={courses}
        avatar={avatar}
        coins={coins}
        level={levelProgress(totalXp)}
        checkin={{ cycle: 2, claimed: false, streak }}
        missions={[
          {
            id: 'activity',
            name: text('Conclua uma lição de aprendizagem', 'Complete a learning lesson'),
            progress: 0,
            target: 1,
            reward: 20,
            claimed: false,
          },
          {
            id: 'answers',
            name: text('Acerte 5 questões de código', 'Get 5 code questions right'),
            progress: 5,
            target: 5,
            reward: 15,
            claimed: false,
          },
          {
            id: 'battle',
            name: text('Vença uma batalha de conceitos', 'Win a concept battle'),
            progress: 0,
            target: 1,
            reward: 20,
            claimed: false,
          },
        ]}
        assetBase="/assets/mundinho"
        enterPressed={enterPressed}
        onLanguage={noop}
        onCourse={noop}
        onOpen={noop}
        onCheckin={noop}
        onMission={noop}
        onEnade={noop}
      />
    </motion.div>
  );
}

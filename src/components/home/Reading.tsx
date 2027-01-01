'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Bot, type BotMood } from './Bot';
import { HomeFooter, HomeNav } from './Chrome';
import { ScrollTitle } from './ScrollTitle';
import { onPageLayout, pageTop, viewHeight } from './scroll';
import { useStill } from './useStill';
import home from './Home.module.css';
import styles from './Reading.module.css';

export interface ReadingSection {
  id: string;
  title: string;
  body: string;
  items?: readonly string[];
}

interface ReadingProps {
  initialUser: unknown;
  title: string;
  intro: string;
  sections: readonly ReadingSection[];
  close: string;
  action: { href: string; label: string };
  mood: BotMood;
}

/** Index of the section under the reading line, a third of the way down the screen. */
function useCurrentSection(sections: readonly ReadingSection[]) {
  const { scrollY } = useScroll();
  const tops = useRef<number[]>([]);
  const [current, setCurrent] = useState(0);
  useEffect(
    () =>
      onPageLayout(() => {
        tops.current = sections.map(({ id }) => {
          const element = document.getElementById(id);
          return element ? pageTop(element) : 0;
        });
      }),
    [sections]
  );
  useMotionValueEvent(scrollY, 'change', (y) => {
    const line = y + viewHeight() / 3;
    setCurrent(
      Math.max(
        0,
        tops.current.findLastIndex((top) => top <= line)
      )
    );
  });
  return current;
}

/** Text pages (about, guidelines, terms, privacy) in the landing page's look. */
export function Reading({
  initialUser,
  title,
  intro,
  sections,
  close,
  action,
  mood,
}: ReadingProps) {
  const { text } = useLocalizedText();
  const still = useStill();
  const current = useCurrentSection(sections);
  const [near, setNear] = useState(false);
  const [poked, setPoked] = useState(false);
  const { scrollY } = useScroll();
  // Ducks behind the edge while the page goes down and comes back on the way up.
  const y = useTransform(scrollY, [0, 420], still ? ['0%', '0%'] : ['0%', '78%']);

  useEffect(() => {
    document.documentElement.classList.add('lp-landing-page');
    return () => document.documentElement.classList.remove('lp-landing-page');
  }, []);
  useEffect(() => {
    if (!poked) return;
    const timer = window.setTimeout(() => setPoked(false), 1100);
    return () => window.clearTimeout(timer);
  }, [poked]);

  return (
    <div className={home.page}>
      <a className={styles.skip} href="#main-content">
        {text('Pular para o conteúdo', 'Skip to content')}
      </a>
      <HomeNav initialUser={initialUser} />
      <main id="main-content">
        <header className={styles.opening}>
          <div className={`${home.wrap} ${styles.openingInner}`}>
            <div className={styles.openingCopy}>
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.intro}>{intro}</p>
            </div>
            <motion.div
              className={styles.bot}
              style={{ y }}
              onClick={() => setPoked(true)}
              aria-hidden="true"
            >
              <div className={styles.rise}>
                <Bot mood={poked ? 'happy' : mood} />
              </div>
            </motion.div>
          </div>
        </header>

        <div className={`${home.wrap} ${styles.body}`}>
          <nav className={styles.index} aria-label={text('Nesta página', 'On this page')}>
            <ol style={{ '--current': current } as React.CSSProperties}>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={index === current ? 'location' : undefined}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className={styles.article}>
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>

        <section className={styles.close}>
          <div className={`${home.wrap} ${styles.closeInner}`}>
            <ScrollTitle className={styles.closeTitle}>{close}</ScrollTitle>
            <Link
              href={action.href}
              className={styles.action}
              onPointerEnter={() => setNear(true)}
              onPointerLeave={() => setNear(false)}
              onFocus={() => setNear(true)}
              onBlur={() => setNear(false)}
            >
              {action.label}
            </Link>
            <div className={styles.closeBot}>
              <Bot mood={near ? 'happy' : 'prompt'} />
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

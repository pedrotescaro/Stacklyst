'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Bookmark, Heart, MessageCircle, Play, Repeat2 } from 'lucide-react';
import { usePlatformPresence } from '@/hooks/usePlatformPresence';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Bot, type BotMood } from './Bot';
import { ScrollTitle } from './ScrollTitle';
import { useSpan } from './scroll';
import { useStill } from './useStill';
import shared from './Home.module.css';
import styles from './Feed.module.css';

function Post({
  name,
  handle,
  when,
  tone,
  side = 1,
  replies,
  reposts,
  likes,
  onLike,
  children,
}: {
  name: string;
  handle: string;
  when: string;
  tone: 'blue' | 'white' | 'sky';
  /** Which way the post leans while it arrives. */
  side?: 1 | -1;
  replies: number;
  reposts: number;
  likes: number;
  onLike?: () => void;
  children: ReactNode;
}) {
  const { text } = useLocalizedText();
  const ref = useRef<HTMLElement>(null);
  const reduced = useStill();
  const [liked, setLiked] = useState(false);
  // Arrives from below like a card being dealt, and folds away under the top edge.
  const enter = useSpan(ref, [0, 1.04], [0, 0.66]);
  const exit = useSpan(ref, [0.35, 0.12], [1, 0]);
  const y = useTransform(enter, [0, 1], reduced ? [0, 0] : [150, 0]);
  const rotate = useTransform(enter, [0, 1], reduced ? [0, 0] : [side * 5, 0]);
  const scale = useTransform([enter, exit], ([a, b]: number[]) =>
    reduced ? 1 : 0.9 + a * 0.1 - b * 0.12
  );
  const opacity = useTransform([enter, exit], ([a, b]: number[]) =>
    reduced ? 1 : Math.min(1, a * 2.5) * (1 - b * 0.85)
  );

  return (
    <article ref={ref}>
      <motion.div className={styles.post} style={{ y, rotate, scale, opacity }}>
        <span className={styles.avatar} data-tone={tone} aria-hidden="true">
          {name[0]}
        </span>
        <div className={styles.body}>
          <p className={styles.meta}>
            <strong>{name}</strong> <span>@{handle}</span> <span>· {when}</span>
          </p>
          {children}
          <div className={styles.bar}>
            <span>
              <MessageCircle aria-hidden="true" />
              {replies}
              <span className="sr-only"> {text('respostas', 'replies')}</span>
            </span>
            <span>
              <Repeat2 aria-hidden="true" />
              {reposts}
              <span className="sr-only"> {text('reposts', 'reposts')}</span>
            </span>
            <button
              type="button"
              aria-pressed={liked}
              aria-label={text(`Curtir o post de ${name}`, `Like ${name}'s post`)}
              onClick={() => {
                setLiked((value) => !value);
                if (!liked) onLike?.();
              }}
            >
              <Heart aria-hidden="true" />
              {likes + (liked ? 1 : 0)}
            </button>
            <span>
              <Bookmark aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

/** A feed in the product's own language, where the code block really has a Run button. */
export function Feed() {
  const { text, isEnglish } = useLocalizedText();
  const { summary } = usePlatformPresence();
  const [ran, setRan] = useState(false);
  const [mood, setMood] = useState<BotMood>('idle');
  const timer = useRef(0);
  const react = (next: BotMood) => {
    window.clearTimeout(timer.current);
    setMood(next);
    timer.current = window.setTimeout(() => setMood('idle'), 1800);
  };
  const run = () => {
    setRan(true);
    react('prompt');
  };
  const online = summary && summary.activeCount > 0 ? summary : null;

  return (
    <section className={`${shared.section} ${styles.section}`} id="feed">
      <div className={`${shared.wrap} ${styles.layout}`}>
        <div className={styles.aside} data-hold="">
          <div className={styles.bot}>
            <Bot mood={mood} />
          </div>
          <ScrollTitle className={shared.title}>
            {text('Post que roda.', 'Posts that run.')}
          </ScrollTitle>
          <p className={shared.lead}>
            {text(
              'No feed, código não é print de tela. Aperte Executar e veja a saída ali mesmo.',
              'Code in the feed isn’t a screenshot. Press Run and see the output right there.'
            )}
          </p>
          {online && (
            <p className={styles.online} data-platform-presence>
              {isEnglish
                ? `${online.activeCount.toLocaleString('en-US')} online now`
                : `${online.activeCount.toLocaleString('pt-BR')} online agora`}
            </p>
          )}
        </div>

        <div className={styles.feed}>
          <Post
            name="Bia Byte"
            handle="byte_bia"
            when="2 h"
            tone="blue"
            replies={2}
            reposts={1}
            likes={3}
            onLike={() => react('happy')}
          >
            <p>{text('Meu primeiro script em Python:', 'My first Python script:')}</p>
            <div className={styles.snippet}>
              <div className={styles.snippetHead}>
                <span>Python</span>
                <button type="button" onClick={run}>
                  <Play aria-hidden="true" /> {text('Executar', 'Run')}
                </button>
              </div>
              <pre>
                <code>
                  {text('nome', 'name')} = <i>&quot;Stacklyst&quot;</i>
                  {'\n'}
                  <b>print</b>(f
                  <i>
                    &quot;{text('Olá', 'Hello')}, {`{${text('nome', 'name')}}`}!&quot;
                  </i>
                  )
                </code>
              </pre>
              <div className={styles.output} data-open={ran}>
                <p role="status">{ran ? text('Olá, Stacklyst!', 'Hello, Stacklyst!') : ''}</p>
              </div>
            </div>
          </Post>
          <Post
            name="Leo Loop"
            handle="loop_leo"
            when={text('ontem', 'yesterday')}
            tone="white"
            side={-1}
            replies={5}
            reposts={0}
            likes={12}
            onLike={() => react('happy')}
          >
            <p>
              {text(
                'Alguém topa um duelo de TypeScript hoje à noite?',
                'Anyone up for a TypeScript duel tonight?'
              )}
            </p>
          </Post>
          <Post
            name="Nina Null"
            handle="null_nina"
            when={text('ontem', 'yesterday')}
            tone="sky"
            replies={8}
            reposts={2}
            likes={21}
            onLike={() => react('happy')}
          >
            <p>
              {text(
                'Terminei a trilha de JavaScript. Agora vou refazer meu portfólio do zero.',
                'Finished the JavaScript trail. Now rebuilding my portfolio from scratch.'
              )}
            </p>
          </Post>
          <p className={styles.note}>
            {text('Perfis e posts de exemplo.', 'Sample profiles and posts.')}
          </p>
        </div>
      </div>
    </section>
  );
}

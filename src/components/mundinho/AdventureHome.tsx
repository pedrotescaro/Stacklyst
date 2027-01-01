'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';
import {
  Backpack,
  Check,
  ChevronDown,
  ChevronRight,
  Shirt,
  Swords,
  PackageOpen as TreasureChest,
} from 'lucide-react';
import {
  CHECKIN_REWARDS,
  LANGUAGES,
  LANGUAGE_NAMES,
  type Avatar,
  type Course,
} from '../../lib/mundinho/types';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import { Bot, type BotMood } from '../home/Bot';
import { clamp } from '../home/scroll';
import { GameIcon } from '../GameIcon';
import { Coin, PixelAvatar } from './PixelArt';
import { adventureAsset } from './assets';
import styles from './AdventureHome.module.css';

export type HomeLanguage = (typeof LANGUAGES)[number];

export interface HomeMission {
  id: string;
  name: string;
  progress: number;
  target: number;
  reward: number;
  claimed: boolean;
}

export interface AdventureHomeProps {
  language: HomeLanguage;
  courses: Course[];
  avatar: Avatar;
  effect?: boolean;
  /** Golden frame bought in the store. */
  frame?: boolean;
  coins: number;
  level: { level: number; current: number; needed: number };
  checkin: { cycle: number; claimed: boolean; streak: number } | null;
  missions: HomeMission[];
  busy?: boolean;
  assetBase?: string;
  /** Shows the World button held down while the walkthrough presses it. */
  enterPressed?: boolean;
  onLanguage: (language: HomeLanguage) => void;
  onCourse: (language?: string) => void;
  onOpen: (view: 'world' | 'avatar' | 'wallet' | 'battle' | 'store' | 'inventory') => void;
  onCheckin: () => void;
  onMission: (id: string) => void;
  /** Opens the ENADE practice exams; without it the card is not shown. */
  onEnade?: () => void;
}

const share = (value: number, total: number) =>
  `${Math.min(100, Math.max(0, (value / Math.max(1, total)) * 100))}%`;

/** The robot at the edge of the card. It follows the pointer and cheers up when it is reached. */
function Welcome({ mood }: { mood: BotMood }) {
  const reduced = useReducedMotion();
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const box = useRef<HTMLDivElement>(null);
  const [cheer, setCheer] = useState(false);
  return (
    <motion.div
      ref={box}
      className={styles.robot}
      aria-hidden="true"
      initial={reduced ? false : { y: 90 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 190, damping: 13, delay: 0.15 }}
      onPointerEnter={() => setCheer(true)}
      onPointerLeave={() => setCheer(false)}
      onPointerMove={(event: PointerEvent) => {
        const rect = box.current?.getBoundingClientRect();
        if (!rect) return;
        lookX.set(clamp((event.clientX - rect.left) / rect.width, 0, 1) * 2 - 1);
        lookY.set(clamp((event.clientY - rect.top) / rect.height, 0, 1) * 2 - 1);
      }}
    >
      <Bot mood={cheer ? 'happy' : mood} lookX={lookX} lookY={lookY} />
    </motion.div>
  );
}

/**
 * First screen of Trails: continue the course, choose another one, then the
 * day's rewards and the World. The hub feeds it with the player's data and the
 * landing walkthrough with sample data.
 */
export function AdventureHome({
  language,
  courses,
  avatar,
  effect = false,
  frame = false,
  coins,
  level,
  checkin,
  missions,
  busy = false,
  assetBase = '/assets/mundinho',
  enterPressed = false,
  onLanguage,
  onCourse,
  onOpen,
  onCheckin,
  onMission,
  onEnade,
}: AdventureHomeProps) {
  const { text, locale } = useLocalizedText();
  const [mood, setMood] = useState<BotMood>('idle');
  const current = courses.find((course) => course.language === language) ?? courses[0];
  const name = (id: string) => LANGUAGE_NAMES[id as HomeLanguage] ?? id;
  const lessons = (course: Course) =>
    course.completed > 0
      ? text(
          `${course.completed} de ${course.total} lições`,
          `${course.completed} of ${course.total} lessons`
        )
      : text(`${course.total} lições`, `${course.total} lessons`);
  const excited = { onPointerEnter: () => setMood('happy'), onPointerLeave: () => setMood('idle') };

  return (
    <div className={styles.home}>
      {current && (
        <section className={styles.continue} aria-labelledby="continue-course">
          <div className={styles.continueText}>
            <h2 id="continue-course">
              {current.completed > 0
                ? text('Continue em', 'Continue with')
                : text('Comece por', 'Start with')}{' '}
              {name(current.language)}
            </h2>
            <p>{lessons(current)}</p>
            <div className={styles.meter} aria-hidden="true">
              <span style={{ width: share(current.completed, current.total) }} />
            </div>
            <button
              type="button"
              className={styles.primary}
              onClick={() => onCourse(current.language)}
              {...excited}
            >
              {current.completed > 0 ? text('Continuar', 'Continue') : text('Começar', 'Start')}
            </button>
          </div>
          <Welcome mood={mood} />
        </section>
      )}

      <section aria-labelledby="home-courses">
        <h2 id="home-courses" className={styles.title}>
          {text('Escolha o que aprender', 'Choose what to learn')}
        </h2>
        <div className={styles.courses}>
          {courses.map((course) => (
            <button
              type="button"
              key={course.language}
              className={styles.course}
              onClick={() => onCourse(course.language)}
              {...excited}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static icon, also inlined by the mobile app */}
              <img
                src={adventureAsset(`${course.language.toLowerCase()}.svg`, assetBase)}
                alt=""
                data-image-reveal="off"
              />
              <strong>{name(course.language)}</strong>
              <span>{lessons(course)}</span>
              {course.completed > 0 && (
                <span className={styles.meter} aria-hidden="true">
                  <span style={{ width: share(course.completed, course.total) }} />
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section id="daily-checkin" className={styles.card} aria-labelledby="home-checkin">
        <div className={styles.cardHead}>
          <h2 id="home-checkin" className={styles.title}>
            {text('Check-in do dia', 'Daily check-in')}
          </h2>
          <span className={styles.streak}>
            <GameIcon name="flame" off={!checkin?.streak} />
            {checkin?.streak ?? 0}{' '}
            {checkin?.streak === 1 ? text('dia', 'day') : text('dias', 'days')}
          </span>
        </div>
        <ol className={styles.days}>
          {CHECKIN_REWARDS.map((reward, index) => {
            const today = checkin?.cycle === index;
            const claimed =
              checkin !== null && (index < checkin.cycle || (today && checkin.claimed));
            return (
              <li key={index} data-today={today} data-claimed={claimed}>
                <span className={styles.coin}>
                  {claimed ? <Check size={20} strokeWidth={3.5} aria-hidden="true" /> : <Coin />}
                </span>
                <span className={styles.reward}>
                  {claimed ? text('Feito', 'Done') : `+${reward}`}
                </span>
                <span className={styles.day}>
                  {today ? text('Hoje', 'Today') : `${text('Dia', 'Day')} ${index + 1}`}
                </span>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          className={styles.wide}
          disabled={!checkin || busy || checkin.claimed}
          onClick={onCheckin}
        >
          {checkin?.claimed
            ? text('Check-in de hoje realizado', "Today's check-in done")
            : busy
              ? text('Resgatando moedas…', 'Claiming coins…')
              : text('Fazer check-in', 'Check in')}
        </button>
      </section>

      <section className={styles.card} aria-labelledby="home-missions">
        <h2 id="home-missions" className={styles.title}>
          {text('Missões diárias', 'Daily missions')}
        </h2>
        <ul className={styles.missions}>
          {missions.map((mission) => {
            const ready = !mission.claimed && mission.progress >= mission.target;
            return (
              <li key={mission.id}>
                <div className={styles.missionText}>
                  <strong>{mission.name}</strong>
                  <span className={styles.meter} aria-hidden="true">
                    <span style={{ width: share(mission.progress, mission.target) }} />
                  </span>
                </div>
                {ready ? (
                  <button type="button" disabled={busy} onClick={() => onMission(mission.id)}>
                    {text('Resgatar', 'Claim')} +{mission.reward}
                  </button>
                ) : (
                  <span className={styles.missionState}>
                    {mission.claimed ? (
                      text('Resgatado', 'Claimed')
                    ) : (
                      <>
                        {mission.progress}/{mission.target}
                        <span className={styles.missionReward}>
                          <Coin /> {mission.reward}
                          <span className="sr-only"> {text('moedas', 'coins')}</span>
                        </span>
                      </>
                    )}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="home-world">
        <div className={styles.worldHeading}>
          <h2 id="home-world" className={styles.title}>
            {text('Meu Mundinho', 'My World')}
          </h2>
          <label className={styles.language}>
            <span>{text('Perguntas de', 'Questions about')}</span>
            <select
              aria-label={text('Linguagem do Mundinho', 'World language')}
              value={language}
              onChange={(event) => onLanguage(event.target.value as HomeLanguage)}
            >
              {LANGUAGES.map((item) => (
                <option key={item} value={item}>
                  {LANGUAGE_NAMES[item]}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </label>
        </div>
        <div className={styles.world}>
          <div
            className={styles.scene}
            data-frame={frame || undefined}
            style={{ backgroundImage: `url(${adventureAsset('blue-clearing.png', assetBase)})` }}
          >
            <div className={styles.hero}>
              <PixelAvatar avatar={avatar} effect={effect} />
            </div>
          </div>
          <div className={styles.worldActions}>
            <button
              type="button"
              className={styles.primary}
              data-pressed={enterPressed}
              onClick={() => onOpen('world')}
            >
              {text('Entrar no Mundinho', 'Enter the World')}
            </button>
            <button type="button" className={styles.wardrobe} onClick={() => onOpen('avatar')}>
              <Shirt size={22} aria-hidden="true" />
              {text('Armário', 'Wardrobe')}
            </button>
          </div>
        </div>
        <div className={styles.stats}>
          <button
            type="button"
            className={styles.stat}
            title={text('Ver extrato de moedas', 'View coin history')}
            onClick={() => onOpen('wallet')}
          >
            <Coin />
            <span>
              <strong>{coins.toLocaleString(locale)}</strong> {text('moedas', 'coins')}
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className={styles.stat}>
            <GameIcon name="bolt" />
            <span>
              <strong>
                {text('Nível', 'Level')} {level.level}
              </strong>{' '}
              {level.current}/{level.needed} XP
            </span>
          </div>
        </div>
        <div className={styles.shortcuts}>
          <button type="button" onClick={() => onOpen('battle')}>
            <Swords aria-hidden="true" />
            <strong>{text('Batalhas de Conceitos', 'Concept Battles')}</strong>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onOpen('store')}>
            <TreasureChest aria-hidden="true" />
            <strong>{text('Loja de Itens', 'Item Store')}</strong>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onOpen('inventory')}>
            <Backpack aria-hidden="true" />
            <strong>{text('Meu Inventário', 'My Inventory')}</strong>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </section>

      {onEnade && (
        <button type="button" className={styles.enade} onClick={onEnade}>
          <span className={styles.enadeLogo} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- static local logo */}
            <img src="/enade/logo.png" alt="" data-image-reveal="off" />
          </span>
          <span className={styles.enadeText}>
            <strong>{text('Simulados do ENADE · ADS', 'ENADE practice exams · ADS')}</strong>
            <span>
              {text(
                'Provas anteriores com correção e simulado personalizado.',
                'Past exams with answers and a custom practice exam.'
              )}
            </span>
          </span>
          <span className={styles.enadeCta}>{text('Fazer simulado', 'Start practicing')}</span>
        </button>
      )}
    </div>
  );
}

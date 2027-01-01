'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, type MotionValue } from 'framer-motion';
import { Check, ChevronDown, Code2, Crown, LockKeyhole, RotateCcw, Star } from 'lucide-react';
import { clamp } from '@/components/home/scroll';
import type { BotMood } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { JourneyRobot } from './JourneyRobot';
import styles from './JourneyPath.module.css';

export interface JourneyStop {
  id: string;
  title: string;
  description?: string;
  kind: 'lesson' | 'review' | 'project';
  /** Only one stop is `current`: the one the learner should open next. */
  state: 'done' | 'current' | 'open' | 'locked';
  started?: boolean;
  exercises: number;
  completedExercises: number;
  stars?: number;
  /** What to finish first, for locked stops. */
  missing?: string[];
  href?: string;
}

export interface JourneyUnit {
  title: string;
  stops: JourneyStop[];
  boss?: { id: string; state: 'done' | 'open' | 'locked'; stars?: number; href?: string };
}

const REACTION_MS = 2600;

function Stars({ stars }: { stars: number }) {
  const { text } = useLocalizedText();
  return (
    <span
      role="img"
      aria-label={text(`${stars} de 3 estrelas`, `${stars} of 3 stars`)}
      className={styles.stars}
    >
      {[1, 2, 3].map((index) => (
        <Star key={index} aria-hidden="true" data-on={index <= stars} />
      ))}
    </span>
  );
}

/** The numbered block of a stop. It pops in the first time it is scrolled to. */
function Block({ tone, children }: { tone: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={styles.block}
      data-tone={tone}
      initial={reduced ? false : { scale: 0.55 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ type: 'spring', stiffness: 420, damping: 19 }}
    >
      {children}
    </motion.span>
  );
}

/** A row that opens its lesson, or explains what is missing when it is locked. */
function StopAction({
  href,
  locked,
  label,
  describedBy,
  onOpen,
  onLocked,
  children,
}: {
  href?: string;
  locked: boolean;
  label: string;
  describedBy?: string;
  onOpen: () => void;
  onLocked: () => void;
  children: ReactNode;
}) {
  if (locked)
    return (
      <button
        type="button"
        aria-disabled="true"
        aria-label={label}
        aria-describedby={describedBy}
        className={styles.row}
        onClick={onLocked}
      >
        {children}
      </button>
    );
  if (!href) return <span className={styles.row}>{children}</span>;
  return (
    <Link href={href} aria-label={label} className={styles.row} onClick={onOpen}>
      {children}
    </Link>
  );
}

/**
 * The whole trail as one list: units that open and close, one block per lesson
 * and the robot standing on the lesson to do now. It has no session or storage,
 * so the walkthrough on the landing page draws the very same path.
 */
export function JourneyPath({
  units,
  pathId,
  robotAt,
  robotFrom,
  robotProgress,
  finished = false,
  onOpen = () => {},
}: {
  units: JourneyUnit[];
  pathId: string;
  /** Stop the robot stands on. */
  robotAt: string;
  /** Stop it comes from, when the learner has just moved forward. */
  robotFrom?: string;
  /** 0 = on `robotFrom`, 1 = on `robotAt`. */
  robotProgress: MotionValue<number>;
  finished?: boolean;
  onOpen?: (id: string) => void;
}) {
  const { text } = useLocalizedText();
  const container = useRef<HTMLDivElement>(null);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const [toggled, setToggled] = useState<Readonly<Record<number, boolean>>>({});
  const [refused, setRefused] = useState<string | null>(null);
  const [mood, setMood] = useState<BotMood | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const has = (unit: JourneyUnit, id?: string) => unit.stops.some((stop) => stop.id === id);
  // A robot on its way needs both ends of its walk on screen.
  const isOpen = (unit: JourneyUnit, index: number) =>
    toggled[index] ?? (has(unit, robotAt) || has(unit, robotFrom));

  const refuse = (id: string) => {
    setRefused(id);
    setMood('oops');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMood(null), REACTION_MS);
  };
  const look = (event: PointerEvent) => {
    const robot = container.current?.querySelector('[data-testid="trail-robot"]');
    if (!robot || event.pointerType !== 'mouse') return;
    const box = robot.getBoundingClientRect();
    lookX.set(clamp((event.clientX - box.left - box.width / 2) / 320, -1, 1));
    lookY.set(clamp((event.clientY - box.top - box.height / 2) / 260, -1, 1));
  };

  return (
    <div
      ref={container}
      className={styles.path}
      data-testid="learning-journey"
      onPointerMove={look}
      onPointerLeave={() => {
        lookX.set(0);
        lookY.set(0);
      }}
    >
      {units.map((unit, index) => {
        const done = unit.stops.filter((stop) => stop.state === 'done').length;
        const open = isOpen(unit, index);
        const complete = done === unit.stops.length;
        const panel = `unit-panel-${pathId}-${index}`;
        return (
          <section
            key={unit.title}
            id={`unit-${pathId}-${index}`}
            className={styles.unit}
            data-open={open}
            aria-labelledby={`unit-heading-${pathId}-${index}`}
          >
            <span className={styles.unitSpot} data-robot-unit="" aria-hidden="true" />
            <h2 id={`unit-heading-${pathId}-${index}`}>
              <button
                type="button"
                className={styles.unitHeader}
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => setToggled((current) => ({ ...current, [index]: !open }))}
              >
                <span className={styles.unitText}>
                  <span className={styles.unitTitle}>{unit.title}</span>
                  <span className={styles.unitMeta}>
                    {text('Unidade', 'Unit')} {index + 1} ·{' '}
                    {complete
                      ? text('concluída', 'completed')
                      : text(
                          `${done} de ${unit.stops.length} lições`,
                          `${done} of ${unit.stops.length} lessons`
                        )}
                  </span>
                </span>
                <span className={styles.unitToggle} data-complete={complete} aria-hidden="true">
                  {complete && !open ? (
                    <Check size={20} strokeWidth={3} />
                  ) : (
                    <ChevronDown size={20} strokeWidth={2.5} />
                  )}
                </span>
              </button>
            </h2>
            <div id={panel} className={styles.panel} inert={!open}>
              <ol className={styles.stops}>
                {unit.stops.map((stop, stopIndex) => {
                  const locked = stop.state === 'locked';
                  const current = stop.state === 'current';
                  const number = stopIndex + 1;
                  const missing =
                    stop.missing?.join(', ') || text('a lição anterior', 'the previous lesson');
                  const left = stop.exercises - stop.completedExercises;
                  const go = stop.started
                    ? text('Continuar', 'Continue')
                    : text('Começar', 'Start');
                  return (
                    <li
                      key={stop.id}
                      id={stop.id}
                      className={styles.stop}
                      data-state={stop.state}
                      data-learning-item={stop.id}
                      data-refused={refused === stop.id && mood === 'oops'}
                    >
                      <span className={styles.spot} data-robot-spot={stop.id} aria-hidden="true" />
                      <StopAction
                        href={stop.href}
                        locked={locked}
                        label={`${stop.title}: ${
                          locked
                            ? text('bloqueada', 'locked')
                            : current
                              ? go.toLowerCase()
                              : stop.state === 'done'
                                ? text('revisar', 'review')
                                : text('abrir', 'open')
                        }`}
                        describedBy={locked ? `requirements-${stop.id}` : undefined}
                        onOpen={() => onOpen(stop.id)}
                        onLocked={() => refuse(stop.id)}
                      >
                        <Block tone={stop.state}>
                          {stop.state === 'done' ? (
                            <Check strokeWidth={3.5} />
                          ) : locked ? (
                            <LockKeyhole strokeWidth={2.5} />
                          ) : stop.kind === 'project' ? (
                            <Code2 strokeWidth={2.75} />
                          ) : stop.kind === 'review' ? (
                            <RotateCcw strokeWidth={2.75} />
                          ) : (
                            number
                          )}
                        </Block>
                        <span className={styles.body}>
                          <span className={styles.stopTitle}>{stop.title}</span>
                          {current ? (
                            <>
                              <span className={styles.stopMeta}>
                                {left === 1
                                  ? text('Falta 1 exercício', '1 exercise to go')
                                  : text(`Faltam ${left} exercícios`, `${left} exercises to go`)}
                              </span>
                              <span className={styles.go}>{go}</span>
                            </>
                          ) : (
                            !locked && (
                              <span className={styles.stopMeta}>
                                {stop.state === 'done' ? (
                                  <>
                                    {stop.stars ? <Stars stars={stop.stars} /> : null}
                                    {text('Concluída', 'Completed')}
                                  </>
                                ) : (
                                  text(
                                    `${stop.exercises} ${stop.exercises === 1 ? 'exercício' : 'exercícios'}`,
                                    `${stop.exercises} ${stop.exercises === 1 ? 'exercise' : 'exercises'}`
                                  )
                                )}
                              </span>
                            )
                          )}
                          {locked && (
                            <span
                              id={`requirements-${stop.id}`}
                              className={refused === stop.id ? styles.stopMeta : 'sr-only'}
                            >
                              {text('Termine primeiro:', 'Finish first:')} {missing}.
                            </span>
                          )}
                        </span>
                      </StopAction>
                    </li>
                  );
                })}
                {unit.boss && (
                  <li
                    id={unit.boss.id}
                    className={styles.stop}
                    data-learning-boss={unit.boss.id}
                    data-state={unit.boss.state}
                    data-refused={refused === unit.boss.id && mood === 'oops'}
                  >
                    <span
                      className={styles.spot}
                      data-robot-spot={unit.boss.id}
                      aria-hidden="true"
                    />
                    <StopAction
                      href={unit.boss.href}
                      locked={unit.boss.state === 'locked'}
                      label={`${text('Chefão da unidade', 'Unit boss')} ${index + 1}: ${
                        unit.boss.state === 'locked'
                          ? text('bloqueado', 'locked')
                          : unit.boss.state === 'done'
                            ? text('derrotado', 'defeated')
                            : text('enfrentar', 'fight')
                      }`}
                      onOpen={() => onOpen(unit.boss!.id)}
                      onLocked={() => refuse(unit.boss!.id)}
                    >
                      <Block tone={unit.boss.state === 'locked' ? 'locked' : 'boss'}>
                        <Crown strokeWidth={2.5} />
                      </Block>
                      <span className={styles.body}>
                        <span className={styles.stopTitle}>
                          {text('Chefão da unidade', 'Unit boss')}
                        </span>
                        <span className={styles.stopMeta}>
                          {unit.boss.state === 'done' ? (
                            <>
                              {unit.boss.stars ? <Stars stars={unit.boss.stars} /> : null}
                              {text('Derrotado', 'Defeated')}
                            </>
                          ) : unit.boss.state === 'open' ? (
                            text('Opcional, contra o relógio', 'Optional, against the clock')
                          ) : (
                            text('Abre quando a unidade acabar', 'Opens when the unit is done')
                          )}
                        </span>
                      </span>
                    </StopAction>
                  </li>
                )}
              </ol>
            </div>
          </section>
        );
      })}
      <JourneyRobot
        containerRef={container}
        at={robotAt}
        from={robotFrom}
        progress={robotProgress}
        lookX={lookX}
        lookY={lookY}
        mood={mood ?? (finished ? 'happy' : null)}
        says={
          mood === 'oops'
            ? text('Essa ainda não!', 'Not this one yet!')
            : finished
              ? text('Você terminou!', 'You finished!')
              : text('Você está aqui', 'You are here')
        }
      />
    </div>
  );
}

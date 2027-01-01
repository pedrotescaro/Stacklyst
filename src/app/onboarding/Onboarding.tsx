'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TrailLanguageLogo, getTrailLanguageMetadata } from '@/app/trails/TrailLanguageLogo';
import type { BotMood } from '@/components/home/Bot';
import home from '@/components/home/Home.module.css';
import { clamp } from '@/components/home/scroll';
import { useStill } from '@/components/home/useStill';
import { useLanguage } from '@/contexts/LanguageContext';
import type { OnboardingPreferences } from '@/lib/onboarding';
import { markEntryPlayed } from '@/lib/site-entry';
import {
  BLOCKERS,
  challengeFor,
  DAYS,
  duration,
  GOALS,
  LANGUAGES,
  LEVELS,
  STUDY_URL,
  type Text,
} from './content';
import {
  changeMinutes,
  initialAnswers,
  isAnswered,
  MINUTES,
  neighbour,
  paceFor,
  PART,
  reachable,
  readDraft,
  STEPS,
  toggle,
  toggleBlocker,
  toPreferences,
  type Course,
  type Language,
  type Step,
} from './flow';
import { Option, order, Stepper, Support, Title } from './parts';
import { RobotStage } from './RobotStage';
import styles from './Onboarding.module.css';

const TONE: Record<Step, 'blue' | 'black' | 'sky' | 'ink'> = {
  hello: 'blue',
  goal: 'black',
  level: 'sky',
  languages: 'ink',
  pace: 'blue',
  blockers: 'sky',
  challenge: 'black',
  plan: 'sky',
  play: 'blue',
};
/** The whole robot has to be held for this long before it counts. */
const HOLD_MS = 400;
const LANGUAGE_CODES = Object.keys(LANGUAGES) as Language[];

interface Speech {
  text: string;
  code?: boolean;
}

interface OnboardingProps {
  userId: string;
  username: string;
  saved: OnboardingPreferences | null;
  courses: Record<Language, Course>;
  /** People who earned XP, when there are enough to mention. */
  learners: number | null;
}

export function Onboarding({ userId, username, saved, courses, learners }: OnboardingProps) {
  const { isEnglish } = useLanguage();
  const text: Text = (pt, en) => (isEnglish ? en : pt);
  const still = useStill();
  const draftKey = `stacklyst-onboarding:${userId}`;

  const [answers, setAnswers] = useState(() => initialAnswers(saved));
  const [loaded, setLoaded] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [said, setSaid] = useState<Speech | null>(null);
  const [mood, setMood] = useState<BotMood | null>(null);
  const [hop, setHop] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed' | 'done'>('idle');
  const moodTimer = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const pressedAt = useRef(0);
  const ripe = useRef(0);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const pressure = useMotionValue(0);

  const { step } = answers;
  const main = answers.languages[0] ?? 'JS';
  const course = courses[main];
  const pace = paceFor(course, answers);
  const done = status === 'done';
  const name = username.replaceAll('*', '');

  /* ── Robot ── */
  const react = useCallback((next: BotMood, ms = 1600) => {
    window.clearTimeout(moodTimer.current);
    setMood(next);
    setHop((count) => count + 1);
    moodTimer.current = window.setTimeout(() => setMood(null), ms);
  }, []);
  useEffect(
    () => () => {
      window.clearTimeout(moodTimer.current);
      window.clearTimeout(ripe.current);
    },
    []
  );
  useEffect(() => {
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // It stands on the right half of the screen.
      lookX.set(clamp((event.clientX - window.innerWidth * 0.75) / 700, -1, 1));
      lookY.set(clamp((event.clientY - window.innerHeight * 0.72) / 500, -1, 1));
    };
    window.addEventListener('pointermove', follow);
    return () => window.removeEventListener('pointermove', follow);
  }, [lookX, lookY]);

  /* ── Draft: closing the page halfway does not lose the answers ── */
  useEffect(() => {
    // The feed does not need to play the logo again after this.
    markEntryPlayed();
    try {
      const draft = readDraft(localStorage.getItem(draftKey));
      if (draft) {
        const resumed = reachable(draft, draft.step);
        setAnswers({ ...draft, step: resumed });
        // Going back to this entry has to return here, not to the first screen.
        window.history.replaceState({ ...window.history.state, onboarding: resumed }, '');
      }
    } catch {
      /* Without storage it just starts over. */
    }
    setLoaded(true);
  }, [draftKey]);
  useEffect(() => {
    if (!loaded || done) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify(answers));
    } catch {
      /* Same as above. */
    }
  }, [answers, done, draftKey, loaded]);

  /* ── Moving between screens. The browser's back button goes back one question. ── */
  const show = useCallback((wanted: Step) => {
    window.clearTimeout(moodTimer.current);
    setMood(null);
    setSaid(null);
    setPicked(null);
    setAnswers((last) => {
      const next = reachable(last, wanted);
      setDirection(STEPS.indexOf(next) < STEPS.indexOf(last.step) ? -1 : 1);
      return { ...last, step: next };
    });
  }, []);
  useEffect(() => {
    const onPop = (event: PopStateEvent) => show(event.state?.onboarding ?? 'hello');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);
  const go = (way: 1 | -1) => {
    const next = neighbour(step, way);
    if (!next || (way > 0 && !isAnswered(answers))) return;
    if (way > 0) window.history.pushState({ onboarding: next, from: step }, '');
    else if (window.history.state?.from === next) return window.history.back();
    else window.history.replaceState({ onboarding: next }, '');
    show(next);
  };
  const firstStep = useRef(true);
  useEffect(() => {
    if (!loaded) return;
    scroller.current?.scrollTo({ top: 0 });
    // Screen readers start each question from its title.
    if (!firstStep.current)
      document
        .querySelector<HTMLElement>(`[data-step="${step}"] h1`)
        ?.focus({ preventScroll: true });
    firstStep.current = false;
  }, [done, loaded, step]);

  /* ── The end: saves everything ── */
  const start = async () => {
    if (status === 'saving' || done) return;
    const preferences = toPreferences(answers, saved?.feed ?? 'for-you');
    if (!preferences) return;
    setStatus('saving');
    setMood('effort');
    window.clearTimeout(moodTimer.current);
    try {
      const response = await fetch('/api/onboarding', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences),
      });
      if (!response.ok) throw new Error(String(response.status));
      try {
        localStorage.removeItem(draftKey);
      } catch {
        /* Nothing to clear. */
      }
      setStatus('done');
      setMood('happy');
      setHop((count) => count + 1);
    } catch {
      setStatus('failed');
      setMood('oops');
    }
  };
  const press = () => {
    if (status === 'saving' || done) return;
    pressedAt.current = Date.now();
    setSaid(null);
    setMood('effort');
    ripe.current = window.setTimeout(
      () => setSaid({ text: text('Agora solta!', 'Now let go!') }),
      HOLD_MS
    );
    animate(pressure, 1, { duration: still ? 0 : 0.7, ease: [0.23, 1, 0.32, 1] });
  };
  const release = (valid: boolean) => {
    if (!pressedAt.current) return;
    const held = Date.now() - pressedAt.current;
    window.clearTimeout(ripe.current);
    pressedAt.current = 0;
    animate(pressure, 0, still ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 14 });
    if (valid && held >= HOLD_MS) {
      setSaid(null);
      void start();
    } else {
      setMood(null);
      setSaid(!valid ? null : { text: text('Segura mais um tiquinho.', 'Hold a little longer.') });
    }
  };

  /* ── What the robot says ── */
  const goal = GOALS.find((item) => item.id === answers.goal);
  const level = LEVELS.find((item) => item.id === answers.level);
  const hello = (language: Language): Speech => ({
    text: isEnglish
      ? LANGUAGES[language].hello.replace('Oi', 'Hi').replace('oi', 'hi')
      : LANGUAGES[language].hello,
    code: true,
  });
  const challenge = challengeFor(main, answers.level);
  const silent: Record<Step, Speech | null> = {
    hello: null,
    goal: goal ? { text: text(...goal.reply) } : { text: text('Tô ouvindo.', 'I’m listening.') },
    level: level
      ? { text: text(...level.reply) }
      : { text: text('Pode falar a real.', 'Be honest.') },
    languages: answers.languages.length
      ? hello(answers.languages.at(-1)!)
      : { text: text('Qual a gente fala primeiro?', 'Which one do we speak first?') },
    pace: {
      text: !answers.days.length
        ? text('Só folga? Escolha pelo menos um dia.', 'All rest? Pick at least one day.')
        : pace.lessonsPerWeek >= course.lessons
          ? text(
              'Dá pra fechar os fundamentos em uma semana.',
              'That covers the fundamentals in a week.'
            )
          : pace.lessonsPerWeek === 1
            ? text('Dá uma lição por semana.', 'That’s one lesson a week.')
            : text(
                `Dá umas ${pace.lessonsPerWeek} lições por semana.`,
                `That’s about ${pace.lessonsPerWeek} lessons a week.`
              ),
    },
    blockers: answers.blockers.length
      ? { text: text(...BLOCKERS.find((item) => item.id === answers.blockers.at(-1))!.reply) }
      : { text: text('Todo mundo trava em alguma coisa.', 'Everyone gets stuck somewhere.') },
    challenge: answers.solved
      ? { text: text('Viu? Você já lê código.', 'See? You can read code.') }
      : { text: text('Sem pressa. Dá pra tentar de novo.', 'No rush. You can try again.') },
    plan: { text: text('Montei com o que você me contou.', 'Built from what you told me.') },
    play: done
      ? { text: text('Bora!', 'Let’s go!') }
      : status === 'saving'
        ? { text: text('Guardando seu plano…', 'Saving your plan…') }
        : status === 'failed'
          ? { text: text('Opa, não consegui guardar.', 'Oops, I couldn’t save it.') }
          : { text: text('Aperta que eu começo!', 'Press me and I’ll start!') },
  };
  const speech = said ?? silent[step];
  const resting: BotMood =
    step === 'hello' ? 'prompt' : step === 'challenge' && answers.solved ? 'happy' : 'idle';

  /* ── Screens ── */
  const language = (code: Language) => getTrailLanguageMetadata(code).label;
  const screens: Record<Step, () => ReactNode> = {
    hello: () => (
      <>
        <Title>{text(`Oi, ${name}. Bora *programar?*`, `Hi, ${name}. Ready to *code?*`)}</Title>
        <Support>
          {text(
            'Eu sou o robô do Stacklyst. Me responda umas perguntas rápidas e a gente monta seu plano de estudo.',
            'I’m the Stacklyst robot. Answer a few quick questions and we’ll build your study plan.'
          )}
        </Support>
      </>
    ),
    goal: () => (
      <>
        <Title>{text('Por que você quer *programar?*', 'Why do you want to *code?*')}</Title>
        <Support>{text('Escolha o que mais pesa hoje.', 'Pick what matters most today.')}</Support>
        <div className={styles.list} role="radiogroup" aria-label={text('Motivo', 'Reason')}>
          {GOALS.map((item, index) => (
            <Option
              key={item.id}
              type="radio"
              name="goal"
              index={index}
              title={text(...item.title)}
              note={item.note && text(...item.note)}
              reply={text(...item.reply)}
              checked={answers.goal === item.id}
              landing
              onPick={() => {
                setAnswers((last) => ({ ...last, goal: item.id }));
                react(item.mood);
              }}
            />
          ))}
        </div>
      </>
    ),
    level: () => (
      <>
        <Title>{text('Quanto você já *sabe?*', 'How much do you *know?*')}</Title>
        <Support>
          {text('Não é prova. É só pra eu acertar o tom.', 'Not a test. It just sets the pace.')}
        </Support>
        <div className={styles.list} role="radiogroup" aria-label={text('Nível', 'Level')}>
          {LEVELS.map((item, index) => (
            <Option
              key={item.id}
              type="radio"
              name="level"
              index={index}
              title={text(...item.title)}
              note={item.note && text(...item.note)}
              reply={text(...item.reply)}
              checked={answers.level === item.id}
              landing
              onPick={() => {
                // The challenge depends on it, so an old answer no longer counts.
                setAnswers((last) => ({ ...last, level: item.id, solved: false }));
                react(item.mood);
              }}
            />
          ))}
        </div>
      </>
    ),
    languages: () => (
      <>
        <Title>{text('Quais *linguagens?*', 'Which *languages?*')}</Title>
        <Support>
          {text(
            'A primeira abre sua trilha. Todas entram no seu feed.',
            'The first one opens your trail. All of them go into your feed.'
          )}
        </Support>
        <div className={styles.grid} role="group" aria-label={text('Linguagens', 'Languages')}>
          {LANGUAGE_CODES.map((code, index) => (
            <Option
              key={code}
              type="checkbox"
              name="language"
              index={index}
              title={language(code)}
              icon={<TrailLanguageLogo language={code} className={styles.logo} />}
              tag={answers.languages[0] === code ? text('sua trilha', 'your trail') : undefined}
              checked={answers.languages.includes(code)}
              onPick={() => {
                const languages = toggle(answers.languages, code);
                setAnswers((last) => ({ ...last, languages, solved: false }));
                react(languages.includes(code) ? 'happy' : 'idle', 1100);
              }}
            />
          ))}
        </div>
      </>
    ),
    pace: () => (
      <>
        <Title>{text('Quanto dá por *dia?*', 'How much per *day?*')}</Title>
        <Support>
          {text('Comece com pouco. Aumentar depois é fácil.', 'Start small. Adding more is easy.')}
        </Support>
        <div className={`${styles.card} ${styles.enter}`} style={order(2)}>
          <Stepper
            label={text('Por dia', 'Per day')}
            value={duration(answers.minutes)}
            less={text('Menos tempo', 'Less time')}
            more={text('Mais tempo', 'More time')}
            atStart={answers.minutes <= MINUTES[0]}
            atEnd={answers.minutes >= MINUTES[MINUTES.length - 1]}
            onChange={(way) => {
              setAnswers((last) => ({ ...last, minutes: changeMinutes(last.minutes, way) }));
              setHop((count) => count + 1);
            }}
          />
        </div>
        <div className={`${styles.card} ${styles.enter}`} style={order(3)}>
          <p className={styles.weekTotal}>
            {answers.days.length
              ? text(`${duration(pace.weekly)} na semana`, `${duration(pace.weekly)} a week`)
              : text('Só folga?', 'All rest?')}
          </p>
          <p className={styles.weekHint}>
            {text('Toque num dia pra virar folga.', 'Tap a day to take it off.')}
          </p>
          <div className={styles.week}>
            {DAYS.map((day, index) => {
              const on = answers.days.includes(index);
              return (
                <button
                  key={day.long[1]}
                  type="button"
                  aria-pressed={on}
                  aria-label={text(...day.long)}
                  onClick={() => {
                    setAnswers((last) => ({ ...last, days: toggle(last.days, index) }));
                    setHop((count) => count + 1);
                  }}
                >
                  <span>{text(...day.short)}</span>
                  <b>{on ? answers.minutes : ''}</b>
                </button>
              );
            })}
          </div>
        </div>
      </>
    ),
    blockers: () => (
      <>
        <Title>{text('O que te *trava?*', 'What *stops* you?')}</Title>
        <Support>
          {text(
            'Na última vez que tentou aprender, o que mais pesou? Marque esse primeiro.',
            'Last time you tried to learn, what weighed the most? Mark that one first.'
          )}
        </Support>
        <div
          className={styles.grid}
          role="group"
          aria-label={text('O que trava', 'What stops you')}
        >
          {BLOCKERS.map((item, index) => (
            <Option
              key={item.id}
              type="checkbox"
              name="blocker"
              index={index}
              title={text(...item.title)}
              tag={
                answers.blockers[0] === item.id && item.id !== 'none'
                  ? text('pesa mais', 'weighs most')
                  : undefined
              }
              checked={answers.blockers.includes(item.id)}
              onPick={() => {
                const blockers = toggleBlocker(answers.blockers, item.id);
                setAnswers((last) => ({ ...last, blockers }));
                react(blockers.includes(item.id) ? item.mood : 'idle', 2400);
              }}
            />
          ))}
        </div>
      </>
    ),
    challenge: () => {
      const note = picked === null ? null : challenge.options[picked];
      return (
        <>
          <Title>{text('Agora é com *você*', 'Now it’s *your turn*')}</Title>
          <Support>
            {text('O que esse código mostra na tela?', 'What does this code print?')}
          </Support>
          <div className={`${styles.editor} ${styles.enter}`} style={order(2)}>
            <span data-slot className={styles.perch} />
            <pre>
              <code>{challenge.code}</code>
            </pre>
            <div className={styles.answers} role="group" aria-label={text('Respostas', 'Answers')}>
              {challenge.options.map((option, index) => {
                const on = picked === index || (picked === null && answers.solved && option.right);
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={on}
                    data-result={on ? (option.right ? 'right' : 'wrong') : undefined}
                    onClick={() => {
                      setPicked(index);
                      if (option.right) setAnswers((last) => ({ ...last, solved: true }));
                      else if (!answers.solved)
                        setSaid({ text: text('Quase. Tenta outra.', 'Close. Try another one.') });
                      if (option.right) setSaid(null);
                      react(option.right ? 'happy' : 'oops', 2200);
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className={styles.feedback} role="status" data-right={note?.right}>
              {note ? text(...note.note) : text('Escolha uma resposta.', 'Pick an answer.')}
            </p>
          </div>
          <p className={styles.proof} data-on={answers.solved || undefined}>
            {text(
              'Você respondeu em vez de só assistir. Uma análise de 225 estudos, com universitários de exatas e biológicas, mostrou que quem pratica na aula vai melhor nas provas.',
              'You answered instead of just watching. A review of 225 studies with college science and math students found that practicing in class leads to better exam results.'
            )}{' '}
            <a
              href={STUDY_URL}
              target="_blank"
              rel="noreferrer"
              tabIndex={answers.solved ? undefined : -1}
            >
              {text('Ver o estudo', 'See the study')}
            </a>
          </p>
        </>
      );
    },
    plan: () => (
      <>
        <Title>{text(`O *plano* de ${name}`, `${name}’s *plan*`)}</Title>
        <div className={`${styles.card} ${styles.enter}`} style={order(1)}>
          <div className={styles.course}>
            <TrailLanguageLogo language={main} className={styles.logo} />
            <div>
              <strong>{text(`Trilha de ${language(main)}`, `${language(main)} trail`)}</strong>
              <span>
                {text(
                  `${duration(answers.minutes)}, ${answers.days.length === 1 ? 'um dia' : `${answers.days.length} dias`} por semana`,
                  `${duration(answers.minutes)}, ${answers.days.length === 1 ? 'one day' : `${answers.days.length} days`} a week`
                )}
              </span>
            </div>
          </div>
          <div className={styles.days} aria-hidden="true">
            {DAYS.map((day, index) => (
              <span key={day.long[1]} data-on={answers.days.includes(index) || undefined}>
                {text(...day.short)}
              </span>
            ))}
          </div>
          <p className={styles.estimate}>
            {pace.weeks <= 1
              ? text(
                  `Os fundamentos, com ${course.lessons} lições, cabem em cerca de uma semana.`,
                  `The fundamentals, ${course.lessons} lessons, fit in about a week.`
                )
              : text(
                  `Os fundamentos, com ${course.lessons} lições, cabem em cerca de ${pace.weeks} semanas.`,
                  `The fundamentals, ${course.lessons} lessons, fit in about ${pace.weeks} weeks.`
                )}
          </p>
        </div>
        <ul className={styles.solutions}>
          {answers.blockers.slice(0, 3).map((id, index) => {
            const item = BLOCKERS.find((blocker) => blocker.id === id)!;
            return (
              <li key={id} className={styles.enter} style={order(index + 2)}>
                <span>{text(...item.title)}</span>
                <strong>{text(...item.answer)}</strong>
              </li>
            );
          })}
        </ul>
        {learners !== null && (
          <p className={`${styles.learners} ${styles.enter}`} style={order(5)}>
            {text(
              `${learners.toLocaleString('pt-BR')} pessoas já ganharam XP estudando aqui.`,
              `${learners.toLocaleString('en-US')} people have already earned XP here.`
            )}
          </p>
        )}
      </>
    ),
    play: () => (
      <>
        <Title key={String(done)}>
          {done
            ? text('Tudo *pronto*', 'All *set*')
            : text('Dá o primeiro *play*', 'Hit the first *play*')}
        </Title>
        <Support key={`support-${done}`}>
          {done
            ? text(
                `Sua trilha de ${language(main)} já está aberta. Vamos pra primeira lição?`,
                `Your ${language(main)} trail is open. Ready for the first lesson?`
              )
            : text('Segure o robô e solte pra começar.', 'Hold the robot and let go to start.')}
        </Support>
        {status === 'failed' && (
          <p role="alert" className={styles.alert}>
            {text(
              'Não foi possível guardar. Suas respostas continuam aqui, tente de novo.',
              'We could not save. Your answers are still here, try again.'
            )}
          </p>
        )}
      </>
    ),
  };

  const index = STEPS.indexOf(step);
  const label = [
    '',
    text('Você', 'You'),
    text('O que trava', 'What stops you'),
    text('Seu plano', 'Your plan'),
  ][PART[step]];
  // On phones the robot leaves its corner to sit on the answer.
  const away =
    step === 'challenge' ||
    (step === 'goal' && answers.goal !== null) ||
    (step === 'level' && answers.level !== null);
  const colours =
    step === 'languages' && answers.languages.length
      ? LANGUAGES[answers.languages.at(-1)!]
      : step === 'challenge'
        ? LANGUAGES[main]
        : null;
  const blocks = [
    { glyph: '{ }', side: 'left', level: 0, tone: 3, on: answers.goal !== null },
    { glyph: 'if', side: 'right', level: 0, tone: 2, on: answers.level !== null },
    {
      glyph: LANGUAGES[main].block,
      side: 'left',
      level: 1,
      tone: 0,
      on: answers.languages.length > 0,
    },
    { glyph: 'for', side: 'right', level: 1, tone: 0, on: index > STEPS.indexOf('pace') },
  ];

  return (
    <div
      className={`${home.page} ${styles.page}`}
      data-tone={TONE[step]}
      data-at={step}
      style={
        colours
          ? ({ '--bot-phones': colours.phones, '--bot-eyes': colours.eyes } as React.CSSProperties)
          : undefined
      }
    >
      <header className={styles.top}>
        {index > 0 && !done ? (
          <>
            <button
              type="button"
              className={styles.back}
              aria-label={text('Voltar', 'Back')}
              onClick={() => go(-1)}
            >
              <ArrowLeft size={22} strokeWidth={2.6} aria-hidden="true" />
            </button>
            <div className={styles.progress}>
              <p>
                {text(`${PART[step]} de 3`, `${PART[step]} of 3`)} · {label}
              </p>
              <div
                role="progressbar"
                aria-label={text('Progresso', 'Progress')}
                aria-valuemin={0}
                aria-valuemax={STEPS.length - 1}
                aria-valuenow={index}
              >
                {STEPS.slice(1).map((item, position) => (
                  <i key={item} data-on={position < index || undefined} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <span className={styles.spacer} />
        )}
        {!done && (
          <Link href="/feed" className={styles.skip}>
            {text('Pular', 'Skip')}
          </Link>
        )}
      </header>

      <div ref={scroller} className={styles.scroller}>
        <RobotStage
          step={step}
          mood={mood ?? resting}
          lookX={lookX}
          lookY={lookY}
          pressure={pressure}
          hop={hop}
          still={still}
        >
          <div className={styles.floor} aria-hidden="true">
            {blocks.map((block) => (
              <div
                key={`${block.side}${block.level}`}
                className={styles.falling}
                data-side={block.side}
                data-level={block.level}
                data-on={block.on || undefined}
                data-cheer={done || undefined}
              >
                <div className={styles.block} data-tone={block.tone}>
                  {block.glyph}
                </div>
              </div>
            ))}
          </div>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.main
              key={step}
              data-step={step}
              className={styles.screen}
              style={{ '--from': direction } as React.CSSProperties}
              exit={{ opacity: 0, transition: { duration: 0.11 } }}
            >
              <div className={styles.form}>{screens[step]()}</div>
              <div className={styles.talk} data-away={away || undefined}>
                <div className={styles.bubblePlace}>
                  {speech && (
                    <p
                      key={speech.text}
                      className={styles.bubble}
                      data-code={speech.code || undefined}
                      aria-hidden="true"
                    >
                      {speech.text}
                    </p>
                  )}
                </div>
                {step === 'play' && !done ? (
                  <button
                    type="button"
                    data-slot
                    className={`${styles.home} ${styles.hold}`}
                    aria-label={text('Começar', 'Start')}
                    onPointerDown={press}
                    onPointerUp={() => release(true)}
                    onPointerLeave={() => release(false)}
                    onPointerCancel={() => release(false)}
                    onContextMenu={(event) => event.preventDefault()}
                    onClick={(event) => {
                      // Keyboards and screen readers click without holding.
                      if (event.detail === 0) void start();
                    }}
                  />
                ) : (
                  <div data-slot className={styles.home} onClick={() => react('happy', 1100)} />
                )}
              </div>
            </motion.main>
          </AnimatePresence>
        </RobotStage>
      </div>
      <p className="sr-only" role="status">
        {step === 'challenge' ? '' : speech?.text}
      </p>

      <footer className={styles.bottom}>
        {done ? (
          <>
            <Link
              className={styles.next}
              href={`/lesson/${course.firstLessonId}?returnTo=${encodeURIComponent(`/trails?language=${main}`)}`}
            >
              {text('Fazer a primeira lição', 'Take the first lesson')}
              <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
            </Link>
            <Link className={styles.other} href="/feed">
              {text('Ir pro feed', 'Go to the feed')}
            </Link>
          </>
        ) : step === 'play' ? (
          <button
            type="button"
            className={styles.next}
            disabled={status === 'saving'}
            onClick={() => void start()}
          >
            {status === 'failed'
              ? text('Tentar de novo', 'Try again')
              : status === 'saving'
                ? text('Guardando…', 'Saving…')
                : text('Prefiro só tocar', 'I’d rather just tap')}
          </button>
        ) : (
          <button
            type="button"
            className={styles.next}
            disabled={!isAnswered(answers)}
            onClick={() => go(1)}
          >
            {step === 'hello'
              ? text('Bora', 'Let’s go')
              : step === 'challenge'
                ? text('Ver meu plano', 'See my plan')
                : step === 'plan'
                  ? text('Quero esse plano', 'I want this plan')
                  : text('Continuar', 'Continue')}
            <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
          </button>
        )}
      </footer>
    </div>
  );
}

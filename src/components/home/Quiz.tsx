'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Bot } from './Bot';
import { ScrollTitle } from './ScrollTitle';
import { useLeave } from './Sheet';
import { useSpan } from './scroll';
import { useStill } from './useStill';
import shared from './Home.module.css';
import styles from './Quiz.module.css';

/** The answers land on the card one after the other. */
function Pop({
  progress,
  index,
  still,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  still: boolean;
  children: ReactNode;
}) {
  const from = 0.42 + [0, 0.09, 0.16, 0.21][index];
  const y = useTransform(progress, [from, from + 0.25], still ? [0, 0] : [90, 0]);
  const opacity = useTransform(progress, [from, from + 0.12], still ? [1, 1] : [0, 1]);
  return (
    <motion.div className={styles.pop} style={{ y, opacity }}>
      {children}
    </motion.div>
  );
}

/** One question visitors can really answer, with feedback for every choice. */
export function Quiz() {
  const { text } = useLocalizedText();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useStill();
  const [picked, setPicked] = useState<number | null>(null);
  const progress = useSpan(ref, [0, 1], [0, 0.3]);
  const leave = useLeave();
  const rise = useTransform([progress, leave], ([p, l]: number[]) =>
    reduced ? 0 : (1 - Math.min(1, p / 0.7)) * 240 - l * 60
  );
  const tilt = useTransform([progress, leave], ([p, l]: number[]) =>
    reduced ? 0 : (1 - Math.min(1, p / 0.7)) * 9 - l * 6
  );
  const peek = useTransform(progress, [0.5, 0.85], reduced ? ['0%', '0%'] : ['92%', '0%']);

  const name = text('saldo', 'balance');
  const options = [
    {
      label: '7',
      note: text('7 é o valor de antes da soma.', '7 is the value before the sum.'),
    },
    {
      label: '10',
      note: text(
        'Isso! 7 + 3 dá 10, e é o 10 que fica guardado.',
        'Yes! 7 + 3 is 10, and 10 is what gets stored.'
      ),
      right: true,
    },
    {
      label: '73',
      note: text(
        'Seria 73 se fossem textos. Aqui são números.',
        'It would be 73 with strings. These are numbers.'
      ),
    },
    {
      label: text('Nada', 'Nothing'),
      note: text('O console.log mostra o valor na tela.', 'console.log prints the value.'),
    },
  ];
  const answer = picked === null ? null : options[picked];

  return (
    <section className={`${shared.section} ${styles.section}`} id="licao">
      <div className={`${shared.wrap} ${styles.layout}`}>
        <div className={styles.copy}>
          <ScrollTitle className={shared.title}>
            {text('Responde essa.', 'Try this one.')}
          </ScrollTitle>
          <p className={shared.lead}>
            {text(
              'Uma lição é assim: pergunta curta, resposta na hora. Errou, tenta de novo.',
              'This is what a lesson feels like: short question, instant answer. Miss it, try again.'
            )}
          </p>
        </div>

        <motion.div ref={ref} className={styles.card} style={{ y: rise, rotate: tilt }}>
          <motion.div className={styles.bot} style={{ y: peek }}>
            <Bot mood={!answer ? 'idle' : answer.right ? 'happy' : 'oops'} />
          </motion.div>
          <div className={styles.face}>
            <p className={styles.question} id="quiz-question">
              {text('O que aparece no console?', 'What shows up in the console?')}
            </p>
            <pre className={styles.code}>
              <code>
                <b>let</b> {name} = 7;{'\n'}
                {name} = {name} + 3;{'\n'}
                console.log({name});
              </code>
            </pre>
            <div className={styles.options} role="group" aria-labelledby="quiz-question">
              {options.map((option, index) => (
                <Pop key={option.label} progress={progress} index={index} still={reduced}>
                  <button
                    type="button"
                    className={styles.option}
                    aria-pressed={picked === index}
                    data-result={picked === index ? (option.right ? 'right' : 'wrong') : undefined}
                    onClick={() => setPicked(index)}
                  >
                    {option.label}
                  </button>
                </Pop>
              ))}
            </div>
            <p className={styles.feedback} role="status" data-right={answer?.right}>
              {answer?.note ?? text('Escolha uma resposta.', 'Pick an answer.')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

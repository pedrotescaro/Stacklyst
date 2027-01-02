'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, X, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { PixelCoin } from './LandingHero';
import s from './Landing.module.css';

const answers = [3, 6, 9];
export default function LandingChallenge() {
  const { isEnglish: en } = useLanguage();
  const reduced = useReducedMotion();
  const [answer, setAnswer] = useState<number | null>(null);
  const won = answer === 6;
  return (
    <section
      data-landing-reveal
      className={s.challenge}
      id="challenge"
      aria-labelledby="challenge-title"
    >
      <div>
        <div className={s.coins} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: won && !reduced ? [0, -14, 0] : 0 }}
              transition={{ duration: 0.32, delay: i * 0.055 }}
            >
              <PixelCoin />
            </motion.span>
          ))}
        </div>
        <h2 id="challenge-title">{en ? 'Your first challenge' : 'Seu primeiro desafio'}</h2>
        <p>
          {en
            ? 'Each coin is worth two points. What does this JavaScript code print?'
            : 'Cada moeda vale dois pontos. O que este código em JavaScript imprime?'}
        </p>
      </div>
      <div className={s.console}>
        <div className={s.filename}>
          <span>JS</span>
          {en ? 'coins.js' : 'moedas.js'}
          <button
            type="button"
            aria-label={en ? 'Reset challenge' : 'Reiniciar desafio'}
            onClick={() => setAnswer(null)}
          >
            <RotateCcw size={17} />
          </button>
        </div>
        <pre>
          <code>
            <b>const</b> {en ? 'coins' : 'moedas'} = [<em>1, 1, 1</em>];{'\n'}
            <b>const</b> {en ? 'score = coins' : 'pontos = moedas'}.length * <em>2</em>;{'\n\n'}
            console.<strong>log</strong>({en ? 'score' : 'pontos'});
          </code>
        </pre>
        <div className={s.answers} role="group" aria-labelledby="challenge-title">
          {answers.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={answer === value}
              data-correct={won}
              onClick={() => setAnswer(value)}
            >
              {answer === value && (won ? <Check size={16} /> : <X size={16} />)}
              {value}
            </button>
          ))}
        </div>
        <p role="status">
          {answer === null
            ? en
              ? 'Select an answer'
              : 'Escolha uma resposta'
            : won
              ? en
                ? 'Correct! 3 coins × 2 points = 6.'
                : 'Acertou! 3 moedas × 2 pontos = 6.'
              : en
                ? 'Try again. How many items does .length count?'
                : 'Tente de novo. Quantos itens .length conta?'}
        </p>
      </div>
    </section>
  );
}

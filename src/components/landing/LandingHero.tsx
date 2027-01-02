'use client';
import Link from 'next/link';
import { ArrowRight, ChevronDown, RotateCcw, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import s from './Landing.module.css';

export function PixelCoin() {
  return (
    <svg viewBox="0 0 16 18" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#7f330b" d="M5 0h6v1h2v2h2v3h1v7h-2v2h-2v2h-2v1H5v-1H3v-2H1v-3H0V6h1V3h2V1h2z" />
      <path fill="#ff9816" d="M5 1h6v1h2v2h1v2h1v6h-2v3h-2v1H5v-1H3v-2H2v-2H1V6h1V4h1V3h2z" />
      <path fill="#ffdc37" d="M5 1h5v1h2v2h1v7h-1v2h-2v2H5v-1H3v-2H2v-2H1V6h1V4h1V3h2z" />
      <path fill="#f08c0c" d="M5 4h5v1h1v6h-1v2H5v-2H4V5h1z" />
      <path fill="#ffbf12" d="M6 5h4v7H6z" />
      <path fill="#fff19a" d="M7 5h2v6H7zM3 3h2V2h4V1H5v1H3zM2 5h2v3H2z" />
    </svg>
  );
}

function Island() {
  const { isEnglish: en } = useLanguage();
  const [coins, setCoins] = useState<number[]>([]);
  const reduced = useReducedMotion();
  const complete = coins.length === 3;
  return (
    <div
      className={s.scene}
      role="group"
      aria-label={en ? 'Collect three coins' : 'Colete três moedas'}
    >
      <div className={s.garden} />
      <div className={s.arrival}>
        <motion.div
          className={s.coder}
          initial={false}
          animate={reduced || !coins.length ? { y: 0 } : { y: [0, -10, 0] }}
          key={coins.length}
          transition={{ duration: 0.38, ease: 'easeOut' }}
        />
      </div>
      {[0, 1, 2].map((i) => (
        <button
          type="button"
          key={i}
          className={s.coin}
          data-position={i}
          disabled={coins.includes(i)}
          aria-label={en ? `Collect coin ${i + 1}` : `Coletar moeda ${i + 1}`}
          onClick={() => setCoins((previous) => [...previous, i])}
        >
          <motion.span
            animate={
              coins.includes(i)
                ? { y: reduced ? 0 : -32, opacity: 0, scale: reduced ? 1 : 0.6 }
                : { y: 0, opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.2 }}
          >
            <PixelCoin />
          </motion.span>
        </button>
      ))}
      <span className={s.score} role="status">
        {coins.length > 0 && (
          <>{complete ? (en ? 'Perfect!' : 'Mandou bem!') : `${coins.length}/3`}</>
        )}
      </span>
      {complete && (
        <button
          type="button"
          aria-label={en ? 'Reset coins' : 'Repor moedas'}
          className={s.reset}
          onClick={() => setCoins([])}
        >
          <RotateCcw size={18} />
        </button>
      )}
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

export default function LandingHero({ signedIn }: { signedIn: boolean }) {
  const { isEnglish: en, t } = useLanguage();
  return (
    <section id="hero" className={s.hero} aria-labelledby="headline">
      <div className={s.heroInner}>
        <div className={s.copy}>
          <h1 id="headline">
            {en ? 'Code.' : 'Programe.'} <span>{en ? 'Level up.' : 'Suba de nível.'}</span>
          </h1>
          <p>
            {en
              ? 'Take on coding challenges, duel other developers and share your solutions with the community.'
              : 'Resolva desafios de programação, dispute duelos e compartilhe suas soluções com outros devs.'}
          </p>
          <div className={s.ctas}>
            <Link className={s.primary} href={signedIn ? '/feed' : '/register'}>
              {signedIn ? t.nav.goToFeed : en ? 'Get started' : 'Começar agora'}
              <ArrowRight size={19} />
            </Link>
            <a className={s.secondary} href="#challenge">
              <Play size={16} fill="currentColor" />
              {en ? 'Try a challenge' : 'Testar desafio'}
            </a>
          </div>
        </div>
        <Island />
      </div>
      <a
        className={s.down}
        href="#challenge"
        aria-label={en ? 'Go to the challenge' : 'Ir ao desafio'}
      >
        <ChevronDown />
      </a>
    </section>
  );
}

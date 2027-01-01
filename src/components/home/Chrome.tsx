'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { BrandLogo } from '@/components/BrandLogo';
import LanguageToggle from '@/components/LanguageToggle';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './Home.module.css';

/** Out of the way while reading down, back as soon as the page goes up. */
function useAwayOnScroll() {
  const { scrollY } = useScroll();
  const [away, setAway] = useState(false);
  const [floating, setFloating] = useState(false);
  const turn = useRef(0);
  useMotionValueEvent(scrollY, 'change', (y) => {
    setFloating(y > 24);
    // The turning point follows the scroll until it changes direction by 24px.
    if (y < 120) {
      turn.current = y;
      setAway(false);
    } else if (y > turn.current + 24) {
      turn.current = y;
      setAway(true);
    } else if (y < turn.current - 24) {
      turn.current = y;
      setAway(false);
    } else if (away ? y > turn.current : y < turn.current) {
      turn.current = y;
    }
  });
  return { away, floating };
}

/** `page` leaves out the link to the page the visitor is already on. */
export function HomeNav({
  initialUser,
  page,
}: {
  initialUser?: unknown;
  page?: 'login' | 'register';
}) {
  const { text } = useLocalizedText();
  const { away, floating } = useAwayOnScroll();
  return (
    <header
      className={styles.nav}
      data-away={away || undefined}
      data-floating={floating || undefined}
      data-split={page && true}
    >
      <Link href="/landing" className={styles.navLogo}>
        <BrandLogo size={30} />
      </Link>
      <div className={styles.navActions}>
        <LanguageToggle />
        {initialUser ? (
          <Link href="/feed" className={styles.navButton}>
            <span className={styles.long}>{text('Ir para o feed', 'Go to feed')}</span>
            <span className={styles.short}>Feed</span>
          </Link>
        ) : page ? (
          <Link href={page === 'login' ? '/register' : '/login'} className={styles.navButton}>
            {page === 'login' ? text('Criar conta', 'Sign up') : text('Entrar', 'Log in')}
          </Link>
        ) : (
          <>
            <Link href="/login" className={styles.navLink}>
              {text('Entrar', 'Log in')}
            </Link>
            <Link href="/register" className={styles.navButton}>
              {text('Criar conta', 'Sign up')}
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export function HomeFooter() {
  const { text } = useLocalizedText();
  return (
    <footer className={`${styles.wrap} ${styles.footer}`}>
      <BrandLogo size={30} />
      <nav aria-label={text('Rodapé', 'Footer')}>
        <Link href="/about">{text('Sobre', 'About')}</Link>
        <Link href="/terms">{text('Termos', 'Terms')}</Link>
        <Link href="/privacy">{text('Privacidade', 'Privacy')}</Link>
        <Link href="/guidelines">{text('Diretrizes', 'Guidelines')}</Link>
        <a
          href="https://github.com/pedrotescaro/Stacklyst"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>
    </footer>
  );
}

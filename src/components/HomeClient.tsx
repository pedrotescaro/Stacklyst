'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useLanguage } from '@/contexts/LanguageContext';
import LandingNav from './landing/LandingNav';
import LandingHero from './landing/LandingHero';
import LandingChallenge from './landing/LandingChallenge';
import LandingFooter from './landing/LandingFooter';
import dynamic from 'next/dynamic';
import { inView } from 'motion';
import styles from './landing/Landing.module.css';

// The walkthrough measures a browser viewport and uses the device motion preference.
const ProductDemo = dynamic(() => import('./product-demo/ProductDemo'), {
  ssr: false,
  loading: () => <div className={styles.placeholder} aria-hidden="true" />,
});

export default function HomeClient({
  signedIn,
  fontClass,
}: {
  signedIn: boolean;
  fontClass: string;
}) {
  const { isEnglish: en } = useLanguage();
  const [showDemo, setShowDemo] = useState(false);
  const tour = useRef<HTMLElement>(null);
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('lp-landing-page');
    // Start loading just before the walkthrough, so the hero is free to animate.
    const stopLoading = inView(
      tour.current!,
      () => {
        setShowDemo(true);
      },
      { margin: '450px 0px' }
    );
    const sections = page.current!.querySelectorAll<HTMLElement>('[data-landing-reveal]');
    // Keep the server render visible. Each section plays once on first approach.
    const stop = inView(
      Array.from(sections),
      (element) => {
        element.setAttribute('data-arrived', '');
      },
      { margin: '0px 0px -36px 0px' }
    );
    return () => {
      stopLoading();
      stop();
      root.classList.remove('lp-landing-page');
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={page} id="top" className={`${fontClass} ${styles.page}`}>
        <a className={styles.skip} href="#hero">
          {en ? 'Skip to content' : 'Pular para o conteúdo'}
        </a>
        <LandingNav signedIn={signedIn} />
        <main>
          <LandingHero signedIn={signedIn} />
          <LandingChallenge />
          <section
            ref={tour}
            data-landing-reveal
            className={styles.tour}
            id="platform"
            aria-labelledby="tour-title"
          >
            <h2 id="tour-title">{en ? 'Explore Stacklyst' : 'Por dentro do Stacklyst'}</h2>
            {showDemo ? <ProductDemo /> : <div className={styles.placeholder} aria-hidden="true" />}
          </section>
        </main>
        <LandingFooter signedIn={signedIn} />
      </div>
    </MotionConfig>
  );
}

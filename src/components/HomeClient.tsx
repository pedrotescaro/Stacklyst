'use client';

import { useCallback, useEffect, useState } from 'react';
import { HomeFooter, HomeNav } from '@/components/home/Chrome';
import { Close } from '@/components/home/Close';
import { Duel } from '@/components/home/Duel';
import { Feed } from '@/components/home/Feed';
import { Inside } from '@/components/home/Inside';
import { Journey } from '@/components/home/Journey';
import { Proof } from '@/components/home/Proof';
import { Quiz } from '@/components/home/Quiz';
import { Sheet } from '@/components/home/Sheet';
import styles from '@/components/home/Home.module.css';
import SiteEntryLoader from '@/components/landing/SiteEntryLoader';
import { hasPlayedEntry, markEntryPlayed } from '@/lib/site-entry';

interface HomeClientProps {
  initialUser: { id: string } | null;
  playEntry?: boolean;
}

export default function HomeClient({ initialUser, playEntry = true }: HomeClientProps) {
  const [showEntryLoader, setShowEntryLoader] = useState(() => playEntry && !hasPlayedEntry());

  useEffect(markEntryPlayed, []);

  useEffect(() => {
    document.documentElement.classList.add('lp-landing-page');
    return () => document.documentElement.classList.remove('lp-landing-page');
  }, []);

  const handleEntryComplete = useCallback(() => setShowEntryLoader(false), []);

  return (
    <div className={styles.page}>
      {showEntryLoader && <SiteEntryLoader onComplete={handleEntryComplete} />}
      <HomeNav initialUser={initialUser} />
      <main>
        <Sheet>
          <Journey initialUser={initialUser} ready={!showEntryLoader} />
        </Sheet>
        <Sheet>
          <Quiz />
        </Sheet>
        <Sheet>
          <Duel />
        </Sheet>
        <Sheet>
          <Feed />
          <Inside />
        </Sheet>
        <Sheet>
          <Proof />
        </Sheet>
        <Sheet hold={false}>
          <Close initialUser={initialUser} />
        </Sheet>
      </main>
      <HomeFooter />
    </div>
  );
}

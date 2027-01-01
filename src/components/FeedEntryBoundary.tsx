'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import SiteEntryLoader from '@/components/landing/SiteEntryLoader';
import { hasPlayedEntry, markEntryPlayed } from '@/lib/site-entry';

const FeedEntryReadyContext = createContext<(() => void) | null>(null);

/** Signals that the streamed feed (or its recovery screen) can be revealed. */
export function useFeedEntryReady() {
  const markReady = useContext(FeedEntryReadyContext);
  useEffect(() => {
    markReady?.();
  }, [markReady]);
}

/** Plays the logo sequence only the first time this browser opens the feed. */
export function FeedEntryBoundary({
  children,
  playEntry = true,
}: {
  children: React.ReactNode;
  playEntry?: boolean;
}) {
  // The router may replay a cached layout that still says playEntry, so check again here.
  const [visible, setVisible] = useState(() => playEntry && !hasPlayedEntry());
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const revealFeed = useCallback(() => setVisible(false), []);

  // Runs on every visit to renew the cookie's expiry.
  useEffect(markEntryPlayed, []);

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <FeedEntryReadyContext.Provider value={markReady}>
      {visible && <SiteEntryLoader ready={ready} onComplete={revealFeed} />}
      <div inert={visible} aria-hidden={visible ? true : undefined}>
        {children}
      </div>
    </FeedEntryReadyContext.Provider>
  );
}

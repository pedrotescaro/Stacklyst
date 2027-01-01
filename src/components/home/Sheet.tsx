'use client';

import {
  createContext,
  useContext,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from 'react';
import { motion, motionValue, useTransform, type MotionValue } from 'framer-motion';
import { onPageLayout, pageTop, useIsomorphicLayoutEffect, useSpan, viewHeight } from './scroll';
import { useStill } from './useStill';
import styles from './Sheet.module.css';

const Leave = createContext<MotionValue<number>>(motionValue(0));

/** Progress (0 to 1) of the next sheet sliding over this one. */
export const useLeave = () => useContext(Leave);

/**
 * A section that slides over the previous one like a sheet of paper and, with
 * `hold`, waits in place while the next one covers it. Scrolling up uncovers it.
 */
export function Sheet({ children, hold = true }: { children: ReactNode; hold?: boolean }) {
  const reduced = useStill();
  const held = hold && !reduced;
  const wrapper = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useIsomorphicLayoutEffect(() => {
    if (!held) return;
    // Sticks when its last line reaches the bottom of the screen.
    return onPageLayout(() => {
      if (body.current) setTop(Math.min(0, viewHeight() - body.current.offsetHeight));
    });
  }, [held]);

  const arrive = useSpan(wrapper, [0, 0.45], [0, 0]);
  const corner = useTransform(arrive, [0, 1], [56, 0]);
  // The held wrapper is one screen taller than its content.
  const leave = useSpan(wrapper, [1, 2], [1, 1]);
  const y = useTransform(leave, (p) => (held ? `${p * -14}svh` : '0svh'));

  // Tabbing back into a covered sheet has to bring it into view.
  const uncover = (event: FocusEvent<HTMLDivElement>) => {
    if (!held || !wrapper.current || !body.current) return;
    if (!event.target.matches(':focus-visible')) return;
    const view = viewHeight();
    const release = pageTop(wrapper.current) + body.current.offsetHeight - view;
    if (window.scrollY <= release + view * 0.08) return;
    window.scrollTo({ top: release, behavior: 'instant' });
  };

  return (
    <div ref={wrapper} className={styles.sheet} data-held={held}>
      <motion.div
        ref={body}
        className={styles.body}
        data-hold={held ? '' : undefined}
        onFocus={uncover}
        style={
          reduced
            ? undefined
            : {
                position: held ? 'sticky' : 'relative',
                top: held ? top : undefined,
                borderTopLeftRadius: corner,
                borderTopRightRadius: corner,
              }
        }
      >
        <Leave.Provider value={leave}>
          {held ? <motion.div style={{ y }}>{children}</motion.div> : children}
        </Leave.Provider>
      </motion.div>
    </div>
  );
}

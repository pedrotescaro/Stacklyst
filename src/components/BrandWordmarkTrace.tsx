import type { CSSProperties } from 'react';
import { brandMark } from '@/lib/brand-geometry';
import { brandWordmarkPaths } from '@/lib/brand-wordmark-paths';
import styles from './BrandWordmarkTrace.module.css';

/**
 * The full logo coming to life: the robot is awake while each letter is traced
 * and fills up from the bottom, left to right, and it winks when the name is
 * complete. Decorative; the caller provides the accessible label or status.
 */
export function BrandWordmarkTrace({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`${styles.wordmark} ${className}`}
      viewBox={brandWordmarkPaths.viewBox}
      fill="none"
      aria-hidden="true"
      data-testid="brand-wordmark-trace"
    >
      <g className={styles.mark} data-part="mark">
        {brandMark.parts.map(({ id, d, fill, stroke, width }) => (
          <path
            key={id}
            className={id === 'wink' ? styles.wink : undefined}
            d={d}
            fill={fill ?? 'none'}
            stroke={stroke}
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        <path
          className={styles.open}
          d={brandMark.open}
          stroke="#8fd3ff"
          strokeWidth={67}
          strokeLinecap="round"
        />
      </g>
      {brandWordmarkPaths.letters.map((letter, index) => (
        <g key={index} data-part="letter" style={{ '--letter': index } as CSSProperties}>
          <path className={styles.fill} d={letter.d} fill="currentColor" />
          <path className={styles.trace} d={letter.d} pathLength={1} stroke="currentColor" />
        </g>
      ))}
    </svg>
  );
}

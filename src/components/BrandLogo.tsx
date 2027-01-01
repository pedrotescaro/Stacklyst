import type { CSSProperties } from 'react';
import { brandGeometry } from '@/lib/brand-geometry';
import { BrandMark } from './BrandMark';
import { brandWordmark, WORDMARK_HEIGHT_RATIO, WORDMARK_WIDTH_RATIO } from '@/lib/brand-wordmark';
import styles from './BrandLogo.module.css';

export interface BrandLogoProps {
  /** Height of the robot's box in px. */
  size?: number;
  className?: string;
  /** Full logo (robot + name). `false` shows only the robot, e.g. in a collapsed sidebar. */
  wordmark?: boolean;
  label?: string;
}

/** The name uses `currentColor`, so callers choose its colour; the robot never changes. */
export function BrandLogo({
  size = 32,
  className = '',
  wordmark = true,
  label = 'Stacklyst',
}: BrandLogoProps) {
  const art = wordmark ? brandWordmark : brandGeometry;
  const heightRatio = wordmark ? WORDMARK_HEIGHT_RATIO : 1;
  const widthRatio = wordmark ? WORDMARK_WIDTH_RATIO : brandGeometry.width / brandGeometry.height;
  const height = Math.min(size, 32) * heightRatio;

  return (
    <span
      role="img"
      aria-label={label}
      className={`${styles.brand} ${className}`}
      style={
        {
          '--brand-requested-size': `${size}px`,
          '--brand-width-ratio': widthRatio,
          '--brand-height-ratio': heightRatio,
        } as CSSProperties
      }
    >
      <svg
        className={styles.logo}
        width={(height * art.width) / art.height}
        height={height}
        viewBox={art.viewBox}
        fill="none"
        aria-hidden="true"
        data-testid={wordmark ? 'brand-wordmark' : 'brand-mark'}
      >
        <BrandMark />
        {wordmark && <path d={brandWordmark.path} fill="currentColor" />}
      </svg>
    </span>
  );
}

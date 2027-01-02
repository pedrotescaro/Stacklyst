import type { CSSProperties } from 'react';
import { brandGeometry } from '@/lib/brand-geometry';
import { brandWordmarkPaths } from '@/lib/brand-wordmark-paths';
import styles from './BrandLogo.module.css';

export interface BrandLogoProps {
  size?: number;
  className?: string;
  wordmark?: boolean;
  label?: string;
}

export function BrandLogo({
  size = 32,
  className = '',
  wordmark = true,
  label = 'Stacklyst',
}: BrandLogoProps) {
  const artwork = wordmark ? brandWordmarkPaths : brandGeometry;
  const ratio = artwork.width / brandGeometry.height;
  return (
    <span
      role="img"
      aria-label={label}
      className={`${styles.brand} ${className}`}
      style={
        { '--brand-requested-size': `${size}px`, '--brand-width-ratio': ratio } as CSSProperties
      }
    >
      <svg
        viewBox={artwork.viewBox}
        width={size * ratio}
        height={(size * artwork.height) / brandGeometry.height}
        aria-hidden="true"
        fill="currentColor"
      >
        <path d={brandGeometry.path} fill="var(--brand-symbol, currentColor)" />
        {wordmark && (
          <path
            data-testid="brand-wordmark"
            d={brandWordmarkPaths.letters.map((letter) => letter.d).join('')}
          />
        )}
      </svg>
    </span>
  );
}

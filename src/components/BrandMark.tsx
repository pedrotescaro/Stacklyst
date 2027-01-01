import type { SVGProps } from 'react';
import { brandMark } from '@/lib/brand-geometry';
import styles from './BrandMark.module.css';

const wink = brandMark.parts.find((part) => part.id === 'wink')!;

/**
 * The robot's face, for use inside an SVG with the brand's viewBox.
 * It rests winking; with `blink` it opens both eyes now and then and winks again.
 */
export function BrandMark({ blink = true, ...props }: { blink?: boolean } & SVGProps<SVGGElement>) {
  return (
    <g {...props} data-blink={blink || undefined}>
      {brandMark.parts.map(({ id, d, fill, stroke, width }) => (
        <path
          key={id}
          d={d}
          fill={fill ?? 'none'}
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap={stroke ? 'round' : undefined}
          strokeLinejoin={stroke ? 'round' : undefined}
          className={id === 'wink' ? styles.wink : undefined}
        />
      ))}
      {blink && (
        <path
          className={styles.open}
          d={brandMark.open}
          fill="none"
          stroke={wink.stroke}
          strokeWidth={(wink.width ?? 0) * 1.35}
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

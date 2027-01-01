import type { SVGProps } from 'react';
import { gameIcons } from '../lib/game-icons';

interface GameIconProps extends SVGProps<SVGSVGElement> {
  name: keyof typeof gameIcons;
  /** Greyed out, e.g. a streak that still needs today's activity. */
  off?: boolean;
}

/** Streak flame, XP bolt, life heart and target, drawn like the robot. Decorative: label the text beside it. */
export function GameIcon({ name, off = false, style, ...props }: GameIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      data-icon={name}
      style={off ? { filter: 'grayscale(1)', opacity: 0.45, ...style } : style}
      {...props}
    >
      {gameIcons[name].map(({ d, fill, round }) => (
        <path
          key={d}
          d={d}
          fill={fill}
          stroke={round ? fill : undefined}
          strokeWidth={round || undefined}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

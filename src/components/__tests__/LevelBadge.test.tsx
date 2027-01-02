import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getLevelFromTotalXp, LevelBadge } from '../LevelBadge';

describe('LevelBadge', () => {
  it('calcula o nível global por XP', () => {
    expect(getLevelFromTotalXp(0)).toBe(1);
    expect(getLevelFromTotalXp(4_000)).toBe(5);
    expect(getLevelFromTotalXp(29_000)).toBe(30);
  });

  it.each(['pill', 'badge'] as const)('keeps %s neutral across levels', (variant) => {
    const { rerender } = render(<LevelBadge totalXp={0} variant={variant} />);
    for (const level of [1, 5, 10, 20, 30]) {
      rerender(<LevelBadge totalXp={(level - 1) * 1000} variant={variant} />);
      const badge = screen.getByLabelText(`Nível ${level}`);
      expect(badge).toHaveTextContent(`Nv. ${level}`);
      expect(badge).toHaveClass(
        'bg-dd-surface',
        'text-[13px]',
        variant === 'pill' ? 'rounded-full' : 'rounded-lg'
      );
      expect(badge.style.boxShadow).toBe('');
      expect(badge.style.backgroundColor).toBe('');
    }
  });

  it('respects minLevel threshold', () => {
    const { container, rerender } = render(<LevelBadge totalXp={0} minLevel={5} />);
    expect(container).toBeEmptyDOMElement();

    rerender(<LevelBadge totalXp={3_000} minLevel={5} />);
    expect(container).toBeEmptyDOMElement();

    rerender(<LevelBadge totalXp={4_000} minLevel={5} />);
    expect(screen.getByLabelText('Nível 5')).toBeInTheDocument();
  });
});

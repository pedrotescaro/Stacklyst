import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { brandMark } from '@/lib/brand-geometry';
import { brandWordmark } from '@/lib/brand-wordmark';
import { brandWordmarkPaths } from '@/lib/brand-wordmark-paths';
import { BrandLogo } from '../BrandLogo';
import { BrandWordmarkTrace } from '../BrandWordmarkTrace';

describe('BrandLogo', () => {
  it('draws the full logo, labelled with the product name', () => {
    render(<BrandLogo size={27} />);
    expect(screen.getByRole('img', { name: 'Stacklyst' })).toBeInTheDocument();
    const artwork = screen.getByTestId('brand-wordmark');
    const [name] = [...artwork.querySelectorAll('path')].slice(-1);
    expect(name.getAttribute('d')).toBe(brandWordmark.path);
    expect(name).toHaveAttribute('fill', 'currentColor');
  });

  it('shows only the winking robot when the wordmark is off, like a collapsed sidebar', () => {
    render(<BrandLogo size={27} wordmark={false} />);
    const mark = screen.getByTestId('brand-mark');
    const drawn = [...mark.querySelectorAll('path')].map((path) => path.getAttribute('d'));
    expect(drawn).toEqual([...brandMark.parts.map((part) => part.d), brandMark.open]);
    expect(mark.querySelector('[fill="currentColor"]')).toBeNull();
    expect(screen.queryByTestId('brand-wordmark')).toBeNull();
  });
});

describe('BrandWordmarkTrace', () => {
  it('draws every letter of the logo with a traced outline and a fill', () => {
    const { container } = render(<BrandWordmarkTrace />);
    const letters = container.querySelectorAll('[data-part="letter"]');
    expect(brandWordmarkPaths.letters.map((letter) => letter.char).join('')).toBe('Stacklyst');
    expect(letters).toHaveLength(9);
    for (const [index, letter] of [...letters].entries()) {
      const [fill, trace] = letter.querySelectorAll('path');
      expect(fill.getAttribute('d')).toBe(brandWordmarkPaths.letters[index].d);
      expect(trace.getAttribute('pathLength')).toBe('1');
      expect(letter.getAttribute('style')).toContain(`--letter: ${index}`);
    }
  });
});

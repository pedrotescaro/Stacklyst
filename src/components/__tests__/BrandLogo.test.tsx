import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { brandGeometry } from '@/lib/brand-geometry';
import { brandWordmarkPaths } from '@/lib/brand-wordmark-paths';
import { BrandLogo } from '../BrandLogo';
import { BrandWordmarkTrace } from '../BrandWordmarkTrace';

describe('Stacklyst branding', () => {
  it('renders the complete accessible signature inline, independent of image and font loading', () => {
    const { rerender } = render(<BrandLogo size={27} />);
    const logo = screen.getByRole('img', { name: 'Stacklyst' });
    expect(logo.querySelector('svg')).toHaveAttribute('viewBox', brandWordmarkPaths.viewBox);
    expect(logo.querySelector('path')).toHaveAttribute('d', brandGeometry.path);
    expect(screen.getByTestId('brand-wordmark')).toHaveAttribute(
      'd',
      brandWordmarkPaths.letters.map((l) => l.d).join('')
    );
    rerender(<BrandLogo wordmark={false} label="Início" />);
    expect(screen.getByRole('img', { name: 'Início' }).querySelector('svg')).toHaveAttribute(
      'viewBox',
      brandGeometry.viewBox
    );
    expect(screen.queryByTestId('brand-wordmark')).toBeNull();
  });
  it('traces the same symbol and all nine letters in order', () => {
    const { container } = render(<BrandWordmarkTrace />);
    expect(brandWordmarkPaths.letters.map((l) => l.char).join('')).toBe('Stacklyst');
    const groups = container.querySelectorAll('g');
    expect(groups).toHaveLength(10);
    [brandGeometry, ...brandWordmarkPaths.letters].forEach((l, i) => {
      const [fill, trace] = groups[i].querySelectorAll('path');
      expect(fill).toHaveAttribute('d', 'path' in l ? l.path : l.d);
      expect(trace).toHaveAttribute('pathLength', '1');
      expect(groups[i].getAttribute('style')).toContain(`--letter: ${i}`);
    });
  });
});

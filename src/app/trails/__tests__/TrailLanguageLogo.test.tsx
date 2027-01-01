import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { languageIcons } from '@/lib/game-icons';
import { TRAIL_LANGUAGE_CODES, TrailLanguageLogo } from '../TrailLanguageLogo';

describe('TrailLanguageLogo', () => {
  it.each(TRAIL_LANGUAGE_CODES)('desenha o ícone próprio de %s', (language) => {
    const { container } = render(<TrailLanguageLogo language={language} className="h-7 w-7" />);
    const icon = container.querySelector('svg')!;
    expect(icon).toHaveAttribute('data-language', language);
    expect(icon).toHaveClass('h-7', 'w-7');
    expect(icon.querySelectorAll('path').length).toBeGreaterThan(2);
  });

  it('não repete o desenho entre linguagens', () => {
    expect(new Set(Object.values(languageIcons)).size).toBe(TRAIL_LANGUAGE_CODES.length);
  });

  it('mantém o logo da prova no Enade', () => {
    const { container } = render(<TrailLanguageLogo language="ENADE" />);
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      expect.stringContaining('/enade/logo.png')
    );
  });
});

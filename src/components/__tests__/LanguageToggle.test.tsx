import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { LanguageToggle } from '../LanguageToggle';
import { LanguageProvider } from '@/contexts/LanguageContext';
import React from 'react';

describe('LanguageToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'pt-BR';
    document.documentElement.removeAttribute('data-language');
    vi.restoreAllMocks();
  });

  it('shows the current language and offers English', () => {
    render(
      <LanguageProvider>
        <LanguageToggle />
      </LanguageProvider>
    );

    const button = screen.getByRole('button', { name: /switch to english/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('PT');
    expect(button.querySelector('img')).toBeNull();
  });

  it('switches to English and offers Portuguese', () => {
    render(
      <LanguageProvider>
        <LanguageToggle />
      </LanguageProvider>
    );

    const button = screen.getByRole('button', { name: /switch to english/i });
    fireEvent.click(button);

    expect(button).toHaveTextContent('EN');
    expect(button).toHaveAttribute('aria-label', 'EN: Mudar para português');
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LandingHero from './LandingHero';
import LandingChallenge from './LandingChallenge';
import LandingNav from './LandingNav';

describe('Stacklyst landing', () => {
  it('keeps the feed available to signed-in visitors and directs guests to registration', () => {
    const { rerender } = render(<LandingHero signedIn={false} />);
    expect(screen.getByRole('link', { name: 'Começar agora' })).toHaveAttribute(
      'href',
      '/register'
    );
    rerender(<LandingHero signedIn />);
    expect(screen.getByRole('link', { name: 'Ir para o Feed' })).toHaveAttribute('href', '/feed');
  });

  it('collects each coin at most once and resets the scene', () => {
    render(<LandingHero signedIn={false} />);
    const coins = screen.getAllByRole('button', { name: /Coletar moeda/ });
    fireEvent.click(coins[1]);
    expect(coins[1]).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('1/3');
    fireEvent.click(coins[0]);
    fireEvent.click(coins[2]);
    expect(screen.getByRole('status')).toHaveTextContent('Mandou bem!');
    fireEvent.click(screen.getByRole('button', { name: 'Repor moedas' }));
    coins.forEach((coin) => expect(coin).toBeEnabled());
  });

  it('allows another try and clears the answer when reset', () => {
    render(<LandingChallenge />);
    const status = screen.getByRole('status');
    fireEvent.click(screen.getByRole('button', { name: '9' }));
    expect(status).toHaveTextContent('Tente de novo');
    fireEvent.click(screen.getByRole('button', { name: '6' }));
    expect(status).toHaveTextContent('Acertou!');
    fireEvent.click(screen.getByRole('button', { name: 'Reiniciar desafio' }));
    expect(status).toHaveTextContent('Escolha uma resposta');
  });

  it('closes the menu on Escape and restores focus', () => {
    render(<LandingNav signedIn={false} />);
    const menu = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(menu, { key: 'Escape' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveFocus();
  });
});

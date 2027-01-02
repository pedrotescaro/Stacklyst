import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import RouteError from './error';

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

it.each([
  new TypeError("Cannot read properties of undefined (reading 'name')"),
  new Error('fetchUser is not a function'),
  new SyntaxError('Unexpected token <'),
  null,
])('hides internal details and uses the generic fallback for %s', (error) => {
  const reset = vi.fn();
  render(
    <RouteError
      error={error ? Object.assign(error, { digest: 'internal-123' }) : error}
      reset={reset}
    />
  );
  expect(screen.getByRole('heading')).toHaveTextContent('Algo deu errado');
  expect(screen.queryByText(/internal-123/)).not.toBeInTheDocument();
  if (error) expect(screen.queryByText(error.message)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(reset).toHaveBeenCalledOnce();
});
it.each([
  new TypeError('Failed to fetch'),
  new Error('Loading chunk 120 failed.'),
  new TypeError('Load failed'),
  Object.assign(new Error(), { name: 'ChunkLoadError' }),
])('recognizes a connection or loading failure for %s', (error) => {
  render(<RouteError error={error} reset={vi.fn()} />);
  expect(screen.getByRole('heading')).toHaveTextContent('Problema de conexão');
});
it('retains the sign-in action for an expired session', () => {
  render(<RouteError error={new Error('invalid_refresh_token')} reset={vi.fn()} />);
  expect(screen.getByRole('link', { name: 'Fazer login' })).toHaveAttribute('href', '/login');
});

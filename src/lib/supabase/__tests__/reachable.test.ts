import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isAuthReachable } from '../reachable';

describe('isAuthReachable', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://project.example');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('accepts any answer from the auth service', async () => {
    const request = vi.fn(async (_url: string) => new Response(null, { status: 401 }));
    vi.stubGlobal('fetch', request);
    expect(await isAuthReachable()).toBe(true);
    expect(request.mock.calls[0][0]).toBe('https://project.example/auth/v1/health');
  });

  it('reports a paused project whose address no longer exists', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      })
    );
    expect(await isAuthReachable()).toBe(false);
  });
});

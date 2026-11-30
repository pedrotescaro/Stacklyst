// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getDatabase: vi.fn(() => ({})),
  getDriver: vi.fn(() => ({})),
  run: vi.fn(async () => ({ state: 'idle', processed: 0 })),
  verifyBearer: vi.fn(),
  info: vi.fn(),
}));
vi.mock('@/lib/graph/client', () => ({ getGraphDriver: mocks.getDriver }));
vi.mock('@/lib/graph/database', () => ({ getGraphDatabase: mocks.getDatabase }));
vi.mock('@/lib/graph/outbox-worker', () => ({ runGraphWorker: mocks.run }));
vi.mock('@/lib/logger', () => ({ logger: { info: mocks.info, warn: vi.fn(), error: vi.fn() } }));
vi.mock('@/lib/supabase/bearer', () => ({ verifyBearerIdentity: mocks.verifyBearer }));
vi.mock('@/lib/supabase/middleware', () => ({ updateSession: vi.fn() }));

import { NextRequest } from 'next/server';
import { proxy } from '@/proxy';
import { GET } from './route';

const request = (token?: string) =>
  new NextRequest('http://localhost/api/internal/graph-sync', {
    headers: token ? { authorization: 'Bearer ' + token } : undefined,
  });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

beforeEach(() => {
  vi.stubEnv('GRAPH_SYNC_ENABLED', undefined);
  vi.stubEnv('GRAPH_SYNC_SECRET', undefined);
});

it('rejects absent configuration, missing tokens and wrong tokens before opening a database', async () => {
  vi.stubEnv('CRON_SECRET', '');
  expect((await GET(request('valid'))).status).toBe(401);
  vi.stubEnv('CRON_SECRET', 'valid');
  expect((await GET(request())).status).toBe(401);
  expect((await GET(request('wrong'))).status).toBe(401);
  expect(mocks.getDatabase).not.toHaveBeenCalled();
  expect(mocks.getDriver).not.toHaveBeenCalled();
});

it('routes the cron bearer to the internal guard and processes an authorized request', async () => {
  vi.stubEnv('CRON_SECRET', 'valid');
  vi.stubEnv('GRAPH_SYNC_ENABLED', 'true');
  const message = request('valid');
  await proxy(message);
  expect(mocks.verifyBearer).not.toHaveBeenCalled();
  const result = await GET(message);
  expect(result.status).toBe(200);
  expect(await result.json()).toEqual({ state: 'idle', processed: 0 });
  expect(result.headers.get('cache-control')).toBe('no-store');
  expect(mocks.run).toHaveBeenCalledTimes(1);
  expect(mocks.info).toHaveBeenCalledExactlyOnceWith('graph_sync_run', {
    state: 'idle',
    processed: 0,
  });
});

it('skips connecting when the worker is disabled even for an authorized caller', async () => {
  vi.stubEnv('CRON_SECRET', 'valid');
  expect(await (await GET(request('valid'))).json()).toEqual({ state: 'disabled' });
  expect(mocks.getDriver).not.toHaveBeenCalled();
  expect(mocks.getDatabase).not.toHaveBeenCalled();
});

it('accepts a bearer scoped to the graph scheduler', async () => {
  vi.stubEnv('CRON_SECRET', '');
  vi.stubEnv('GRAPH_SYNC_SECRET', 'external-scheduler');
  vi.stubEnv('GRAPH_SYNC_ENABLED', 'true');
  expect((await GET(request('wrong'))).status).toBe(401);
  expect((await GET(request('external-scheduler'))).status).toBe(200);
  expect(mocks.run).toHaveBeenCalledTimes(1);
});

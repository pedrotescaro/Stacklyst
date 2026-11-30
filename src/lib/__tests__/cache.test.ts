// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const redis = vi.hoisted(() => ({
  get: vi.fn(),
  set: vi.fn(),
  del: vi.fn(),
  scan: vi.fn(),
  create: vi.fn(),
}));

vi.mock('@upstash/redis', () => ({
  Redis: class {
    constructor(options: unknown) {
      redis.create(options);
    }
    get = redis.get;
    set = redis.set;
    del = redis.del;
    scan = redis.scan;
  },
}));
vi.mock('@/lib/logger', () => ({ logger: { warn: vi.fn() } }));

const namespace = 'stacklyst:cache:v1:';

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.invalid');
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'test-token');
  redis.get.mockResolvedValue(null);
});

afterEach(() => vi.unstubAllEnvs());

describe('shared Redis cache', () => {
  it('reads a value written by a separate client and preserves Dates and the TTL', async () => {
    const first = await import('../cache');
    const quiz = { scheduled_for: new Date('2026-11-29T00:00:00Z'), options: ['A', 'B'] };
    await first.cacheSet('quiz', quiz, 10);
    expect(redis.set).toHaveBeenCalledWith(namespace + 'quiz', expect.any(String), { px: 10_000 });
    redis.get.mockResolvedValue(redis.set.mock.calls[0][1]);

    vi.resetModules();
    const second = await import('../cache');
    expect(await second.cacheGet('quiz')).toEqual(quiz);
    expect(redis.create).toHaveBeenCalledTimes(2);
    expect(redis.get).toHaveBeenCalledWith(namespace + 'quiz');
  });

  it('computes on a miss and reads the stored result on subsequent hits', async () => {
    const { withCache } = await import('../cache');
    const compute = vi.fn().mockResolvedValue({ quiz: null });
    expect(await withCache('daily', 60, compute)).toEqual({ quiz: null });
    redis.get.mockResolvedValue(redis.set.mock.calls[0][1]);
    expect(await withCache('daily', 60, compute)).toEqual({ quiz: null });
    expect(compute).toHaveBeenCalledOnce();
  });

  it('invalidates a key and scans each page of a literal prefix', async () => {
    const { cacheDelete, cacheDeleteByPrefix } = await import('../cache');
    await cacheDelete('one');
    expect(redis.del).toHaveBeenCalledWith(namespace + 'one');

    redis.scan
      .mockResolvedValueOnce(['4', [namespace + 'user[*]:1']])
      .mockResolvedValueOnce(['7', []])
      .mockResolvedValueOnce(['0', [namespace + 'user[*]:2']]);
    await cacheDeleteByPrefix('user[*]:');
    expect(redis.scan.mock.calls.map(([cursor]) => cursor)).toEqual(['0', '4', '7']);
    expect(redis.scan).toHaveBeenCalledWith('0', {
      match: namespace + 'user\\[\\*\\]:*',
      count: 100,
    });
    expect(redis.del.mock.calls).toEqual([
      [namespace + 'one'],
      [namespace + 'user[*]:1'],
      [namespace + 'user[*]:2'],
    ]);
  });

  it('uses the source when Redis is unavailable or an entry cannot be decoded', async () => {
    const { cacheGet, withCache } = await import('../cache');
    redis.get.mockResolvedValueOnce('invalid encoded value');
    expect(await cacheGet('bad')).toBeNull();
    redis.get.mockRejectedValue(new Error('offline'));
    redis.set.mockRejectedValue(new Error('offline'));
    expect(await withCache('key', 60, async () => 42)).toBe(42);
    await expect(
      withCache('key', 60, async () => {
        throw new Error('source error');
      })
    ).rejects.toThrow('source error');
  });

  it('uses the source without creating a client when credentials are absent', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '');
    const { withCache } = await import('../cache');
    expect(await withCache('key', 60, async () => 'source')).toBe('source');
    expect(redis.create).not.toHaveBeenCalled();
  });
});

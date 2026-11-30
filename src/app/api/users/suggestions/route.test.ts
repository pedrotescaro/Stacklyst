import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  suggestions: vi.fn(),
  after: vi.fn<(task: () => Promise<void>) => void>(),
  shadow: vi.fn(),
  warn: vi.fn(),
}));
vi.mock('next/server', async (load) => ({
  ...(await load<typeof import('next/server')>()),
  after: mocks.after,
}));
vi.mock('@/lib/auth', () => ({ getAuthUser: mocks.auth }));
vi.mock('@/lib/logger', () => ({ logger: { warn: mocks.warn } }));
vi.mock('@/services/follow-recommendation.service', () => ({
  getFollowRecommendations: mocks.suggestions,
}));
vi.mock('@/services/follow-recommendation-shadow', () => ({
  recordFollowRecommendationShadow: mocks.shadow,
}));
import { GET } from './route';
const context = { params: Promise.resolve({}) };
const request = (query = '') => new Request('https://stacklyst.test/api/users/suggestions' + query);

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

beforeEach(() => {
  vi.stubEnv('GRAPH_FOLLOW_RECS', undefined);
  vi.stubEnv('GRAPH_FOLLOW_RECS_SAMPLE_RATE', undefined);
  mocks.auth.mockResolvedValue({ id: 'viewer' });
  mocks.suggestions.mockResolvedValue([
    {
      id: 'candidate',
      username: 'candidate',
      avatar_url: null,
      total_xp: 0,
      reason: { type: 'active' },
    },
  ]);
});
describe('GET follow suggestions', () => {
  it('keeps the array contract and passes bounded exclusions for the authenticated viewer only', async () => {
    const response = await GET(
      request('?limit=3&exclude=already-visible,legacy_id&viewerId=someone-else'),
      context
    );
    expect(response.status).toBe(200);
    expect(Array.isArray(await response.json())).toBe(true);
    expect(mocks.suggestions).toHaveBeenCalledExactlyOnceWith('viewer', 3, undefined, {
      exclude: ['already-visible', 'legacy_id'],
    });
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(response.headers.get('vary')).toBe('Cookie, Authorization');
    expect(mocks.after).not.toHaveBeenCalled();
  });
  it('defaults to five and returns an empty array when no alternative exists', async () => {
    mocks.suggestions.mockResolvedValue([]);
    expect(await (await GET(request(), context)).json()).toEqual([]);
    expect(mocks.suggestions).toHaveBeenCalledExactlyOnceWith('viewer', 5, undefined, {
      exclude: [],
    });
  });
  it('does not query suggestions for anonymous requests', async () => {
    vi.stubEnv('GRAPH_FOLLOW_RECS', 'true');
    vi.stubEnv('GRAPH_FOLLOW_RECS_SAMPLE_RATE', '100');
    mocks.auth.mockResolvedValue(null);
    expect(await (await GET(request(), context)).json()).toEqual([]);
    expect(mocks.suggestions).not.toHaveBeenCalled();
    expect(mocks.after).not.toHaveBeenCalled();
  });
  it('responds with PostgreSQL before timing the graph with the same authenticated inputs', async () => {
    vi.stubEnv('GRAPH_FOLLOW_RECS', 'true');
    vi.stubEnv('GRAPH_FOLLOW_RECS_SAMPLE_RATE', '100');
    const response = await GET(request('?limit=3&exclude=shown-user'), context);
    const suggestions = await response.json();
    expect(suggestions).toEqual([expect.objectContaining({ id: 'candidate' })]);
    expect(mocks.after).toHaveBeenCalledTimes(1);
    expect(mocks.shadow).not.toHaveBeenCalled();

    await mocks.after.mock.calls[0][0]();
    expect(mocks.shadow).toHaveBeenCalledExactlyOnceWith(
      'viewer',
      { limit: 3, exclude: ['shown-user'] },
      suggestions,
      expect.any(Number)
    );
    expect(mocks.suggestions).toHaveBeenCalledTimes(1);
  });
  it.each(['0', '101', '100%'])('skips the graph for sampling rate %s', async (rate) => {
    vi.stubEnv('GRAPH_FOLLOW_RECS', 'true');
    vi.stubEnv('GRAPH_FOLLOW_RECS_SAMPLE_RATE', rate);
    expect((await GET(request(), context)).status).toBe(200);
    expect(mocks.after).not.toHaveBeenCalled();
  });
  it('starts at a one percent sample and logs background errors without their details', async () => {
    vi.stubEnv('GRAPH_FOLLOW_RECS', 'true');
    const random = vi.spyOn(Math, 'random').mockReturnValueOnce(0.01).mockReturnValueOnce(0.009);
    mocks.shadow.mockRejectedValueOnce(new Error('sensitive detail'));
    expect((await GET(request(), context)).status).toBe(200);
    expect(mocks.after).not.toHaveBeenCalled();
    expect((await GET(request(), context)).status).toBe(200);
    expect(random).toHaveBeenCalledTimes(2);
    await mocks.after.mock.calls[0][0]();
    expect(mocks.warn).toHaveBeenCalledExactlyOnceWith('graph_follow_shadow_failed');
  });
  it.each([
    '?limit=11',
    '?exclude=private%2Fsecret',
    '?exclude=a,,b',
    '?exclude=first&exclude=second',
  ])(
    'rejects invalid query %s without echoing request IDs or invoking the service',
    async (query) => {
      const response = await GET(request(query), context);
      expect(response.status).toBe(400);
      const payload = await response.json();
      expect(payload.error).toBe('INVALID_SUGGESTION_QUERY');
      expect(JSON.stringify(payload)).not.toContain('private/secret');
      expect(mocks.suggestions).not.toHaveBeenCalled();
      expect(mocks.after).not.toHaveBeenCalled();
    }
  );
});

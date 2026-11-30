import { beforeEach, expect, it, vi } from 'vitest';
import type { FollowRecommendation } from '@/lib/follow-recommendations';
import { recordFollowRecommendationShadow } from '../follow-recommendation-shadow';

const mocks = vi.hoisted(() => ({ probe: vi.fn(), info: vi.fn() }));
vi.mock('../graph-follow-recommendation.service', () => ({
  probeGraphFollowRecommendations: mocks.probe,
}));
vi.mock('@/lib/logger', () => ({ logger: { info: mocks.info } }));

const options = { limit: 5, exclude: ['private-exclusion'] };
const viewerId = 'private-viewer';
const entry: FollowRecommendation = {
  id: 'private-candidate',
  username: 'private-username',
  avatar_url: null,
  total_xp: 0,
  reason: { type: 'active' },
};

beforeEach(() => vi.clearAllMocks());

it('records overlap and order without logging profile data or query inputs', async () => {
  mocks.probe.mockResolvedValue({
    source: 'graph',
    recommendations: [{ ...entry, reason: { type: 'mutual', count: 2 } }],
  });
  await recordFollowRecommendationShadow(viewerId, options, [entry], 18.247);
  expect(mocks.probe).toHaveBeenCalledExactlyOnceWith(viewerId, 5, { exclude: options.exclude });
  expect(mocks.info).toHaveBeenCalledExactlyOnceWith('graph_follow_shadow', {
    postgresMs: 18.25,
    graphMs: expect.any(Number),
    outcome: 'compared',
    postgresCount: 1,
    graphCount: 1,
    sharedCount: 1,
    sameOrder: true,
    samePayload: false,
  });
  expect(JSON.stringify(mocks.info.mock.calls)).not.toContain('private-');
});

it('reports an order change separately from candidate overlap', async () => {
  const other = { ...entry, id: 'private-other' };
  mocks.probe.mockResolvedValue({ source: 'graph', recommendations: [other, entry] });
  await recordFollowRecommendationShadow(viewerId, options, [entry, other], 6);
  expect(mocks.info).toHaveBeenCalledExactlyOnceWith(
    'graph_follow_shadow',
    expect.objectContaining({ sameOrder: false, samePayload: false, sharedCount: 2 })
  );
});

it('records unavailable graph attempts without a second ranking or false parity', async () => {
  mocks.probe.mockResolvedValue({ source: 'fallback', reason: 'stale' });
  await recordFollowRecommendationShadow(viewerId, options, [entry], 8);
  expect(mocks.info).toHaveBeenCalledExactlyOnceWith('graph_follow_shadow', {
    postgresMs: 8,
    graphMs: expect.any(Number),
    outcome: 'stale',
  });
});

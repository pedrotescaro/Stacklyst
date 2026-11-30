// @vitest-environment node
import type { PrismaClient } from '@prisma/client';
import type { Driver } from 'neo4j-driver';
import { beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  driver: vi.fn(),
  graph: vi.fn(),
  postgres: vi.fn(),
  signals: vi.fn(() => ({ interests: [], authorInteractions: new Map() })),
  hydrate: vi.fn(),
}));
vi.mock('@/lib/prisma', () => ({ prisma: {} }));
vi.mock('@/lib/graph/client', () => ({ getGraphDriver: mocks.driver }));
vi.mock('@/lib/graph/follow-candidates', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/graph/follow-candidates')>()),
  readGraphFollowCandidates: mocks.graph,
}));
vi.mock('../follow-recommendation.service', () => ({
  followRecommendationSignals: mocks.signals,
  getFollowRecommendations: mocks.postgres,
  hydrateFollowRecommendations: mocks.hydrate,
}));

import { GraphFollowTimeout } from '@/lib/graph/follow-candidates';
import { getFollowRecommendationsWithGraph } from '../graph-follow-recommendation.service';

const pgResult = [{ id: 'pg-profile' }];
const graphResult = [{ id: 'visible-profile' }];

beforeEach(() => {
  vi.resetAllMocks();
  mocks.driver.mockReturnValue({} as Driver);
  mocks.postgres.mockResolvedValue(pgResult);
  mocks.signals.mockReturnValue({ interests: [], authorInteractions: new Map() });
  mocks.hydrate.mockResolvedValue(graphResult);
  mocks.graph.mockResolvedValue({
    studies: [],
    interactions: [],
    related: [],
    discovery: ['visible-profile'],
    network: [{ id: 'visible-profile', count: 1 }],
  });
});

function database(...revisions: (string | null)[]) {
  const query = vi.fn();
  for (const revision of revisions) query.mockResolvedValueOnce(revision ? [{ revision }] : []);
  const db = { $queryRaw: query } as unknown as PrismaClient;
  return { db, query };
}

it.each([
  { withError: new Error('Bolt offline'), reason: 'unavailable' },
  { withError: new GraphFollowTimeout(), reason: 'timeout' },
])(
  'falls back once when Neo4j is $reason and retains the exclusions',
  async ({ withError, reason }) => {
    const { db } = database('42');
    mocks.graph.mockRejectedValueOnce(withError);
    expect(
      await getFollowRecommendationsWithGraph('viewer', 3, { db, exclude: ['shown'] })
    ).toEqual({
      source: 'postgres',
      reason,
      recommendations: pgResult,
    });
    expect(mocks.postgres).toHaveBeenCalledExactlyOnceWith('viewer', 3, db, { exclude: ['shown'] });
    expect(mocks.hydrate).not.toHaveBeenCalled();
  }
);

it('falls back if configuring the driver throws', async () => {
  const { db, query } = database();
  mocks.driver.mockImplementationOnce(() => {
    throw new Error('Invalid Bolt configuration');
  });
  expect(await getFollowRecommendationsWithGraph('viewer', 3, { db })).toMatchObject({
    source: 'postgres',
    reason: 'unavailable',
  });
  expect(query).not.toHaveBeenCalled();
});

it('avoids Bolt for a queued or incomplete projection', async () => {
  const { db } = database(null);
  expect(await getFollowRecommendationsWithGraph('viewer', 3, { db })).toMatchObject({
    source: 'postgres',
    reason: 'stale',
  });
  expect(mocks.graph).not.toHaveBeenCalled();
});

it('requires the freshness token to remain current through hydration', async () => {
  const { db } = database('42', '43');
  expect(await getFollowRecommendationsWithGraph('viewer', 3, { db })).toEqual({
    source: 'postgres',
    reason: 'stale',
    recommendations: pgResult,
  });
  expect(mocks.hydrate).toHaveBeenCalledOnce();
});

it('returns the same response contract with authoritative hydration when the projection stays current', async () => {
  const { db, query } = database('42', '42');
  expect(await getFollowRecommendationsWithGraph('viewer', 3, { db })).toEqual({
    source: 'graph',
    recommendations: graphResult,
  });
  expect(mocks.hydrate).toHaveBeenCalledWith(
    'viewer',
    3,
    [],
    db,
    expect.objectContaining({
      ids: ['visible-profile', 'visible-profile'],
      mutuals: new Map([['visible-profile', 1]]),
    })
  );
  expect(query).toHaveBeenCalledTimes(2);
  expect(mocks.postgres).not.toHaveBeenCalled();
});

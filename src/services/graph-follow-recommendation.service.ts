import type { Prisma } from '@prisma/client';
import type { Driver } from 'neo4j-driver';
import { ZodError } from 'zod';
import { getGraphDriver } from '@/lib/graph/client';
import { GraphFollowTimeout, readGraphFollowCandidates } from '@/lib/graph/follow-candidates';
import {
  normalizeFollowRecommendationExclusions,
  type FollowRecommendation,
} from '@/lib/follow-recommendations';
import { prisma } from '@/lib/prisma';
import {
  followRecommendationSignals,
  getFollowRecommendations,
  hydrateFollowRecommendations,
} from './follow-recommendation.service';

type GraphReader = Pick<Prisma.TransactionClient, '$queryRaw' | 'user' | 'follow' | 'post'>;

type FallbackReason = 'unconfigured' | 'stale' | 'unavailable' | 'timeout' | 'invalid';
type GraphAttempt =
  | { source: 'graph'; recommendations: FollowRecommendation[] }
  | { source: 'fallback'; reason: FallbackReason };

async function projectionRevision(db: GraphReader) {
  const [ready] = await db.$queryRaw<{ revision: string }[]>`
    SELECT applied_revision::text AS revision
    FROM public.graph_backfill
    WHERE id = 1 AND finished_at IS NOT NULL AND applied_revision IS NOT NULL
      AND NOT EXISTS (
        SELECT 1 FROM public.graph_outbox WHERE processed_at IS NULL AND dead_letter_at IS NULL
      )
      AND NOT EXISTS (SELECT 1 FROM public.graph_outbox WHERE dead_letter_at IS NOT NULL)
  `;
  return ready?.revision ?? null;
}

function classify(error: unknown): FallbackReason {
  const code = (error as { code?: unknown } | null)?.code;
  if (
    error instanceof GraphFollowTimeout ||
    (typeof code === 'string' && code.includes('TransactionTimedOut'))
  )
    return 'timeout';
  return error instanceof ZodError ? 'invalid' : 'unavailable';
}

/** Measure the hybrid path without another PostgreSQL ranking run on failure. */
export async function probeGraphFollowRecommendations(
  viewerId: string,
  limit: number,
  options: { exclude?: readonly string[]; db?: GraphReader; driver?: Driver | null } = {}
): Promise<GraphAttempt> {
  try {
    const { db = prisma, driver } = options;
    const exclude = normalizeFollowRecommendationExclusions(options.exclude);
    const client = driver === undefined ? getGraphDriver() : driver;
    if (!client) return { source: 'fallback', reason: 'unconfigured' };

    const revision = await projectionRevision(db);
    if (!revision) return { source: 'fallback', reason: 'stale' };

    const now = Date.now();
    const graph = await readGraphFollowCandidates(client, {
      viewerId,
      exclude,
      revision,
      recentSince: Math.max(0, now - 90 * 86400000),
    });
    if (!graph) return { source: 'fallback', reason: 'stale' };
    const signals = followRecommendationSignals(graph.studies, graph.interactions);
    const recommendations = await hydrateFollowRecommendations(viewerId, limit, exclude, db, {
      now,
      ...signals,
      mutuals: new Map(graph.network.map(({ id, count }) => [id, count])),
      ids: [
        ...graph.network.map(({ id }) => id),
        ...graph.related,
        ...signals.authorInteractions.keys(),
        ...graph.discovery,
      ],
    });
    // A new committed event, replay or restart during graph I/O invalidates graph signals.
    if ((await projectionRevision(db)) !== revision) return { source: 'fallback', reason: 'stale' };
    return { source: 'graph', recommendations };
  } catch (error) {
    return { source: 'fallback', reason: classify(error) };
  }
}

/** Experimental entry point. The public handler continues to use the PostgreSQL service. */
export async function getFollowRecommendationsWithGraph(
  viewerId: string,
  limit = 5,
  options: { exclude?: readonly string[]; db?: GraphReader; driver?: Driver | null } = {}
) {
  const { db = prisma, exclude } = options;
  const outcome = await probeGraphFollowRecommendations(viewerId, limit, options);

  if (outcome.source === 'graph') return outcome;
  const recommendations = await getFollowRecommendations(viewerId, limit, db, { exclude });
  return { source: 'postgres', reason: outcome.reason, recommendations } as const;
}

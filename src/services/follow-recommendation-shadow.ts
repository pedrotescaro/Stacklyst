import { isDeepStrictEqual } from 'node:util';
import type { FollowRecommendation } from '@/lib/follow-recommendations';
import { logger } from '@/lib/logger';
import { probeGraphFollowRecommendations } from './graph-follow-recommendation.service';

export async function recordFollowRecommendationShadow(
  viewerId: string,
  options: { limit: number; exclude: string[] },
  postgres: FollowRecommendation[],
  postgresMs: number
) {
  const startedAt = performance.now();
  const result = await probeGraphFollowRecommendations(viewerId, options.limit, {
    exclude: options.exclude,
  });
  const timing = {
    postgresMs: Number(postgresMs.toFixed(2)),
    graphMs: Number((performance.now() - startedAt).toFixed(2)),
  };
  if (result.source === 'fallback') {
    logger.info('graph_follow_shadow', { ...timing, outcome: result.reason });
    return;
  }

  const graph = result.recommendations;
  const sameOrder =
    postgres.length === graph.length && postgres.every((row, i) => row.id === graph[i].id);
  const graphIds = new Set(graph.map(({ id }) => id));
  logger.info('graph_follow_shadow', {
    ...timing,
    outcome: 'compared',
    postgresCount: postgres.length,
    graphCount: graph.length,
    sharedCount: postgres.filter(({ id }) => graphIds.has(id)).length,
    sameOrder,
    samePayload: sameOrder && isDeepStrictEqual(postgres, graph),
  });
}

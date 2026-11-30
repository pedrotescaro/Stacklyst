import { after, NextResponse } from 'next/server';
import { apiHandler } from '@/lib/api-handler';
import { getGraphFollowShadowRate } from '@/lib/config';
import { getFollowRecommendations } from '@/services/follow-recommendation.service';
import { parseFollowRecommendationQuery } from '@/lib/follow-recommendations';
import { ValidationError } from '@/lib/errors';
import { logger } from '@/lib/logger';

export const dynamic = 'force-dynamic';

export const GET = apiHandler(async (req, { session }) => {
  const headers = { 'Cache-Control': 'private, no-store', Vary: 'Cookie, Authorization' };
  if (!session) {
    return NextResponse.json([], { headers });
  }

  let options: ReturnType<typeof parseFollowRecommendationQuery>;
  try {
    options = parseFollowRecommendationQuery(new URL(req.url).searchParams);
  } catch {
    throw new ValidationError(
      'INVALID_SUGGESTION_QUERY',
      'Confira o limite e os perfis da atualização e tente novamente.'
    );
  }
  const viewerId = session.id;
  const shadowRate = getGraphFollowShadowRate();
  const startedAt = shadowRate > 0 && Math.random() * 100 < shadowRate ? performance.now() : null;
  const suggestions = await getFollowRecommendations(viewerId, options.limit, undefined, {
    exclude: options.exclude,
  });
  if (startedAt !== null) {
    const postgresMs = performance.now() - startedAt;
    after(async () => {
      try {
        const { recordFollowRecommendationShadow } =
          await import('@/services/follow-recommendation-shadow');
        await recordFollowRecommendationShadow(viewerId, options, suggestions, postgresMs);
      } catch {
        logger.warn('graph_follow_shadow_failed');
      }
    });
  }
  return NextResponse.json(suggestions, {
    headers,
  });
});

import { createHash, timingSafeEqual } from 'node:crypto';
import { getGraphDriver } from '@/lib/graph/client';
import { getGraphDatabase } from '@/lib/graph/database';
import { runGraphWorker } from '@/lib/graph/outbox-worker';
import { logger } from '@/lib/logger';

export const runtime = 'nodejs';
export const maxDuration = 60;

function digest(value: string) {
  return createHash('sha256').update(value).digest();
}

export async function GET(request: Request) {
  const provided = digest(request.headers.get('authorization') ?? '');
  const allowed = [process.env.CRON_SECRET, process.env.GRAPH_SYNC_SECRET].map((secret) => {
    const matches = timingSafeEqual(provided, digest('Bearer ' + (secret ?? '')));
    return Boolean(secret) && matches;
  });
  const headers = { 'Cache-Control': 'no-store' };
  if (!allowed.includes(true)) {
    return Response.json({ error: 'Não autorizado.' }, { status: 401, headers });
  }
  if (process.env.GRAPH_SYNC_ENABLED !== 'true') {
    return Response.json({ state: 'disabled' }, { headers });
  }

  try {
    const driver = getGraphDriver();
    if (!driver) {
      logger.warn('graph_sync_unconfigured');
      return Response.json({ state: 'unconfigured' }, { status: 503, headers });
    }
    const result = await runGraphWorker(getGraphDatabase(), driver);
    logger.info('graph_sync_run', result);
    return Response.json(result, { status: result.state === 'unavailable' ? 503 : 200, headers });
  } catch {
    logger.error('Graph worker invocation failed');
    return Response.json({ state: 'unavailable' }, { status: 503, headers });
  }
}

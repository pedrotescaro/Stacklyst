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
  const secret = process.env.CRON_SECRET;
  const expected = digest('Bearer ' + (secret ?? ''));
  const provided = digest(request.headers.get('authorization') ?? '');
  if (!timingSafeEqual(provided, expected) || !secret) {
    return Response.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const driver = getGraphDriver();
    if (!driver) return Response.json({ state: 'unconfigured' });
    const result = await runGraphWorker(getGraphDatabase(), driver);
    return Response.json(result, { status: result.state === 'unavailable' ? 503 : 200 });
  } catch {
    logger.error('Graph worker invocation failed');
    return Response.json({ state: 'unavailable' }, { status: 503 });
  }
}

import type { Driver } from 'neo4j-driver';
import type { Pool, PoolClient } from 'pg';
import { logger } from '@/lib/logger';
import { allocateProjectionRevision, graphTransaction, lockProjection } from './database';
import { writeProjection, type ProjectionChange } from './projector';
import {
  isEntity,
  keyFromRow,
  keyId,
  sourceRows,
  type Entity,
  type GraphKey,
  type GraphRow,
} from './source';

type OutboxEvent = {
  id: string;
  entity: string;
  key: GraphKey;
};

type BatchOptions = {
  batchSize?: number;
  deadline?: number;
};

type BatchResult = {
  processed: number;
  failed: number;
  deadLetters: number;
  lagMs: number[];
  state: 'progress' | 'idle' | 'busy' | 'backfill' | 'unavailable' | 'deadline';
};

const maxAttempts = 5;
const defaultBatchSize = 250;

async function reconcileBatch(tx: PoolClient, events: OutboxEvent[]) {
  const grouped = new Map<Entity, Map<string, GraphKey>>();
  // Only keys are queued. Reading present state makes replay independent of claimed event order.
  // ORDER BY id means a duplicate in the batch is represented by its highest id.
  for (const event of events) {
    if (!isEntity(event.entity) || event.entity === 'language')
      throw new Error('Unknown outbox entity');
    const entity = event.entity;
    const key = keyFromRow(entity, event.key);
    const keys = grouped.get(entity) ?? new Map<string, GraphKey>();
    grouped.set(entity, keys);
    keys.set(keyId(entity, key), key);
    if (entity === 'block') {
      const followKeys = grouped.get('follow') ?? new Map<string, GraphKey>();
      grouped.set('follow', followKeys);
      for (const [followerId, followingId] of [
        [key.blockerId, key.blockedId],
        [key.blockedId, key.blockerId],
      ]) {
        const pair = { followerId, followingId };
        followKeys.set(keyId('follow', pair), pair);
      }
    }
  }

  const changes: ProjectionChange[] = [];
  for (const [entity, keys] of grouped) {
    const upserts = await sourceRows(tx, entity, [...keys.values()]);
    for (const row of upserts) keys.delete(keyId(entity, row));
    changes.push({ entity, upserts, deletes: [...keys.values()] });
  }

  // A claimed relationship may arrive before its endpoint events, for example after downtime.
  // Hydrate endpoint metadata in batches from PostgreSQL rather than creating placeholder nodes.
  const users = new Set<string>();
  const posts = new Set<string>();
  const answers = new Set<string>();
  const collect = (target: Set<string>, ...values: (GraphRow[string] | undefined)[]) => {
    for (const value of values) if (typeof value === 'string') target.add(value);
  };
  for (const { entity, upserts } of changes) {
    for (const row of upserts) {
      collect(
        users,
        row.userId,
        row.authorId,
        row.followerId,
        row.followingId,
        row.blockerId,
        row.blockedId
      );
      collect(posts, row.postId);
      collect(answers, row.answerId, row.parentId);
      if (entity === 'user') users.delete(String(row.id));
    }
  }
  for (const [entity, ids] of [
    ['user', users],
    ['post', posts],
    ['answer', answers],
  ] as const) {
    const change = changes.find((item) => item.entity === entity);
    for (const row of change?.upserts ?? []) ids.delete(String(row.id));
    if (ids.size) {
      const upserts = await sourceRows(
        tx,
        entity,
        [...ids].map((id) => ({ id }))
      );
      changes.push({ entity, upserts, nodesOnly: true });
    }
  }
  return changes;
}

function unavailable(error: unknown) {
  const info = error as { code?: unknown; retriable?: boolean } | null;
  if (info?.retriable === true) return true;
  const code = info?.code;
  if (typeof code !== 'string') return false;
  return (
    code.startsWith('Neo.ClientError.Security.') ||
    code.startsWith('Neo.TransientError.') ||
    code.startsWith('08') ||
    [
      'ServiceUnavailable',
      'SessionExpired',
      'ECONNREFUSED',
      'ETIMEDOUT',
      'GRAPH_FENCE_REJECTED',
      'Neo.ClientError.Statement.SyntaxError',
      '40001',
      '40P01',
      '55P03',
      '57014',
    ].includes(code)
  );
}

export async function processGraphBatch(db: Pool, driver: Driver, options: BatchOptions = {}) {
  const limit = Math.min(1000, Math.max(1, options.batchSize ?? defaultBatchSize));
  const report: BatchResult = { state: 'idle', processed: 0, failed: 0, deadLetters: 0, lagMs: [] };
  return graphTransaction(db, async (tx) => {
    if (!(await lockProjection(tx))) return { ...report, state: 'busy' } satisfies BatchResult;
    const active = await tx.query(
      'SELECT 1 FROM public.graph_backfill WHERE id = 1 AND finished_at IS NULL'
    );
    if (active.rowCount) return { ...report, state: 'backfill' } satisfies BatchResult;
    const { rows: events } = await tx.query<OutboxEvent>(
      `SELECT id::text, entity, key FROM public.graph_outbox
       WHERE processed_at IS NULL AND dead_letter_at IS NULL AND available_at <= now()
       ORDER BY graph_outbox.id LIMIT $1 FOR UPDATE SKIP LOCKED`,
      [limit]
    );
    if (!events.length) return report;
    report.state = 'progress';

    const apply = async (batch: OutboxEvent[]): Promise<void> => {
      if (report.state === 'unavailable' || report.state === 'deadline') return;
      // Reserve time for a bounded Bolt transaction, acquisition and SQL commit.
      if (options.deadline && options.deadline - Date.now() < 12_000) {
        report.state = 'deadline';
        return;
      }
      const ids = batch.map(({ id }) => id);
      // A savepoint clears failed SQL statements before splitting a corrupt batch.
      await tx.query('SAVEPOINT graph_attempt');
      try {
        const changes = await reconcileBatch(tx, batch);
        const revision = await allocateProjectionRevision(tx);
        await writeProjection(driver, revision, changes);
        await tx.query('UPDATE public.graph_backfill SET applied_revision = $1 WHERE id = 1', [
          revision,
        ]);
      } catch (error) {
        await tx.query('ROLLBACK TO SAVEPOINT graph_attempt');
        await tx.query('RELEASE SAVEPOINT graph_attempt');
        if (unavailable(error)) {
          // Connectivity failures are retried without spending individual dead-letter attempts.
          await tx.query(
            "UPDATE public.graph_outbox SET available_at = clock_timestamp() + interval '5 seconds' WHERE id = ANY($1::bigint[])",
            [ids]
          );
          report.state = 'unavailable';
          return;
        }
        if (batch.length > 1) {
          const middle = Math.floor(batch.length / 2);
          await apply(batch.slice(0, middle));
          await apply(batch.slice(middle));
          return;
        }
        const failed = await tx.query<{ dead: boolean }>(
          `UPDATE public.graph_outbox
           SET attempts = attempts + 1,
               available_at = clock_timestamp() + (power(2, attempts + 1) * interval '1 second'),
               last_error = 'PROJECTION_APPLY_FAILED',
               dead_letter_at = CASE WHEN attempts + 1 >= $2 THEN clock_timestamp() END
           WHERE id = $1::bigint RETURNING dead_letter_at IS NOT NULL AS dead`,
          [ids[0], maxAttempts]
        );
        report.failed++;
        if (failed.rows[0].dead) report.deadLetters++;
        return;
      }
      await tx.query('RELEASE SAVEPOINT graph_attempt');
      const marked = await tx.query<{ lag_ms: number }>(
        `UPDATE public.graph_outbox SET processed_at = clock_timestamp(), last_error = NULL
         WHERE id = ANY($1::bigint[])
         RETURNING (extract(epoch FROM (processed_at - created_at)) * 1000)::float8 AS lag_ms`,
        [ids]
      );
      report.processed += marked.rows.length;
      report.lagMs.push(...marked.rows.map((item) => item.lag_ms));
    };
    await apply(events);
    return report;
  });
}

export async function purgeGraphOutbox(db: Pool) {
  // Bound each maintenance call. Older rows can be purged on later runs.
  const deleted = await graphTransaction(db, (tx) =>
    tx.query(`WITH expired AS (
    SELECT id FROM public.graph_outbox WHERE processed_at < now() - interval '7 days'
    ORDER BY processed_at LIMIT 10000 FOR UPDATE SKIP LOCKED
  )
  DELETE FROM public.graph_outbox o USING expired WHERE o.id = expired.id`)
  );
  return deleted.rowCount ?? 0;
}

export async function runGraphWorker(db: Pool, driver: Driver, budgetMs = 42_000) {
  const deadline = Date.now() + budgetMs;
  const summary = { processed: 0, failed: 0, deadLetters: 0, deleted: 0, state: 'idle' };
  const lagMs: number[] = [];
  while (Date.now() < deadline) {
    const batch = await processGraphBatch(db, driver, { deadline });
    summary.processed += batch.processed;
    summary.failed += batch.failed;
    summary.deadLetters += batch.deadLetters;
    summary.state = batch.state;
    lagMs.push(...batch.lagMs);
    if (batch.state !== 'progress') break;
  }
  if (deadline - Date.now() > 10_000) summary.deleted = await purgeGraphOutbox(db);
  if (summary.deadLetters) logger.warn('Graph outbox dead letters', { count: summary.deadLetters });
  lagMs.sort((a, b) => a - b);
  return {
    ...summary,
    lagP50Ms: lagMs[Math.ceil(lagMs.length * 0.5) - 1] ?? null,
    lagP95Ms: lagMs[Math.ceil(lagMs.length * 0.95) - 1] ?? null,
  };
}

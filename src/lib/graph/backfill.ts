import { randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import type { Driver } from 'neo4j-driver';
import type { Pool } from 'pg';
import { allocateProjectionRevision, graphTransaction, lockProjection } from './database';
import { writeProjection } from './projector';
import { keyFromRow, sourcePage, type Entity, type GraphKey } from './source';

const steps: ReadonlyArray<{ entity: Entity; nodesOnly?: boolean }> = [
  { entity: 'user' },
  { entity: 'language' },
  { entity: 'post', nodesOnly: true },
  { entity: 'answer', nodesOnly: true },
  { entity: 'post' },
  { entity: 'answer' },
  { entity: 'block' },
  { entity: 'follow' },
  { entity: 'postVote' },
  { entity: 'answerVote' },
  { entity: 'reaction' },
  { entity: 'study' },
];

type Checkpoint = {
  run_id: string;
  watermark: string;
  cursor: GraphKey | null;
  copied: string;
  step: number;
  finished_at: Date | null;
};

type BackfillOptions = {
  batchSize?: number;
  signal?: AbortSignal;
  onProgress?: (event: { step: string; copied: string; watermark: string }) => void;
};

function report(checkpoint: Checkpoint, step: string) {
  return { step, copied: checkpoint.copied, watermark: checkpoint.watermark };
}

export async function backfillGraph(db: Pool, driver: Driver, options: BackfillOptions = {}) {
  const batchSize = Math.max(1, Math.min(2000, options.batchSize ?? 1000));
  let runId: string | null = null;
  while (!options.signal?.aborted) {
    const result = await graphTransaction(db, async (tx) => {
      if (!(await lockProjection(tx))) return null;
      const current = await tx.query<Checkpoint>(
        'SELECT * FROM public.graph_backfill WHERE id = 1'
      );
      let checkpoint = current.rows[0];
      if (!runId && (!checkpoint || checkpoint.finished_at)) {
        // Take the watermark before the first source scan and persist it with the cursor.
        const inserted = await tx.query<Checkpoint>(
          `INSERT INTO public.graph_backfill (id, run_id, watermark, step)
           VALUES (1, $1, (SELECT coalesce(max(id), 0) FROM public.graph_outbox), 0)
           ON CONFLICT (id) DO UPDATE SET run_id = excluded.run_id,
             watermark = excluded.watermark, step = 0, cursor = NULL, copied = 0, finished_at = NULL, applied_revision = NULL
           RETURNING *`,
          [randomUUID()]
        );
        checkpoint = inserted.rows[0];
        return { checkpoint, event: report(checkpoint, 'start') };
      }
      if (runId && checkpoint.run_id !== runId) throw new Error('The backfill run was replaced');
      if (checkpoint.finished_at) return { checkpoint };

      const step = steps[checkpoint.step];
      const rows = await sourcePage(tx, step.entity, checkpoint.cursor, batchSize);
      const revision = rows.length ? await allocateProjectionRevision(tx) : null;
      if (revision) {
        await writeProjection(driver, revision, [{ ...step, upserts: rows }]);
      }
      const advance = rows.length < batchSize;
      const nextStep = checkpoint.step + (advance ? 1 : 0);
      const cursor = advance ? null : keyFromRow(step.entity, rows[rows.length - 1]);
      const saved = await tx.query<Checkpoint>(
        `UPDATE public.graph_backfill
         SET cursor = $1, step = $2, copied = copied + $3,
             finished_at = CASE WHEN $4 THEN clock_timestamp() END,
             applied_revision = coalesce($5::bigint, applied_revision)
         WHERE id = 1 RETURNING *`,
        [cursor, nextStep, rows.length, nextStep === steps.length, revision]
      );
      return {
        checkpoint: saved.rows[0],
        event: report(saved.rows[0], step.nodesOnly ? step.entity + ' nodes' : step.entity),
      };
    });
    if (!result) {
      await wait(250);
      continue;
    }

    runId = result.checkpoint.run_id;
    if (result.event) options.onProgress?.(result.event);
    if (result.checkpoint.finished_at) return report(result.checkpoint, 'finished');
  }
  return null;
}

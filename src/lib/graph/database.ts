import { Pool, type PoolClient } from 'pg';

// Only graph jobs use this pool. The request path keeps its existing Prisma pool.
let pool: Pool | undefined;

export function getGraphDatabase() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error('DATABASE_URL is required for graph jobs');
  if (!pool) {
    pool = createGraphDatabase(connectionString);
    pool.on('error', () => console.error('graph_postgres_pool_error'));
  }
  return pool;
}

export function createGraphDatabase(connectionString: string) {
  return new Pool({ connectionString, max: 3, connectionTimeoutMillis: 2000 });
}

export async function graphTransaction<T>(db: Pool, run: (tx: PoolClient) => Promise<T>) {
  const tx = await db.connect();
  try {
    await tx.query('BEGIN');
    await tx.query("SET LOCAL statement_timeout = '8s'");
    await tx.query("SET LOCAL idle_in_transaction_session_timeout = '20s'");
    const result = await run(tx);
    await tx.query('COMMIT');
    return result;
  } catch (error) {
    await tx.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    tx.release();
  }
}

// A single writer ensures snapshots applied by the backfill and the worker cannot interleave.
export async function lockProjection(tx: PoolClient) {
  const { rows } = await tx.query<{ locked: boolean }>(
    'SELECT pg_try_advisory_xact_lock(147022, 1) AS locked'
  );
  return rows[0].locked;
}

export async function allocateProjectionRevision(tx: PoolClient) {
  const { rows } = await tx.query<{ revision: string }>(
    "SELECT nextval('public.graph_projection_revision_seq')::text AS revision"
  );
  return rows[0].revision;
}

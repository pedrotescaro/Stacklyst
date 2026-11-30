import { Pool, type PoolClient } from 'pg';

const actor = 'graph-write-bench-actor';
const author = 'graph-write-bench-author';
const post = 'graph-write-bench-post';
const vote = 'graph-write-bench-vote';
const reaction = 'graph-write-bench-reaction';

const mutations = {
  follow: {
    apply: (tx: PoolClient) =>
      tx.query(
        `INSERT INTO "Follow" ("followerId", "followingId")
       SELECT $1, $2 WHERE NOT EXISTS (
         SELECT 1 FROM user_blocks WHERE ("blockerId", "blockedId") IN (($1,$2),($2,$1))
       )`,
        [actor, author]
      ),
    reset: (tx: PoolClient) =>
      tx.query('DELETE FROM "Follow" WHERE "followerId" = $1 AND "followingId" = $2', [
        actor,
        author,
      ]),
  },
  vote: {
    apply: async (tx: PoolClient) => {
      await tx.query('INSERT INTO "PostVote" (id, post_id, user_id, value) VALUES ($1,$2,$3,1)', [
        vote,
        post,
        actor,
      ]);
      await tx.query('UPDATE "Post" SET upvotes = upvotes + 1 WHERE id = $1', [post]);
    },
    reset: async (tx: PoolClient) => {
      await tx.query('DELETE FROM "PostVote" WHERE id = $1', [vote]);
      await tx.query('UPDATE "Post" SET upvotes = 0 WHERE id = $1', [post]);
    },
  },
  reaction: {
    apply: async (tx: PoolClient) => {
      await tx.query(
        'INSERT INTO "Reaction" (id, post_id, user_id, type) VALUES ($1,$2,$3,\'HEART\')',
        [reaction, post, actor]
      );
      await tx.query('UPDATE "User" SET total_xp = total_xp + 2 WHERE id = $1', [actor]);
      await tx.query(
        `INSERT INTO "LanguageTrail" (id,user_id,language,xp,last_activity_at)
         VALUES ($1,$2,'TS',2,now())
         ON CONFLICT (user_id,language) DO UPDATE SET xp = "LanguageTrail".xp + 2`,
        ['graph-write-bench-trail', actor]
      );
    },
    reset: (tx: PoolClient) => tx.query('DELETE FROM "Reaction" WHERE id = $1', [reaction]),
  },
};

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? '');
  if (
    !['127.0.0.1', 'localhost'].includes(url.hostname) ||
    url.pathname !== '/stacklyst_graph_bench'
  ) {
    throw new Error('Use only the local stacklyst_graph_bench fixture');
  }
  const pool = new Pool({ connectionString: url.toString(), max: 1 });
  const tx = await pool.connect();
  try {
    const triggerResult = await tx.query<{ installed: boolean }>(
      "SELECT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'stacklyst_graph_capture' AND tgenabled <> 'D') AS installed"
    );
    console.log({ captureEnabled: triggerResult.rows[0].installed });
    await tx.query(
      `INSERT INTO "User" (id, username, email)
       SELECT id, id, id || '@example.invalid' FROM unnest($1::text[]) AS id`,
      [[actor, author]]
    );
    try {
      await tx.query(
        'INSERT INTO "Post" (id,author_id,title,body,language) VALUES ($1,$2,$3,$3,\'TS\')',
        [post, author, 'Synthetic benchmark']
      );
      for (const [name, mutation] of Object.entries(mutations)) {
        const samples: number[] = [];
        for (let index = 0; index < 260; index++) {
          const start = performance.now();
          await tx.query('BEGIN');
          await mutation.apply(tx);
          await tx.query('COMMIT');
          if (index >= 30) samples.push(performance.now() - start);
          await mutation.reset(tx);
        }
        samples.sort((a, b) => a - b);
        console.log({
          name,
          samples: samples.length,
          p50: samples[Math.ceil(samples.length * 0.5) - 1],
          p95: samples[Math.ceil(samples.length * 0.95) - 1],
        });
      }
    } finally {
      await tx.query('ROLLBACK');
      await tx.query('DELETE FROM "User" WHERE id = ANY($1::text[])', [[actor, author]]);
    }
  } finally {
    tx.release();
    await pool.end();
  }
}

void main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});

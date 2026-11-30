import { processGraphBatch } from '@/lib/graph/outbox-worker';
import { reportGraphCliError, withGraphCli } from './lib/graph-cli';

void withGraphCli(async ({ db, driver }) => {
  const source = await db.query<{ name: string }>('SELECT current_database() AS name');
  if (source.rows[0].name !== 'stacklyst_graph_bench') throw new Error('Use the benchmark fixture');
  const drain = async () => {
    const started = performance.now();
    const lag: number[] = [];
    while (true) {
      const batch = await processGraphBatch(db, driver, { batchSize: 250 });
      if (batch.state === 'idle') break;
      if (batch.state !== 'progress' || batch.failed) throw new Error('Unexpected queue state');
      lag.push(...batch.lagMs);
    }
    lag.sort((a, b) => a - b);
    const elapsedMs = performance.now() - started;
    return {
      events: lag.length,
      elapsedMs: Math.round(elapsedMs),
      eventsPerSecond: Number(((lag.length * 1000) / elapsedMs).toFixed(2)),
      lagP50Ms: lag[Math.ceil(lag.length * 0.5) - 1] ?? 0,
      lagP95Ms: lag[Math.ceil(lag.length * 0.95) - 1] ?? 0,
    };
  };

  await db.query(`INSERT INTO "User" (id, username, email)
    SELECT 'g2bench-u' || n, 'g2bench-u' || n, 'g2bench-u' || n || '@example.invalid'
    FROM generate_series(1, 200) n;
    INSERT INTO "Post" (id, author_id, title, body, language)
    SELECT 'g2bench-p' || n, 'g2bench-u' || n, 'Fixture', 'Fixture', 'TS'
    FROM generate_series(1, 200) n;
    INSERT INTO "Answer" (id, post_id, author_id, body)
    SELECT 'g2bench-a' || n, 'g2bench-p' || n, 'g2bench-u' || (n % 200 + 1), 'Fixture'
    FROM generate_series(1, 200) n;
    INSERT INTO "Answer" (id, post_id, author_id, parent_id, body)
    SELECT 'g2bench-n' || n, 'g2bench-p' || n, 'g2bench-u' || ((n+3) % 200 + 1), 'g2bench-a' || n, 'Fixture'
    FROM generate_series(1, 200) n;
    INSERT INTO "Follow" ("followerId","followingId")
    SELECT 'g2bench-u' || n, 'g2bench-u' || ((n + j - 1) % 200 + 1)
    FROM generate_series(1, 200) n CROSS JOIN generate_series(1, 5) j;
    INSERT INTO "PostVote" (id, post_id, user_id, value)
    SELECT 'g2bench-v' || n, 'g2bench-p' || n, 'g2bench-u' || (n % 200 + 1), 1
    FROM generate_series(1, 200) n;
    INSERT INTO "Reaction" (id, post_id, user_id, type)
    SELECT 'g2bench-r' || n, 'g2bench-p' || n, 'g2bench-u' || (n % 200 + 1), 'HEART'
    FROM generate_series(1, 200) n;
    INSERT INTO "LanguageTrail" (id, user_id, language, xp)
    SELECT 'g2bench-t' || n, 'g2bench-u' || n, 'TS', 10 FROM generate_series(1, 200) n;`);
  console.log('initial writes', await drain());

  await db.query(`UPDATE "Post" SET language='GO', audience='followers' WHERE id LIKE 'g2bench-p%';
    UPDATE "LanguageTrail" SET xp=xp+2 WHERE id LIKE 'g2bench-t%';
    UPDATE "Reaction" SET type='FIRE' WHERE id LIKE 'g2bench-r%';
    UPDATE "PostVote" SET value=-1 WHERE id LIKE 'g2bench-v%';
    INSERT INTO user_blocks ("blockerId","blockedId")
    SELECT 'g2bench-u' || (n % 200 + 1), 'g2bench-u' || n
    FROM generate_series(1, 200, 3) n;
    DELETE FROM "Follow" f USING user_blocks b
    WHERE b."blockerId" LIKE 'g2bench-u%'
      AND (f."followerId",f."followingId") IN ((b."blockedId",b."blockerId"),(b."blockerId",b."blockedId"));
    DELETE FROM "User" WHERE id IN (SELECT 'g2bench-u' || n FROM generate_series(1, 200, 8) n);
    DELETE FROM "Post" WHERE id IN (SELECT 'g2bench-p' || n FROM generate_series(2, 200, 8) n);`);
  console.log('mixed writes', await drain());
}).catch(reportGraphCliError);

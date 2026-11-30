// @vitest-environment node
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import type { Driver } from 'neo4j-driver';
import type { Pool, PoolClient } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { backfillGraph } from './backfill';
import { createGraphDriver } from './client';
import { createGraphDatabase } from './database';
import { processGraphBatch, purgeGraphOutbox, runGraphWorker } from './outbox-worker';
import { verifyGraph } from './verify';
import { graphFollowQuery, readGraphFollowCandidates } from './follow-candidates';
import { getFollowRecommendations } from '@/services/follow-recommendation.service';
import { getFollowRecommendationsWithGraph } from '@/services/graph-follow-recommendation.service';

const pgUrl = process.env.GRAPH_TEST_DATABASE_URL;
const bolt = process.env.GRAPH_TEST_NEO4J_URI;
const password = process.env.GRAPH_TEST_NEO4J_PASSWORD;
let db: Pool;
let driver: Driver;

async function seed(tx: Pool | PoolClient) {
  await tx.query(`INSERT INTO "User"(id,username,email)
    SELECT id,id,id || '@example.invalid'
    FROM unnest(ARRAY['g2-a','g2-b','g2-c','g2-d']) AS id;
    INSERT INTO "Post"(id,author_id,title,body,language)
    VALUES ('g2-p','g2-a','private fixture title','private fixture body','TS');
    INSERT INTO "Answer"(id,author_id,post_id,parent_id,body)
    VALUES ('g2-root','g2-b','g2-p',NULL,'private root'),
           ('g2-child','g2-c','g2-p','g2-root','private reply');`);
}

type Event = { id: string; entity: string; op: string; key: Record<string, string> };

async function events(tx: Pool | PoolClient) {
  return (
    await tx.query<Event>(
      'SELECT id::text, entity, op, key FROM graph_outbox ORDER BY graph_outbox.id'
    )
  ).rows;
}

async function drain() {
  for (let batch = 0; batch < 30; batch++) {
    const result = await processGraphBatch(db, driver, { batchSize: 17 });
    if (result.state === 'idle') return;
    expect(result.state).toBe('progress');
    expect(result.failed).toBe(0);
  }
  throw new Error('Queue did not drain');
}

async function graphCount(query: string) {
  const session = driver.session();
  try {
    return (await session.run(query)).records[0].get('total') as number;
  } finally {
    await session.close();
  }
}

describe.skipIf(!pgUrl || !bolt || !password)('Docker PostgreSQL → Neo4j projection', () => {
  beforeAll(async () => {
    const pg = new URL(pgUrl!);
    expect(pg.protocol).toBe('postgresql:');
    expect(pg.hostname).toBe('127.0.0.1');
    expect(pg.pathname).toBe('/stacklyst_graph_integration');
    expect(new URL(bolt!).hostname).toBe('127.0.0.1');
    db = createGraphDatabase(pgUrl!);
    driver = createGraphDriver({ uri: bolt!, username: 'neo4j', password: password! });
    expect((await db.query('SELECT count(*)::int AS total FROM "User"')).rows[0].total).toBe(0);
    expect(
      await graphCount('MATCH (n) WHERE n:User OR n:Post OR n:Answer RETURN count(*) AS total')
    ).toBe(0);
  });

  afterAll(async () => {
    try {
      if (db && driver) {
        await db.query('DELETE FROM "User" WHERE id LIKE \'g2-%\'');
        await drain();
      }
    } finally {
      await Promise.allSettled([db?.end(), driver?.close()]);
    }
  });

  it('captures projected inserts, changes and cascade deletes inside the source transaction', async () => {
    const tx = await db.connect();
    try {
      await tx.query('BEGIN');
      const firstId = BigInt(
        (await tx.query('SELECT coalesce(max(id),0)::text AS id FROM graph_outbox')).rows[0].id
      );
      const captured = async () => (await events(tx)).filter(({ id }) => BigInt(id) > firstId);
      await seed(tx);
      await tx.query(`INSERT INTO "Follow" ("followerId","followingId") VALUES ('g2-a','g2-b'),('g2-b','g2-a');
        INSERT INTO "PostVote"(id,post_id,user_id,value) VALUES ('g2-pv','g2-p','g2-a',1);
        INSERT INTO "AnswerVote"(id,answer_id,user_id,value) VALUES ('g2-av','g2-child','g2-c',1);
        INSERT INTO "Reaction"(id,post_id,user_id,type) VALUES ('g2-r','g2-p','g2-b','HEART');
        INSERT INTO "LanguageTrail"(id,user_id,language,xp) VALUES ('g2-l','g2-a','TS',4);`);
      const inserted = await captured();
      expect(inserted).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ entity: 'user', op: 'UPSERT', key: { id: 'g2-a' } }),
          expect.objectContaining({ entity: 'post', op: 'UPSERT', key: { id: 'g2-p' } }),
          expect.objectContaining({ entity: 'answer', op: 'UPSERT', key: { id: 'g2-child' } }),
          expect.objectContaining({
            entity: 'follow',
            op: 'UPSERT',
            key: { followerId: 'g2-a', followingId: 'g2-b' },
          }),
          expect.objectContaining({
            entity: 'postVote',
            op: 'UPSERT',
            key: { postId: 'g2-p', userId: 'g2-a' },
          }),
          expect.objectContaining({
            entity: 'answerVote',
            op: 'UPSERT',
            key: { answerId: 'g2-child', userId: 'g2-c' },
          }),
          expect.objectContaining({
            entity: 'reaction',
            op: 'UPSERT',
            key: { postId: 'g2-p', userId: 'g2-b' },
          }),
          expect.objectContaining({
            entity: 'study',
            op: 'UPSERT',
            key: { userId: 'g2-a', code: 'TS' },
          }),
        ])
      );
      await tx.query(`UPDATE "Post" SET body='private replacement' WHERE id='g2-p';
        UPDATE "Answer" SET body='private replacement answer' WHERE id='g2-child';
        UPDATE "User" SET total_xp=7 WHERE id='g2-a';
        UPDATE "LanguageTrail" SET level=5 WHERE id='g2-l';`);
      expect(await captured()).toEqual(inserted);

      await tx.query(`UPDATE "User" SET last_active_at=TIMESTAMP '2026-01-01 08:00:00' WHERE id='g2-a';
        UPDATE "User" SET last_active_at=TIMESTAMP '2026-01-01 08:07:00' WHERE id='g2-a';
        UPDATE "User" SET last_active_at=TIMESTAMP '2026-01-01 08:15:00' WHERE id='g2-a';
        UPDATE "Post" SET audience='followers' WHERE id='g2-p';
        UPDATE "Answer" SET parent_id=NULL WHERE id='g2-child';
        UPDATE "PostVote" SET value=-1 WHERE id='g2-pv';
        UPDATE "AnswerVote" SET value=-1 WHERE id='g2-av';
        UPDATE "Reaction" SET type='FIRE' WHERE id='g2-r';
        UPDATE "LanguageTrail" SET xp=0 WHERE id='g2-l';`);
      const changed = (await captured()).slice(inserted.length);
      expect(changed.map(({ entity, op }) => [entity, op])).toEqual([
        ['user', 'UPSERT'],
        ['user', 'UPSERT'],
        ['post', 'UPSERT'],
        ['answer', 'UPSERT'],
        ['postVote', 'DELETE'],
        ['answerVote', 'DELETE'],
        ['reaction', 'UPSERT'],
        ['study', 'DELETE'],
      ]);

      await tx.query(`INSERT INTO user_blocks ("blockerId","blockedId") VALUES ('g2-a','g2-b');
        DELETE FROM "Follow" WHERE ("followerId","followingId") IN (('g2-a','g2-b'),('g2-b','g2-a'));
        INSERT INTO "Follow" ("followerId","followingId") VALUES ('g2-a','g2-d');
        UPDATE "PostVote" SET value=1 WHERE id='g2-pv';
        UPDATE "AnswerVote" SET value=1 WHERE id='g2-av';
        UPDATE "LanguageTrail" SET xp=3 WHERE id='g2-l';`);
      const beforeCascade = await captured();
      expect(beforeCascade.slice(inserted.length + changed.length)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            entity: 'block',
            op: 'UPSERT',
            key: { blockerId: 'g2-a', blockedId: 'g2-b' },
          }),
          expect.objectContaining({
            entity: 'follow',
            op: 'DELETE',
            key: { followerId: 'g2-a', followingId: 'g2-b' },
          }),
          expect.objectContaining({
            entity: 'follow',
            op: 'DELETE',
            key: { followerId: 'g2-b', followingId: 'g2-a' },
          }),
        ])
      );
      await tx.query('DELETE FROM "User" WHERE id=$1', ['g2-a']);
      const cascade = (await captured()).slice(beforeCascade.length);
      expect(cascade.every(({ op }) => op === 'DELETE')).toBe(true);
      expect(cascade.map(({ entity }) => entity).sort()).toEqual([
        'answer',
        'answer',
        'answerVote',
        'block',
        'follow',
        'post',
        'postVote',
        'reaction',
        'study',
        'user',
      ]);
      expect(JSON.stringify(await captured())).not.toMatch(
        /private|@example|body|audience|title|email|lastActiveAt/
      );
    } finally {
      await tx.query('ROLLBACK');
      tx.release();
    }
    expect((await db.query('SELECT count(*)::int AS total FROM "User"')).rows[0].total).toBe(0);
  });

  it('keeps the queue behind RLS and lets REST-role writes capture changes', async () => {
    const tx = await db.connect();
    try {
      await tx.query('BEGIN');
      const before = (await events(tx)).length;
      await seed(tx);
      const acl = await tx.query(`SELECT c.relrowsecurity,
        has_table_privilege('anon', c.oid, 'SELECT') AS anon,
        has_table_privilege('authenticated', c.oid, 'SELECT') AS authenticated,
        has_table_privilege('service_role', c.oid, 'SELECT') AS service
        FROM pg_class c WHERE c.oid = 'public.graph_outbox'::regclass`);
      expect(acl.rows[0]).toEqual({
        relrowsecurity: true,
        anon: false,
        authenticated: false,
        service: false,
      });
      expect(
        (await tx.query("SELECT 1 FROM pg_policies WHERE tablename='graph_outbox'")).rowCount
      ).toBe(0);
      await tx.query(`GRANT USAGE ON SCHEMA public TO service_role;
        GRANT SELECT ON "User" TO service_role;
        GRANT UPDATE(last_active_at) ON "User" TO service_role;
        SET LOCAL ROLE service_role;
        UPDATE "User" SET last_active_at=now() WHERE id='g2-a';
        RESET ROLE;`);
      expect(
        (await events(tx))
          .slice(before)
          .filter((row) => row.entity === 'user' && row.key.id === 'g2-a')
      ).toHaveLength(2);
    } finally {
      await tx.query('ROLLBACK');
      tx.release();
    }
  });

  it('reconciles repeat claims, out-of-order deletes, parallel workers and reverse blocks', async () => {
    await seed(db);
    await db.query(`INSERT INTO "Follow" ("followerId","followingId") VALUES ('g2-b','g2-a')`);
    const pending = (await events(db)).findLast(
      (event) =>
        event.entity === 'follow' &&
        event.op === 'UPSERT' &&
        event.key.followerId === 'g2-b' &&
        event.key.followingId === 'g2-a'
    )!;
    const [a, b] = await Promise.all([
      processGraphBatch(db, driver),
      processGraphBatch(db, driver),
    ]);
    expect(a.processed + b.processed).toBe(8);
    const pair =
      "MATCH (:User {id:'g2-b'})-[:FOLLOWS]->(:User {id:'g2-a'}) RETURN count(*) AS total";
    expect(await graphCount(pair)).toBe(1);
    await db.query('UPDATE graph_outbox SET processed_at=NULL WHERE id=$1', [pending.id]);
    expect((await processGraphBatch(db, driver)).processed).toBe(1);
    expect(await graphCount(pair)).toBe(1);

    await db.query(
      `UPDATE graph_outbox SET processed_at=NULL, available_at=now()+interval '1 day' WHERE id=$1`,
      [pending.id]
    );
    await db.query(`DELETE FROM "Follow" WHERE "followerId"='g2-b' AND "followingId"='g2-a'`);
    expect((await processGraphBatch(db, driver)).processed).toBe(1);
    await db.query('UPDATE graph_outbox SET available_at=now() WHERE id=$1', [pending.id]);
    expect((await processGraphBatch(db, driver)).processed).toBe(1);
    expect(await graphCount(pair)).toBe(0);

    await db.query(`INSERT INTO "Follow" ("followerId","followingId") VALUES ('g2-b','g2-a');
      INSERT INTO user_blocks ("blockerId","blockedId") VALUES ('g2-a','g2-b');`);
    await drain();
    expect(await graphCount(pair)).toBe(0);
    expect(await graphCount('MATCH ()-[:BLOCKS]->() RETURN count(*) AS total')).toBe(1);
    await db.query(`DELETE FROM user_blocks WHERE "blockerId"='g2-a' AND "blockedId"='g2-b'`);
    const report = await runGraphWorker(db, driver);
    expect(report).toMatchObject({ state: 'idle', processed: 1, deadLetters: 0, failed: 0 });
    expect(report.lagP50Ms).toBeGreaterThanOrEqual(0);
    expect(report.lagP95Ms).toBe(report.lagP50Ms);
    expect(await runGraphWorker(db, driver)).toMatchObject({
      processed: 0,
      lagP50Ms: null,
      lagP95Ms: null,
    });
    expect(await graphCount(pair)).toBe(1);
  });

  it('backs off during outage and isolates dead letters without dropping healthy work', async () => {
    await db.query(`INSERT INTO graph_outbox(entity,op,key) VALUES ('unknown','UPSERT','{}');
      UPDATE "Post" SET audience='followers' WHERE id='g2-p';`);
    const poison = (await events(db)).find(({ entity }) => entity === 'unknown')!;
    const unavailableDriver = createGraphDriver({
      uri: 'bolt://127.0.0.1:1',
      username: 'neo4j',
      password: 'local',
    });
    try {
      const unavailable = await processGraphBatch(db, unavailableDriver);
      expect(unavailable.state).toBe('unavailable');
      expect(
        await graphCount("MATCH (p:Post {audience:'everyone'}) RETURN count(p) AS total")
      ).toBe(1);
    } finally {
      await unavailableDriver.close();
    }
    const healthy = await db.query(`SELECT attempts, available_at > created_at AS delayed
      FROM graph_outbox WHERE processed_at IS NULL AND entity='post'`);
    expect(healthy.rows[0]).toEqual({ attempts: 0, delayed: true });
    for (let index = 0; index < 4; index++) {
      await db.query('UPDATE graph_outbox SET available_at=now() WHERE processed_at IS NULL');
      await processGraphBatch(db, driver);
    }
    const failed = (
      await db.query(
        `SELECT attempts, last_error, dead_letter_at IS NOT NULL AS dead
      FROM graph_outbox WHERE id=$1`,
        [poison.id]
      )
    ).rows[0];
    expect(failed).toEqual({ attempts: 5, last_error: 'PROJECTION_APPLY_FAILED', dead: true });
    expect(await graphCount("MATCH (p:Post {audience:'followers'}) RETURN count(p) AS total")).toBe(
      1
    );
    await db.query('DELETE FROM graph_outbox WHERE id=$1', [poison.id]);
    const past = await db.query(
      "UPDATE graph_outbox SET processed_at=now()-interval '8 days' WHERE processed_at IS NOT NULL"
    );
    expect(await purgeGraphOutbox(db)).toBe(past.rowCount);
  });

  it('resumes backfill with a durable watermark and converges after concurrent edits and cascades', async () => {
    const interrupted = new AbortController();
    let concurrentWrite: Promise<unknown> | undefined;
    const partial = await backfillGraph(db, driver, {
      batchSize: 2,
      signal: interrupted.signal,
      onProgress(report) {
        if (report.step !== 'user') return;
        concurrentWrite = db.query(`UPDATE "Post" SET language='GO' WHERE id='g2-p';
          INSERT INTO "PostVote"(id,post_id,user_id,value) VALUES ('g2-v2','g2-p','g2-c',1);
          DELETE FROM "User" WHERE id='g2-b';
          INSERT INTO "Follow" ("followerId","followingId") VALUES ('g2-a','g2-d');
          INSERT INTO user_blocks ("blockerId","blockedId") VALUES ('g2-d','g2-a');`);
        interrupted.abort();
      },
    });
    expect(partial).toBeNull();
    await concurrentWrite;
    expect((await processGraphBatch(db, driver)).state).toBe('backfill');
    const checkpoint = (await db.query('SELECT watermark::text FROM graph_backfill')).rows[0]
      .watermark;
    let replayWrite: Promise<unknown> | undefined;
    const resumed = await backfillGraph(db, driver, {
      batchSize: 2,
      onProgress(event) {
        if (!replayWrite && event.step === 'post nodes') {
          // Cross the scan while the worker is still paused by the durable checkpoint.
          replayWrite = db.query("UPDATE \"Post\" SET audience='everyone' WHERE id='g2-p'");
        }
      },
    });
    expect(replayWrite).toBeDefined();
    await replayWrite;
    expect(resumed?.watermark).toBe(checkpoint);
    await drain();
    expect(await graphCount('MATCH (n:Answer) RETURN count(n) AS total')).toBe(0);
    expect((await verifyGraph(db, driver)).ok).toBe(true);

    // A second full run writes the same domain graph.
    await backfillGraph(db, driver, { batchSize: 3 });
    await drain();
    expect((await verifyGraph(db, driver)).ok).toBe(true);

    await db.query('DELETE FROM "User" WHERE id=\'g2-a\'');
    await drain();
    const afterCascade = await verifyGraph(db, driver);
    expect(afterCascade.ok).toBe(true);
    expect(afterCascade.orphanNodes).toBe(0);
  });

  it('reports orphaned Neo4j identities as divergence', async () => {
    const session = driver.session();
    try {
      await session.run("CREATE (:User {id:'g2-deliberate-orphan'})");
      const result = await verifyGraph(db, driver);
      expect(result.ok).toBe(false);
      expect(result.orphanNodes).toBe(1);
    } finally {
      await session.run("MATCH (n:User {id:'g2-deliberate-orphan'}) DETACH DELETE n");
      await session.close();
    }
  });

  it('matches PostgreSQL while excluding both directions of blocks, even on graph intermediaries', async () => {
    await db.query(`
      INSERT INTO "User" (id, username, email)
      SELECT 'g2-read-' || name, 'g2-read-' || name, name || '@example.invalid'
      FROM unnest(ARRAY['viewer','friend','mutual','hidden','private','out','in','ghost']) AS name;
      INSERT INTO "Follow" ("followerId", "followingId") VALUES
        ('g2-read-viewer','g2-read-friend'),
        ('g2-read-friend','g2-read-mutual'),
        ('g2-read-friend','g2-read-out'), ('g2-read-friend','g2-read-in'),
        ('g2-read-in','g2-read-ghost'), ('g2-read-out','g2-read-ghost');
      INSERT INTO user_blocks ("blockerId", "blockedId") VALUES
        ('g2-read-viewer','g2-read-out'), ('g2-read-in','g2-read-viewer');
      INSERT INTO "LanguageTrail"(id,user_id,language,xp) VALUES
        ('g2-read-study','g2-read-viewer','TS',4);
      INSERT INTO "Post" (id, author_id, title, body, audience, language) VALUES
        ('g2-read-public','g2-read-mutual','title','body','everyone','JAVA'),
        ('g2-read-restricted','g2-read-private','title','body','followers','RUST'),
        ('g2-read-followed-only','g2-read-friend','title','body','followers','PYTHON'),
        ('g2-read-out-post','g2-read-out','title','body','everyone','CPP'),
        ('g2-read-in-post','g2-read-in','title','body','everyone','GO');
      INSERT INTO "PostVote"(id,post_id,user_id,value) VALUES
        ('g2-read-public-vote','g2-read-public','g2-read-viewer',1),
        ('g2-read-private-vote','g2-read-restricted','g2-read-viewer',1),
        ('g2-read-followed-vote','g2-read-followed-only','g2-read-viewer',1),
        ('g2-read-out-vote','g2-read-out-post','g2-read-viewer',1),
        ('g2-read-in-vote','g2-read-in-post','g2-read-viewer',1);
      INSERT INTO "Reaction"(id,post_id,user_id,type) VALUES
        ('g2-read-react','g2-read-public','g2-read-viewer','HEART');
      INSERT INTO "Answer"(id,author_id,post_id,parent_id,body)
      VALUES ('g2-read-parent','g2-read-mutual','g2-read-public',NULL,'body'),
             ('g2-read-nested','g2-read-viewer','g2-read-public','g2-read-parent','body');
    `);
    await drain();

    const client = new PrismaClient({ adapter: new PrismaPg(db) });
    const viewerId = 'g2-read-viewer';
    const exclude = ['g2-read-hidden'];
    const {
      rows: [revision],
    } = await db.query(
      'SELECT applied_revision::text AS revision FROM graph_backfill WHERE id = 1'
    );
    const session = driver.session();
    // Deliberate synthetic projection drift checks the query's own two-way block guards.
    await session.run(
      `MATCH (viewer:User {id:$viewerId}), (blocked:User)
      WHERE blocked.id IN $blocked
      MERGE (viewer)-[:FOLLOWS {createdAt:1}]->(blocked)`,
      { viewerId, blocked: ['g2-read-in', 'g2-read-out'] }
    );
    try {
      const args = {
        viewerId,
        exclude,
        revision: revision.revision,
        recentSince: Date.now() - 90 * 86400000,
      };
      const { cypher, params } = graphFollowQuery(args);
      await session.run(cypher, params, { timeout: 8000 });
      const candidates = await readGraphFollowCandidates(driver, args);
      expect(candidates).toMatchObject({
        studies: ['TS'],
        network: [{ id: 'g2-read-mutual', count: 1 }],
      });
      expect(candidates?.interactions).toHaveLength(2);
      expect(candidates?.interactions).toEqual(
        expect.arrayContaining([
          { author_id: 'g2-read-mutual', language: 'JAVA' },
          { author_id: 'g2-read-friend', language: 'PYTHON' },
        ])
      );
      expect(candidates?.related).not.toContain('g2-read-private');

      // Unused sequence values (including jumps after recovery) do not change the published revision.
      await db.query("SELECT nextval('public.graph_projection_revision_seq')");
      const postgres = await getFollowRecommendations(viewerId, 10, client, { exclude });
      const experiment = await getFollowRecommendationsWithGraph(viewerId, 10, {
        driver,
        db: client,
        exclude,
      });
      expect(experiment).toEqual({ source: 'graph', recommendations: postgres });
      for (const id of [
        'g2-read-out',
        'g2-read-in',
        'g2-read-hidden',
        'g2-read-friend',
        viewerId,
      ]) {
        expect(experiment.recommendations?.map((item) => item.id)).not.toContain(id);
      }

      await db.query('INSERT INTO user_blocks ("blockerId", "blockedId") VALUES ($1, $2)', [
        'g2-read-mutual',
        viewerId,
      ]);
      const fresh = await getFollowRecommendationsWithGraph(viewerId, 10, {
        driver,
        db: client,
        exclude,
      });
      expect(fresh).toMatchObject({ source: 'postgres', reason: 'stale' });
      expect(fresh.recommendations?.map((item) => item.id)).not.toContain('g2-read-mutual');
    } finally {
      await session.run(
        `MATCH (viewer:User {id:$viewerId})-[r:FOLLOWS]->(blocked:User)
        WHERE blocked.id IN $blocked DELETE r`,
        { viewerId, blocked: ['g2-read-in', 'g2-read-out'] }
      );
      await session.close();
      await client.$disconnect();
    }
  }, 20_000);
});

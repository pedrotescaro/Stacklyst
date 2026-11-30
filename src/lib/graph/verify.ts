import type { Driver } from 'neo4j-driver';
import type { Pool } from 'pg';
import {
  entities,
  keyFromRow,
  keyId,
  sourceRows,
  sources,
  type Entity,
  type GraphRow,
} from './source';

const read: Record<Entity, string> = {
  user: `MATCH (n:User)
    RETURN n.id AS id, n.createdAt AS createdAt, n.lastActiveAt AS lastActiveAt`,
  language: 'MATCH (n:Language) RETURN n.code AS code',
  post: `MATCH (n:Post)
    OPTIONAL MATCH (author:User)-[:AUTHORED]->(n)
    OPTIONAL MATCH (n)-[:IN_LANGUAGE]->(lang:Language)
    RETURN n.id AS id, n.createdAt AS createdAt, n.audience AS audience,
      author.id AS authorId, lang.code AS code`,
  answer: `MATCH (n:Answer)
    OPTIONAL MATCH (author:User)-[:AUTHORED]->(n)
    OPTIONAL MATCH (n)-[:REPLIES_TO]->(parent)
    OPTIONAL MATCH (n)-[:ON_POST]->(root:Post)
    RETURN n.id AS id, author.id AS authorId,
      CASE WHEN parent:Answer THEN parent.id END AS parentId,
      CASE
        WHEN parent:Answer THEN root.id
        WHEN parent:Post AND root IS NULL THEN parent.id
      END AS postId`,
  follow: `MATCH (a:User)-[r:FOLLOWS]->(b:User)
    RETURN a.id AS followerId, b.id AS followingId, r.createdAt AS createdAt`,
  block: `MATCH (a:User)-[:BLOCKS]->(b:User)
    RETURN a.id AS blockerId, b.id AS blockedId`,
  postVote: `MATCH (u:User)-[:UPVOTED]->(p:Post)
    RETURN p.id AS postId, u.id AS userId`,
  answerVote: `MATCH (u:User)-[:UPVOTED]->(a:Answer)
    RETURN a.id AS answerId, u.id AS userId`,
  reaction: `MATCH (u:User)-[r:REACTED]->(p:Post)
    RETURN p.id AS postId, u.id AS userId, r.type AS type`,
  study: `MATCH (u:User)-[r:STUDIES]->(l:Language)
    RETURN u.id AS userId, l.code AS code, r.xp AS xp`,
};
const nodeLabels = new Set<Entity>(['user', 'post', 'answer', 'language']);
const relationLabels = [
  'FOLLOWS',
  'BLOCKS',
  'AUTHORED',
  'REPLIES_TO',
  'ON_POST',
  'UPVOTED',
  'REACTED',
  'IN_LANGUAGE',
  'STUDIES',
];

async function queueState(db: Pool) {
  const {
    rows: [state],
  } = await db.query<{ pending: number; dead: number; revision: string }>(
    `SELECT count(*) FILTER (WHERE processed_at IS NULL AND dead_letter_at IS NULL)::int AS pending,
            count(*) FILTER (WHERE dead_letter_at IS NOT NULL)::int AS dead,
            coalesce(max(id), 0)::text AS revision
     FROM public.graph_outbox`
  );
  return state;
}

function sameProjectedFields(expected: GraphRow, actual: GraphRow) {
  return Object.entries(expected).every(([field, value]) => {
    const observed = actual[field];
    if (field === 'lastActiveAt' && typeof value === 'number' && typeof observed === 'number') {
      // Activity is queued on UTC 15-minute bucket transitions.
      return Math.floor(value / 900_000) === Math.floor(observed / 900_000);
    }
    return value === observed;
  });
}

function membershipSamples() {
  return new Map(
    ['u1', 'u2', 'u3'].map((id) => [
      id,
      {
        follows: new Set<string>(),
        blocks: new Set<string>(),
        studies: new Set<string>(),
      },
    ])
  );
}

type Samples = ReturnType<typeof membershipSamples>;

function countMembership(samples: Samples, entity: Entity, row: GraphRow) {
  if (entity === 'follow')
    samples.get(String(row.followerId))?.follows.add(String(row.followingId));
  if (entity === 'block') {
    samples.get(String(row.blockerId))?.blocks.add('out:' + row.blockedId);
    samples.get(String(row.blockedId))?.blocks.add('in:' + row.blockerId);
  }
  if (entity === 'study') samples.get(String(row.userId))?.studies.add(String(row.code));
}

export async function verifyGraph(db: Pool, driver: Driver) {
  const start = await queueState(db);
  const session = driver.session({ defaultAccessMode: 'READ' });
  try {
    const counts: { label: string; postgres: number; neo4j: number }[] = [];
    const expectedByEntity = new Map<Entity, number>();
    const graphSample = membershipSamples();
    const postgresSample = membershipSamples();
    const discrepancies: Partial<
      Record<Entity, { unmatched: number; fields: number; count: number }>
    > = {};
    let orphanNodes = 0;

    for (const entity of entities) {
      const source: { from: string; filter?: string } = sources[entity];
      const {
        rows: [{ total }],
      } = await db.query<{ total: number }>(
        `SELECT count(*)::int AS total FROM ${source.from} WHERE ${source.filter ?? 'true'}`
      );
      expectedByEntity.set(entity, total);
      let size = 0;
      let unmatched = 0;
      let fields = 0;
      let previousKey: string | undefined;
      let batch: GraphRow[] = [];
      const compare = async () => {
        const keys = new Map(batch.map((row) => [keyId(entity, row), keyFromRow(entity, row)]));
        const expected = new Map(
          (await sourceRows(db, entity, [...keys.values()])).map((row) => [keyId(entity, row), row])
        );
        for (const row of batch) {
          const sourceRow = expected.get(keyId(entity, row));
          if (nodeLabels.has(entity) && !sourceRow) orphanNodes++;
          if (!sourceRow) unmatched++;
          else if (!sameProjectedFields(sourceRow, row)) fields++;
          countMembership(graphSample, entity, row);
        }
        batch = [];
      };
      const order = sources[entity].keys.map(([alias]) => alias).join(', ');
      for await (const record of session.run(read[entity] + ' ORDER BY ' + order)) {
        const row = record.toObject() as GraphRow;
        size++;
        try {
          const currentKey = keyId(entity, row);
          if (currentKey === previousKey) unmatched++;
          previousKey = currentKey;
          batch.push(row);
        } catch {
          unmatched++;
          if (nodeLabels.has(entity)) orphanNodes++;
        }
        if (batch.length >= 1000) await compare();
      }
      if (batch.length) await compare();
      if (unmatched || fields || size !== total) {
        discrepancies[entity] = { unmatched, fields, count: size - total };
      }
      if (nodeLabels.has(entity)) {
        counts.push({
          label: entity[0].toUpperCase() + entity.slice(1),
          postgres: total,
          neo4j: size,
        });
      }
    }

    const {
      rows: [extras],
    } = await db.query<{ nested: number; language: number }>(`SELECT
      (SELECT count(*)::int FROM public."Answer" WHERE parent_id IS NOT NULL) AS nested,
      (SELECT count(*)::int FROM public."Post" WHERE language IS NOT NULL) AS language`);
    const count = (entity: Entity) => expectedByEntity.get(entity) ?? 0;
    const expectedCounts = [
      count('follow'),
      count('block'),
      count('post') + count('answer'),
      count('answer'),
      extras.nested,
      count('postVote') + count('answerVote'),
      count('reaction'),
      extras.language,
      count('study'),
    ];
    const actualCounts = await session.run(
      'MATCH ()-[r]->() WHERE type(r) IN $labels RETURN type(r) AS label, count(*) AS total',
      { labels: relationLabels }
    );
    const actualByLabel = new Map(
      actualCounts.records.map((record) => [record.get('label'), record.get('total')])
    );
    for (const [index, label] of relationLabels.entries()) {
      counts.push({ label, postgres: expectedCounts[index], neo4j: actualByLabel.get(label) ?? 0 });
    }

    for (const entity of ['follow', 'block', 'study'] as const) {
      const source = sources[entity];
      const select = source.keys.map(([alias, column]) => `src."${column}"::text AS "${alias}"`);
      const filter = 'filter' in source ? source.filter : 'true';
      const userKey =
        entity === 'follow' ? '"followerId"' : entity === 'study' ? 'user_id' : '"blockerId"';
      const incoming = entity === 'block' ? ' OR src."blockedId" = ANY($1::text[])' : '';
      const rows = await db.query<GraphRow>(
        `SELECT ${select.join(', ')} FROM ${source.from}
         WHERE (${filter}) AND (src.${userKey} = ANY($1::text[])${incoming})`,
        [[...postgresSample.keys()]]
      );
      for (const row of rows.rows) countMembership(postgresSample, entity, row);
    }

    const samples = [...postgresSample].map(([viewer, expected]) => {
      const actual = graphSample.get(viewer)!;
      return {
        viewer,
        follows: expected.follows.size,
        blocks: expected.blocks.size,
        languages: expected.studies.size,
        equal: (['follows', 'blocks', 'studies'] as const).every(
          (field) =>
            expected[field].size === actual[field].size &&
            [...expected[field]].every((value) => actual[field].has(value))
        ),
      };
    });
    const end = await queueState(db);
    return {
      counts,
      samples,
      orphanNodes,
      discrepancies,
      pending: end.pending,
      deadLetters: end.dead,
      changedDuringVerification: start.revision !== end.revision || start.pending !== end.pending,
      ok:
        Object.keys(discrepancies).length === 0 &&
        counts.every((row) => row.postgres === row.neo4j) &&
        samples.every((sample) => sample.equal) &&
        start.revision === end.revision &&
        !start.pending &&
        !end.pending &&
        !end.dead,
    };
  } finally {
    await session.close();
  }
}

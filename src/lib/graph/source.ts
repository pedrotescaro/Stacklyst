import type { Pool, PoolClient } from 'pg';

export type GraphRow = Record<string, string | number | null>;
export type GraphKey = Record<string, string>;
type SqlConnection = Pool | PoolClient;
type KeyColumn = [alias: string, column: string, type?: string];
type Source = {
  from: string;
  keys: KeyColumn[];
  properties?: string;
  filter?: string;
};

const milliseconds = (column: string) =>
  `(extract(epoch FROM src."${column}") * 1000)::double precision`;

export const sources = {
  user: {
    from: 'public."User" src',
    keys: [['id', 'id']],
    properties: `${milliseconds('created_at')} AS "createdAt", ${milliseconds('last_active_at')} AS "lastActiveAt"`,
  },
  language: {
    from: 'unnest(enum_range(NULL::public."Language")) AS src(code)',
    keys: [['code', 'code', 'public."Language"']],
  },
  post: {
    from: 'public."Post" src',
    keys: [['id', 'id']],
    properties: `src.author_id AS "authorId", src.audience, src.language::text AS code,
      ${milliseconds('created_at')} AS "createdAt"`,
  },
  answer: {
    from: 'public."Answer" src',
    keys: [['id', 'id']],
    properties: 'src.author_id AS "authorId", src.post_id AS "postId", src.parent_id AS "parentId"',
  },
  follow: {
    from: 'public."Follow" src',
    keys: [
      ['followerId', 'followerId'],
      ['followingId', 'followingId'],
    ],
    properties: `${milliseconds('createdAt')} AS "createdAt"`,
    filter: `NOT EXISTS (
      SELECT 1 FROM public.user_blocks b
      WHERE (b."blockerId", b."blockedId") IN
        ((src."followerId", src."followingId"), (src."followingId", src."followerId"))
    )`,
  },
  block: {
    from: 'public.user_blocks src',
    keys: [
      ['blockerId', 'blockerId'],
      ['blockedId', 'blockedId'],
    ],
  },
  postVote: {
    from: 'public."PostVote" src',
    keys: [
      ['postId', 'post_id'],
      ['userId', 'user_id'],
    ],
    filter: 'src.value = 1',
  },
  answerVote: {
    from: 'public."AnswerVote" src',
    keys: [
      ['answerId', 'answer_id'],
      ['userId', 'user_id'],
    ],
    filter: 'src.value = 1',
  },
  reaction: {
    from: 'public."Reaction" src',
    keys: [
      ['postId', 'post_id'],
      ['userId', 'user_id'],
    ],
    properties: 'src.type',
  },
  study: {
    from: 'public."LanguageTrail" src',
    keys: [
      ['userId', 'user_id'],
      ['code', 'language', 'public."Language"'],
    ],
    properties: 'src.xp',
    filter: '(src.xp > 0 OR src.last_activity_at IS NOT NULL)',
  },
} satisfies Record<string, Source>;

export type Entity = keyof typeof sources;
export const entities = Object.keys(sources) as Entity[];

export function isEntity(value: string): value is Entity {
  return Object.hasOwn(sources, value);
}

export function keyFromRow(entity: Entity, row: GraphRow): GraphKey {
  const keys = sources[entity].keys;
  return Object.fromEntries(
    keys.map(([alias]) => {
      const value = row[alias];
      if (typeof value !== 'string' || !value) throw new Error('Invalid projection key');
      return [alias, value];
    })
  );
}

export function keyId(entity: Entity, row: GraphRow): string {
  return JSON.stringify(Object.values(keyFromRow(entity, row)));
}

function columns(source: Source) {
  return [
    ...source.keys.map(([alias, column]) => `src."${column}"::text AS "${alias}"`),
    source.properties,
  ]
    .filter(Boolean)
    .join(', ');
}

export async function sourceRows(db: SqlConnection, entity: Entity, keys: GraphKey[]) {
  if (keys.length === 0) return [];
  const source: Source = sources[entity];
  const definition = source.keys
    .map(([alias, , type]) => `"${alias}" ${type ?? 'text'}`)
    .join(', ');
  const match = source.keys
    .map(([alias, column]) => `src."${column}" = requested."${alias}"`)
    .join(' AND ');
  return (
    await db.query<GraphRow>(
      `SELECT ${columns(source)} FROM ${source.from}
      JOIN jsonb_to_recordset($1::jsonb) AS requested(${definition}) ON ${match}
      WHERE ${source.filter ?? 'true'}`,
      [JSON.stringify(keys)]
    )
  ).rows;
}

export async function sourcePage(
  db: SqlConnection,
  entity: Entity,
  after: GraphKey | null,
  limit: number
) {
  const source: Source = sources[entity];
  const order = source.keys.map(([, column]) => `src."${column}"`).join(', ');
  const slots = source.keys
    .map(([, , type], index) => `$${index + 1}::${type ?? 'text'}`)
    .join(', ');
  const values = after ? source.keys.map(([alias]) => after[alias]) : [];
  return (
    await db.query<GraphRow>(
      `SELECT ${columns(source)} FROM ${source.from}
      WHERE (${source.filter ?? 'true'}) ${after ? `AND (${order}) > (${slots})` : ''}
      ORDER BY ${order} LIMIT $${values.length + 1}`,
      [...values, limit]
    )
  ).rows;
}

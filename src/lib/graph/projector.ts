import type { Driver, ManagedTransaction } from 'neo4j-driver';
import type { Entity, GraphKey, GraphRow } from './source';

export type ProjectionChange = {
  entity: Entity;
  upserts: GraphRow[];
  deletes?: GraphKey[];
  nodesOnly?: boolean;
};

const nodeWrites: Partial<Record<Entity, string>> = {
  user: `UNWIND $rows AS row
    MERGE (n:User {id: row.id})
    SET n.createdAt = toInteger(row.createdAt), n.lastActiveAt = toInteger(row.lastActiveAt)`,
  language: 'UNWIND $rows AS row MERGE (:Language {code: row.code})',
  post: `UNWIND $rows AS row
    MERGE (n:Post {id: row.id})
    SET n.createdAt = toInteger(row.createdAt), n.audience = row.audience`,
  answer: 'UNWIND $rows AS row MERGE (:Answer {id: row.id})',
};

const nodeLabels: Partial<Record<Entity, string>> = {
  user: 'User',
  post: 'Post',
  answer: 'Answer',
};

const postRelations = `UNWIND $rows AS row
  MATCH (p:Post {id: row.id})
  OPTIONAL MATCH (oldAuthor:User)-[old:AUTHORED]->(p)
  WHERE oldAuthor.id <> row.authorId
  DELETE old
  WITH DISTINCT row, p
  OPTIONAL MATCH (p)-[outdated:IN_LANGUAGE]->(oldLanguage)
  WHERE row.code IS NULL OR oldLanguage.code <> row.code
  DELETE outdated
  WITH DISTINCT row, p
  MATCH (author:User {id: row.authorId})
  MERGE (author)-[:AUTHORED]->(p)
  FOREACH (_ IN CASE WHEN row.code IS NULL THEN [] ELSE [1] END |
    MERGE (language:Language {code: row.code})
    MERGE (p)-[:IN_LANGUAGE]->(language))`;

const answerRelations = `UNWIND $rows AS row
  MATCH (a:Answer {id: row.id})
  OPTIONAL MATCH (oldAuthor:User)-[old:AUTHORED]->(a)
  WHERE oldAuthor.id <> row.authorId
  DELETE old
  WITH DISTINCT row, a
  OPTIONAL MATCH (a)-[outdated:REPLIES_TO]->(previous)
  WHERE (row.parentId IS NULL AND (NOT previous:Post OR previous.id <> row.postId))
     OR (row.parentId IS NOT NULL AND (NOT previous:Answer OR previous.id <> row.parentId))
  DELETE outdated
  WITH DISTINCT row, a
  OPTIONAL MATCH (a)-[oldRoot:ON_POST]->(root)
  WHERE row.parentId IS NULL OR root.id <> row.postId
  DELETE oldRoot
  WITH DISTINCT row, a
  MATCH (u:User {id: row.authorId}), (p:Post {id: row.postId})
  MERGE (u)-[:AUTHORED]->(a)
  WITH row, a, p
  OPTIONAL MATCH (parent:Answer {id: row.parentId})
  FOREACH (_ IN CASE WHEN row.parentId IS NULL THEN [1] ELSE [] END |
    MERGE (a)-[:REPLIES_TO]->(p))
  FOREACH (_ IN CASE WHEN row.parentId IS NOT NULL THEN [1] ELSE [] END |
    MERGE (a)-[:ON_POST]->(p))
  FOREACH (_ IN CASE WHEN parent IS NOT NULL THEN [1] ELSE [] END |
    MERGE (a)-[:REPLIES_TO]->(parent))`;

type Relationship = { from: string; to: string; type: string; set?: string };

const relationships: Partial<Record<Entity, Relationship>> = {
  follow: {
    from: 'User {id: row.followerId}',
    to: 'User {id: row.followingId}',
    type: 'FOLLOWS',
    set: 'SET r.createdAt = toInteger(row.createdAt)',
  },
  block: { from: 'User {id: row.blockerId}', to: 'User {id: row.blockedId}', type: 'BLOCKS' },
  postVote: { from: 'User {id: row.userId}', to: 'Post {id: row.postId}', type: 'UPVOTED' },
  answerVote: { from: 'User {id: row.userId}', to: 'Answer {id: row.answerId}', type: 'UPVOTED' },
  reaction: {
    from: 'User {id: row.userId}',
    to: 'Post {id: row.postId}',
    type: 'REACTED',
    set: 'SET r.type = row.type',
  },
  study: {
    from: 'User {id: row.userId}',
    to: 'Language {code: row.code}',
    type: 'STUDIES',
    set: 'SET r.xp = toInteger(row.xp)',
  },
};

// Cascade triggers identify exactly which dependent nodes were removed in PostgreSQL.
// Deleting a root by traversing stale authorship could remove a reparented live node.
async function applyChanges(tx: ManagedTransaction, changes: ProjectionChange[]) {
  for (const { entity, upserts } of changes) {
    const statement = nodeWrites[entity];
    if (statement && upserts.length) await tx.run(statement, { rows: upserts });
  }

  const relationshipChanges = [
    ...changes.filter(({ entity }) => entity === 'block'),
    ...changes.filter(({ entity }) => entity !== 'block'),
  ];
  for (const { entity, upserts, deletes = [], nodesOnly } of relationshipChanges) {
    if (nodesOnly) continue;
    if (entity === 'post' && upserts.length) await tx.run(postRelations, { rows: upserts });
    if (entity === 'answer' && upserts.length) await tx.run(answerRelations, { rows: upserts });

    const edge = relationships[entity];
    if (!edge) continue;
    if (upserts.length) {
      const target = entity === 'study' ? `MERGE (b:${edge.to})` : `MATCH (b:${edge.to})`;
      const visibility = entity === 'follow' ? 'WHERE NOT EXISTS { MATCH (a)-[:BLOCKS]-(b) }' : '';
      const cleanup =
        entity === 'block'
          ? 'WITH a, b OPTIONAL MATCH (a)-[obsolete:FOLLOWS]-(b) DELETE obsolete'
          : '';
      await tx.run(
        `UNWIND $rows AS row MATCH (a:${edge.from}) ${target} ${visibility}
         MERGE (a)-[r:${edge.type}]->(b) ${edge.set ?? ''} ${cleanup}`,
        { rows: upserts }
      );
    }
    if (deletes.length) {
      await tx.run(
        `UNWIND $rows AS row MATCH (a:${edge.from})-[r:${edge.type}]->(b:${edge.to}) DELETE r`,
        { rows: deletes }
      );
    }
  }

  for (const { entity, deletes } of changes) {
    const label = nodeLabels[entity];
    if (label && deletes?.length) {
      await tx.run(`UNWIND $rows AS row MATCH (n:${label} {id: row.id}) DETACH DELETE n`, {
        rows: deletes,
      });
    }
  }
}

export async function writeProjection(
  driver: Driver,
  revision: string,
  changes: ProjectionChange[]
) {
  if (!changes.some(({ upserts, deletes }) => upserts.length || deletes?.length)) return;
  const session = driver.session();
  try {
    await session.executeWrite(
      async (tx) => {
        const result = await tx.run(
          `MERGE (f:GraphProjectionFence {id: 'postgres'})
         SET f.lock = coalesce(f.lock, 0) + 1
         WITH f, toInteger($revision) AS revision
         WHERE f.revision IS NULL OR f.revision < revision
         SET f.revision = revision
         RETURN true AS applied`,
          { revision }
        );
        if (!result.records.length) {
          throw Object.assign(new Error('Projection fence rejected an obsolete writer'), {
            code: 'GRAPH_FENCE_REJECTED',
          });
        }
        await applyChanges(tx, changes);
      },
      { timeout: 8000 }
    );
  } finally {
    await session.close();
  }
}

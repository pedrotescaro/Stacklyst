import { Language } from '@prisma/client';
import neo4j, { type Driver } from 'neo4j-driver';
import { z } from 'zod';
import {
  FOLLOW_RECOMMENDATION_ID_MAX_LENGTH,
  FOLLOW_RECOMMENDATION_MAX_EXCLUDE,
  normalizeFollowRecommendationExclusions,
} from '@/lib/follow-recommendations';

export const GRAPH_FOLLOW_TIMEOUT_MS = 300;

const profileId = z.string().min(1).max(FOLLOW_RECOMMENDATION_ID_MAX_LENGTH);
const language = z.enum(Language);
const graphInput = z.object({
  viewerId: profileId.regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/),
  exclude: z
    .array(profileId)
    .max(FOLLOW_RECOMMENDATION_MAX_EXCLUDE)
    .readonly()
    .transform((ids) => normalizeFollowRecommendationExclusions(ids)),
  revision: z.string().regex(/^[1-9]\d{0,18}$/),
  recentSince: z.number().int().nonnegative(),
});
const graphResult = z.object({
  studies: z.array(language).max(9),
  interactions: z.array(z.object({ author_id: profileId, language: language.nullable() })).max(80),
  network: z.array(z.object({ id: profileId, count: z.number().int().min(1).max(500) })).max(80),
  related: z.array(profileId).max(80),
  discovery: z.array(profileId).max(40),
});

const parameters = {
  eligibilityLimit: neo4j.int(5001),
  studiesLimit: neo4j.int(9),
  interactionsLimit: neo4j.int(80),
  connectionsLimit: neo4j.int(500),
  networkLimit: neo4j.int(80),
  relatedLimit: neo4j.int(80),
  discoveryLimit: neo4j.int(40),
};

const eligible = `candidate <> viewer AND NOT candidate.id IN $exclude
  AND NOT candidate.id IN followed AND NOT candidate.id IN blocked`;

const activeFirst = `candidate.lastActiveAt IS NULL ASC, candidate.lastActiveAt DESC,
  candidate.createdAt DESC, candidate.id ASC`;

const followCandidates = `
  MATCH (fence:GraphProjectionFence {id: 'postgres'})
  WHERE fence.revision = toInteger($revision)
  MATCH (viewer:User {id: $viewerId})
  CALL (viewer) {
    MATCH (viewer)-[:FOLLOWS]->(peer:User)
    WITH peer LIMIT $eligibilityLimit
    RETURN collect(peer.id) AS followed
  }
  CALL (viewer) {
    MATCH (viewer)-[:BLOCKS]-(peer:User)
    WITH DISTINCT peer LIMIT $eligibilityLimit
    RETURN collect(peer.id) AS blocked
  }
  WITH viewer, followed, blocked
  WHERE size(followed) < $eligibilityLimit AND size(blocked) < $eligibilityLimit
  CALL (viewer) {
    MATCH (viewer)-[:STUDIES]->(language:Language)
    WITH language LIMIT $studiesLimit
    RETURN collect(language.code) AS studies
  }
  CALL (viewer, blocked, followed) {
    CALL (viewer) {
      MATCH (viewer)-[:UPVOTED|REACTED]->(post:Post)
      RETURN post
      UNION
      MATCH (viewer)-[:AUTHORED]->(:Answer)-[:REPLIES_TO|ON_POST]->(post:Post)
      RETURN post
    }
    MATCH (author:User)-[:AUTHORED]->(post)
    WHERE NOT author.id IN blocked
      AND (post.audience = 'everyone' OR viewer = author OR
        (post.audience = 'followers' AND author.id IN followed))
    WITH post, author
    ORDER BY post.createdAt DESC, post.id DESC LIMIT $interactionsLimit
    OPTIONAL MATCH (post)-[:IN_LANGUAGE]->(language:Language)
    RETURN collect({author_id: author.id, language: language.code}) AS interactions
  }
  WITH viewer, followed, blocked, studies, interactions,
    reduce(codes = studies, post IN interactions |
      CASE WHEN post.language IS NULL OR post.language IN codes
        THEN codes ELSE codes + post.language END) AS interests
  CALL (viewer, blocked, followed) {
    MATCH (viewer)-[follow:FOLLOWS]->(connection:User)
    WHERE NOT connection.id IN blocked
    WITH viewer, connection, follow
    ORDER BY follow.createdAt DESC, connection.id ASC LIMIT $connectionsLimit
    MATCH (connection)-[:FOLLOWS]->(candidate:User)
    WITH candidate, count(DISTINCT connection) AS shared
    WHERE ${eligible}
    ORDER BY shared DESC, candidate.id ASC LIMIT $networkLimit
    RETURN collect({id: candidate.id, count: shared}) AS network
  }
  CALL (viewer, followed, blocked, interests) {
    WITH interests WHERE size(interests) > 0
    MATCH (candidate:User)
    WHERE ${eligible}
      AND (EXISTS {
          MATCH (candidate)-[:STUDIES]->(language)
          WHERE language.code IN interests
        } OR EXISTS {
          MATCH (candidate)-[:AUTHORED]->(post:Post)-[:IN_LANGUAGE]->(language)
          WHERE post.audience = 'everyone' AND post.createdAt >= $recentSince
            AND language.code IN interests
        })
    WITH candidate ORDER BY ${activeFirst} LIMIT $relatedLimit
    RETURN collect(candidate.id) AS related
  }
  CALL (viewer, followed, blocked) {
    MATCH (candidate:User)
    WHERE ${eligible}
    WITH candidate ORDER BY ${activeFirst} LIMIT $discoveryLimit
    RETURN collect(candidate.id) AS discovery
  }
  RETURN studies, interactions, network, related, discovery
  LIMIT 1
`;

export function graphFollowQuery(input: z.input<typeof graphInput>) {
  const parsed = graphInput.parse(input);
  return {
    cypher: followCandidates,
    params: { ...parsed, recentSince: neo4j.int(parsed.recentSince), ...parameters },
  };
}

export class GraphFollowTimeout extends Error {}

export async function readGraphFollowCandidates(
  driver: Driver,
  input: z.input<typeof graphInput>
): Promise<z.output<typeof graphResult> | null> {
  const { cypher, params } = graphFollowQuery(input);

  const session = driver.session({ defaultAccessMode: neo4j.session.READ });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new GraphFollowTimeout()), GRAPH_FOLLOW_TIMEOUT_MS);
    });
    const result = await Promise.race([
      session.executeRead((tx) => tx.run(cypher, params), { timeout: GRAPH_FOLLOW_TIMEOUT_MS }),
      deadline,
    ]);
    return result.records[0] ? graphResult.parse(result.records[0].toObject()) : null;
  } finally {
    clearTimeout(timer);
    // Releasing Bolt must not delay the fallback when acquiring a connection timed out.
    void session.close().catch(() => undefined);
  }
}

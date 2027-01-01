# Graph read projection

## Architecture

PostgreSQL is the source of truth. Neo4j is the option considered for a projection of IDs and the attributes needed for filters and ordering. The gain has to be demonstrated per query, including the trip to Neo4j, hydration and the access check in PostgreSQL. The activation criterion is a reduction of at least 30% in p95 compared to optimized PostgreSQL.

## Schema mapping

| Source in PostgreSQL                                 | Candidate representation and notes                                                                                                                                                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `User`, `Follow`, `UserBlock`                        | User node by ID, directional `FOLLOWS` with a date and directional `BLOCKS`. The visibility rule checks blocks in both directions. Following uses a composite key and blocking removes the follows between the two accounts.                                               |
| `Post`, `Answer`                                     | IDs in nodes linked by `AUTHORED` and `REPLIES_TO`. `Answer.post_id` always points to the post and `parent_id` identifies the parent reply when there is one. The post's date, language and audience are used for selection. Content and media are hydrated in PostgreSQL. |
| `PostVote`, `AnswerVote`, `Reaction`                 | `UPVOTED` only for value `1`. `Reaction` records type and date and exists for posts. Changes in vote values can remove the positive relation.                                                                                                                              |
| `Bookmark`, `AnswerBookmark`                         | Relations saved by the user. Using them in the ranking has to justify the projection, since they are private signals.                                                                                                                                                      |
| `LanguageTrail`, `Language` enum                     | `STUDIES` per user/language pair. Positive XP or recorded activity is the current rule for study affinity.                                                                                                                                                                 |
| Hashtags and mentions                                | Hashtags are extracted from title and body by regex in PostgreSQL. Mentions are extracted from the Markdown, resolved to IDs and used in notifications according to visibility. The schema has no hashtag or mention tables.                                               |
| `KnowledgeNode`, `KnowledgeEdge`, `UserNodeProgress` | Knowledge nodes with a publication state. The edge goes from the prerequisite to the dependent topic. `KnowledgeRelation` has `REQUIRED`, `RECOMMENDED`, `RELATED`, `BUILDS_ON` and `COMBINES`. Progress links the user to the topic by status.                            |
| `LearningPath`, `LearningPathNode`                   | Membership ordered by `position`. Publication and highlighting influence the learning recommendation. The description and the exercise content stay in PostgreSQL.                                                                                                         |
| `Message`, `Notification`                            | Private data and direct inbox queries. They stay in PostgreSQL. Jobs, duels, auditing, ENADE and exercise submissions follow the same transactional model.                                                                                                                 |

`User`, `Post` and `Answer` have no soft delete marker in the current schema. Physical deletions and cascades have to be reflected in the projection. If a logical removal marker is introduced, it has to invalidate the node and its relations in the same way.

## Contracts to preserve

- **Who to follow** combines the second-degree network, affinities, interactions and discovery. `getFollowRecommendations` reapplies block, self, exclude and follows in hydration.
- **The Para você (For you) feed** paginates by `created_at DESC, id DESC` before calling `rankRecentFeedPage`. All visible posts remain reachable, and the cursor comes from the chronological block. An experiment with candidates outside the block has to preserve reach, the count of new posts and cursor compatibility during fallback.
- **Suggestions in common on the profile** do not have an existing read path yet. The current counts come from direct queries on `Follow`. An experiment for “followed by” needs an equivalent PostgreSQL query as a reference.
- **Learning** builds the whole map, exercises and trails in `getKnowledgeMapForUser`. The next topic currently derives from position and progress among the returned nodes. An isolated prerequisite query can only be evaluated against the same operation in PostgreSQL.
- **Access and privacy** depend on `visibleUserWhere` and `visiblePostWhere`. The filters still apply in PostgreSQL, even if the projection is behind.

## Phase 0 · PostgreSQL benchmark

Run on November 29, 2026 on PostgreSQL 15.20 (`postgres:15-alpine` in Docker Desktop), Windows, Ryzen 7 5825U and Node 24.14.0. The baseline uses the application at `4f3b4be2`. Each operation had nine warm-ups and 45 sequential samples, alternating accounts with 254, 73 and 20 follows, with the Prisma pool limited to one connection. The measurement includes queries, the trip to the database, hydration and the service's ranking. Authentication, the client's HTTP network and rendering are outside the clock. The query column counts the statements issued by Prisma per call.

The same synthetic database was used in both rounds. It has 4,000 users, 80,287 follows, 2,000 blocks, 30,000 posts, 90,000 replies, 240,000 votes, 30,000 reactions, 7,500 quizzes, 6,000 polls and 100 knowledge topics. The feed and post search use pages of 20 items. The search uses “PostgreSQL”, present in 2,000 posts. This data measures the local paths with the fixture's distribution. Production latency remains unmeasured.

| Operation                                    | p50 before → after (ms) | p95 before → after (ms) | Queries before → after |
| -------------------------------------------- | ----------------------: | ----------------------: | ---------------------: |
| Who to follow, with exclusions               |          194,00 → 67,43 |          208,48 → 73,05 |                11 → 11 |
| For you, first page                          |           87,35 → 13,34 |          104,86 → 15,58 |                11 → 12 |
| For you, page with cursor                    |           86,04 → 14,20 |           92,55 → 15,42 |                11 → 12 |
| Following, recent                            |           52,69 → 21,47 |           61,25 → 24,24 |                10 → 11 |
| Following, popular                           |           54,21 → 21,95 |           67,64 → 30,24 |                10 → 11 |
| Count of new posts                           |             6,35 → 6,07 |             7,10 → 6,86 |                  2 → 2 |
| Follow, idempotent request already satisfied |           31,90 → 24,48 |           42,71 → 27,73 |                11 → 11 |
| Check a block                                |             0,99 → 0,85 |             1,37 → 1,00 |              0–1 → 0–1 |
| List blocks                                  |             1,94 → 1,66 |             2,38 → 1,98 |                  2 → 2 |
| Authorize access to a post                   |             2,85 → 2,86 |             3,42 → 3,47 |                  1 → 1 |
| Explore posts, first page                    |        1.351,32 → 48,24 |        1.449,26 → 50,61 |                  1 → 1 |
| Explore posts, page with cursor              |        1.507,38 → 47,96 |        1.691,32 → 82,53 |                  1 → 1 |
| Explore people                               |           10,88 → 11,17 |           12,50 → 11,89 |                  2 → 2 |
| Popular hashtags                             |       1.539,91 → 375,80 |       1.746,87 → 394,92 |                  1 → 1 |
| Knowledge map                                |           13,54 → 12,38 |           17,82 → 15,24 |                  9 → 9 |

### Diagnosis with `EXPLAIN (ANALYZE, BUFFERS)`

- **Who to follow.** The interactions query did scans on `PostVote`, `Reaction` and `Answer`. Indexes starting with the user replaced those scans with indexed reads and lowered the execution from 78.84 to 11.00 ms. Restricting affinity to public posts by already filtered authors removed redundant visibility joins and reduced the query from 60.36 to 16.16 ms. Counting followers only for the IDs in the batch limited the aggregation and lowered the main hydration from 19.37 to 2.12 ms. The second-degree traversal cost 6.18 ms in the most connected account.
- **Feed.** The embedded `_count` grouped 90 thousand replies before paginating. The main query went from 86.08 to 0.65 ms and uses the existing ordering of `Post`. An additional query aggregates replies only for the returned posts and uses `Answer_post_id_idx`. The quiz queries also gained an index by post. Relations are loaded in batches. The feed definition comes from `MobileState` when there is a `feedId`.
- **Post search.** The `COALESCE` prevented the use of the existing index `Post_fts_idx`, because it changed the search expression. `Post.body` is required. The optimized plan uses the GIN, calculates the ranking once and builds the summary, author and reply count after limiting the page. Execution in the database dropped from 1,332.87 to 45.91 ms on the first page and from 1,590.86 to 46.45 ms with a cursor.
- **Hashtags.** The aggregation goes through the public posts and applies a regex to each eligible text. Checking the character before the literal `#` preserved the result and reduced the representative execution from 1,471.21 to 426.40 ms. It is still the slowest operation of the batch. The cost comes from extracting and grouping text, a direct operation in PostgreSQL. A normalized hashtag relation is a PostgreSQL option if the real volume justifies it.
- **Follow, block, access and people search.** The composite keys already serve the direct checks. The idempotent follow request also synchronizes the target user's achievements. The index by author speeds up reading replies in that step, and the check that the target exists now selects only the ID. People search uses text and the profile JSON, without traversal.
- **Knowledge map.** The reads of the catalog, trails, progress and completions can be started together. The selects now bring only the fields that are used. The nine queries already load relations in batches and do not grow one by one per topic. The SQL cost of each was below 1 ms in the representative plan.

### Selection for Neo4j

| Operation                                         | Phase 0 decision                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Who to follow                                     | The only existing path selected for a graph experiment. The optimized PostgreSQL p95 is 73.05 ms, and that of the most connected account is 79.71 ms. The overall target to replace the read is p95 ≤ 51.14 ms including hydration and the access check. Migrating only the second-degree traversal is unlikely to be enough, given its cost of 6.18 ms in the local plan. The experiment has to include the social and affinity signals that justify several legs. |
| For you feed                                      | The current read stays in PostgreSQL. With a p95 of 15.58 ms, the chronological selection is cheap. Candidates from likes by followed people, studies and hashtags are another operation. Any future comparison must use a PostgreSQL implementation of the same selection and demonstrate the coverage of posts and cursors of the current contract.                                                                                                               |
| Followers in common                               | The product lacks a reference operation. Measure the intersection in PostgreSQL before deciding on the projection.                                                                                                                                                                                                                                                                                                                                                  |
| Next topic and prerequisites                      | The current map stays in PostgreSQL. An isolated read of next topics and prerequisites needs a PostgreSQL reference and the same semantics of progress and publication.                                                                                                                                                                                                                                                                                             |
| Search, hashtags, access, block and follow writes | They stay in PostgreSQL.                                                                                                                                                                                                                                                                                                                                                                                                                                            |

The Neo4j comparison is still pending. The gain above measures only optimizations in PostgreSQL.

The local integration tests covered recommendations, blocking, hashtags and feed pagination. A direct comparison of the full feed responses with the base revision passed on 18 pages, including counts, ordering, cursors, polls and quizzes.

### Local reproduction

The migration history fails in an empty database at the migration `20260901011818_duel_automatic_judge` (`P3018`, missing column `winner_id`). The local replay also found other missing prerequisites in duel migrations. To isolate the benchmark, the relational schema was created with `prisma db push` in the disposable Docker container. The fixture recreates the text expression index and loads a synthetic catalog. The old history remains recorded as a dependency for testing a full installation through migrations.

In PowerShell, start the disposable PostgreSQL with `docker run --name stacklyst-graph-bench -d -e POSTGRES_PASSWORD=stacklyst_graph_bench -e POSTGRES_DB=stacklyst_graph_bench --publish 127.0.0.1::5432 postgres:15-alpine`. Use `docker port stacklyst-graph-bench 5432/tcp` to resolve the port. In a copy of the base revision with the benchmark scripts available, run:

```powershell
$env:GRAPH_BENCH_DATABASE_URL = 'postgresql://postgres:stacklyst_graph_bench@127.0.0.1:PORTA/stacklyst_graph_bench?sslmode=disable'
$env:DATABASE_URL = $env:GRAPH_BENCH_DATABASE_URL
$env:DIRECT_URL = $env:GRAPH_BENCH_DATABASE_URL
npx.cmd prisma db push
Get-Content -Raw -Encoding UTF8 scripts/graph-benchmark-fixture.sql |
  docker exec -i stacklyst-graph-bench psql -v ON_ERROR_STOP=1 -U postgres -d stacklyst_graph_bench -f -
$env:GRAPH_BENCH_OUTPUT = '.tmp/graph-benchmark/before'
npx.cmd vitest run scripts/graph-benchmark.test.ts
```

In the optimized revision, use the same database with the index migration:

```powershell
Get-Content -Raw -Encoding UTF8 prisma/migrations/20261129210000_social_query_indexes/migration.sql |
  docker exec -i stacklyst-graph-bench psql -v ON_ERROR_STOP=1 -U postgres -d stacklyst_graph_bench -1 -f -
docker exec stacklyst-graph-bench psql -U postgres -d stacklyst_graph_bench -c 'ANALYZE;'
$env:GRAPH_BENCH_OUTPUT = '.tmp/graph-benchmark/after'
npx.cmd vitest run scripts/graph-benchmark.test.ts
```

`results.json` contains samples and percentiles. The other JSON files have the plans of the captured Prisma queries. [PostgreSQL reference for EXPLAIN](https://www.postgresql.org/docs/15/using-explain.html).

### Shared cache

`src/lib/cache.ts` uses the existing Upstash SDK for TTL, deletion by key and invalidation by prefix with `SCAN`. Direct operations now return promises because they depend on the network. The current consumer still calls `withCache(key, ttl, fn)` and keeps validating access to the quiz's post after the read. Missing credentials or Redis errors lead to the original source. The benchmark measures the social and learning services, and the shared cache was verified with tests of the simulated client. [Redis SDK reference for SCAN](https://upstash.com/docs/redis/sdks/ts/commands/generic/scan).

## Phase 1 · Neo4j model

The migration `graph/migrations/001_read_projection.cypher` defines eight uniqueness constraints for seven labels and two range indexes. It uses Neo4j 5 syntax compatible with the local Community edition and can be reapplied. The constraints also create indexes for the identity keys. The additional indexes cover discovery by recent activity and the post's chronological key. The performance of these reads will be measured with the projection filled. [Neo4j 5 constraints](https://neo4j.com/docs/cypher-manual/5/constraints/create-constraints/). [Range indexes](https://neo4j.com/docs/cypher-manual/5/indexes/performance-indexes/create-indexes/).

| Node            | Key                        | Additional properties                                                                                   |
| --------------- | -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `User`          | `id`                       | `createdAt` and optional `lastActiveAt`, to order discovery. Accounts without activity remain eligible. |
| `Post`          | `id`                       | `createdAt` and `audience`. The language comes from `IN_LANGUAGE`.                                      |
| `Answer`        | `id`                       | —                                                                                                       |
| `Hashtag`       | `name`                     | —                                                                                                       |
| `Language`      | `code`                     | —                                                                                                       |
| `KnowledgeNode` | `id`, with a unique `slug` | `type` e `published`.                                                                                   |
| `LearningPath`  | `id`                       | `published` e `featured`.                                                                               |

IDs keep the original PostgreSQL value. Creation and activity dates use milliseconds since the Unix epoch, the same precision as the application's cursors. Hashtags use the name normalized by the current extraction. Language, topic type and progress status use the values of the Prisma schema. Text, profile, avatar, messages and notifications are read from PostgreSQL.

| Relation                                                      | Source → target                                       | Properties and rule                                                                                                                                   |
| ------------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FOLLOWS`, `BLOCKS`                                           | `User` → `User`                                       | `FOLLOWS.createdAt` preserves the slice of recent follows. `BLOCKS` in any direction prevents exposure in the viewer's context.                       |
| `AUTHORED`                                                    | `User` → `Post` or `Answer`                           | Authorship follows the foreign key.                                                                                                                   |
| `REPLIES_TO`, `ON_POST`                                       | `Answer` → `Post` or `Answer`                         | `REPLIES_TO` points to the direct parent. Nested replies also have `ON_POST` to the root post.                                                        |
| `UPVOTED`                                                     | `User` → `Post` or `Answer`                           | It exists while the vote is `1`.                                                                                                                      |
| `REACTED`                                                     | `User` → `Post`                                       | `type` stores the current reaction.                                                                                                                   |
| `BOOKMARKED`                                                  | `User` → `Post` or `Answer`                           | Private signal. The projection only has to populate it if an approved read uses it.                                                                   |
| `TAGGED`, `MENTIONS`, `IN_LANGUAGE`                           | `Post` → `Hashtag`, `User`, `Language`, respectively  | Mentions carry only the resolved ID. Posts without a language have no `IN_LANGUAGE`.                                                                  |
| `STUDIES`, `PROGRESS`                                         | `User` → `Language` and `KnowledgeNode`, respectively | `STUDIES.xp` represents trails with positive XP or recorded activity. `PROGRESS.status` uses the persisted progress.                                  |
| `REQUIRED`, `RECOMMENDED`, `RELATED`, `BUILDS_ON`, `COMBINES` | `KnowledgeNode` → `KnowledgeNode`                     | Direction and type come from `KnowledgeEdge`. The publication state makes it possible to distinguish prerequisites from topics available for display. |
| `HAS_NODE`                                                    | `LearningPath` → `KnowledgeNode`                      | `position` reproduces the order of `LearningPathNode`.                                                                                                |

The `ON_POST` link reproduces `Answer.post_id` for nested replies. It allows counting the interaction with the post's author in up to three hops, even in deep threads. The recommendations experiment also uses the network at two hops, language affinity and recent activity. Batch hydration in PostgreSQL reapplies audience, exclusions and current blocks before exposing the data.

The constraints check uniqueness of the properties present. The synchronizer must require valid keys, types and endpoints and apply `MERGE` by the identity of the entity or by the pair of endpoints and type of the relation. Removing an account or post also has to reflect the deletion of dependent PostgreSQL nodes, in addition to the edges linked to the removed node.

### Local validation of the model

On November 30, 2026, the migration ran twice in the same Neo4j Community 5.26.34 database in Docker. The inspection confirmed eight constraints and ten `ONLINE` indexes, including the eight indexes created by the constraints. Eight attempts to insert duplicate keys were rejected. In a rolled back transaction, a second-degree traversal returned only the eligible candidate with blocks present in both directions, and the traversal from a nested reply to the author of the post took three hops. The database had zero nodes after the test.

In the local container `stacklyst-graph-schema`, started with `NEO4J_AUTH`, the migration can be reapplied like this. [Cypher Shell reference](https://neo4j.com/docs/operations-manual/current/cypher-shell/).

```powershell
$localShell = 'exec cypher-shell -a bolt://127.0.0.1:7687 -u neo4j -p "${NEO4J_AUTH#*/}" -d neo4j --non-interactive --fail-fast'
Get-Content -Raw -Encoding UTF8 graph/migrations/001_read_projection.cypher |
  docker exec -i stacklyst-graph-schema sh -c $localShell
```

The next phase connects the projection to the source through an outbox, synchronizes deletions and measures the consistency of the backfill with PostgreSQL.

## Phase 2 · Synchronization

The “Who to follow” projection receives `User`, `Post`, `Answer`, `Language` and the nine social relations of this read. The PostgreSQL migration installs nine `AFTER` triggers, with `UPDATE OF` restricted to the projected fields. Each event records keys and queue metadata. Activity is compared in 15-minute UTC windows and captures the first activity or a change of window. Profile and text changes stay out of the queue. The table has RLS without policies and privileges revoked from the API roles. The local test confirmed that an update by `service_role` is captured without granting a read of the queue. [Protecting the Supabase Data API](https://supabase.com/docs/guides/api/securing-your-api).

The worker claims batches with `FOR UPDATE SKIP LOCKED`. A transactional PostgreSQL lock coordinates the worker and the backfill. Before the batch write to Neo4j, the worker gathers the keys by the highest ID of the batch and reads the current state in PostgreSQL. So redelivering an old event reevaluates the current state of the key, even when the relation has already been deleted. A monotonic revision in Neo4j rejects an old transaction that survives the loss of the PostgreSQL lock. Cascades generate their own events, so a `DETACH DELETE` of the root node and the events of the dependents remove the exact set deleted at the source. A block change reconciles both directions of follow. [Neo4j driver transactions](https://neo4j.com/docs/javascript-manual/current/transactions/).

The queue confirms events after the Neo4j commit. Data errors use exponential backoff, isolation in sub-batches and a dead letter after five attempts. Connection failures postpone events while keeping the attempt budget intact. The cleanup deletes batches of events processed more than seven days ago. The cron keeps a budget of 42 seconds within the maximum duration of 60 seconds. It runs daily to be compatible with Vercel's Hobby plan. A read activated in Phase 3 would need a continuous worker or a more frequent cron with a compatible plan. [Cron frequency by plan](https://vercel.com/i/event-driven-architecture).

The backfill writes the watermark and the cursor in PostgreSQL, paginates by key and finishes the nodes before the relations. If it is interrupted, the next command resumes the cursor. When it ends, the worker consumes the pending events on both sides of the watermark. This includes transactions that allocated a lower ID before the mark but only committed during the copy. The test stopped and resumed the backfill with writes in between and during the copy. Two consecutive backfills converged to the same graph.

### Local Docker measurements

The backfill of the Phase 0 fixture took **47.6 s**, with batches of up to 1,000 rows. The projection had **124,009 domain nodes and 564,287 relations**. The database directory took **41 MiB** after an orderly stop, plus **258 MiB** in the transaction log directory. During a real Neo4j outage, an insert in PostgreSQL committed normally and left its event pending. The Docker tests also verified that the queue applies events again after recovery.

The latency comparison uses committed SQL transactions on the same fixture, without HTTP. There were four rounds in the order off, on, on, off, with 30 warm-ups and 230 samples per operation in each round. The table uses the median of the two p95 values of each configuration. The command is `npm run graph:write-benchmark`.

| Operation                                             | p95 without triggers | p95 with triggers | Change |
| ----------------------------------------------------- | -------------------: | ----------------: | -----: |
| Insert a follow after checking the block              |              5,43 ms |           6,05 ms | +11,5% |
| Insert a vote and update the total                    |              5,70 ms |           5,87 ms |  +3,0% |
| Insert a reaction and update the XP of user and trail |              6,73 ms |           6,74 ms |  +0,3% |

Following adds an insert in the outbox, including serial, index and WAL, to a short transaction. The difference observed was 0.62 ms in p95, with variation between rounds. If the cost holds under a representative load, an alternative to measure is capturing follows through PostgreSQL logical decoding, preserving commit order and replay. In the first round, reacting rose 13.3% in p95. The final version uses `UPDATE OF` to skip the trigger when the operation updates only the XP of `User` or the vote total of `Post`. Changes in trail XP still generate an event.

| Batch                                                    | Events |     Throughput | Delay p50 | Delay p95 |
| -------------------------------------------------------- | -----: | -------------: | --------: | --------: |
| Creating users, posts, replies, follows and interactions |  2.400 |   673 events/s |  2.901 ms |  3.558 ms |
| Edits, blocks, reverted votes and deletions              |  1.534 | 1,488 events/s |    812 ms |  1.005 ms |

The delay goes from `created_at` in the outbox to the confirmation in PostgreSQL after the Neo4j commit. Draining started right after each round of writes. Waiting for the cron schedule is outside these numbers.

`graph-verify` returned zero divergences, orphans, pending events and dead letters after the backfill and after the mixed round. The sets of follows, blocks and languages matched for `u1`, `u2` and `u3`, with 254, 73 and 20 follows. The mixed round ended with 80,987 follows, 2,050 blocks and 100 `ON_POST` links in both databases. The verifier compares keys and properties in batches and detects non-positive votes, blocked follows, replies without a root and orphan identities.

### Local reproduction

Use PostgreSQL 15 Docker and Neo4j 5 Docker. For the Compose Neo4j, run `docker compose --profile graph up -d neo4j` and apply the files in `graph/migrations/` in order with the Cypher Shell. Configure `DATABASE_URL`, `NEO4J_URI`, `NEO4J_USERNAME` and `NEO4J_PASSWORD` in the scripts' process. Remote URLs require `--allow-remote`.

The blank Prisma history still fails at `20260901011818_duel_automatic_judge`. The validation applied `prisma db push` to a local disposable schema and then ran `prisma/migrations/20261130210000_graph_outbox/migration.sql` with `psql -1 -v ON_ERROR_STOP=1`. The migration also installs the triggers and the partial indexes that `db push` does not configure.

```powershell
npm run graph:backfill
npm run graph:sync -- --once
npm run graph:verify
npm run graph:sync-benchmark
npm run graph:verify
```

The synchronization benchmark writes only to the local fixture `stacklyst_graph_bench`. The integration tests run with `GRAPH_TEST_DATABASE_URL`, `GRAPH_TEST_NEO4J_URI` and `GRAPH_TEST_NEO4J_PASSWORD`, on two dedicated Docker databases. For continuous local monitoring, use `npm run graph:sync`.

Before Phase 3, activation has to consider the age of the queue, dead letters, the worker's cadence and the cost of follow. The backfill uses MERGE and keeps the checkpoint. A rebuild after `TRUNCATE`, loss of events or an isolated restore of one database requires reprojecting into a clean Neo4j and checking both sides with `graph-verify`. The application's reads remain in PostgreSQL.

## Phase 3 · Recommendations and comparison

“Who to follow” was the only flow compared. The experimental service selects candidates by connections in common, studied languages, interactions in the last 90 days and recent activity. The Cypher query uses parameters validated with Zod, paths of up to three hops and limits per group. It applies audience, exclusions, existing follows and blocks in both directions. When a set of the viewer's follows or blocks exceeds 5,000 entries, the service falls back to PostgreSQL. A single `User.findMany` hydrates the IDs in PostgreSQL and reapplies the current access rules. The score calculation is shared by both paths. For the slice of up to 500 recent follows, ties in the date are resolved by the ID of the followed account. [Subqueries in Neo4j 5](https://neo4j.com/docs/cypher-manual/5/subqueries/call-subquery/).

PostgreSQL publishes the revision number in the same transaction that confirms the outbox or advances the backfill cursor. After restarting Docker, the sequence had advanced without a corresponding write in Neo4j. The read uses the revision published in `graph_backfill.applied_revision`, which stays valid even with gaps in the sequence. The service checks before the query and after hydration whether the backfill finished, whether the outbox has no pending items and dead letters, and whether the published revision is still the same. The Cypher query also compares its revision with Neo4j's. The experimental service uses PostgreSQL in case of delay, missing configuration, an error, an invalid response or the 300 ms limit in Neo4j, including the client's wait for a connection. [Transactions and timeout in the Neo4j driver](https://neo4j.com/docs/javascript-manual/current/transactions/).

### Local Docker measurements

The benchmark ran 90 pairs, with 30 pairs per account and an alternating PostgreSQL/Neo4j order, after warm-up. It used PostgreSQL 15 and Neo4j Community 5.26.34 with the fixture of 4,000 users and 80,287 follows. The measurement includes selection, the revision check, hydration, access and ranking when applicable. HTTP and authentication time stay out of the measurement, as in Phase 0.

| Account (follows) | PostgreSQL p50 / p95 | Neo4j with hydration p50 / p95 |
| ----------------- | -------------------: | -----------------------------: |
| All               |     64,00 / 70,20 ms |               54,54 / 70,16 ms |
| u1 (254)          |     65,67 / 72,76 ms |               52,89 / 58,70 ms |
| u2 (73)           |     62,96 / 69,99 ms |               65,94 / 70,92 ms |
| u3 (20)           |     62,51 / 69,51 ms |               52,48 / 57,25 ms |

After the backfill, `graph-verify` confirmed zero divergences, orphans, pending items or dead letters. There were 11 SQL queries per run in PostgreSQL and 6 SQL plus 1 Cypher in the hybrid path. The 90 responses matched in content and order, with zero fallbacks in the benchmark. The integration tests covered received and sent blocks, private interactions, nested replies and fallback after a write that was still pending. The unit tests covered running out of time, unavailability and an invalid projection.

The first version reached a p95 of 234.72 ms. The `PROFILE` of the account with 254 follows dropped from 535,920 to 75,889 accesses by preloading the viewer's follows and blocks and expanding affinities from the candidates. After the adjustment, the aggregate gain was about 0.06% in p95. To reach the required 30% in this round, the hybrid would have to stay within 49.14 ms in p95. The p95 was also above the 51.14 ms calculated in Phase 0.

The public “Who to follow” route still uses PostgreSQL. Feed, followers in common and learning stay in PostgreSQL. The experiment remains available for new local measurements. A possible activation depends on reaching the p95 limit and measuring parity with a load that includes more variety of activity and interactions. The projection of `lastActiveAt` advances in 15-minute windows, and the current cron can leave the queue pending until the daily run.

### Local reproduction

Apply `prisma/migrations/20261130220000_graph_read_checkpoint/migration.sql` with `psql -1 -v ON_ERROR_STOP=1` after the outbox migration. The migration was validated on the fixture and on the Docker integration database. On an already synchronized fixture, run a new successful backfill to publish the initial revision before the benchmark. Use `GRAPH_BENCH_DATABASE_URL`, `GRAPH_BENCH_NEO4J_URI` and `GRAPH_BENCH_NEO4J_PASSWORD` pointing to the local containers. The benchmark runs only reads. The raw pairs and percentiles are in `results.json` in the directory given by `GRAPH_BENCH_OUTPUT`, whose default is `.tmp/graph-follow-benchmark`.

```powershell
npm run graph:verify
npx.cmd vitest run scripts/graph-follow-benchmark.test.ts
```

## Phase 4 · Shadow mode and Vercel

The “Who to follow” API returns the PostgreSQL results. With `GRAPH_FOLLOW_RECS=true`, a sample of the authenticated requests runs the comparison in Next.js `after()`. The whole percentage comes from `GRAPH_FOLLOW_RECS_SAMPLE_RATE` and starts at 1%. The value `0` turns collection off. The run uses the same filters and measures the time from the revision check to hydration. When the graph is unavailable or behind, the request's PostgreSQL result is already ready and the service records the reason. The logs contain times, counts and equality indicators, without IDs, profiles, filters or post content. [Next.js after](https://nextjs.org/docs/app/api-reference/functions/after).

### Project status

On November 30, 2026, the metadata query confirmed the `stacklyst` project on Vercel Hobby, with `main` as the production branch. The active deploy was at `4f3b4be2`, with only the existing duels cron. The names `DATABASE_URL` and `DIRECT_URL` were present in production. The graph credentials, the flags and `CRON_SECRET` were still missing. The check was read-only. On Hobby, the native cron runs at most once a day, within the scheduled hour. The graph cron in `vercel.json` keeps the daily frequency. [Vercel Cron · limits by plan](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing).

### Prepare the environment and the projection

1. First validate a Preview with PostgreSQL and AuraDB dedicated to staging. Configure Aura with the TLS URI `neo4j+s://` provided by the console. The application is configured for `gru1`. Choose São Paulo in Aura if the chosen plan offers the region and compare the latency with the existing Supabase. [Aura regions](https://neo4j.com/docs/aura/managing-instances/regions/). [Connecting to Aura](https://neo4j.com/docs/aura/getting-started/connect-instance/).
2. Confirm the history with `npx prisma migrate status` in an administrative environment with a direct `DIRECT_URL` or Supavisor in session mode. If there is an earlier broken migration or a divergence, resolve the history before applying the pending migrations with `npx prisma migrate deploy` from version 7, pinned in the repository. The expected order includes social indexes, the outbox and the projection revision. Run the migrations in a monitored window, because creating the indexes and triggers can wait for write locks. Keep the runtime `DATABASE_URL` on the transaction pooler. The SQL role that checks the queue and runs the worker needs the access permissions to the internal tables and sequence with RLS. Confirm this using the runtime credential itself, keeping the queue restricted to the authorized SQL roles. [Supabase and Prisma](https://supabase.com/docs/guides/database/prisma). [Prisma ORM 7 · migrate deploy](https://www.prisma.io/docs/orm/coming-from-prisma-orm-7#commands).
3. Apply the files in `graph/migrations/` in order on AuraDB using the Cypher Shell. With the credentials injected into the administrative environment and the destinations checked, run `npm run graph:backfill -- --allow-remote`, `npm run graph:sync -- --once --allow-remote` until the queue is empty and `npm run graph:verify -- --allow-remote`. Record the result in a low activity window, because the verifier detects concurrent writes during the comparison. Run the backfill outside Vercel so the cursor can be resumed if it exceeds the time of a function.
4. For the approved release, merge the architecture branch into `main` through the review flow. In **Settings → Environment Variables**, add `NEO4J_URI`, `NEO4J_USERNAME` and `NEO4J_PASSWORD` to the right environment. Keep `GRAPH_FOLLOW_RECS=false` in the first deploy. To test the HTTP worker, use `GRAPH_SYNC_ENABLED=true` and configure `GRAPH_SYNC_SECRET` only for the graph. `CRON_SECRET` also authenticates the route and allows Vercel's native cron. If it is being registered for the first time, also check the run of the duels cron, which uses the same variable. Changes to the variables take effect in the next deploy. [Variables by environment on Vercel](https://vercel.com/docs/environment-variables).

### Synchronizing on Hobby

Make an authenticated GET to `/api/internal/graph-sync` on the staging deployment. Without a bearer, the route answers `401`. With a valid bearer, `disabled` means the flag is off, `unconfigured` means missing credentials and `503` means incomplete configuration or a backend failure. A healthy run returns `200` with the state and the counts. On Preview, use an authorized manual call, because the native cron fires only on the production deploy. [Operating Vercel Cron](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs).

To experiment without changing the Vercel plan, QStash can call the worker every two minutes. That is 720 scheduled deliveries per day, within the 1,000 messages/day of the free plan if the account has that capacity available. Redis and QStash have their own limits. The command below uses the regional URL and the QStash token, the stable Vercel domain and the graph's own secret, all already loaded in the administrative environment. The ID makes the configuration repeatable and the redaction hides the header in the QStash logs. [QStash pricing](https://upstash.com/pricing/qstash). [Schedules API and redaction](https://upstash.com/docs/qstash/api-reference/schedules/create-a-schedule).

```powershell
$destination = "$env:STACKLYST_DEPLOY_URL/api/internal/graph-sync"
$headers = @{
  Authorization = "Bearer $env:QSTASH_TOKEN"
  'Upstash-Cron' = '*/2 * * * *'
  'Upstash-Schedule-Id' = 'stacklyst-production-graph-sync'
  'Upstash-Method' = 'GET'
  'Upstash-Timeout' = '65s'
  'Upstash-Retries' = '0'
  'Upstash-Forward-Authorization' = "Bearer $env:GRAPH_SYNC_SECRET"
  'Upstash-Redact-Fields' = 'header[Authorization]'
}
Invoke-RestMethod -Method Post -Uri "$env:QSTASH_URL/v2/schedules/$destination" -Headers $headers
```

Use HTTPS and a domain that serves the route without redirecting. The worker has a budget of 42 seconds and a maximum duration of 60 seconds. If the two-minute cadence leaves many reads as `stale`, the alternative is to run `npm run graph:sync -- --allow-remote` in a continuous, supervised process. On Vercel Pro, a native cron every minute is also possible after adjusting the graph schedule in `vercel.json`.

### Measure, decide and revert

- After confirming the backfill and the drain, deploy with `GRAPH_FOLLOW_RECS=true` and `GRAPH_FOLLOW_RECS_SAMPLE_RATE=1`. Use representative windows with different profiles and volumes. The background run consumes resources even after the response, so also follow the route's latency and errors and the Supabase connections.
- Filter `graph_follow_shadow` in **Runtime Logs** to get the pairs with `outcome=compared`. Calculate p50 and p95 of the `postgresMs` and `graphMs` columns over the same pairs. Count `sameOrder=false`, `samePayload=false`, fallback states and task failures separately. Record the total number of attempts and the rate of valid comparisons, including the `stale` occurrences. Export windows in UTC before they expire. Hobby keeps one hour of logs. [Log retention](https://vercel.com/docs/logs/runtime). [Vercel CLI · JSON logs](https://vercel.com/docs/cli/logs).

  ```powershell
  vercel logs --environment production --since 30m --query graph_follow_shadow --limit 1000 --json
  vercel logs --environment production --since 30m --query graph_sync_run --limit 1000 --json
  ```

- `graph_sync_run` reports the state, counts, new dead letters and the p50/p95 delay of the events confirmed in that run. In PostgreSQL, check the stock of events with the query below. The revision is only usable for the comparison with the backfill complete and the queue without pending items and dead letters.

  ```sql
  SELECT count(*) FILTER (WHERE dead_letter_at IS NULL) AS pending,
         count(*) FILTER (WHERE dead_letter_at IS NOT NULL) AS dead_letters,
         clock_timestamp() - min(created_at) FILTER (WHERE dead_letter_at IS NULL) AS oldest_pending
  FROM public.graph_outbox
  WHERE processed_at IS NULL;
  ```

- The criterion to consider a read change is still a reduction of at least 30% in p95, with parity of content and order and measured fallbacks. Differences can include writes that happened between PostgreSQL and `after()`, in addition to the 15-minute activity slice. The local sample of Phase 3 had a 0.06% reduction in p95. The flag of this phase only collects metrics and any promotion of the read requires another change.
- To stop the comparison, deploy with `GRAPH_FOLLOW_RECS=false`. If consumption has to stop, pause the external schedule and deploy with `GRAPH_SYNC_ENABLED=false`. The triggers keep filling the outbox. Monitor the age and size of the queue while it is paused and check the projection with `graph:verify` when consumption resumes. A deployment rollback restores the variables of the earlier revision, including cron secrets. [Rollback and cron](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs#rollbacks-and-promotions-with-cron-jobs).

### Local validation

An HTTP test used the production build with PostgreSQL and Neo4j from Docker and a simulated local response from Supabase Auth. The synchronization route required a bearer and returned the aggregated metrics. In the first authenticated call, activity recovery generated an entry in the outbox and the shadow mode recorded `stale`. After the queue was drained, `after()` recorded equality of content and order. When the driver was pointed to an unavailable local port, the client received the same JSON with status 200 and the log recorded `timeout`. Aura's latency and the rate of valid samples are left for a staging environment or an authorized collection in production.

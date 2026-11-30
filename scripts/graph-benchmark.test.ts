// @vitest-environment node
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Prisma, PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { expect, it, vi } from 'vitest';

const benchmarkUrl = process.env.GRAPH_BENCH_DATABASE_URL;

vi.mock('@/lib/prisma', () => ({
  get prisma() {
    return database;
  },
}));

let database: PrismaClient<Prisma.PrismaClientOptions, 'query'>;

it.skipIf(!benchmarkUrl)(
  'measures Stacklyst social and learning services against PostgreSQL',
  async () => {
    const url = new URL(benchmarkUrl!);
    expect(url.protocol).toBe('postgresql:');
    expect(url.hostname).toBe('127.0.0.1');
    expect(url.pathname).toBe('/stacklyst_graph_bench');

    const pool = new pg.Pool({ connectionString: url.toString(), max: 1 });
    database = new PrismaClient({
      adapter: new PrismaPg(pool),
      log: [{ emit: 'event', level: 'query' }],
    });
    const queries: Prisma.QueryEvent[] = [];
    database.$on('query', (event) => queries.push(event));
    const output = process.env.GRAPH_BENCH_OUTPUT ?? '.tmp/graph-benchmark';

    try {
      const [
        { getFollowRecommendations },
        { PostService },
        { FollowService },
        { BlockService },
        { assertPostAccess },
        { SearchService },
        { HashtagService },
        { getKnowledgeMapForUser },
        { logger },
      ] = await Promise.all([
        import('@/services/follow-recommendation.service'),
        import('@/services/post.service'),
        import('@/services/follow.service'),
        import('@/services/block.service'),
        import('@/services/post-access.service'),
        import('@/services/search.service'),
        import('@/services/hashtag.service'),
        import('@/lib/learning/repository'),
        import('@/lib/logger'),
      ]);
      vi.spyOn(logger, 'info').mockImplementation(() => {});
      const viewers = ['u1', 'u2', 'u3'];
      const feed = { feedId: 'for-you', limit: 20 };
      const feedCursors = new Map<string, string>();
      const searchCursors = new Map<string, string>();
      for (const viewer of viewers) {
        const page = await PostService.getFeed(viewer, feed);
        const search = await SearchService.searchPosts('PostgreSQL', undefined, 20, viewer);
        expect(page.nextCursor).toBeTruthy();
        expect(search.nextCursor).toBeTruthy();
        feedCursors.set(viewer, page.nextCursor!);
        searchCursors.set(viewer, search.nextCursor!);
      }
      expect(await getFollowRecommendations('u1')).toHaveLength(5);
      expect(await BlockService.hasBlock('u1', 'u3')).toBe(true);
      expect(await BlockService.hasBlock('u3', 'u1')).toBe(true);
      const latest = await database.post.findUniqueOrThrow({
        where: { id: 'p1' },
        select: { created_at: true },
      });
      const after = new Date(latest.created_at.getTime() - 86400000);

      const cases = {
        'follow-recommendations': (id: string) =>
          getFollowRecommendations(id, 5, undefined, { exclude: ['u200', 'u201', 'u202'] }),
        'for-you-first-page': (id: string) => PostService.getFeed(id, feed),
        'for-you-next-page': (id: string) =>
          PostService.getFeed(id, { ...feed, cursor: feedCursors.get(id) }),
        'following-recent': (id: string) =>
          PostService.getFeed(id, { feedId: 'following', limit: 20 }),
        'following-popular': (id: string) =>
          PostService.getFeed(id, { feedId: 'following', sort: 'popular', limit: 20 }),
        'feed-newer-count': (id: string) =>
          PostService.countNewer(id, { after, feedId: 'for-you' }),
        'follow-ensure-existing': () => FollowService.toggleFollow('u1', 'u108', true),
        'block-lookup': (id: string) => BlockService.hasBlock(id, 'u3'),
        'block-list': (id: string) => BlockService.list(id),
        'post-access': (id: string) => assertPostAccess('p1', id),
        'explore-posts-first-page': (id: string) =>
          SearchService.searchPosts('PostgreSQL', undefined, 20, id),
        'explore-posts-next-page': (id: string) =>
          SearchService.searchPosts('PostgreSQL', searchCursors.get(id), 20, id),
        'explore-people': (id: string) => SearchService.searchUsers('Dev 1', undefined, 20, id),
        'explore-hashtags': (id: string) => HashtagService.popular(id),
        'knowledge-map': (id: string) => getKnowledgeMapForUser(id),
      };
      const report = [];
      await mkdir(output, { recursive: true });

      for (const [name, run] of Object.entries(cases)) {
        for (let i = 0; i < 9; i++) await run(viewers[i % viewers.length]);
        const samples: { viewer: string; ms: number; statements: number }[] = [];
        const signatures: Record<string, string> = {};
        const explainQueries: Prisma.QueryEvent[] = [];
        for (let i = 0; i < 45; i++) {
          const viewer = viewers[i % viewers.length];
          queries.length = 0;
          const start = performance.now();
          const result = await run(viewer);
          const ms = performance.now() - start;
          samples.push({ viewer, ms, statements: queries.length });
          if (i < viewers.length) {
            signatures[viewer] = createHash('sha256').update(JSON.stringify(result)).digest('hex');
            if (i === 0 || (i === 2 && name === 'follow-recommendations')) {
              explainQueries.push(...queries);
            }
          }
        }
        const summarize = (rows: typeof samples) => {
          const ms = rows.map((sample) => sample.ms).sort((a, b) => a - b);
          const statements = rows.map((sample) => sample.statements);
          return {
            p50: Number(ms[Math.ceil(ms.length * 0.5) - 1].toFixed(2)),
            p95: Number(ms[Math.ceil(ms.length * 0.95) - 1].toFixed(2)),
            statements: [Math.min(...statements), Math.max(...statements)],
          };
        };
        const summary = {
          name,
          ...summarize(samples),
          denseViewer: summarize(samples.filter((s) => s.viewer === 'u1')),
        };
        report.push({ ...summary, signatures, samples });
        console.log(JSON.stringify(summary));

        const plans = [];
        for (const event of explainQueries) {
          if (
            !/^\s*(SELECT|WITH)\b/i.test(event.query) ||
            /^\s*SELECT pg_advisory/i.test(event.query)
          )
            continue;
          try {
            const { rows } = await pool.query(
              `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) ${event.query}`,
              JSON.parse(event.params)
            );
            plans.push({ sql: event.query, plan: rows[0]['QUERY PLAN'][0] });
          } catch (error) {
            plans.push({ sql: event.query, error: String(error) });
          }
        }
        await writeFile(join(output, `${name}.json`), JSON.stringify(plans, null, 2));
      }
      await writeFile(join(output, 'results.json'), JSON.stringify(report, null, 2));
    } finally {
      vi.restoreAllMocks();
      await database.$disconnect();
      await pool.end();
    }
  },
  600_000
);

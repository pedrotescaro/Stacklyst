// @vitest-environment node
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Prisma, PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { expect, it } from 'vitest';
import { createGraphDriver } from '@/lib/graph/client';
import { graphFollowQuery, readGraphFollowCandidates } from '@/lib/graph/follow-candidates';
import { getFollowRecommendations } from '@/services/follow-recommendation.service';
import { getFollowRecommendationsWithGraph } from '@/services/graph-follow-recommendation.service';

const pgUrl = process.env.GRAPH_BENCH_DATABASE_URL;
const bolt = process.env.GRAPH_BENCH_NEO4J_URI;
const password = process.env.GRAPH_BENCH_NEO4J_PASSWORD;

function summarize(samples: { ms: number; sql: number }[]) {
  if (!samples.length) return null;
  const times = samples.map((sample) => sample.ms).sort((a, b) => a - b);
  const counts = samples.map((sample) => sample.sql);
  return {
    samples: times.length,
    p50: Number(times[Math.ceil(times.length * 0.5) - 1].toFixed(2)),
    p95: Number(times[Math.ceil(times.length * 0.95) - 1].toFixed(2)),
    postgresStatements: [Math.min(...counts), Math.max(...counts)],
  };
}

it.skipIf(!pgUrl || !bolt || !password)(
  'compares complete SQL and Neo4j recommendations on the read-only Docker fixture',
  async () => {
    const url = new URL(pgUrl!);
    expect(url.protocol).toBe('postgresql:');
    expect(url.hostname).toBe('127.0.0.1');
    expect(url.pathname).toBe('/stacklyst_graph_bench');
    expect(new URL(bolt!).protocol).toBe('bolt:');
    expect(new URL(bolt!).hostname).toBe('127.0.0.1');
    expect(url.searchParams.has('host')).toBe(false);

    const pool = new Pool({ connectionString: url.toString(), max: 1 });
    const database = new PrismaClient({
      adapter: new PrismaPg(pool),
      log: [{ emit: 'event', level: 'query' }],
    });
    const driver = createGraphDriver({ uri: bolt!, username: 'neo4j', password: password! });
    const queries: Prisma.QueryEvent[] = [];
    database.$on('query', (event) => queries.push(event));
    const excluded = ['u200', 'u201', 'u202'];
    const viewers = ['u1', 'u2', 'u3'];
    try {
      expect(await database.user.count()).toBe(4000);
      await driver.verifyConnectivity();
      const graph = (id: string) =>
        getFollowRecommendationsWithGraph(id, 5, { db: database, driver, exclude: excluded });
      const postgres = (id: string) =>
        getFollowRecommendations(id, 5, database, { exclude: excluded });
      // Surface malformed queries or a wrong graph server before taking timing samples.
      const { rows } = await pool.query(
        'SELECT applied_revision::text AS revision FROM graph_backfill WHERE id = 1'
      );
      const args = {
        viewerId: 'u1',
        exclude: excluded,
        revision: rows[0].revision,
        recentSince: Date.now() - 90 * 86400000,
      };
      const warmup = driver.session({ defaultAccessMode: 'READ' });
      try {
        const { cypher, params } = graphFollowQuery(args);
        // Warm the JVM and query plan separately from the real 300 ms read budget.
        const result = await warmup.run(cypher, params, { timeout: 8000 });
        expect(result.records).toHaveLength(1);
      } finally {
        await warmup.close();
      }
      expect(await readGraphFollowCandidates(driver, args)).not.toBeNull();

      for (let i = 0; i < 9; i++) {
        const viewer = viewers[i % viewers.length];
        await postgres(viewer);
        await graph(viewer);
      }

      const samples: {
        viewer: string;
        postgres: { ms: number; sql: number };
        experiment: { ms: number; sql: number };
        returned: 'graph' | 'postgres';
        reason?: string;
        same: boolean;
        sameOrder: boolean;
      }[] = [];

      const measure = async <T>(call: () => Promise<T>) => {
        queries.length = 0;
        const start = performance.now();
        const result = await call();
        return { result, ms: performance.now() - start, sql: queries.length };
      };

      for (let index = 0; index < 90; index++) {
        const viewer = viewers[index % viewers.length];
        const runPostgres = () => measure(() => postgres(viewer));
        const runExperiment = () => measure(() => graph(viewer));
        let sql: Awaited<ReturnType<typeof runPostgres>>;
        let experimental: Awaited<ReturnType<typeof runExperiment>>;
        if (index % 2 === 0) {
          sql = await runPostgres();
          experimental = await runExperiment();
        } else {
          experimental = await runExperiment();
          sql = await runPostgres();
        }
        const sameOrder =
          JSON.stringify(sql.result.map((item) => item.id)) ===
          JSON.stringify(experimental.result.recommendations?.map((item) => item.id));
        samples.push({
          viewer,
          postgres: { ms: sql.ms, sql: sql.sql },
          experiment: { ms: experimental.ms, sql: experimental.sql },
          returned: experimental.result.source,
          reason: 'reason' in experimental.result ? experimental.result.reason : undefined,
          same: JSON.stringify(sql.result) === JSON.stringify(experimental.result.recommendations),
          sameOrder,
        });
      }

      const group = (scope: typeof samples) => ({
        postgres: summarize(scope.map((sample) => sample.postgres)),
        graph: summarize(
          scope.filter((sample) => sample.returned === 'graph').map((sample) => sample.experiment)
        ),
        experiment: summarize(scope.map((sample) => sample.experiment)),
        fallbacks: scope.filter((sample) => sample.returned === 'postgres').length,
        differences: scope.filter((sample) => sample.returned === 'graph' && !sample.same).length,
        orderDifferences: scope.filter((sample) => sample.returned === 'graph' && !sample.sameOrder)
          .length,
      });
      const report = {
        total: group(samples),
        byViewer: Object.fromEntries(
          viewers.map((id) => [id, group(samples.filter((sample) => sample.viewer === id))])
        ),
      };
      const output = process.env.GRAPH_BENCH_OUTPUT ?? '.tmp/graph-follow-benchmark';
      await mkdir(output, { recursive: true });
      await writeFile(
        join(output, 'results.json'),
        JSON.stringify({ ...report, samples }, null, 2)
      );
      console.log(JSON.stringify(report));
      expect(report.total.graph?.samples).toBeGreaterThan(0);
    } finally {
      await database.$disconnect();
      await pool.end();
      await driver.close();
    }
  },
  180_000
);

import { getNeo4jConfig } from '@/lib/config';
import { createGraphDriver } from '@/lib/graph/client';
import { createGraphDatabase } from '@/lib/graph/database';

class GraphCliConfigError extends Error {}

export function requireLocalGraphUrl(value: string, alias: string, allowRemote = false) {
  const url = new URL(value);
  const hostname = url.hostname;
  const loopback = ['localhost', '127.0.0.1', '[::1]'];
  const overrides = ['host', 'hostaddr'].flatMap((param) => url.searchParams.getAll(param));
  if (!allowRemote && ![hostname, ...overrides].every((name) => loopback.includes(name))) {
    throw new GraphCliConfigError(
      alias + ' must point to a local database. Use --allow-remote to opt in.'
    );
  }
}

export async function withGraphCli(
  command: (context: {
    db: ReturnType<typeof createGraphDatabase>;
    driver: ReturnType<typeof createGraphDriver>;
    signal: AbortSignal;
  }) => Promise<void>
) {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const graph = getNeo4jConfig();
  if (!databaseUrl || !graph)
    throw new GraphCliConfigError('Set DATABASE_URL and the NEO4J credentials');
  const allowRemote = process.argv.includes('--allow-remote');
  requireLocalGraphUrl(databaseUrl, 'DATABASE_URL', allowRemote);
  requireLocalGraphUrl(graph.uri, 'NEO4J_URI', allowRemote);

  const db = createGraphDatabase(databaseUrl);
  const driver = createGraphDriver(graph);
  const interrupt = new AbortController();
  const abort = () => interrupt.abort();
  process.once('SIGINT', abort);
  process.once('SIGTERM', abort);
  try {
    await command({ db, driver, signal: interrupt.signal });
  } finally {
    process.off('SIGINT', abort);
    process.off('SIGTERM', abort);
    await Promise.allSettled([db.end(), driver.close()]);
  }
}

export function reportGraphCliError(error: unknown) {
  if (error instanceof GraphCliConfigError) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }
  // Driver errors may contain query parameters.
  const type = error instanceof Error ? error.name : 'UnknownError';
  const code = (error as { code?: unknown } | null)?.code;
  console.error(
    'Graph command failed',
    type,
    typeof code === 'string' && /^[\w.]{1,80}$/.test(code) ? code : ''
  );
  process.exitCode = 1;
}

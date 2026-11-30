import { backfillGraph } from '@/lib/graph/backfill';
import { reportGraphCliError, withGraphCli } from './lib/graph-cli';

void withGraphCli(async ({ db, driver, signal }) => {
  const start = performance.now();
  const result = await backfillGraph(db, driver, { signal, onProgress: console.log });
  console.log(result ?? { step: 'paused' }, {
    elapsedMs: Math.round(performance.now() - start),
  });
}).catch(reportGraphCliError);

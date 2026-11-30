import { setTimeout as wait } from 'node:timers/promises';
import { runGraphWorker } from '@/lib/graph/outbox-worker';
import { reportGraphCliError, withGraphCli } from './lib/graph-cli';

void withGraphCli(async ({ db, driver, signal }) => {
  do {
    const summary = await runGraphWorker(db, driver, 20_000);
    if (summary.processed || summary.failed || summary.deleted || process.argv.includes('--once')) {
      console.log(summary);
    }
    if (process.argv.includes('--once')) {
      if (summary.state === 'unavailable' || summary.failed) process.exitCode = 1;
      break;
    }
    if (summary.state !== 'progress' && !signal.aborted) {
      await wait(1000, undefined, { signal }).catch(() => undefined);
    }
  } while (!signal.aborted);
}).catch(reportGraphCliError);

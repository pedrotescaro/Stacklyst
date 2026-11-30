import { verifyGraph } from '@/lib/graph/verify';
import { reportGraphCliError, withGraphCli } from './lib/graph-cli';

void withGraphCli(async ({ db, driver }) => {
  const result = await verifyGraph(db, driver);
  console.table(result.counts);
  console.table(result.samples);
  const { counts, samples, ...summary } = result;
  void counts;
  void samples;
  console.log(JSON.stringify(summary));
  if (!result.ok) process.exitCode = 1;
}).catch(reportGraphCliError);

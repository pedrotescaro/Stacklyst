import { prisma } from '@/lib/prisma';
import catalog from '@/lib/enade/exams.json';
import type { EnadeConfig } from '@/lib/enade/simulator';
import { attemptPercent, SIMULATION_KINDS } from '@/lib/enade/stats';
import { KIND_LABELS } from '@/lib/enade/attempts';
import { dateTime, shortDate } from '@/lib/enade/format';
import { questionsForTopic } from '@/lib/enade/topics';
import { libraryOutline, loadHistory, requireEnadeUserId } from '@/lib/enade/hub.server';
import { SimulationsView, type EditionSummary } from './SimulationsView';

export const metadata = { title: 'Simulados ENADE · Stacklyst' };

export default async function SimulationsPage() {
  const userId = await requireEnadeUserId();
  const [history, lastCustom] = await Promise.all([
    loadHistory(userId),
    prisma.enadeAttempt.findFirst({
      where: { user_id: userId, kind: 'CUSTOM' },
      orderBy: { created_at: 'desc' },
      select: { state: true },
    }),
  ]);
  const running = history.attempts
    .filter((a) => a.status === 'IN_PROGRESS' && SIMULATION_KINDS.includes(a.kind))
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .map((a) => ({
      id: a.id,
      title: a.title,
      kind: KIND_LABELS[a.kind],
      answered: a.answeredCount,
      total: a.questionCount,
      updated: dateTime(a.updatedAt),
    }));
  const outline = libraryOutline();
  const topics = outline.articles
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      category: a.category,
      count: questionsForTopic(a.slug).length,
    }))
    .filter((t) => t.count > 0);
  const editions = [...catalog].reverse().map(({ year }): EditionSummary => {
    const attempts = history.attempts.filter(
      (a) => a.kind === 'STANDARD' && a.sourceYear === year && a.status !== 'ABANDONED'
    );
    const finished = attempts
      .filter((a) => a.status === 'FINISHED')
      .sort((a, b) => b.finishedAt!.getTime() - a.finishedAt!.getTime());
    return {
      year,
      attempts: finished.length,
      best: finished.length ? Math.max(...finished.map(attemptPercent)) : null,
      last: finished[0]
        ? { percent: attemptPercent(finished[0]), date: shortDate(finished[0].finishedAt!) }
        : null,
      runningId: attempts.find((a) => a.status === 'IN_PROGRESS')?.id ?? null,
    };
  });
  return (
    <SimulationsView
      running={running}
      editions={editions}
      initialConfig={(lastCustom?.state as { config?: EnadeConfig } | null)?.config ?? null}
      topics={topics}
      categories={outline.categories.map((c) => ({ slug: c.slug, title: c.title }))}
    />
  );
}

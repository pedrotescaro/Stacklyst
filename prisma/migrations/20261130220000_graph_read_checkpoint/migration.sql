-- Only a revision published in the same PostgreSQL transaction as the worker's
-- acknowledgements or the backfill cursor may be trusted by graph reads.
ALTER TABLE public.graph_backfill ADD COLUMN IF NOT EXISTS applied_revision BIGINT;

-- Active jobs already have a partial index. Keep freshness checks for failed jobs small too.
CREATE INDEX IF NOT EXISTS graph_outbox_dead_letter_idx ON public.graph_outbox (id)
WHERE dead_letter_at IS NOT NULL;

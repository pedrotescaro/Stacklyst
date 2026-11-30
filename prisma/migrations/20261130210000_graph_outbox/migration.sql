CREATE TABLE IF NOT EXISTS public.graph_outbox (
  id BIGSERIAL PRIMARY KEY,
  entity TEXT NOT NULL,
  op TEXT NOT NULL,
  key JSONB NOT NULL,
  created_at TIMESTAMPTZ(3) NOT NULL DEFAULT clock_timestamp(),
  available_at TIMESTAMPTZ(3) NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ(3),
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  dead_letter_at TIMESTAMPTZ(3),
  CONSTRAINT graph_outbox_op_check CHECK (op IN ('UPSERT', 'DELETE')),
  CONSTRAINT graph_outbox_key_check CHECK (jsonb_typeof(key) = 'object')
);

-- Prisma db push creates the tables on a disposable database for local validation.
-- Install the constraints from this migration even in that case.
DO $checks$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_constraint WHERE conrelid = 'public.graph_outbox'::regclass AND conname = 'graph_outbox_op_check') THEN
    ALTER TABLE public.graph_outbox ADD CONSTRAINT graph_outbox_op_check CHECK (op IN ('UPSERT', 'DELETE'));
  END IF;
  IF NOT EXISTS (SELECT FROM pg_constraint WHERE conrelid = 'public.graph_outbox'::regclass AND conname = 'graph_outbox_key_check') THEN
    ALTER TABLE public.graph_outbox ADD CONSTRAINT graph_outbox_key_check CHECK (jsonb_typeof(key) = 'object');
  END IF;
END;
$checks$;

CREATE INDEX graph_outbox_pending_idx ON public.graph_outbox (id)
WHERE processed_at IS NULL AND dead_letter_at IS NULL;

CREATE INDEX graph_outbox_retention_idx ON public.graph_outbox (processed_at)
WHERE processed_at IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.graph_backfill (
  id INTEGER PRIMARY KEY,
  run_id TEXT NOT NULL,
  watermark BIGINT NOT NULL,
  step INTEGER NOT NULL,
  cursor JSONB,
  copied BIGINT NOT NULL DEFAULT 0,
  finished_at TIMESTAMPTZ(3)
);

CREATE SEQUENCE public.graph_projection_revision_seq AS BIGINT;

ALTER TABLE public.graph_outbox ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.graph_backfill ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.graph_outbox, public.graph_backfill FROM PUBLIC;
REVOKE ALL ON SEQUENCE public.graph_outbox_id_seq, public.graph_projection_revision_seq FROM PUBLIC;

-- The trigger also serves source writes by REST roles without queue privileges.
CREATE FUNCTION public.capture_graph_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $capture$
DECLARE
  old_key JSONB;
  new_key JSONB;
  changed BOOLEAN := false;
BEGIN
  CASE TG_ARGV[0]
    WHEN 'user' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('id', OLD.id);
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('id', NEW.id);
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := OLD.created_at IS DISTINCT FROM NEW.created_at OR
        date_bin('15 minutes', OLD.last_active_at, TIMESTAMP '2000-01-01')
          IS DISTINCT FROM date_bin('15 minutes', NEW.last_active_at, TIMESTAMP '2000-01-01');
      END IF;
    WHEN 'post' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('id', OLD.id);
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('id', NEW.id);
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := (OLD.author_id, OLD.created_at, OLD.audience, OLD.language) IS DISTINCT FROM (NEW.author_id, NEW.created_at, NEW.audience, NEW.language);
      END IF;
    WHEN 'answer' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('id', OLD.id);
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('id', NEW.id);
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := (OLD.author_id, OLD.post_id, OLD.parent_id) IS DISTINCT FROM (NEW.author_id, NEW.post_id, NEW.parent_id);
      END IF;
    WHEN 'follow' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('followerId', OLD."followerId", 'followingId', OLD."followingId");
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('followerId', NEW."followerId", 'followingId', NEW."followingId");
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := OLD."createdAt" IS DISTINCT FROM NEW."createdAt";
      END IF;
    WHEN 'block' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('blockerId', OLD."blockerId", 'blockedId', OLD."blockedId");
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('blockerId', NEW."blockerId", 'blockedId', NEW."blockedId");
      END IF;
    WHEN 'postVote' THEN
      IF TG_OP <> 'INSERT' AND OLD.value = 1 THEN
        old_key := jsonb_build_object('postId', OLD.post_id, 'userId', OLD.user_id);
      END IF;
      IF TG_OP <> 'DELETE' AND NEW.value = 1 THEN
        new_key := jsonb_build_object('postId', NEW.post_id, 'userId', NEW.user_id);
      END IF;
    WHEN 'answerVote' THEN
      IF TG_OP <> 'INSERT' AND OLD.value = 1 THEN
        old_key := jsonb_build_object('answerId', OLD.answer_id, 'userId', OLD.user_id);
      END IF;
      IF TG_OP <> 'DELETE' AND NEW.value = 1 THEN
        new_key := jsonb_build_object('answerId', NEW.answer_id, 'userId', NEW.user_id);
      END IF;
    WHEN 'reaction' THEN
      IF TG_OP <> 'INSERT' THEN
        old_key := jsonb_build_object('postId', OLD.post_id, 'userId', OLD.user_id);
      END IF;
      IF TG_OP <> 'DELETE' THEN
        new_key := jsonb_build_object('postId', NEW.post_id, 'userId', NEW.user_id);
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := OLD.type IS DISTINCT FROM NEW.type;
      END IF;
    WHEN 'study' THEN
      IF TG_OP <> 'INSERT' AND (OLD.xp > 0 OR OLD.last_activity_at IS NOT NULL) THEN
        old_key := jsonb_build_object('userId', OLD.user_id, 'code', OLD.language);
      END IF;
      IF TG_OP <> 'DELETE' AND (NEW.xp > 0 OR NEW.last_activity_at IS NOT NULL) THEN
        new_key := jsonb_build_object('userId', NEW.user_id, 'code', NEW.language);
      END IF;
      IF TG_OP = 'UPDATE' THEN
        changed := OLD.xp IS DISTINCT FROM NEW.xp;
      END IF;
    ELSE
      RAISE EXCEPTION 'Unknown graph capture entity';
  END CASE;

  IF old_key IS NOT NULL AND old_key IS DISTINCT FROM new_key THEN
    INSERT INTO public.graph_outbox (entity, op, key) VALUES (TG_ARGV[0], 'DELETE', old_key);
  END IF;
  IF new_key IS NOT NULL AND (changed OR new_key IS DISTINCT FROM old_key) THEN
    INSERT INTO public.graph_outbox (entity, op, key) VALUES (TG_ARGV[0], 'UPSERT', new_key);
  END IF;

  RETURN NULL;
END;
$capture$;

REVOKE ALL ON FUNCTION public.capture_graph_change() FROM PUBLIC;

DO $privileges$
DECLARE
  role_name TEXT;
BEGIN
  FOR role_name IN SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated', 'service_role') LOOP
    EXECUTE format('REVOKE ALL ON public.graph_outbox, public.graph_backfill FROM %I', role_name);
    EXECUTE format('REVOKE ALL ON FUNCTION public.capture_graph_change() FROM %I', role_name);
    EXECUTE format('REVOKE ALL ON SEQUENCE public.graph_outbox_id_seq, public.graph_projection_revision_seq FROM %I', role_name);
  END LOOP;
END;
$privileges$;

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF id, created_at, last_active_at OR DELETE ON public."User"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('user');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF id, author_id, created_at, audience, language OR DELETE ON public."Post"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('post');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF id, author_id, post_id, parent_id OR DELETE ON public."Answer"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('answer');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF "followerId", "followingId", "createdAt" OR DELETE ON public."Follow"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('follow');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF "blockerId", "blockedId" OR DELETE ON public."user_blocks"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('block');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF post_id, user_id, value OR DELETE ON public."PostVote"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('postVote');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF answer_id, user_id, value OR DELETE ON public."AnswerVote"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('answerVote');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF post_id, user_id, type OR DELETE ON public."Reaction"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('reaction');

CREATE TRIGGER stacklyst_graph_capture
AFTER INSERT OR UPDATE OF user_id, language, xp, last_activity_at OR DELETE ON public."LanguageTrail"
FOR EACH ROW EXECUTE FUNCTION public.capture_graph_change('study');

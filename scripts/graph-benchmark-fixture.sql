-- Load once into the disposable stacklyst_graph_bench database after prisma db push.
BEGIN;

DO $$ BEGIN
  IF current_database() <> 'stacklyst_graph_bench' THEN
    RAISE EXCEPTION 'Use the disposable stacklyst_graph_bench database';
  END IF;
END $$;

-- Restore the expression index from the migration, which db push cannot generate.
CREATE INDEX "Post_fts_idx" ON "Post" USING gin(to_tsvector('portuguese', title || ' ' || body));

INSERT INTO "User" (id, username, email, last_active_at, avatar_config)
SELECT 'u' || i, 'dev' || i, 'dev' || i || '@example.invalid',
       now() - (i % 90) * interval '1 day', jsonb_build_object('displayName', 'Dev ' || i)
FROM generate_series(1, 4000) AS i;

INSERT INTO "Follow" ("followerId", "followingId", "createdAt")
SELECT 'u' || i, 'u' || target, now() - j * interval '1 hour'
FROM generate_series(1, 4000) AS i
CROSS JOIN LATERAL generate_series(1, CASE i WHEN 1 THEN 500 WHEN 2 THEN 75 ELSE 20 END) AS j
CROSS JOIN LATERAL (SELECT 1 + (17 * i + 37 * j * j + 53 * j) % 4000 AS target) AS links
WHERE i <> target
ON CONFLICT DO NOTHING;

INSERT INTO "user_blocks" ("blockerId", "blockedId")
SELECT 'u' || i, 'u' || (i + 2) FROM generate_series(1, 2000) AS i;

INSERT INTO "LanguageTrail" (id, user_id, language, xp, last_activity_at)
SELECT 't' || i || '-' || j, 'u' || i,
       (enum_range(NULL::"Language"))[1 + (i + j) % 9], j * 40, now()
FROM generate_series(1, 4000) AS i CROSS JOIN generate_series(1, 3) AS j;

INSERT INTO "Post" (id, author_id, title, body, language, audience, created_at, upvotes)
SELECT 'p' || i, 'u' || (1 + (i * 1543) % 4000),
       CASE WHEN i % 15 = 0 THEN 'Consulta PostgreSQL ' ELSE 'Diário de código ' END || i,
       repeat('Uma nota sobre desenvolvimento de software e aprendizado. ', 6) ||
         CASE WHEN i % 3 = 0 THEN ' #backend #sql' ELSE ' #dev' END,
       (enum_range(NULL::"Language"))[1 + i % 9],
       CASE WHEN i % 10 = 0 THEN 'followers' ELSE 'everyone' END,
       now() - (i / 2) * interval '5 minutes', i % 28
FROM generate_series(1, 30000) AS i;

INSERT INTO "Answer" (id, post_id, author_id, body)
SELECT 'a' || i, 'p' || (1 + (i * 43) % 30000), 'u' || (1 + (i * 179) % 4000),
       'Comentário sobre a publicação ' || i
FROM generate_series(1, 90000) AS i;

INSERT INTO "PostVote" (id, post_id, user_id, value)
SELECT 'v' || i || '-' || j, 'p' || i, 'u' || (1 + (i * 17 + j * 571) % 4000),
       CASE WHEN i % 6 = 0 THEN -1 ELSE 1 END
FROM generate_series(1, 30000) AS i CROSS JOIN generate_series(1, 8) AS j;

INSERT INTO "Reaction" (id, post_id, user_id, type)
SELECT 'r' || i, 'p' || i, 'u' || (1 + (i * 997) % 4000), 'HEART'
FROM generate_series(1, 30000) AS i;

INSERT INTO "Quiz" (id, post_id, question, options, correct_index)
SELECT 'q' || i, 'p' || i, 'Qual caminho seguir?', '["A", "B"]', 0
FROM generate_series(1, 30000, 4) AS i;

INSERT INTO "PostPoll" (id, post_id, question, expires_at)
SELECT 'poll' || i, 'p' || i, 'Você concorda?', now() + interval '1 day'
FROM generate_series(2, 30000, 5) AS i;

INSERT INTO "PostPollOption" (id, poll_id, position, text)
SELECT id || '-' || i, id, i, 'Opção ' || i
FROM "PostPoll" CROSS JOIN generate_series(0, 1) AS i;

INSERT INTO knowledge_nodes
  (id, slug, title, description, type, category, difficulty, xp_reward, position_x, position_y, is_published, updated_at)
SELECT 'k' || i, 'node-' || i, 'Tópico ' || i, 'Descrição ' || i,
       (enum_range(NULL::"KnowledgeNodeType"))[1], 'fundamentos', 1, 10, i % 10, i / 10, true, now()
FROM generate_series(1, 100) AS i;

INSERT INTO knowledge_edges (id, source_node_id, target_node_id, relation)
SELECT 'edge' || i, 'k' || i, 'k' || (i + 1), 'REQUIRED'
FROM generate_series(1, 99) AS i;

INSERT INTO learning_paths (id, slug, title, description, accent_color, is_published, is_featured, updated_at)
SELECT 'path' || i, 'path-' || i, 'Trilha ' || i, 'Descrição ' || i, '#333333', true, i = 1, now()
FROM generate_series(1, 10) AS i;

INSERT INTO learning_path_nodes (id, learning_path_id, knowledge_node_id, position)
SELECT 'pathnode' || i, 'path' || (1 + (i - 1) / 10), 'k' || i, i % 10
FROM generate_series(1, 100) AS i;

INSERT INTO exercises
  (id, slug, knowledge_node_id, title, summary, problem, objective, language, difficulty,
   base_xp, starter_code, function_name, constraints, hints, is_published, updated_at)
SELECT 'e' || i, 'exercicio-' || i, 'k' || (1 + (i - 1) / 3),
       'Exercício ' || i, 'Resumo ' || i, 'Problema', 'Objetivo', 'JS', 1, 10, '', 'solve',
       ARRAY[]::text[], ARRAY[]::text[], true, now()
FROM generate_series(1, 300) AS i;

INSERT INTO user_node_progress (id, user_id, knowledge_node_id, status, mastery, updated_at)
SELECT 'prog' || u || '-' || k, 'u' || u, 'k' || k, 'COMPLETED', 70, now()
FROM unnest(ARRAY[1, 2, 3]) AS u CROSS JOIN generate_series(1, 8) AS k;

COMMIT;
ANALYZE;

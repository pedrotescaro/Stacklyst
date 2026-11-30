// Stable identities for the PostgreSQL read projection.
CREATE CONSTRAINT stacklyst_user_id IF NOT EXISTS
FOR (n:User) REQUIRE n.id IS UNIQUE;

CREATE CONSTRAINT stacklyst_post_id IF NOT EXISTS
FOR (n:Post) REQUIRE n.id IS UNIQUE;

CREATE CONSTRAINT stacklyst_answer_id IF NOT EXISTS
FOR (n:Answer) REQUIRE n.id IS UNIQUE;

CREATE CONSTRAINT stacklyst_hashtag_name IF NOT EXISTS
FOR (n:Hashtag) REQUIRE n.name IS UNIQUE;

CREATE CONSTRAINT stacklyst_language_code IF NOT EXISTS
FOR (n:Language) REQUIRE n.code IS UNIQUE;

CREATE CONSTRAINT stacklyst_knowledge_node_id IF NOT EXISTS
FOR (n:KnowledgeNode) REQUIRE n.id IS UNIQUE;

CREATE CONSTRAINT stacklyst_knowledge_node_slug IF NOT EXISTS
FOR (n:KnowledgeNode) REQUIRE n.slug IS UNIQUE;

CREATE CONSTRAINT stacklyst_learning_path_id IF NOT EXISTS
FOR (n:LearningPath) REQUIRE n.id IS UNIQUE;

// Support recent-user discovery and the chronological post cursor.
CREATE RANGE INDEX stacklyst_user_last_active_at IF NOT EXISTS
FOR (n:User) ON (n.lastActiveAt);

CREATE RANGE INDEX stacklyst_post_created_at_id IF NOT EXISTS
FOR (n:Post) ON (n.createdAt, n.id);

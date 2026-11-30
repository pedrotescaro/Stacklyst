// Fence a writer that loses its PostgreSQL lock while Bolt still owns a transaction.
CREATE CONSTRAINT stacklyst_projection_fence_id IF NOT EXISTS
FOR (n:GraphProjectionFence) REQUIRE n.id IS UNIQUE;

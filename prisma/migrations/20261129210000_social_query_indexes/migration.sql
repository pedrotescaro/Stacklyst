CREATE INDEX "Answer_post_id_idx" ON "Answer"("post_id");
CREATE INDEX "Answer_author_id_post_id_idx" ON "Answer"("author_id", "post_id");
CREATE INDEX "Quiz_post_id_idx" ON "Quiz"("post_id");
CREATE INDEX "PostVote_user_id_value_post_id_idx" ON "PostVote"("user_id", "value", "post_id");
CREATE INDEX "Reaction_user_id_post_id_idx" ON "Reaction"("user_id", "post_id");

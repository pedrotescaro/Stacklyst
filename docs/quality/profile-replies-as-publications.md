# Replies as posts on the profile

Postagens (Posts) combines the person's original posts and replies in a single list, ordered by the creation date of each contribution. The header's post count uses the same definition: original posts plus visible replies. Curtidas (Likes) combines liked posts and replies, preserving the item that received the like.

Each reply appears in a conversation: the original post at the top, the earlier reply when there is one and the person's contribution below. The context does not count as a new post and does not receive the reply's controls. Liking and sharing act on the reply that is shown. The presentation removes simulated view counts and local controls that did not persist reposts or bookmarks.

The endpoint `/api/profile/[username]/activity` combines two limited queries before cutting the final page. The cursor includes type, date and identifier, avoiding repetitions or losses when posts and replies have the same time or identifier. Search and blocks are applied before pagination. Replies whose original post or immediate author is blocked are not returned. Quizzes in the context still do not reveal the correct answer.

## Verification on October 29, 2026

- Service tests: ordering, ties, query limit, likes on replies, search, total posts, quiz protection and invalid cursors.
- Dedicated local PostgreSQL: five tests passed, including full pagination with equal dates and identifiers that coincide between tables, likes, search and blocks of the post and of the earlier reply.
- Interface tests: replies in Postagens and Curtidas, the original post above, a nested reply sequence, the correct target of the like, an error with reversal and links to the conversation.
- Twenty targeted tests passed; the build, the code execution smoke test, the typecheck and ESLint of the changed files passed without errors.
- Local captures at 1440, 390 and 320 px use real components and the build's Inter font, with demonstration data and the side navigation replaced in the fixture. The two replies appear on the profile even without original posts, with two posts in the header and no horizontal scrolling.
- At the three widths, the axe audit of the component pointed out no WCAG 2.2 AA violations or JavaScript errors. The independent review confirmed the order of the conversation and the adjustment on narrow screens.

The local evidence is in `.tmp/profile-reply-*.log` and `.impeccable/review/profile-replies/`. There was no schema change or data migration. The database validation uses only the dedicated local PostgreSQL, and the captures do not represent an authenticated production session.

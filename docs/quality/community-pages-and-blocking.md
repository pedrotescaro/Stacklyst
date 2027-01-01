# Community pages, blocking and levels

## Behavior

- `/about` and `/guidelines` are public, responsive pages available in Portuguese and English. They use the existing brand and themes, an index with anchors and real links between the institutional pages.
- The level is visible from level 1 in the feed, in post details, in comments and in the profile's reply histories.
- Other people's profile and post menu offer blocking with confirmation. Configurações → Usuários bloqueados (Settings → Blocked users) lets people consult and remove their own blocks.
- A block is a private, directional relation with a mutual effect: both accounts stop seeing the content and cannot start new interactions with each other. An unblock removes only the relation created by the authenticated person.
- Blocking removes follow links and notifications between the accounts and rejects pending duel invitations. Unblocking does not recreate the follow links.
- Feed, count of new posts, search, profiles, media, replies, bookmarks, conversations and suggestions respect blocks. Content filters are applied before pagination.
- The APIs check blocks before new messages, replies, votes, reactions, bookmarks, invitations and accepting answers. The app's message routes also follow this rule.
- Public content remains public for visitors without an authenticated identity. A block between accounts is not a private profile setting.

## Database and release

The Prisma model `UserBlock` corresponds to the `user_blocks` table. The additive migration is in `prisma/migrations/20261029000000_user_blocks/migration.sql` and includes a composite key, foreign keys, a reverse index, a ban on blocking oneself, RLS and removal of direct client access. Reads and writes happen through the authenticated server routes.

Apply the migration to the database of the target environment **before** publishing the code that queries the new table. Generate the Prisma client with the updated schema. Functional validation was done on the local PostgreSQL dedicated to tests. In the preparation for the release on October 29, 2026, only the migration `20261029000000_user_blocks` was applied to the production database and recorded in the Prisma history, without changing existing records. The check confirmed RLS enabled, four constraints and no direct access for `anon` and `authenticated`.

## Evidence

- Service tests check both directions, blocking oneself, a nonexistent account, idempotency, the private listing and removing only one's own block.
- HTTP tests check that blocked interactions are refused before writes, even through a direct API call.
- Tests with a real PostgreSQL check persistence, removal of links and notifications, the filter before pagination and visibility restored only after both blocks are removed.
- Interface tests check confirmation, cancellation, network failure and unblocking; the levels regression covers from zero XP.
- Captures and the automated audit of the public pages are done on a local production build, on desktop and phone. This does not represent authenticated validation in production or validation on a physical device.

The local logs of the run are in `.tmp/block-*.log`; the captures and the accessibility report are in `.impeccable/review/community/`.

Result on October 29, 2026:

- `npx vitest run src --maxWorkers=4`: 952 tests passed; 29 conditional tests were skipped.
- Dedicated local PostgreSQL: 3 integration tests passed, with RLS enabled on the new table.
- `npm run build`, the code execution smoke test and `npm run typecheck`: passed.
- ESLint of the changed files: zero errors. `npm run lint -- --ignore-pattern '.tmp/**'`: zero errors, with existing warnings. The exclusion avoids analyzing temporary bundles of earlier exports; the command without that exclusion finds errors in those generated files.
- `/about` and `/guidelines`, at 1440 × 1000 and 390 × 844: HTTP 200, zero violations in axe WCAG 2.2 AA, no horizontal overflow, no JavaScript errors and zero CLS in the local environment.
- Independent interface review: `ship` for the requested contrast adjustment. The confirmation button uses black text on the brand blue; the error text follows the theme. The blocking control was reviewed through the code, without simulating an authenticated production session.

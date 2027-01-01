# Title collection

The `/achievements` page uses the same structure as notifications: shared navigation, a central column and a supporting sidebar on desktop. On the phone, the collection keeps a compact header, filters that fit the screen and a continuous list with dividers. Each title shows its seal, ownership, description and a “Como obter” (How to get it) box. The seals reuse `ProfileTitle` with the catalog's real colors and a calculated contrast; the page follows the light and dark themes.

The instructions are calculated from each title's rule. They make explicit the quantities, minimum characters, content repetition, recipient of the comments, daily limits, exact hashtags and event periods. Per-day count limits use UTC, like the existing queries. Event dates and the monthly title indicate Brasília time. Missing requirements or unavailable events are identified, without inventing an alternative way to unlock them.

## New titles

- **Muuuu:** an original comment or reply, with at least 12 characters, addressed to another member, on day 1 of any month in `America/Sao_Paulo`. History also counts. One's own, short or repeated comments do not qualify.
- **Estrela** (Star): a valid post with the exact hashtag `#estrela`, on any date.
- **Pastel:** a valid post with the exact hashtag `#pastel`, on any date.
- **Abóbora** (Pumpkin): a valid post with the Halloween 2026 event hashtag during the configured period.

Valid posts have a title of at least four characters and a body of at least 40. Hashtags accept differences between upper and lower case, but not partial matches such as `#estrelaExtra`. Repeated content is deduplicated and the limit remains five posts per UTC day.

The new IDs are added to old catalogs without replacing customized entries or removing achievements already received. The administrative editor lets people configure the new goal types and the required hashtag. There is no change to the database schema.

Equipping and removing updates the preference version returned by the server, prevents concurrent writes, reports conflicts and restores the earlier state when necessary. The shared identity is updated after saving.

## Check

The browser check covered 320, 390, 430, 768 and 1440 px, light/dark, no horizontal scrolling, filters, search and two successive writes with different versions. The independent visual review approved the organization in relation to the references supplied.

The test `src/services/__tests__/title-rules.postgres.test.ts` is optional and uses `STACKLYST_TITLE_RULES_POSTGRES=1`. It checks the real queries with synthetic data, midnight boundaries in Brasília, historical comments, deletions and hashtags, always ending the transaction with a rollback. No test user or content stays in the database.

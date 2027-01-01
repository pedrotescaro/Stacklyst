# Responsive notifications

Implementation of October 30, 2026 based on the supplied reference: a header with back and a blue trash can, horizontal filters and a list with avatar, personalized name, flags, title, action and time. Each row lets people delete their own notification. The trash can in the header confirms before deleting all categories of the account.

`DELETE /api/notifications` and `DELETE /api/notifications/[id]` require authentication and always limit the operation to the session's user. Deletion is persistent; marking as read is still a separate operation. The navigation counter is updated after reading or deleting.

The API includes `avatar_config`, `source_type` and `resource_type` to present the identity and filter the original activity without changing the old types used by other clients. The equipped title “Iniciante” (Beginner) appears without an icon in the shared identity component, including with settings saved earlier. The other titles keep their icons.

## Check

- 24 focused tests passed: loading, identity, filters, individual deletion, confirmation/cancellation, deletion of all categories, network failures, authentication and reply regressions.
- 3 integration tests passed on the dedicated local PostgreSQL: identity, isolation between accounts and persistence of the deletion after a new query. Synthetic data was removed at the end.
- The broad run of `vitest run src` found 988 passed tests, 37 skipped and one old button expectation in the replies test. That expectation was corrected to check the current link and validated again in the focused run.
- TypeScript, ESLint of the changed files (no errors; one existing warning about flag images), the production build and the code executor's smoke test passed.
- Local fixture with the real components: 320, 390 and 1440 px, light and dark themes, a long name, multiple flags, confirmation and deletion. No horizontal page overflow; touch targets of at least 44 px. Axe found no WCAG A/AA violations in the areas checked.
- Captures and local report: `.impeccable/review/notifications/`. The fixture's side navigation is simulated; this check does not replace an authenticated test in production or on a physical device.

There was no schema change and no migration was needed.

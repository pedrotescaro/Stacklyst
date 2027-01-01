# Functional audit of Stacklyst: November 8, 2026

Base analyzed: `3179aa28ed43be5771ba428a42c206aa4ec95179`, with the badge and feed query fixes described below. Site consulted: https://stacklyst.vercel.app.

## Result and scope

The audit ran tests of components, APIs and domain rules; tests with a disposable PostgreSQL; read-only queries to the configured database; HTTP requests to the published site; real code executors; and a visual inspection of the affected PDF.

| Check                                                                   | Final result                                                            |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Main suite                                                              | 1552 passed; 0 failures; 53 separate optional tests                     |
| Optional integrations on an isolated PostgreSQL                         | 52 passed, in 19 files                                                  |
| Published editorial collection, read-only                               | 1 passed                                                                |
| Additional tests that reproduce report, duel and job expiry problems    | 5 reproductions confirmed                                               |
| Feed filters, special characters, pagination and counting in PostgreSQL | 1 passed, with rollback                                                 |
| Affected certificate and rendering without system fonts                 | 1 passed; PDF rendered and inspected                                    |
| Real executors                                                          | JavaScript, TypeScript, Python, Rust, Go and Java passed                |
| TypeScript and production build                                         | Passed, including the smoke test of the compiled judge and certificates |
| Global lint                                                             | No errors; 411 warnings in the initial run                              |
| Mundinho character art                                                  | Check passed                                                            |

The main suite's 53 optional tests were exercised separately: 52 in the isolated environment and 1 by reading the collection already published. The tests that reproduce problems confirm the current defective behavior; their passing does not mean those problems were fixed.

### Coverage by area

| Area                                   | What was checked                                                                                                                                       | Limit of the evidence                                                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Jobs and recruiting                    | Public listing, filters, details, application and panel in component tests; isolation of companies, stages, feedback and notifications with PostgreSQL | No application was sent to a real company during the audit                                                              |
| Reports and administration             | Access protection, deletion of a reported post, cascades, audit record and preservation of the last administrator                                      | The creation of problematic reports was reproduced with simulated dependencies; there was no real report against a user |
| Lessons and exercises                  | Catalog, JS/TS reference solutions in the sandbox, runs in six languages, progress recording, concurrency and XP idempotency                           | A simple program and smoke lessons do not cover every possible code submitted by users                                  |
| Duels and evaluations                  | Matchmaking, judging, tiebreak criteria, atomicity, evaluator queue and notifications; running the compiled modules                                    | No match between two real sessions of the published site was held                                                       |
| Events                                 | Listing and route contracts; a real query of the challenges of the existing event                                                                      | The challenges route returns 500 in production, according to finding A01                                                |
| Feed, profiles, chat and notifications | Component tests, pagination, search, privacy, two-way blocking, favorites, messages and persistence in PostgreSQL                                      | An authenticated session in the browser was not walked through visually                                                 |
| Certificates and badges                | Integrity of the record, idempotent issuing, revocation, art per language, links and QR of the PDF; fix and visual comparison of the reported case     | The corrected appearance has to be served by the deployment that contains the change                                    |
| Mundinho and arena                     | Rules, inventory, challenges, a match with authoritative state in PostgreSQL and the sprite check                                                      | Not equivalent to validation on all physical devices                                                                    |

## Confirmed problems that remain open

### A01: Event challenges return error 500

**Priority: high. Evidence: real HTTP and a database query.**

`GET /api/events/[evento existente]/challenges` (an existing event) answered `500 INTERNAL_ERROR`. The comparison of the 61 Prisma models with the configured database found that the `EventChallenge` table was missing; no expected column of the other models or expected value of the enums was missing. The history consulted does not record the migration `20260914233000_add_event_challenges` as applied.

The service queries that table directly both to list and to replace challenges. The general event listing answers 200, so it does not prove that the challenge detail works.

Sources: [service](../../src/services/event-challenge.service.ts#L43), [route](../../src/app/api/events/[id]/challenges/route.ts#L7), [existing migration](../../prisma/migrations/20260914233000_add_event_challenges/migration.sql#L2).

**Recommended action:** reconcile the history and the schema of the environment that serves the site using the existing migration, and test reading and editing challenges with a test event. No migration was applied to the remote database in this audit.

### A02: The technical stages of jobs do not lead to the activity

**Priority: high for the technical recruiting flow. Classification: functional gap.**

The model accepts `challenge_id`, but the points found in the code only receive and store that value. Candidates are told to check the company's feedback; the screen does not offer an associated action to start/submit the application's challenge and does not link the duel to the stage. In the existing job consulted, the technical stages do not have a `challenge_id` either.

The application, the stage change and the feedback worked in the tests. The complete technical flow, from the invitation to the activity to the result returning to the application, is not implemented in these paths.

Sources: [stage persistence](../../src/services/job.service.ts#L238), [guidance to the candidate](../../src/app/jobs/[id]/JobDetailContent.tsx#L61), [model](../../prisma/schema.prisma#L478).

**Recommended action:** define the activity of each stage, validate the link and make the action available to the candidate; record the result in the hiring process with the corresponding access controls.

### A03: The duel execution limit becomes a generic failure

**Priority: medium. Evidence: reproduction of the routes with the limiter exceeded.**

In the submission, `RateLimitError` is caught by the generic `catch` and becomes a 500 response. In the test run, the error leaves the function without a handled HTTP response. The user should receive a 429 and guidance to wait, not a generic server failure message.

Sources: [submission](../../src/app/api/duels/[id]/solution/route.ts#L113), [run](../../src/app/api/duels/[id]/run/route.ts#L23).

**Recommended action:** standardize the error handling of these routes and preserve status 429 and the retry information. It was not necessary to exceed the quota of a real account to reproduce the problem.

### A04: Reports have validation and concurrency failures

**Priority: medium. Evidence: two controlled reproductions.**

Sending a reason that is not a string, such as `{ "reason": 123 }`, reaches `reason.trim()` and returns 500 instead of 400. The path of `findFirst` followed by `create` can also collide with the unique constraint when two requests for the same report happen together; the `P2002` violation is converted to 500.

Sources: [validation](../../src/app/api/posts/[id]/report/route.ts#L17), [query and creation](../../src/app/api/posts/[id]/report/route.ts#L31), [unique constraint](../../prisma/schema.prisma#L1223).

**Recommended action:** validate the type and size of the reason and use an idempotent operation on the existing unique key.

### A05: There is no way to close a report while keeping the post

**Priority: medium. Classification: functional moderation gap.**

The panel offers viewing and deleting the post. The administrative API offers GET and a DELETE associated with deleting the post. There is no action to conclude an unfounded report while preserving the post, with a reason and a record of the decision.

Sources: [administrative API](../../src/app/api/admin/reports/route.ts#L18), [panel](../../src/app/admin/AdminContent.tsx#L813), [action available in the service](../../src/services/admin.service.ts#L252).

**Recommended action:** add a resolution of the report, separate from deleting the content, and record the moderation decision.

### A06: Invalid job filters return 500 in production

**Priority: medium. Evidence: real HTTP requests.**

`/api/jobs?level=INVALID` and `/api/jobs?status=INVALID` returned 500. The parameters are converted by a TypeScript cast, which does no validation at runtime. The valid route `/api/jobs` answered 200.

Source: [listing parameters](../../src/app/api/jobs/route.ts#L45).

**Recommended action:** validate enums before the query and answer 400 for unknown values. The problem is in the API's input; it was not demonstrated that the interface's valid options fail.

### A07: An expired job still accepts applications if the status stays OPEN

**Priority: medium. Evidence: controlled reproduction; there is no expired OPEN job in the data consulted.**

The service checked only `status === 'OPEN'` and accepted a synthetic application for a job whose `expires_at` was in the past. The expiry field is not respected in this path.

Sources: [acceptance of an application](../../src/services/job.service.ts#L278), [expiry field](../../prisma/schema.prisma#L469).

**Recommended action:** apply the same expiry rule in the listing, in the details and when writing the application.

### A08: The CI is not triggered by a direct push to main

**Priority: medium, operational. Evidence: repository configuration.**

The CI workflow is configured only for `pull_request` targeting main. A direct push, like the one used in the earlier release, triggers the Vercel deployment, but not this GitHub Actions test suite.

Source: [workflow](../../.github/workflows/ci.yml#L3).

**Recommended action:** also run the CI on `push` to main or require the pull request flow with the applicable checks.

## Fixes made in this session

### Badge on the certificate

The public certificate pointed out by the user was checked: Python language, type `practice`, correct caption **PRÁTICA CONCLUÍDA** (Practice completed). The remote PDF reproduced the ribbon with little squares.

The shared art used `<text>` inside the SVG that the server rasterizes. The fix replaces only that caption with vector outlines derived from `Sora-Bold.ttf`, already included in the project. It keeps the language's original logo, colors, composition, accessibility through the SVG title and the immutable data of the credential.

A reproducible generator was added, with validation of glyphs and width and a `--check` mode. The six captions were tested. The same certificate was regenerated, its integrity hash was validated and the PDF was rendered with Poppler. The badge also produced identical PNGs in processes with normal fonts and with an empty Fontconfig configuration.

Files: [renderer](../../src/lib/credentials/badge-art.ts#L140), generated outlines (`badge-lettering.ts`) and generator (`build-credential-badge-lettering.mjs`), removed later along with the badge ribbon.

### Empty query in the search tests

The earlier feed change added `{}` to the `AND` array even without a feed definition. This broke two structural expectations in `post-search.test.ts`, but did not demonstrate a loss of the search or privacy filters. The service now adds preference conditions only when there is a selected feed. The original expectations are preserved, without weakening the tests.

Source: [query](../../src/services/post.service.ts#L271).

## Environment, limitations and evidence

- The test Docker/PostgreSQL was dedicated to this audit, limited to localhost. Test writes and deletions stayed in that environment; the queries to the project's configured database were read-only.
- Chrome control was ended by the tool because it could not confirm the current URL on Windows. The audit does not include an end-to-end authenticated visual walkthrough in production. HTTP requests without a session confirmed 401 in the administrative APIs and 307 to the login on the private pages consulted.
- The first general run had 5 failures: two search expectations and three timeouts. The two PDF tests passed in isolation; the Python example passed outside the sandbox. The query adjustment and the final run are counted above.
- The functional tests passed in their environments, but findings A01–A08 remain open according to the individual evidence. In particular, tables present in the disposable database do not prove that the migration was applied to the published site.
- Diagnostic logs and JSONs are in `.tmp/site-audit-*`. They include the main and integration runs, summarized HTTP responses, the schema inventory, executors and the rendering of the certificate. Connection credentials and candidates' private data are not reproduced in this report.

Suggested order of work: restore event challenges; complete the link of the technical stages; fix the quota and report responses; add the unfounded resolution; handle filters and job expiry; adjust the CI trigger.

## Resolution of the audit's problems (A01 to A08)

All eight problems identified in the audit were fixed and validated:

- **A01 (Event challenges):** Migration `20261108161652_restore_event_challenges` created and applied with Row Level Security (RLS) enabled and reconciliation in the Prisma history. The route `/api/events/[id]/challenges` answers 200 with the collection of challenges and limits.
- **A02 (Technical stages of jobs):** Implemented the `JobActivityService` service and the `JobStageActivity` and `JobStageAssignments` components, letting recruiters link exercises or duels to hiring stages, candidates start and complete their activities, and scores persist directly in the hiring process.
- **A03 (Duel quota 429):** The duel run and submission routes now handle `RateLimitError` by propagating HTTP status 429, the `Retry-After` header and a readable message to the user.
- **A04 (Validation and concurrency in reports):** A Zod schema was added to validate the type and size of the reason (1 to 1000 characters), with idempotent handling of concurrency on the unique constraint.
- **A05 (Resolving reports without deletion):** Added a PATCH route `/api/admin/reports` and an action in the administrative panel to close an unfounded report with a mandatory justification and an audit event, keeping the post intact.
- **A06 (Invalid job filters):** Query parameters (`level`, `modality`, `contract`, `status`) validated through Zod in the `/api/jobs` route, rejecting unknown values with HTTP 400.
- **A07 (Job expiry):** The `expires_at` check was integrated into the public listing and the submission of applications, rejecting applications to expired jobs with the code `JOB_CLOSED` (HTTP 409).
- **A08 (CI trigger):** Configured the `push: branches: [main]` event in the `.github/workflows/ci.yml` workflow.

# Contracts, security, failures and operations

## The path of a request

Interface → route → identity → validation → resource authorization → domain rule → persistence/effects → serialization → response. Not every file follows exactly the same distribution, but these responsibilities have to be located before changing the flow.

[apiHandler](../../../src/lib/api-handler.ts) wraps compatible routes, resolves the session when enabled, offers context and standardizes part of the errors. It also creates a request ID and associates rate limit information with the run through `AsyncLocalStorage`. The presence of the wrapper does not guarantee that the route required a user: check the condition of the endpoint itself.

## Identity and database

[auth-session.ts](../../../src/lib/auth-session.ts) takes part in reading the session; [auth.ts](../../../src/lib/auth.ts) resolves the domain user and offers access requirements. The implementation can use Prisma and a fallback through the data API when the database connection fails under certain conditions.

The ID validated by the provider has to match the user used in the domain. Editable profile metadata, display name and a role sent in the body are not proof of authorization. Administrator, evaluator, owner and participant checks belong to the server.

The runtime prioritizes `DATABASE_URL` when configured; `DIRECT_URL` serves Prisma/administrative flows and the planned fallback. An unreachable database port and an invalid session are different failures, even when both prevent a page from loading.

## Public and internal contracts

A Prisma model describes the persisted record. A public DTO is a safe and useful selection of data. Examples of internal data that require care: solutions, hidden expected answers, private application feedback, tokens, private chat preferences and operational details.

TypeScript helps during development. Zod and domain checks validate the real input. Even after an approved schema, authorization, balance, capacity or a prerequisite may be missing. Never treat `safeParse(...).success` as full approval of the action.

## HTTP errors

| Status | Typical interpretation in this code      | What to check                               |
| ------ | ---------------------------------------- | ------------------------------------------- |
| 400    | Invalid input shape/value                | Schema, type and required fields            |
| 401    | Missing/invalid session                  | Identity and access recovery                |
| 403    | No permission or requirement             | Ownership, role, level, prerequisite        |
| 404    | Resource not found for the flow          | ID, existence and exposure policy           |
| 409    | Conflict of state, capacity or operation | Version, duplicate, closing and concurrency |
| 429    | Request limit reached                    | Limit window and headers                    |
| 500    | Error not classified in the wrapper      | Logs associated with the request ID         |
| 503    | Dependency unavailable                   | Executor, connection or external service    |

The [extracted error catalog](erros-do-codigo.md) presents literals found in the source. It is not a promise that every route always uses the same envelope: some endpoints return `NextResponse.json` directly. Consult the specific adapter.

## Concurrency and idempotency

| Operation        | Resource in dispute            | Relevant protection                                    |
| ---------------- | ------------------------------ | ------------------------------------------------------ |
| Learning credit  | The user's total/history       | Transaction, `learning:<id>` lock and first completion |
| Chest            | Daily claim event              | Unique user/day key and statement                      |
| Event capacity   | Number of places in the event  | Per-event lock and check inside the transaction        |
| Closing a duel   | State and reward of the match  | Conditional update and transaction                     |
| Multiplayer room | Participants, version and turn | Room/user locks and revalidation                       |
| Editorial import | Content of the collection      | Namespace, stable IDs and publisher lock               |

A transaction protects its database operations, not the whole Internet. Compiling code, uploading or delivering a push can fail independently. Do not hold a database lock while waiting for the compiler if the flow can run externally and revalidate when it returns.

## Network and recovery

Recoverable errors have to preserve what was already confirmed. An old submission that returns after the turn changes must not cause new damage. A failed notification must not undo a confirmed application. An unavailable run must not grant progress or spend a learning chance as if the student had made a mistake.

The client must distinguish sending, waiting, confirmed, failed and outdated state. “Try again” is safe only when the operation recognizes repetition or when the interface can tell that the first request was not confirmed.

## Rate limit, logs and auditing

`ratelimit.ts` uses Redis when configured and a local fallback per instance. The local fallback is not a global limit distributed across all instances. Routes choose their limits; the 30/min examples for lessons and messages are not a universal rule for every API.

Operational logs help debug unavailability. `SecurityAuditEvent` records sensitive domain operations. The records must allow investigation without copying credentials or all the private content. The request ID helps correlate a response with the run that produced it.

## Database, migrations and seeds

`schema.prisma` and the migrations describe the evolution. The state of the local schema does not prove application in production. Check history/checksum and environment before migrating. Do not replace that process with a production reset to “align everything”.

The current development seed clears tables. The editorial community has its own incremental importer. Both can create data, but their scopes are radically different. For documentation, neither has to run.

## Tests and what the evidence means

| Check                        | What it demonstrates                               | What it does not demonstrate by itself          |
| ---------------------------- | -------------------------------------------------- | ----------------------------------------------- |
| Typecheck                    | Static compatibility of the compiled types         | Real network contracts and full authorization   |
| Unit test                    | Isolated behavior in the cases covered             | Real database and concurrency between processes |
| Integration with rollback    | Queries/rules in the configured database           | Unrestricted approval of production             |
| Build                        | Generation of the package in the local environment | Publication and operation of external providers |
| Local screenshot/interaction | Presentation and behavior observed                 | Every physical device                           |
| Deploy status                | The provider completed the deployment              | Every authenticated flow was tested             |

This documentation task does not need to repeat the application's expensive tests when it does not change its execution. The relevant checks are the consistency of sources, links, excerpts and diagrams, and the absence of credentials in the material produced.

## Mobile

The Expo client uses its own contracts and state in `apps/mobile`. The mobile endpoints reuse parts of the domain and have session and serialization adapters. Mundinho's generated document has to be updated when the embedded experience changes; changing only Markdown does not require regenerating art or an APK.

## Maintaining the documentation

1. Update the explanation and the identified rule.
2. Adjust the use case catalog if the flow changed.
3. Update the associated sequence and excerpts.
4. Regenerate the derived inventories and diagrams.
5. Check links and read a sample of the excerpts against the source.
6. Record the date/base and what was actually verified.

Do not copy `.env.local`, connection strings with passwords, service keys or tokens into examples. Variable names are enough to explain the operation.

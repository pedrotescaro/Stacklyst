# Architecture and reading the code

## Product and layers

Stacklyst connects studying programming, practice, community, competition and professional opportunities. Learning is the core of progress. Exercises, competitive duels and Mundinho PvP have their own evaluators and rewards.

| Place                                   | Responsibility                                                   |
| --------------------------------------- | ---------------------------------------------------------------- |
| `src/app`                               | App Router pages, layouts and endpoints                          |
| `src/components`                        | Reusable interface components and interactions                   |
| `src/hooks`, `src/contexts`             | Effects, shared state and preferences                            |
| `src/services`                          | Use cases for posts, jobs, events, evaluation and administration |
| `src/lib`                               | Domain rules, persistence, validation and infrastructure         |
| `prisma/schema.prisma`                  | Entities, relations, indexes and uniqueness                      |
| `prisma/migrations`                     | Versioned evolution of the database                              |
| `apps/mobile`                           | Expo client and Mundinho's native bridge                         |
| `scripts`, `public/assets`, `artifacts` | Tools, production assets and editable sources                    |

## The path of a request

An interaction collects data in the interface, calls a route, resolves the session, validates the payload and applies the use case. The service queries the domain and persists changes; the confirmed response updates the screen. The rule can be in a pure function, a service or a repository, depending on the area.

Example: answering an activity calls the attempt route, which identifies the step in the catalog, grades the answer and only then writes the first eligible completion and the XP. The browser does not send a trusted “got it right” boolean, nor does it decide the reward.

`auth.ts` resolves identity; `api-handler.ts` centralizes context and errors; `errors.ts` distinguishes validation, access and unavailability. `ratelimit.ts` uses Redis when configured and a local fallback per instance. A permission on the screen never replaces the API check.

## Conventions

- `page.tsx`: page. `layout.tsx`: shared structure. `route.ts`: HTTP methods.
- `.tsx`: TypeScript with JSX. `.ts`: contracts and implementation without JSX. `.mjs`: JavaScript modules.
- `'use client'`: component that is interactive in the browser. `server-only`: boundary that prevents sensitive infrastructure from being imported in the client.
- `@/`: alias for `src/`, according to the project's TypeScript settings.
- `Service`: use case. `repository`: domain queries/writes. `schema`: structure validation, often with Zod.
- TypeScript types do not validate JSON at runtime. External data needs real validation.
- `async`/`await`: asynchronous operations. `Promise.all`: aggregation of independent tasks; it does not guarantee atomicity.

## Glossary

| Term               | Meaning                                                                     |
| ------------------ | --------------------------------------------------------------------------- |
| Payload/DTO        | Transported data; it does not need to expose the whole persisted model      |
| Transaction        | Group of changes confirmed or reverted together                             |
| Commit/rollback    | Confirm/undo the transaction                                                |
| Idempotency        | Repeating an operation without duplicating its effect                       |
| Lock               | Serialization of concurrent operations                                      |
| Race condition     | Result that depends on an incorrect order between simultaneous requests     |
| FK/unique/index    | Reference between records/uniqueness constraint/search path                 |
| RLS                | Row-level access control in PostgreSQL                                      |
| State/ref          | State that triggers rendering/mutable reference without automatic rendering |
| Cursor             | Continuation of a paginated query; it is not authorization                  |
| Harness/sandbox    | Program that wraps the solution/limited execution environment               |
| AST/Big-O          | Syntactic representation/estimated order of cost growth                     |
| Snapshot/polling   | Picture of the confirmed state/periodic queries                             |
| Sprite/atlas/frame | Game image/set of cells/animation frame                                     |
| XP/HP/role         | Experience/health points/authorization role                                 |

## How to find a rule

Start at the page, find the transport or `fetch`, open the route and follow the imports to the service/repository. Check the domain's model and test. When reading a function, identify input, validation, effects, return value and errors. A name such as `save` expresses intent; only the implementation and the commit prove persistence.

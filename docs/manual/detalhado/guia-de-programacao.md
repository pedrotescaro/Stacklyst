# Guide to understanding the programming

## Languages and tools, without mixing their roles

| Technology          | Role in the repository                                   | What it does not mean                                          |
| ------------------- | -------------------------------------------------------- | -------------------------------------------------------------- |
| TypeScript          | Types, rules, services, routes, components and scripts   | Does not automatically validate received JSON                  |
| TSX / JSX           | Composition of the React interface                       | A component is not a database table                            |
| JavaScript / MJS    | Execution in the browser, tools and generators           | Must not be confused with code submitted by the student        |
| CSS / Tailwind      | Presentation, states, themes and responsiveness          | Hiding a control does not implement authorization              |
| Prisma Schema       | Contract of the persisted models and client generation   | Does not prove that the migration was applied                  |
| SQL / PostgreSQL    | Data, constraints, indexes, transactions and locks       | A transaction does not automatically cover calls to providers  |
| Python / PowerShell | Documentation, art and operations tools that are present | They are not the platform's main backend                       |
| JSON / Markdown     | Catalogs, structured data and documentation              | They are not trusted code just because they are well formatted |
| React Native / Expo | Mobile client and native integration                     | Does not use the same DOM as a web page                        |

Python, JavaScript, TypeScript, Java, Rust, Go, Kotlin, Swift and C++ also appear as study/execution languages. The list of content, the list of configured runtimes and the languages used to implement the platform are different sets. See the [inventory of the manifests](../referencias/tecnologias.md).

## Folder structure

| Folder                       | Question it helps answer                                              |
| ---------------------------- | --------------------------------------------------------------------- |
| `src/app`                    | Which URL serves this screen or this API?                             |
| `src/components`             | How is the experience composed and how does it react to interactions? |
| `src/contexts` / `src/hooks` | Which state or effect is shared?                                      |
| `src/services`               | Which use case coordinates rules and effects?                         |
| `src/lib/learning`           | How do curriculum, progress, XP and learning rankings work?           |
| `src/lib/exercises`          | How are exercises graded and persisted?                               |
| `src/lib/duels`              | How do invitations, judging and competitive resolution work?          |
| `src/lib/mundinho`           | How do economy, map, combat and multiplayer work?                     |
| `src/lib/credentials`        | How do criteria, snapshots, verification and PDF work?                |
| `prisma`                     | How is state represented and how does it evolve in the database?      |
| `apps/mobile`                | How does the native client use the domain and Mundinho's bridge?      |
| `scripts`                    | How are project artifacts generated, checked or operated?             |
| `docs`                       | Where are the manuals, decisions and historical evidence?             |

## File conventions

`page.tsx` is the entry point of a page. `layout.tsx` composes descendants. `route.ts` implements HTTP methods. A file with `'use client'` defines an interactive component boundary; that does not mean that all data available in it is private. `server-only` prevents improper imports of server modules in the client.

`@/` resolves to `src/`. For scripts run by `ts-node`, the project uses its own configuration and `tsconfig-paths/register` when it needs to resolve those imports outside Next.js. The [editorial importer](../../../scripts/publish-demo-community.ts) is an example.

## How to read a function

Ask six questions, in this order:

1. **Input:** did the arguments come from the session, database, catalog or client?
2. **Contract:** which properties are checked by static types and runtime validation?
3. **Permission:** who can access this specific resource?
4. **Decision:** which condition changes the result or produces an error?
5. **Effect:** which rows are written, which external calls happen and in which transaction?
6. **Output:** is the return value public? Is there an answer key, private data or internal detail to remove?

In the `saveLessonAssessment` function, for example, the user's ID comes from the session resolved by the route, the step type comes from the catalog, correctness comes from the evaluator, and the persistence itself decides whether the completion earns XP for the first time. The client does not choose that credit directly.

## Recurring syntax

```ts
// Teaching example; it is not an additional endpoint of the project.
type Input = { id: string; action?: 'run' | 'submit' };
async function example(input: Input) {
  const action = input.action ?? 'submit';
  return { action, id: input.id };
}
```

`type` describes a structure for the compiler. `?` makes the property optional. A union with `|` limits alternatives in the type. `??` uses the second value only when the first is `null` or `undefined`; it is not equivalent to `||`, which treats every falsy value as absence. `async` returns a Promise. `await` waits for its resolution in that flow.

`?.` allows conditional access to a property; it does not demonstrate that the property exists. `!` after an expression is an assertion to the compiler and does not insert a runtime check. `as` does not magically convert a payload either. That is why Zod and domain checks are still necessary.

`map` transforms a collection; `filter` selects; `find` looks for an element; `some` checks existence; `every` requires all; `reduce` accumulates. A `map(async ...)` produces Promises: coordinating them requires waiting for the whole set when the operation allows concurrency. Writes that depend on order must not run in parallel.

## React: state, reference and effects

- `useState` keeps a state whose change schedules a new render.
- `useRef` keeps a mutable reference between renders, without rendering by itself.
- `useEffect` synchronizes with external systems and must release the timers, listeners and connections it created.
- `useCallback` preserves a function's reference according to its dependencies; it does not prove that its body is pure.
- `key` identifies elements for reconciliation; it does not replace uniqueness in the database.

In multiplayer, the current position and the received version use references to prevent old callbacks from overwriting new state. The synchronization effect limits concurrent requests and clears the timer on exit. That is different from keeping a WebSocket connection.

## Prisma: queries and persistence

`findUnique` looks up a unique key; `findMany` lists; `select` limits fields; `include` aggregates relations. `create` inserts; `update` requires a record; `updateMany` allows a condition and returns a count; `upsert` chooses insertion or update by unique key. `deleteMany` with an empty filter can hit a whole table.

A `where: { id }` query only identifies the resource. Authorization may also require `user_id`, participant, audience, absence of a block and company ownership. The `@@unique` constraints support idempotency, but do not replace all the logic.

A transaction groups database changes. A per-user lock serializes concurrent rewards. A per-event lock protects shared capacity. A conditional state update prevents two resolutions from closing the same duel. The scope of the lock must represent the resource in dispute.

## Three records that are often confused

| Record               | Meaning                                                |
| -------------------- | ------------------------------------------------------ |
| Running code         | The program was processed and produced output/an error |
| Grading              | The result was compared with a contract                |
| Persisted completion | The server wrote the evidence and the eligible effects |

A console without errors can still produce the wrong answer. Passing public tests may not cover the hidden ones. A correct grade in `run` may not record a completion. The code and the documentation must preserve these separations.

## How to change a rule safely

Find the rule in the chapter and in the source; check callers; change contract, rule and serialization when needed; adapt the interface and the mobile client; run the domain's tests; update documentation and generated files. For the curriculum, check published IDs and progress compatibility. For the economy, check the statement and concurrent repetition. For permissions, use at least the owner, a user without access and a privileged role when applicable.

The [commented excerpts](codigo-comentado.md) and the [sequences](sequencias.md) show how to do this reading in real flows.

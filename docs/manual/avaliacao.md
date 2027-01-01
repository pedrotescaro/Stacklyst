# Code evaluation, duels and evaluators

## Three different contracts

| Context          | Decision                                        | Sources                                                             |
| ---------------- | ----------------------------------------------- | ------------------------------------------------------------------- |
| Lesson/exercise  | Step answer or function against tests           | `learning/assessment.ts`, `exercises/evaluator.ts`                  |
| Competitive duel | Correctness and ordered comparison of solutions | `duels/judge.ts`, `duels/resolution-policy.ts`                      |
| Mundinho         | Trace in the scenario and required structures   | `mundinho/codeChallenges.ts`, `mundinho/codeChallengeStructures.ts` |

There is no single grade used equally across the product. Each activity defines its contract.

## Execution

`code-execution/server.ts` selects execution by language/configuration. `javascript-sandbox.ts` uses QuickJS; TypeScript involves transformation. Other paths depend on the configured providers. The languages a user solves problems in and the languages used to build the site are not the same list.

User code must not run through `eval`/`new Function` on the page. The harness wraps the solution with invocations and collects results. Compilation, limits, output and unavailability need to be told apart. An unavailable service does not prove a learning mistake.

## Exercises

Cases declare input, expected result, position and secrecy. The evaluator aggregates results identified by a marker. `run` uses the public preview; `submit` checks the cases needed for completion. The persistence layer decides XP and first completion. Do not return answers or details of hidden tests in the public serialization.

Test a correct solution, a wrong return value, an exception, extra output and an unavailable executor. To debug, separate contract, harness, language/provider, execution, reading the result and commit.

## Competitive duel: cycle

A direct invitation lasts 72 hours, with optional publishing after it expires; when authorized, the public wait lasts 24 hours. Accepting is a commitment; the match has two hours for submissions. Declining/ignoring an invitation is not abandonment.

`duel.service.ts` coordinates use cases; `duels/invitations.ts` maintains invitations; `lifecycle.ts` and `resolution.ts` handle deadlines and closing. The run and solution routes distinguish testing from submitting.

## Judging order

1. Correctness on public and hidden tests.
2. Equality of normalized syntax between accepted solutions.
3. Estimated complexity, when comparable.
4. Useful lines/syntactic statements.
5. Automatic tie when different solutions are still level.

In the current policy, only normalized equality leads to human review. It is not proof of plagiarism. Big-O is a static estimate; an isolated runtime does not prove superiority across environments. See the [full policy](../quality/duel-judging-policy.md), which prevails over the historical summary of a “technical tie” in `docs/RULES.md`.

A win grants 50 XP once; a loss does not remove XP. Not submitting a solution after accepting can count as abandonment. Three abandonments in a row produce a 24-hour cooldown; a submission resets the streak. Judge unavailability must not produce an abandonment penalty.

## Human review

An application requires a full trail or 1,000 XP, a motivation of at least 80 characters and eligible technologies. An administrator reviews it with a justification; editing a role generically does not replace an approved application.

Before the verdict, the service checks role, status, technology and conflict of interest. A participant does not review their own duel. A completed review grants the evaluator 10 XP according to the service. The initial reputation is 100; progression, warnings, observation and suspension are in the [evaluator rules](../RULES.md).

The human verdict is an authorized record, not a sandbox run. Score fields have to respect the API contract.

## Atomicity and notifications

Closing uses a conditional state update to protect the result, XP and notifications from concurrency. Push happens outside the commit. Recovering missing notifications does not reopen a closed result or mean that a review was completed.

## Where to change it

| Change                  | File/area                                                               |
| ----------------------- | ----------------------------------------------------------------------- |
| Tests and correctness   | `duels/judge.ts`                                                        |
| Equality and lines      | `duels/source-analysis.ts`                                              |
| Big-O                   | `duels/complexity.ts`                                                   |
| Comparison order        | `duels/resolution-policy.ts`                                            |
| Writing and recovery    | `duels/resolution.ts`                                                   |
| Eligibility and verdict | `services/evaluator.service.ts`                                         |
| Recipients              | `lib/evaluators/notifications.ts`                                       |
| Interface               | Pages `/duels`, `/evaluations`, `/evaluators/apply` and duel components |

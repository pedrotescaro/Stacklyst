# How duels are judged

Policy version 2, of November 2, 2026. Test correctness is mandatory before comparing efficiency. The policy is specific to Stacklyst; references from programming judges guide the use of public tests, hidden tests and execution limits.

## Exact order of the decision

1. **Correctness.** An `ACCEPTED` solution passed all public and hidden tests within the limit. It beats a partial solution, even if the partial one has fewer lines or runs faster. At the final deadline, between partial solutions, the highest proportion of passed tests wins; the comparison uses the real counters, without rounding the score. Two partial solutions with the same coverage tie automatically.
2. **Code equality.** If both are accepted and the normalized syntax tree is identical, the duel goes to human review. Comments, spaces, line breaks and optional semicolons do not differentiate code. Names, literals and the structure of Python blocks are preserved. It is not a plagiarism detector and does not claim that there was copying. Producing the same output does not indicate equality: that is the purpose of the tests.
3. **Estimated complexity.** For different accepted code, if the two analyses are comparable, the lowest order of growth wins: `O(1)` → `O(log n)` → `O(n)` → `O(n log n)` → `O(n²)` → `O(n³)`. `n` represents the size of the input or the parameter that is traversed. The arrow indicates growing cost. An inconclusive analysis does not win as if it were `O(1)` and does not trigger human review; this criterion is ignored when one of the analyses is inconclusive.
4. **Useful lines.** If complexity does not break the tie, the lowest number of syntactic statements wins: declarations, assignments, returns and control structures. Comments, empty lines and delimiting blocks do not count. A loop counts as a statement and its body also counts. Compacting everything into one physical line does not reduce this count. This is a size tiebreak, not a claim that short code is always more readable.
5. **Automatic tie.** Different code that is still tied ends as `CLOSED`, with the reason `technical_draw`, without a winner and without win XP. The first player, the first submission or the lowest time in milliseconds is not chosen arbitrarily.

The match is resolved when both have an accepted solution, or when the time ends. Each participant's best attempt is chosen with the same criteria used between players: correctness, comparable complexity and useful lines. A worse later attempt does not erase a better solution. When someone's own attempts are equivalent, the oldest one only identifies which record to audit; it does not break ties between players.

## Examples

| First participant                   | Second participant         | Result                                     |
| ----------------------------------- | -------------------------- | ------------------------------------------ |
| All tests; `O(n²)`                  | Fails one test; `O(n)`     | First: correctness comes before efficiency |
| All; `O(n)`; 8 statements           | All; `O(n²)`; 4 statements | First: lowest comparable Big-O             |
| All; `O(n)`; 4 statements           | All; `O(n)`; 7 statements  | First: fewer useful lines                  |
| All; different code; same criteria  | All; 3 ms difference       | Automatic tie: milliseconds do not decide  |
| All; same code, with extra comments | All; same code, compacted  | Human review: identical normalized syntax  |
| 4/5 tests                           | 3/5 tests                  | First, when the deadline ends              |
| 4/5 tests                           | 8/10 tests                 | Automatic tie: same proportion             |

## What the Big-O analysis can claim

`complexity.ts` uses the JavaScript, TypeScript and Python parsers already available in the project. The analysis counts real syntactic structure: nested loops, loops without braces, Python comprehensions, collection callbacks and known operations such as linear search and sorting. Sequential loops use the highest cost, not the sum of the depths. Comments and strings do not create loops or demonstrate a reduction of the input. Python integer division (`//`) is still an operator.

Loops with recognized literal limits are constant; a recognized unconditional reduction of the control variable by a constant factor can be logarithmic. The analysis is structural, with the usual assumptions of constant cost for primitive operations and map/set operations. It does not prove limits of arbitrary algorithms, does not measure memory and does not generally infer data dependencies, recursion, memoization, unreachable code or the cost of external functions. Opaque calls, recursion and unsupported structures have low confidence and do not decide by the complexity criterion. A static classification is still an estimate, even when it is comparable.

The time returned by the executor can include preparation and environment variation. It is used for diagnosis and for the execution limit, not to reward small differences between competitors. The score from 0 to 1000 represents only the proportion of passed tests. The legacy weighted score fields and `complexity_score` are kept for compatibility; the resolution does not add correctness, efficiency and time to choose the winner.

## Human review and delivery

`REVIEW_PENDING` with the reason `identical_code` is the persisted queue. Both solutions and an automatic evaluation with the policy version, submission IDs, criterion and metrics are written in the same transaction. A review does not automatically grant a win or XP.

Forwarding generates persistent notifications for administrators and for active/under observation evaluators of the language, excluding the duel's participants. Each duel/recipient pair has a stable ID: repeating the operation does not duplicate the notification. Push is attempted after the commit; a provider failure does not lose the item in the notification inbox. The review can be opened at `/evaluations?duel=<id>`; access still checks the role, the evaluator's status, the language and conflicts of interest.

When a current request is opened, the routine can recover missing notifications for eligible recipients. The absence of an evaluator does not invent a completed review: the item stays in the queue. Code equality is a reason for analysis, not proof of fraud.

## Failures, concurrency and old requests

Judge unavailability ends the duel without a winner and without XP, abandonment or cooldown caused by the unavailability. Without submissions, or without valid passed tests, no winner is created. Compilation/runtime errors and an exceeded limit are not accepted solutions.

An API failure appears immediately in an alert and opens the Console tab. The previous result is cleared so an old “Accepted” does not stay next to an attempt that failed. The draft remains available for editing and a new attempt. Old notifications whose duel already left the queue show a way to open the result, instead of looking like a lost request.

Closing uses a conditional state update before writing solutions, evaluation, notifications and XP in the same transaction. Only the one that gets that transition completes the operation; concurrent workers do not duplicate rewards. Push stays outside the transaction.

Old ties still pending with the reason `technical_tie` are recalculated from the historical submissions when the duel is opened, the queue is queried or maintenance runs. Old code is not rerun and tests are not invented. Only the estimate and the tiebreak are recalculated. Cases without enough history remain for analysis. Results already closed and completed human evaluations are not changed. The conditional update also protects against an evaluator completing the request during the recovery.

## Where it is implemented

| File                                        | Responsibility                                                         |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| `src/lib/duels/judge.ts`                    | Run public/hidden cases, validate the result and calculate correctness |
| `src/lib/duels/source-analysis.ts`          | Normalize syntax and count useful lines                                |
| `src/lib/duels/complexity.ts`               | Static estimate and confidence                                         |
| `src/lib/duels/resolution-policy.ts`        | Compare attempts and decide by ordered criteria                        |
| `src/lib/duels/resolution.ts`               | Atomic persistence, recovery of old requests and XP                    |
| `src/lib/evaluators/notifications.ts`       | Recipients, persisted notification and push                            |
| `src/app/api/evaluations/route.ts`          | Authorized queue and sending of the verdict                            |
| `src/components/duels/DuelJudgingRules.tsx` | Rules explained inside the arena                                       |

The tests include correctness before efficiency, loops and nested callbacks, formatting differences, strings/literals, Python blocks, partial solutions, unavailability, recovery of old requests and 50 concurrent resolutions with a single reward/notification.

The validation of this revision includes the general suite (1,449 tests passed, 50 skipped by the existing configuration), additional tests focused on correctness, notification delivery and error recovery, typecheck, lint and a production build with a smoke test of the compiled judge. The local check uses the real components and a simulated transport at 1440/820/390/320 px, in both themes; it checks the border, the absence of icons in the titles, reading/editing, results, submission and failure handling without losing the draft. The audit of pending data was read-only. These checks do not represent an authenticated production session or push delivery on a physical device.

Primary references: [HackerRank test cases](https://candidatesupport.hackerrank.com/articles/4513323466-evaluation-method-of-coding-questions) and [beecrowd limits and problem authoring](https://judge.beecrowd.com/en/faqs/about/problems). The priority of Big-O and the tiebreak by useful lines described above are Stacklyst's own rules, requested by the owner.

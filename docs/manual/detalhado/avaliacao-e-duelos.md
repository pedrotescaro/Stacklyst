# Code evaluation, duels and human review

## Independent contracts

| Context          | Evaluated input            | Criterion                               | Possible effect                           |
| ---------------- | -------------------------- | --------------------------------------- | ----------------------------------------- |
| Lesson           | Answer to a step           | Configured answer key/contract          | Progress and first eligible credit        |
| Exercise         | Code of a function/program | Test cases and expected return value    | Run, submission and first completion      |
| Competitive duel | Participants' solutions    | Correctness and ordered comparison      | Result, review and win XP                 |
| Mundinho         | Scenario program           | Trace and executed structures           | Attack, turn and combat                   |
| Human review     | Authorized verdict         | Eligibility and contract of the verdict | Record of the decision and planned reward |

There is no single “programming grade” function that decides all these contexts. The same code can be correct for one contract and wrong for another.

## Running code

[code-execution/server.ts](../../../src/lib/code-execution/server.ts) prepares the language and chooses the execution path. JS uses a QuickJS sandbox; TS involves a transformation before the corresponding run. Other languages depend on the available providers and settings, such as Judge0 and Wandbox.

Preparation can wrap an incomplete program in a structure expected by the language: a `Main` class, `main`, imports or headers. This improves usability, but does not turn any fragment into a correct program. The return value distinguishes `ok`, `output`, `error`, `unavailable` and run time.

The adapters use a timeout and handle the provider's response. An HTTP failure, unavailability and a compilation error are different situations. The server must not run student code inside the normal process with unrestricted `eval`.

## Harness and tests

[exercises/evaluator.ts](../../../src/lib/exercises/evaluator.ts) builds the evaluation program, prepares invocations and identifies results by markers. Extra output from the student must not replace the structured result expected by the evaluator.

Test cases have an input, an expected output, an order and a secrecy flag. `run` uses a public preview; a submission can include hidden ones. The public DTO does not deliver the answer key of a hidden test. A case can also specify an invocation, so the contract does not have to be just “read stdin and print”.

To interpret a failure, follow: function name/signature → input → transformation → return type → comparison → run/parse → availability. A correct console with an incorrect return value is a common example of a program that does not meet the contract yet.

## Invitation and competitive commitment

The competitive duel is different from Mundinho's private arena. The current constants define 72 hours for a direct invitation, 24 hours for a public window when authorized and two hours for the match after it starts. Maintenance handles expiry and closing according to the state.

Accepting establishes a commitment to take part. Declining/ignoring an invitation must not be counted as abandoning an accepted match. The policy controls the sequence of abandonments and a 24-hour cooldown after three in a row. A valid submission in the corresponding flow resets the sequence according to the implemented policy.

## Running and submitting

The run route offers test feedback. The solution route records a competitive submission, with a user who belongs to the duel and a compatible state/deadline. Sending a `duelId` and a desired winner is not enough.

Recording a run and choosing the best submission are different responsibilities. [chooseBestDuelSubmission](../../../src/lib/duels/resolution-policy.ts) selects each user's representative solution with criteria that consider validity and correctness, instead of simply taking the last saved text.

## Order of the automatic decision

1. Judge unavailability is treated as its own operational condition.
2. No submissions or no valid results can end the duel without a winner.
3. Correctness and the proportion of passed tests come before efficiency.
4. If equivalent results are not both accepted yet, there can be a technical tie.
5. If both were accepted and the normalized syntax matches, it goes to human review.
6. For different accepted solutions, estimated complexity only compares when both have the required confidence.
7. Useful lines/syntactic statements are the later criterion.
8. If equivalence persists, it ends in an automatic tie.

Runtime and the historical score can be part of explanatory data, but do not replace this order. The [policy document](../../quality/duel-judging-policy.md) goes deeper into the current algorithm.

## Limits of the analysis

Syntactic normalization reduces differences of formatting and representation, but normalized equality does not prove plagiarism. A static Big-O estimate is not a formal proof and can have limited confidence. Useful lines do not measure readability by themselves. Time on different providers is not a controlled performance comparison.

These limits also have to appear in the academic presentation: “the system estimates and compares according to the policy” is a precise description; “the system proves the best possible solution” is not.

## Persistence and rewards

[resolution.ts](../../../src/lib/duels/resolution.ts) coordinates resolution and writing. A conditional state update and a transaction protect against concurrent closings. Win XP is 50, granted once by the result flow; a loss is not an XP debit.

Notifications and push delivery must not be used as proof of whether the result was written. Recovering a pending notification does not reopen a duel or grant a second reward.

## Evaluator application

[EvaluatorService.checkEligibility](../../../src/services/evaluator.service.ts) checks real trail progress or sufficient XP. The current policy requires a complete trail or at least 1,000 XP. The application also requires a normalized motivation of at least 80 characters and eligible technologies.

Approval is an administrative act with a justification and corresponding records. It is not an automatic consequence of writing “I am an evaluator” in the bio or equipping a title. Rejection, a new application and moderation have their own states in the service.

## Reputation and authorization to review

The initial reputation in the approval flow is 100. The policy limits are 80 for the active range and 60 for suspension. Warnings and reactivation change the state according to the service; the nominal role does not remove the check of that state.

Before the verdict, the service checks identity, role, status, technology and conflict. A participant cannot evaluate their own duel. The numeric fields and the feedback must respect the contract. A completed review earns the evaluator 10 XP in the authorized reward flow.

## Recommended checks

| Scenario                                      | Result to check                               |
| --------------------------------------------- | --------------------------------------------- |
| Correct versus incorrect                      | Correctness prevails over shorter code        |
| Accepted with equal normalization             | Human review, without an automatic accusation |
| Different with equivalent efficiency          | Tie when the criteria run out                 |
| Compiler unavailable                          | Do not invent a learning failure/abandonment  |
| Two simultaneous closings                     | One result and one eligible credit            |
| Third party sending a solution                | Access denied                                 |
| Participating evaluator                       | Conflict rejected                             |
| Evaluator suspended or without the technology | Verdict not authorized                        |

See the [sequences](sequencias.md) and the [commented code](codigo-comentado.md) to follow routes, judge, policy and writing.

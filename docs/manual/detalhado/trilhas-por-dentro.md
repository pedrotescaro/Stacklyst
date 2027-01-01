# Inside the trails: from the curriculum to persisted progress

## 1. What each layer represents

Trails combine two ways of organizing content. The lesson curriculum organizes sequences of activities with IDs and prerequisites. The knowledge graph organizes shared nodes and paths. The user can see both through map/journey components; that does not make their records interchangeable.

| Element        | Responsibility                                       | Main source                                        |
| -------------- | ---------------------------------------------------- | -------------------------------------------------- |
| Course         | Group an experience by language/topic                | `learning/catalog-types.ts`, catalog               |
| Lesson         | Bring together steps, goals and prerequisites        | `learning/catalog.ts`, foundations/specializations |
| Step           | Define a graded interaction or an explanation        | `lessons/types.ts`                                 |
| Knowledge node | Represent a competence in the graph                  | `KnowledgeNode`                                    |
| Edge           | Express a mandatory, recommended or related relation | `KnowledgeEdge`                                    |
| Path           | Select and order nodes                               | `LearningPath`, `LearningPathNode`                 |
| Exercise       | Define problem, function, tests and help policy      | `Exercise`, `ExerciseTestCase`                     |
| Execution      | Store an executed preview                            | `ExerciseRun`                                      |
| Submission     | Store a graded attempt sent for completion           | `ExerciseSubmission`                               |
| Progress       | Record the user's status in the node                 | `UserNodeProgress`                                 |
| Step attempt   | Link a user to the answer of a step                  | `QuizAttempt`, for historical compatibility        |

The name `QuizAttempt` can be misleading: the table also stores correct answers of curriculum steps. A report has to use the ID and the origin to tell apart the daily quiz, a lesson and special receipts.

## 2. Entry in the interface

The page [trails/page.tsx](../../../src/app/trails/page.tsx) prepares the experience. `TrailsContent` coordinates selection and presentation; the map, path and journey components present the data. Course/mode preferences and the available size can change which view appears.

An animation or a colored node must not be taken as the authority on progress. The component receives state from the domain and translates that state for presentation. To investigate an outdated screen, check the API response and the data transformation before changing learning rules.

## 3. Graph availability

The function [deriveKnowledgeStatus](../../../src/lib/learning/progress.ts) receives the persisted state, the states of mandatory requirements and an indication of the next recommended item.

1. If the persisted state is `MASTERED`, `COMPLETED` or `IN_PROGRESS`, it preserves it.
2. If there is still a mandatory requirement without completion/mastery, it derives `NOT_STARTED`.
3. With the requirements met, it derives `RECOMMENDED` for the next indication.
4. In the remaining cases, it derives `AVAILABLE`.

This avoids erasing history because of a new recommendation. It also shows why “recommended” does not mean “mandatory”: they are different decisions.

`calculatePathProgress` counts nodes in `COMPLETED` or `MASTERED`, divides by the total and rounds the percentage. An empty path returns 0%, not a division by zero. The next indication is the first node not yet completed in the order of the path. The same node in different paths must not require two independent completions.

## 4. Access to a lesson

[requireLessonAccess](../../../src/lib/learning/lesson-progress.ts) queries the correct steps of the prerequisite lessons and of the lesson itself. If the current lesson is already legitimately complete, it allows review even after the curriculum changes. Otherwise, missing prerequisites produce `LESSON_LOCKED` with status 403.

There is an important distinction: a step existing in the catalog does not imply that every account can submit it immediately. The route must resolve the lesson, find the step and apply the access rule before grading.

## 5. Answer contract

The [attempt API](../../../src/app/api/lessons/%5BlessonId%5D/attempt/route.ts) requires a session and applies a limit of 30 requests per minute per user in this flow. `lessonAnswerSchema` limits the data:

| Field            | Use                             | Current limit                              |
| ---------------- | ------------------------------- | ------------------------------------------ |
| `stepId`         | Identify a step of the lesson   | 1–200 characters                           |
| `action`         | Distinguish `run` from `submit` | Default `submit`                           |
| `selectedOption` | Objective choice                | Integer 0–30, when provided                |
| `code`           | Code solution                   | Up to 20,000 characters                    |
| `blanks`         | Answers to blanks               | Value of up to 1,000 characters            |
| `tokens`         | Ordered blocks                  | Up to 100 tokens of up to 1,000 characters |
| `order`          | Order of IDs                    | Up to 100 items of up to 200 characters    |
| `pairs`          | Matching                        | Value of up to 1,000 characters            |
| `command`        | Terminal activity               | Up to 2,000 characters                     |

The schema validates shape and limits. After that, the right step has to be found in the lesson and graded according to its type. A valid payload can still contain a wrong answer.

## 6. Grading by type

[assessLessonStep](../../../src/lib/learning/assessment.ts) does not treat everything as text output.

| Type                                       | Effective criterion                                                                                           |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `concept_explanation`                      | Explanatory content; a positive grading result does not make it a mandatory activity equivalent to the others |
| `multiple_choice` / `output_prediction`    | Chosen index equal to the expected index                                                                      |
| `code_completion`                          | Each blank has to match an expected alternative, after trim                                                   |
| `drag_drop`                                | Sequence of tokens equal to the expected sequence                                                             |
| `ordering`                                 | Order of IDs equal to the order of the items by `correctIndex`                                                |
| `matching`                                 | Each left key must point to its right counterpart                                                             |
| `terminal`                                 | Command after trim equal to the expected command                                                              |
| `code_editor` / `debug` / `boss_challenge` | Run against the grading contract or against an explicitly configured output                                   |

A code step without applicable tests or expected output must not be considered complete just because the program ran. The route identifies executor unavailability and answers with `RUNNER_UNAVAILABLE`/503 before persisting progress.

## 7. Preview and submission

```mermaid
flowchart TD
    Envio[Receive validated answer] --> Acesso[Check lesson, step and access]
    Acesso --> Avaliar[Grade the contract on the server]
    Avaliar --> Falha{Executor unavailable?}
    Falha -->|Yes| Retentar[503 with progress unchanged]
    Falha -->|No| Acao{run or submit?}
    Acao -->|run| Previa[Return the result and zero XP]
    Acao -->|submit| Transacao[Persist under transaction and lock]
    Transacao --> Primeira{First eligible correct answer?}
    Primeira -->|Yes| Credito[Record the correct answer and the step XP]
    Primeira -->|No| SemDuplicar[Preserve history without new credit]
    Credito --> Credenciais[Check completion and credentials]
    SemDuplicar --> Resposta[Return the confirmed state]
    Credenciais --> Resposta
```

Hidden tests enter the submission contract when defined. In `run`, the preview filters the public cases. Console and output are feedback, not a completion receipt.

## 8. First completion and transaction

[saveLessonAssessment](../../../src/lib/learning/lesson-progress.ts) opens `learningTransaction` and uses the lock `learning:<userId>`, shared with other learning rewards. This protects both two submissions of the same step and credits from different activities competing over the user's total.

The function queries the lesson's attempts, identifies the step and calculates `firstCompletion = isCorrect && !previous?.is_correct`. The XP is `max(0, step.xp)` only on that first completion. A previously wrong attempt can become correct and receive the eligible credit; one that is already correct does not earn XP again.

When necessary, it creates the `Quiz` record that corresponds to the step. The attempt is created or promoted to correct. The credit is applied with `awardXPInTransaction`, and the response gathers `xpEarned`, `firstCompletion`, `completedStepIds`, `lessonCompleted` and `totalXp`.

The steps required for closing exclude `concept_explanation`. The lesson is considered complete when all remaining steps are correct and there is at least one mandatory step. If there was a new completion that closes the lesson, credential reconciliation happens in the transactional flow.

## 9. Persisted exercises

The subsystem in [exercises/repository.ts](../../../src/lib/exercises/repository.ts) has its own access, workspace, run, submission and help events. It must not be confused with the lesson attempt API, although it shares code execution and progress concepts.

`requireExerciseAccess` checks the node and the requirements. `getExerciseForEvaluation` can fetch hidden cases for internal use; the public version must not deliver them. `recordExerciseRun` records the preview. `recordExerciseSubmission` validates the result, serializes the reward and records the first completion. `recordAssistanceEvent` records help according to the contract.

The first completion is a persisted fact (`first_completion`), not an inference that “this was the first time I saw the green button”. Progress, XP and reports must use that fact without repeatedly counting each code run.

## 10. Help and mastery

The modes are `GUIDED`, `STANDARD`, `HARD` and `NO_ASSIST`. In the current calculation of [progression.ts](../../../src/lib/exercises/progression.ts), all of them multiply XP by 1 and add 0 to mastery. This prevents documenting larger bonuses just because the mode is called hard.

The calculated mastery uses the proportion of completed exercises, limited to 100. The completion derivation returns `IN_PROGRESS` when exercises are missing and `COMPLETED` when the set is complete. The implementation comment points out that self-declared help does not measure independent mastery.

## 11. XP, level and panels

`awardXPInTransaction` updates the total and the language when applicable, in addition to the movements by period used by the ranking. A negative value must not be sent to the general helper as if it were a reward. Reversal flows have their own handling.

The curriculum declares the type of the step and can customize XP. Panels must use confirmed evidence, not estimate completion from the number of clicks. The same applies to “Meus estudos” (My studies): a declared study preference and an activity actually completed are different information.

## 12. Credentials

[credentials/catalog.ts](../../../src/lib/credentials/catalog.ts) defines goals and requirements. The repository checks correct steps and approved exercises; the issued credential stores the definition and version, evidence and integrity data. Old requirements that were legitimately met remain available through the snapshot after the curriculum evolves.

Consulting a public credential must not grant a new one. Generating a PDF represents the valid record that was found, with a QR code pointing to the verification. A profile title, XP and the certificate art do not replace checking the required evidence.

## 13. How to add a lesson

1. Define the observable goal and the right course.
2. Choose a stable lesson ID and check how `defineLesson` produces step IDs.
3. Declare existing prerequisites and avoid cycles.
4. Choose interaction types and configure their internal answer keys/contracts.
5. Separate public examples from relevant hidden cases.
6. Check the `publicLesson` serialization so solutions are not exposed.
7. Test the correct, incorrect, repeated and locked paths, and unavailability.
8. Check the effect on credential requirements, history and the mobile view.

Published steps must not be renumbered just to organize the file better without analyzing existing records. ID compatibility is part of maintaining the learning content, not a presentation detail.

## 14. Practical diagnosis

| Symptom                                   | Investigate first                                                           |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| Lesson appears locked                     | Prerequisites in the catalog and the correct attempts that the server found |
| Code prints but does not pass             | Function contract, return type and hidden cases                             |
| Answer passes, but XP is zero             | `run`, correct repetition, configured XP and eligibility                    |
| Another person accesses a locked activity | Authorization and requirements in the route/repository, not only the screen |
| Path percentage looks wrong               | Set of nodes, sharing and states considered complete                        |
| Certificate does not appear               | Concrete goal, first completion, reconciliation, version and validity       |
| Curriculum update changed the history     | IDs, `legacyStepIds`, requirements and snapshots                            |

The tests for the catalog, progress, lesson persistence and grading are in the `__tests__` directories of the corresponding areas. The [implementation excerpts](codigo-comentado.md) show exact passages to follow the flow without depending on memorized names.

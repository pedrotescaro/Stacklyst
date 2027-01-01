# Trails: map, curriculum, grading and progress

## Mental model

| Concept         | Meaning                                           |
| --------------- | ------------------------------------------------- |
| Course/language | Context chosen for studying                       |
| Path/trail      | Recommended grouping of knowledge                 |
| Node            | Competency shared in the graph                    |
| Relation        | Link with recommendation or requirement semantics |
| Lesson          | Sequence of learning steps from the catalog       |
| Step            | Explanation, question or graded task              |
| Exercise        | Problem with its own tests and submissions        |
| Progress        | Persisted evidence of the user                    |
| XP              | Reward accumulated from eligible practice         |

The graph is not just a linear queue. A piece of knowledge can be part of several paths; shared progress must not require duplicated completion. Curriculum lessons can also have explicit prerequisites. The lesson access rule and the availability of the graph are not the same thing.

## From the route to the presentation

`src/app/trails/page.tsx` is the entry point. With no trail chosen, `AdventureHub` shows the home page (`AdventureHome`): continue the current trail, choose a language, check-in, missions, Mundinho and, last, ENADE. With a trail, `TrailsContent.tsx` shows a single path, without switching between map and list: `JourneyOverview.tsx` brings the name and progress, `JourneyPath.tsx` draws units that open and close, and `JourneyRobot.tsx` moves the robot from one lesson to the next. `LearningJourney.tsx` connects that path to the saved progress. Mundinho opens from the card on the home page; beside it, the Wardrobe (`Wardrobe`) changes the character's look. The landing page demo uses the same components. `TrailMap.tsx` and `TrailPathView.tsx` are old views; check the imports before assuming they are active.

`TrailCourseSelector` chooses the course. `TrailMapLessonPopover` reveals tasks. `TrailResourceBar` and `TrailsProgressSidebar` present resources/progress. The files `trailCurriculum`, `trailCourseKnowledge`, `trailPath`, `trailDailyProgress` and preferences turn data into presentation; they must not invent completions that the API does not have.

## Knowledge graph

`learning/repository.ts`, in `getKnowledgeMapForUser`, queries first exercise completions, published nodes and paths, and persisted progress. It aggregates relations, exercises and the association between path and node.

`learning/progress.ts` contains pure rules. `deriveKnowledgeStatus` preserves `MASTERED`, `COMPLETED` and `IN_PROGRESS`; it checks requirements before recommending/making available. `calculatePathProgress` counts completed nodes and finds the next recommendation. Recommending neither completes nor grants XP.

Central models: `KnowledgeNode`, `KnowledgeEdge`, `LearningPath`, `LearningPathNode`, `UserNodeProgress`, exercises and submissions. See fields and links in the [database dictionary](referencias/banco.md).

## Curriculum and IDs

`catalog.ts` aggregates the curriculum; `catalog-types.ts` defines `LearningCourse`, `LearningLesson` and `defineLesson`; `foundations.ts` and `specializations.ts` separate content. Lessons declare language, competencies, prerequisites and steps. Projects can declare an objective, requirements, stages and completion conditions.

`defineLesson` generates step IDs from the lesson/index, applies XP by type or override and estimates duration. Reordering published content requires checking IDs and `legacyStepIds`: do not treat a change of position as a change with no effect on history.

## Access and writing

`lesson-progress.ts` checks prerequisites and keeps completed lessons reviewable after a curriculum change. When saving, it uses a transaction and a per-user lock shared with other learning rewards. A correct answer earns XP only on the first eligible completion; reviewing/repeating must not duplicate the reward.

`QuizAttempt` also records results of lesson steps. The historical name does not mean that every record is a daily quiz. Step IDs link attempts to the catalog. `LearningEvent` and submissions record other evidence: do not count the same fact twice in reports.

## Grading the steps

`learning/assessment.ts` validates the `lessonAnswerSchema` contract, limiting options, code, blanks, tokens, pairs and commands.

| Type                                     | Check                                   |
| ---------------------------------------- | --------------------------------------- |
| `concept_explanation`                    | Explanatory step                        |
| `multiple_choice`, `output_prediction`   | Chosen index versus correct answer      |
| `code_completion`                        | Blanks against expected alternatives    |
| `drag_drop`                              | Sequence of tokens                      |
| `ordering`                               | Order of the items                      |
| `matching`                               | Matching of the pairs                   |
| `terminal`                               | Expected command                        |
| `code_editor`, `debug`, `boss_challenge` | Code and grading contract on the server |

`run` is a preview, with the public tests available. `submit` grades what is needed for completion, including hidden tests when defined. A console with output does not prove approval. The repository decides what will be persisted after grading.

`exercises/evaluator.ts` builds the harness, invokes the function and reads results identified by a marker. `exercises/repository.ts` coordinates persistence and access; `progression.ts` updates the completion of knowledge. Hidden results need a serialization that preserves their secrecy.

## XP, level and ranking

`learning/rewards.ts` declares references: concept 0, recall 10, guided 15, code 25 and project 40. `defineLesson` has defaults by type and accepts explicit XP; that does not imply that every task in every catalog pays exactly those values.

The level starts at the thresholds 0, 500, 800, 1100, 1500 and 2000 XP; then it uses growing increments. The Bronze/Silver/Gold/Platinum/Diamond tiers are another classification. XP measures accumulated practice, not a competitive rating adjusted by the opponent's strength.

## Failures and concurrency

`learning/transaction.ts` limits the wait and duration of transactions. Write errors become a recoverable response, such as `PROGRESS_SAVE_UNAVAILABLE`; they must not become a visual confirmation of completion. External compilers stay outside the transaction. Repeating a save has to preserve idempotency.

For “I got it right and it did not move on”, check: the `submit` response, grading, commit, prerequisites and the screen update. For incorrect XP, examine the first completion and the reward records, not only the React counter.

## Adding content

1. Identify the competency and whether it already exists in the graph.
2. Choose the course and a stable lesson ID.
3. Declare real requirements, without turning an optional recommendation into a block.
4. Write explanations and verifiable tasks.
5. For code, define function, inputs, outputs and public/hidden tests.
6. Test a correct solution, an incorrect one, an error and unavailability.
7. Check old history and the absence of a duplicated reward.
8. Check map, lesson, progress and small screens.

## Typical investigations

- Node available and lesson blocked: compare the requirements of the graph and of the lesson.
- Paths showing different progress: check shared IDs and data sources.
- Executor failure treated as the student's mistake: separate unavailability and incorrectness.
- Review paying again: investigate first completion, uniqueness and lock.

The tests are in `src/lib/learning/__tests__`, `src/lib/exercises/__tests__` and `src/app/trails/__tests__`. See [evaluation](avaliacao.md) and [Mundinho](mundinho.md).

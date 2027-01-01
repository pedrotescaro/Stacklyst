# Functional requirements, quality and business rules

This identification belongs to the November manual; it does not renumber the FR/NFR of the October delivery. The IDs allow rules to be referenced in demonstrations, use cases and future changes. The sources cited in the chapters and excerpts represent the implementation; the quality goals are not automatically approved measurements.

## Difference between the three concepts

A **functional requirement** describes a capability: allow an activity to be submitted. A **business rule** limits or decides that behavior: the first eligible completion can earn XP, but a correct repetition does not earn the same credit again. A **non-functional requirement** describes a quality property: withstand concurrent requests without duplicating a reward.

## Capabilities by area

| ID  | Functional capability                                               | Main entry point                                |
| --- | ------------------------------------------------------------------- | ----------------------------------------------- |
| F01 | Present the platform and route the experience according to identity | `/`, `HomeClient`                               |
| F02 | Register an account and confirm identity                            | `/register`, authentication APIs                |
| F03 | Log in, log out and recover access                                  | `/login`, `/forgot-password`, `/reset-password` |
| F04 | Choose the trails' course/language and navigation mode              | `/trails`                                       |
| F05 | Consult paths, nodes, prerequisites and recommendations             | Knowledge map and `learning/repository.ts`      |
| F06 | Open lessons and consult progress                                   | `/lesson/[lessonId]`                            |
| F07 | Answer activities of different types                                | Lesson attempt API                              |
| F08 | Run exercise code as a preview                                      | Exercise `run` API                              |
| F09 | Submit an exercise and record evidence                              | Exercise `submit` API                           |
| F10 | Present help according to the assistance mode                       | Exercise workspace                              |
| F11 | Check special trail steps, chests and jumps                         | Checkpoint, chest and jump APIs                 |
| F12 | Follow XP, level, tier and position                                 | Progress bars and ranking                       |
| F13 | Issue and consult eligible credentials                              | Credential collection                           |
| F14 | Verify a credential publicly and generate a PDF                     | `/certificates/[id]` and related APIs           |
| F15 | Create posts with allowed content and features                      | Editor and `/api/posts`                         |
| F16 | Consult the feed by filters, search and pagination                  | `/feed`, `PostService.getFeed`                  |
| F17 | Reply and thread comments                                           | Post details                                    |
| F18 | React, vote in polls and save posts                                 | Post actions                                    |
| F19 | Personalize the profile and consult achievements                    | Profile and personalization                     |
| F20 | Follow, discover suggestions and block accounts                     | Profile, search and settings                    |
| F21 | Consult and mark notifications                                      | `/notifications`                                |
| F22 | Send messages, consult conversations and history                    | `/messages`                                     |
| F23 | Consult and remove bookmarks                                        | `/bookmarks`                                    |
| F24 | Configure application and account preferences                       | `/settings`                                     |
| F25 | Enter Mundinho and personalize the character                        | `AdventureHub`                                  |
| F26 | Consult balance, inventory, equipment and statement                 | `/api/mundinho` API                             |
| F27 | Claim the check-in and the clearing's chest                         | Authenticated RPG actions                       |
| F28 | Face creatures and solve code challenges                            | Mundinho battle                                 |
| F29 | Invite a mutual friend to a private arena                           | Portal and multiplayer pop-up                   |
| F30 | Synchronize presence, appearance and movement                       | Arena room                                      |
| F31 | Fight turn-based PvP with equipment                                 | `MultiplayerArena`                              |
| F32 | Invite to and accept a competitive duel                             | `/duels`, `DuelService`                         |
| F33 | Run, submit and compare duel solutions                              | Duel routes and judge                           |
| F34 | Resolve deadline, abandonment, tie and review                       | Duel maintenance and resolution                 |
| F35 | Request accreditation as an evaluator                               | `/evaluators/apply`                             |
| F36 | Manage evaluators' applications and status                          | Administration panel                            |
| F37 | Give a human verdict when authorized                                | `/evaluations`                                  |
| F38 | Create and manage an authorized company                             | Company management                              |
| F39 | Create and list jobs with stages                                    | `/jobs`, `/recruiter`                           |
| F40 | Apply and consult one's own application                             | Job details                                     |
| F41 | Follow and move an application through the pipeline                 | Recruiter panel                                 |
| F42 | Consult events and hackathons                                       | `/events`                                       |
| F43 | Register and cancel eligible participation                          | `EventService`                                  |
| F44 | Manage event challenges                                             | `EventChallengeService`                         |
| F45 | Manage administrative resources and record auditing                 | `/admin`                                        |
| F46 | Use equivalent features in the mobile client                        | Mobile APIs and Expo app                        |
| F47 | Import the editorial community without resetting the database       | `community:seed`                                |
| F48 | Consult and answer the daily quiz                                   | Quiz APIs and `generateDailyQuiz`               |
| F50 | Vote in polls and report content                                    | Post actions                                    |
| F51 | Send media through the contract of the corresponding endpoint       | Upload and media assets                         |

## Identity and access rules

| ID  | Rule                                                                                                  | Source of the decision              |
| --- | ----------------------------------------------------------------------------------------------------- | ----------------------------------- |
| R01 | The identity of a protected operation comes from the session, not from a free `userId` in the payload | `auth.ts`, protected routes         |
| R02 | Permission also depends on the resource: ownership, participation, audience and blocks                | Access services by domain           |
| R03 | The evaluator role and status are not granted by name, title, color or editable metadata              | Application and administration flow |
| R04 | A recruiter cannot automatically manage any company                                                   | `requireCompanyAccess`              |
| R05 | Following is directional; mutual friendship requires both relations                                   | `Follow`, arena rules               |
| R06 | Blocking affects interactions and queries, not only presentation                                      | `BlockService`, visibility filters  |
| R07 | Pagination and knowing the ID do not grant access to the resource                                     | Access services and queries         |

## Learning and progress rules

| ID  | Rule                                                                                                                                | Consequence                                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| R08 | Node and lesson have separate representations and access rules                                                                      | Do not replace lesson prerequisites with the color of the node           |
| R09 | Persisted `MASTERED`, `COMPLETED` and `IN_PROGRESS` are preserved when deriving the node's availability                             | Recommendations do not erase history                                     |
| R10 | An incomplete mandatory requirement keeps a node that has not been started unavailable in the derivation                            | A recommended relation is not equivalent to a mandatory one              |
| R11 | A lesson that was legitimately completed stays reviewable after prerequisites change                                                | Updating the curriculum must not prevent review                          |
| R12 | The API identifies the step in the catalog and grades it on the server                                                              | The client does not choose the answer key                                |
| R13 | A lesson `run` returns a preview with `xpEarned: 0`                                                                                 | Running does not complete                                                |
| R14 | The first eligible correct answer is determined under a per-user lock                                                               | Concurrent requests cannot duplicate the same credit                     |
| R15 | Repeating a step that is already correct does not grant its XP again                                                                | Review and reward are different operations                               |
| R16 | An operational failure of the executor returns unavailability, without turning it into a completion or a confirmed learning mistake | The attempt can be made again                                            |
| R17 | The public serialization removes solutions, answer keys and internal tests                                                          | The internal catalog is not a public DTO                                 |
| R18 | The current assistance multipliers are all 1 and the mastery bonuses are 0                                                          | A harder mode does not create a bonus that does not exist                |
| R19 | Completing exercises does not prove measured independent mastery                                                                    | The current completion derives `COMPLETED`, not `MASTERED` automatically |
| R20 | Step IDs link the curriculum to persisted records                                                                                   | Reordering/renaming requires handling compatibility                      |
| R21 | Special trail claims cannot be answered as a regular quiz                                                                           | Receipt/checkpoint prefixes are protected                                |

The base values in `LEARNING_XP` are 0 for a concept, 10 for recall, 15 for a guided activity, 25 for code and 40 for a project; the catalog can declare its own values. The value actually credited comes from the eligible activity, not from a multiplication chosen by the interface.

## XP, ranking and recognition

| ID  | Rule                                                                             | Source                              |
| --- | -------------------------------------------------------------------------------- | ----------------------------------- |
| R22 | Total XP, XP by language and movements by period are not the same query          | `xp.ts`, `learning/xp-periods.ts`   |
| R23 | The general ranking orders by descending XP, ascending username and ascending ID | `XP_RANK_ORDER`                     |
| R24 | The visual competitive tier and the numeric level use different limits           | `getXpBand`, `calculateLevel`       |
| R25 | A credential depends on evidence and on a snapshot of the requirements           | `credentials/repository.ts`         |
| R26 | Reading the credentials of a public profile must not issue new credentials       | `getEarnedCredentials`              |
| R27 | Revocation or an integrity failure changes the validity returned                 | Credential repository and integrity |
| R28 | A visual title is not equivalent to a certificate and grants no authorization    | Profile and credentials             |

Numeric level limits: 1 starts at 0; 2 at 500; 3 at 800; 4 at 1,100; 5 at 1,500; 6 at 2,000. From there, the first increment is 600 and grows by 100 per level. The visual tiers start at 0, 500, 1,200, 2,500 and 5,000 XP. So “level 3” and “Gold tier” are not synonyms.

## Social rules

| ID  | Rule                                                                                                  | Source                                   |
| --- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| R29 | `audience` and blocks are applied before content is delivered                                         | `visiblePostWhere`, `assertPostAudience` |
| R30 | `client_id` identifies a repeated post creation by author                                             | `PostService.create`, schema uniqueness  |
| R31 | A reply can point to another reply, but remains linked to the same post                               | `Answer` model and reply route           |
| R32 | A post reaction is unique per user/post; switching it does not mean a new independent reaction        | `ReactionService`, `Reaction`            |
| R33 | Removing a reaction reverses its limited credit, without making XP negative                           | `ReactionService`                        |
| R34 | A bookmark is a reference to the post, not a copy that removes access restrictions                    | `Bookmark` and queries                   |
| R35 | A notification belongs to its recipient; the destination stays protected                              | `NotificationService`                    |
| R36 | A message is queried between the two identified participants and is subject to blocks                 | `/api/messages`                          |
| R37 | Chat, message reactions and post reactions have separate associations                                 | Schema and routes                        |
| R38 | A failure in the later notification does not automatically undo a message/application already written | Their respective routes and services     |

## Mundinho and multiplayer

| ID  | Rule                                                                                                                              | Source                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| R39 | Balance and inventory are confirmed on the server                                                                                 | `mundinho/repository.ts`                       |
| R40 | Credits use a unique key per user in the statement                                                                                | `RpgTransaction`, `credit` function            |
| R41 | The clearing's chest grants 10 coins once per civil day in São Paulo                                                              | `chest:forest:<dia>` key                       |
| R42 | The check-in has its own cycle and is not the same claim as the chest                                                             | `checkinStatus` e `CHECKIN_REWARDS`            |
| R43 | Eligible learning can produce coins through incremental reconciliation                                                            | `sourceCoins` and `learning:*` receipts        |
| R44 | A purchase checks the server's catalog, ownership and price                                                                       | `buy` action                                   |
| R45 | Bonuses count only for items that are owned and equipped in the compatible slot                                                   | `equipmentStats`                               |
| R46 | The level shown for the encounter and the level saved for the battle must match                                                   | Catalog and `enemyLevel` snapshot              |
| R47 | Creatures of levels 1–5 and the level 10 boss belong to the catalog; the level 10 boss has 240 HP                                 | `types.ts`, `creatureStats`                    |
| R48 | The base chance of a direct attack is 75%; an exercise is 25%                                                                     | `equipmentStats`                               |
| R49 | Luck adds percentage points to the direct attack; an owned and equipped Caça-bugs (Bug Hunter) makes it 100%                      | Equipment and title                            |
| R50 | The drop chance is a separate calculation, base 50% plus luck                                                                     | Do not swap 50 for 25 indiscriminately         |
| R51 | Entering multiplayer requires mutual friendship and no block                                                                      | `arena.ts`                                     |
| R52 | Names, appearance and level come from the database; the position packet is not a source of identity                               | Public view of the arena                       |
| R53 | Both players confirm the start                                                                                                    | `ready` state of the match                     |
| R54 | Both players' bonuses are captured at the start and renewed in the rematch                                                        | `match.stats` snapshot                         |
| R55 | Aplicar conceito (Apply concept) deals 30; Depurar (Debug) deals 18 and heals up to 20; Refatorar (Refactor) deals 45 and costs 8 | `SKILLS`, `arena-rules.ts`                     |
| R56 | The target's protection reduces damage to a minimum of 1; healing respects the maximum; wear can defeat the attacker              | `advanceArenaTurn`                             |
| R57 | The drawn exercise and the chosen attack stay tied to the turn                                                                    | Repeating the request does not change the draw |
| R58 | A PvP turn lasts 120 seconds; after 20 turns the remaining health breaks the tie, or it is a tie                                  | Pure arena rules                               |
| R59 | Mundinho PvP does not grant XP/coins                                                                                              | Avoids announcing a missing reward             |
| R60 | Old responses must not overwrite newer snapshots of the same room                                                                 | Room version and client                        |

## Duels and evaluators

| ID  | Rule                                                                                                                         | Source                            |
| --- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| R61 | A direct invitation expires in 72 h; optional publishing uses a public window of 24 h                                        | `duels/constants.ts`, invitations |
| R62 | A competitive match has a limit of 2 h after it starts                                                                       | Constants and maintenance         |
| R63 | Testing code is not submitting a competitive solution                                                                        | `run` and `solution` routes       |
| R64 | Correctness comes before the efficiency comparison                                                                           | `decideDuelResolution`            |
| R65 | Accepted code with equal normalized syntax goes to review                                                                    | It is not proof of plagiarism     |
| R66 | Big-O breaks a tie only when both estimates have the comparable confidence required                                          | Current policy                    |
| R67 | Useful lines/statements are a later criterion; raw runtime does not choose a winner                                          | Source analysis and policy        |
| R68 | Different solutions that are still equivalent can end in an automatic tie                                                    | `technical_draw`                  |
| R69 | A win grants 50 XP once; a loss does not subtract XP                                                                         | Persisted resolution              |
| R70 | Three abandonments in a row after committing lead to a 24 h cooldown                                                         | Abandonment policy                |
| R71 | Declining an invitation or letting it expire is not equivalent to abandoning an accepted match                               | Invitations versus matches        |
| R72 | An evaluator application requires a full trail or 1,000 XP, a motivation of at least 80 characters and eligible technologies | Evaluator policy and service      |
| R73 | A participant does not give a verdict on their own duel                                                                      | Conflict check                    |
| R74 | A verdict requires role, status and technical compatibility; a completed review earns the evaluator 10 XP                    | Evaluator service                 |
| R75 | The reputation state uses limits of 80 for active and 60 for suspension                                                      | `evaluators/policy.ts`            |

## Recruiting and events

| ID  | Rule                                                                                                         | Source                                 |
| --- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| R76 | A job must exist and be open to accept an application                                                        | `applyForJob`                          |
| R77 | User/job is a unique application                                                                             | `JobApplication`                       |
| R78 | A new application starts as `APPLIED` and points to the first stage when there is one                        | Job service                            |
| R79 | Managing candidates requires access to the company; internal feedback is not part of the public listing      | Routes and `JobService`                |
| R80 | Moving an application records status/stage and auditing in the transaction                                   | `updateApplicationStage`               |
| R81 | Event registration is unique per event/user                                                                  | `EventParticipant`                     |
| R82 | Registration checks capacity and level, serialized per event                                                 | `participate`                          |
| R83 | A closed event does not accept new registrations/cancellations in the corresponding flows                    | Dates and effective status             |
| R84 | Participation starts with a score of zero; registering does not automatically hand out every declared reward | Event service                          |
| R85 | The editable set of challenges contains 3–20 challenges, each with 1–5 examples                              | `event-challenges.ts`                  |
| R86 | Only an authorized manager receives the expected answer when managing challenges                             | Challenge service                      |
| R87 | The hackathon type does not prove a full flow of teams, submissions and judging                              | Limit of the identified implementation |
| R88 | The editorial import uses reserved identities and stable IDs; it does not reset the community                | `demo-community/publish.ts`            |

## Complementary community rules

| ID  | Rule                                                                                                                                                    | Source                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| R89 | The daily quiz selects at most one reviewed question related to posts per UTC day, without AI generation; it does not use posts restricted to followers | `daily-quiz.service.ts`          |
| R91 | A poll vote belongs to the poll/option and is not a generic post reaction                                                                               | Poll routes and schema           |
| R92 | A report records an occurrence for management; it does not give the reporter the power to delete                                                        | Report and administration routes |
| R93 | The generic image route limits files to 5 MiB, accepts JPEG/PNG/GIF/WebP and checks the file signature                                                  | `/api/upload`                    |

## Quality: properties and required evidence

| ID  | Expected property                       | Adequate evidence and limit                                            |
| --- | --------------------------------------- | ---------------------------------------------------------------------- |
| Q01 | Access control by resource              | Tests with owner, third party and roles; hiding a button is not enough |
| Q02 | Reward integrity                        | Tests of first completion, replay and real concurrency                 |
| Q03 | Privacy of answer keys and applications | Checking the DTO, APIs and pages                                       |
| Q04 | Responsiveness and keyboard use         | Captures and interaction at the supported sizes/inputs                 |
| Q05 | Resilience to external failures         | Tests of unavailability and preservation of progress                   |
| Q06 | Observability without secrets           | Error code, request ID and auditing without tokens/passwords           |
| Q07 | Limited queries and pagination          | Filters before selection, limits, cursors and adequate indexes         |
| Q08 | Maintainability                         | Contracts, pure functions, code references and relevant tests          |
| Q09 | History compatibility                   | Stable IDs, snapshots and versioned migrations                         |
| Q10 | Documentation integrity                 | Links, diagram sources, synchronized excerpts and the date of the base |
| Q11 | Reproducibility                         | Lockfiles, scripts and a distinction of external dependencies          |
| Q12 | Clear confirmation in the interface     | Waiting state, recoverable error and confirmed response                |

No SLA, guaranteed response time or full legal compliance is claimed without specific measurement and evaluation. Documenting the intention does not prove that every property was tested in this edition.

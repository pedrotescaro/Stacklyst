# System and business overview

## Problem and proposal

Stacklyst brings together learning and practicing programming, exchanging knowledge, competition and professional opportunities. The user can study a language, run exercises, follow evidence of progress, share content and take part in social and competitive activities. Companies and recruiters organize jobs and applications. Approved evaluators give the verdicts allowed by the review flow.

Trails are the learning center: the system has to distinguish exposure to content, an attempt, a code run, a first completion and evidence of learning. Gamification presents incentives; it does not replace those distinctions. XP, Mundinho coins, evaluator reputation and certificate are different records.

## Actors

| Actor                   | What it represents                                     | Relevant limit                                                                        |
| ----------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| User                    | Person without an authenticated session                | Access depends on the route; the existence of a URL does not make the resource public |
| User                    | Authenticated account used for studying and community  | Operates their own data and the resources whose audience allows access                |
| Duel participant        | User committed to a match                              | Must belong to the duel; knowing the ID does not allow submitting a solution          |
| Mutual friend           | Two accounts that follow each other in both directions | It is a social relation, not an administrative role                                   |
| Evaluator               | User approved in the specific flow                     | Status, technology and conflicts are still checked                                    |
| Recruiter               | Role that allows recruiting actions                    | Needs access to the corresponding company                                             |
| Administrator           | Platform management role                               | Sensitive operations remain subject to rules and auditing                             |
| Authentication provider | Supabase Auth                                          | Identifies the session; the domain data also has to exist in the database             |
| Code executor           | Local JS/TS sandbox and configured providers           | May be unavailable; an operational failure does not demonstrate a student's mistake   |
| Push service            | Delivery channel for registered devices                | It is different from the persisted notification record                                |

The four values of `UserRole` are `USER`, `EVALUATOR`, `ADMIN` and `RECRUITER`. Friendship, registration, company owner and participant are additional relations and conditions. Not every permission can be resolved with a single `if (role)`.

## Main journey

```mermaid
flowchart TD
    Inicio[Get to know the platform] --> Conta[Create an account and log in]
    Conta --> Escolha[Choose a language and a path]
    Escolha --> Estudo[Study a lesson and try activities]
    Estudo --> Avaliacao{Did grading confirm the answer?}
    Avaliacao -->|No| Feedback[Receive feedback and review]
    Feedback --> Estudo
    Avaliacao -->|Yes| Evidencia[Record the eligible completion]
    Evidencia --> Progresso[Update progress and XP when due]
    Progresso --> Credencial[Check credential requirements]
    Progresso --> Estudo
    Conta --> Comunidade[Post, reply and chat]
    Conta --> Competir[Take part in duels or Mundinho]
    Progresso --> Oportunidades[Consult events and opportunities]
    Oportunidades --> Candidatura[Apply for an eligible job]
    Candidatura --> Funil[Recruiter follows the stages]
```

This diagram represents a business activity. It does not describe the order of functions in a single request. Posting, competing and studying are paths available according to permissions; they are not mandatory stages of a single funnel.

## Main information objects

- **Account:** identity, role, profile, preferences and social relations.
- **Learning content:** course, lesson, step, node, path, exercise and test case.
- **Learning evidence:** attempt, run, submission, completion and learning event.
- **Recognition:** XP, level, tier, title and credential with a verifiable snapshot.
- **Community:** post, threaded reply, reaction, poll, media, bookmark and message.
- **Competition:** invitation, duel, submission, solution, decision and verdict.
- **Mundinho:** RPG player, inventory, equipment, balance, statement, battle and multiplayer room.
- **Opportunity:** company, job, stage, application, event, challenge and participation.

The schema relates these objects, but does not contain every rule by itself: some are in Zod, in the services, in the repositories and in the pure functions.

## Important boundaries

### Learning versus competition

Running an exercise solution checks that exercise's contract. Comparing two duel solutions applies a competitive policy. In Mundinho, the code has to produce the trace and meet the scenario's structures. Passing in one of these contexts does not imply automatic approval in the others.

### Appearance versus authority

Colored name, frame, clothes and title are presentation. They do not grant an administrator or evaluator role. In the editorial collection, the profiles are fictional and identified as a demonstration; illustrative titles and XP are not equivalent to training credentials.

### Interface versus confirmation

A button can show loading or update state temporarily. Confirming a purchase, XP, a claim or an application depends on the server response and on the commit. Updating a number on the screen is not enough to prove persistence.

### Web versus mobile

The web application uses Next.js. The app is in `apps/mobile`, with Expo/React Native and authenticated bridges. Mundinho ships its interface and art; working without loading the art from the network does not make duels, balance and multiplayer presence independent of the server.

## What not to conclude from the product

A position in the ranking represents the selected metric and period, not an absolute certification of competence. Estimated lesson time is not a measurement of hours studied. A signature drawn in a PDF is not a cryptographic digital signature. A Big-O estimate is not a formal demonstration of complexity.

These boundaries help both the academic presentation and maintenance: each statement must be supported by the implemented flow and by adequate evidence.

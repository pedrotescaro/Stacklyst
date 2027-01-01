# Using the documentation in the seminar

## What was used from the material provided

The board and the transcript organize the presentation on two scales: an overview once and a specific explanation by each participant. Each slice must connect interface, requirements, rules, modeling, sequence, code and demonstration. The written delivery must also cover functions that do not fit in the oral presentation.

The previous delivery identifies Pedro Antonio Silvestre Tescaro, Guilherme Alves de Campos and Paulo Henrique Leal dos Santos, in that proposed order for learning, publishing a job and applying. This revision keeps that continuity, with reference to the delivery of October 20, 2026; it does not assume a new distribution communicated by the group.

## Suggested logical order

| Block                     | Goal                                                  | Material and preparation                                          |
| ------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------- |
| Opening                   | Explain the problem, actors and journey               | System view, business activity and overview of the cases          |
| Identity and architecture | Explain how a screen calls the server and who can act | Programming guide, responsibility classes and general ERD         |
| Learning                  | Demonstrate the core of the proposal                  | Course, lesson, step, `run`, `submit`, progress and XP            |
| Recognition and community | Show how evidence and identity appear                 | Profile, title, credential, post and notification                 |
| Competition               | Distinguish the duel judge from RPG combat            | Duel or Mundinho/PvP with two prepared participants               |
| Opportunities             | Use profiles and progress in another context          | Company, job, application and pipeline; an event if there is time |
| Closing                   | Show limits and engineering decisions                 | Atomicity, data protection and test evidence                      |

The blocks can be divided among the members. The sequence avoids demonstrating an application before there is a job, or a human review before there is an evaluator and an eligible duel.

## Script for each feature

1. Open the screen and explain who uses it and what for.
2. Point to the functional requirements, the quality properties and the relevant rules by their IDs in this manual.
3. Show the code responsibilities and the tables of that slice.
4. Go through the full sequence without diving into every line.
5. Choose two or three real excerpts and explain input, validation, authorization, decision and effect.
6. Run the demonstrated action and check the visible persisted result.
7. Show an important alternative: repetition, a block, an incorrect answer or a missing requirement.

Do not present only a service file without explaining the interface and the goal. Also do not present only buttons without explaining how the server confirms the rule.

## General and specific diagrams

The [responsibility model](modelagem.md) does not intend to pretend that all services are JavaScript classes: several are object literals and functions. Explain this correspondence when presenting a conceptual class view.

The DER (entity-relationship diagram) derives from the schema and contains relations with keys. MER is the entity-relationship model; DER is a diagrammatic representation. The presence of an FK depends on the chosen conceptual/logical/physical level, and is not by itself a universal definition that separates the two acronyms. To follow the organization of the course, use the database view with PK/FK and explain its links, avoiding duplicate slides without new information.

## Sequence and code slices

| Demonstration      | Especially useful excerpts                                      |
| ------------------ | --------------------------------------------------------------- |
| Lesson             | Attempt route, `assessLessonStep`, `saveLessonAssessment`       |
| Exercise           | Evaluator, execution and `recordExerciseSubmission`             |
| Chest              | `dayKey`, `credit`, branch of the `chest` action                |
| PvP                | `chooseArenaAttack`, `advanceArenaTurn`, checks in `arena`      |
| Duel (Duelo)       | The `decideDuelResolution` policy and persistence of the result |
| Job (Vaga)         | `applyForJob`, `requireCompanyAccess`, `updateApplicationStage` |
| Event (Evento)     | `participate` and the capacity lock                             |
| Profile/credential | Achievement reconciliation versus credential issuing            |

The [generated excerpts](codigo-comentado.md) keep origin and lines; the full file must be available to answer questions.

## Prepared data

Prepare demonstration accounts and adequate roles. Use controlled activities and objects: a lesson with a known answer, another user for interaction, an open job, an event on valid dates and an available opponent. If a piece of information will not be explained, it can be created beforehand, but say that it is prepared data.

Do not promise that an external compiler will be available without an alternative plan. Recorded evidence can support the explanation, as long as it is identified as evidence of another run and not presented as a live result.

## Time and division

The material provided mentions up to one hour. That is the context informed, not a technical rule of the product. Distribute the time by complexity and dependency; reserve room for switching accounts, loading and questions. Avoid one member using up the whole opening and another showing only one screen.

Everyone has to be able to explain the theory and the code of their slice, including those who worked mainly on the documentation. The goal of the chain is to allow that understanding without memorizing the whole project line by line.

## Delivery checklist

- Written use cases cover all modules, not only those chosen for the slides.
- General diagrams and specific views are consistent with the same base.
- Cited rules have a source and do not confuse a future wish with implementation.
- Sequences end at the confirmation/error, not only at the API call.
- Demonstration data does not involve real members without authorization.
- Credentials and captures do not expose secrets or private data.
- Old reports keep their date; this edition does not automatically declare them updated.
- The rehearsal covers the start, the result and at least one important alternative.

The historical Word, PDF, slide and Astah deliveries remain in the [course directory](../../laboratorio-engenharia-software/README.md). This edition is the updated Markdown documentation that can guide a future revision of those artifacts.

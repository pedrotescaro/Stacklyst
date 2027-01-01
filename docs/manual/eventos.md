# Events, hackathons and challenges

## Representation

Hackathon is a value of `EventType`. The existence of the type does not prove teams, repository submission or automatic judging. Each capability needs its own route and persistence.

`EventService` lists, queries, creates and manages participation/deletion. `event-status.ts` combines dates and persisted state: once the start is reached the event can become in progress; once the end has passed it becomes completed.

## Participation

Registration identifies the user and checks the event, capacity and minimum level according to the service. The level comes from `calculateLevel`. Event/user is a unique association; joining uses an idempotent operation and an initial score of zero. Registering must not be confused with completing challenges or receiving the full declared reward.

Cancelling rejects a closed event. Deleting requires the creator or an administrator. The details load a limited number of participants for the ranking; that query limit does not represent the total number of people registered.

## Challenges

`EventChallengeService.list` delivers ordered challenges and includes the expected answer only for those who can manage them. `replaceSet` requires the creator/an administrator, blocks changes after the end and replaces the set in a transaction. Limits/contracts are in `lib/event-challenges.ts`.

An event's expected answer is not equivalent to the exercise harness with public and hidden cases. Before announcing automatic hackathon scoring, find the actual submission endpoint and evaluator. An editable collection of challenges does not implement that cycle by itself.

## Data and operations

See `Event`, `EventParticipant` and `EventChallenge` in the dictionary. A local schema and a migration file do not prove that they were applied to the environment. During the arena work an old pending event challenges migration was identified, and it was not applied then. Check the environment before relying on the table.

Tests: `event-participation.test.ts`, `event-challenge.service.test.ts` and status rules. Changes to dates/capacity have to cover start, end, full capacity, repeated registration and cancellation.

# Jobs, recruiting, events and hackathons

## Company and authorization

The company has an owner (`owner_id`). A job belongs to the company; an application belongs to the candidate and to the job. The `RECRUITER` role enables a category of operations, but the concrete authorization depends on the company.

[requireCompanyAccess](../../../src/lib/mobile/company-access.ts) queries the company, returns 404 when it does not exist and requires an administrator or the owning recruiter. Despite the `mobile` folder, this helper also takes part in web operations.

`JobService.createCompany` creates the company as unverified and promotes a regular account to recruiter in the flow observed, without automatically replacing privileged roles with a lower one. That does not mean that creating a company gives access to other people's companies.

## Job listing and details

[listJobs](../../../src/services/job.service.ts) builds filters for search, level, work mode, contract, technology, company and state. Without an explicit state, it uses open jobs. It orders by creation and includes selected public company data, stages and the application count.

`getJobById` aggregates the company and ordered stages. When it receives an identified user, it includes that person's application. The public listing must not turn into an export of internal feedback and evaluations of all candidates.

## Creating a job

The service receives title, description, level, technologies, work mode, location, contract, salary range, requirements, benefits and optional stages. The route's validation and authorization have to happen before accepting that data as a manager's operation.

When stages are not provided, the service has default stages such as registration, technical challenge, duel and evaluation. The existence of a named stage does not mean that the platform automatically carries out each external interaction: interview and offer can be tracking states.

The allowed values are in the enums of [schema.prisma](../../../prisma/schema.prisma), including `JobLevel`, `JobModality`, `JobContract`, `JobStatus`, `ApplicationStatus` and `RecruitmentStageType`.

## Application (Candidatura)

`applyForJob` checks for an existing job, an open state and no duplicate application. The user/job uniqueness is also in the database. The initial record uses `APPLIED` and the first stage when it exists.

```mermaid
flowchart LR
    Usuario[Authenticated candidate] --> Vaga[Consult an open job]
    Vaga --> Pedido[Send an application]
    Pedido --> Validar{Job open and no duplicate?}
    Validar -->|No| Recusar[Return the reason without another application]
    Validar -->|Yes| Criar[Record APPLIED and the initial stage]
    Criar --> Gestao[Authorized manager follows the funnel]
```

An application does not imply hiring, passing a test or completing all stages. Those states depend on later recorded acts.

## Moving through the pipeline

`getJobApplications` requires a recruiter/administrator and `requireCompanyAccess`. The list includes the candidate's selected profile and the stage. Knowing the job ID is not enough to access its private list.

`updateApplicationStage` writes the change of stage/status, feedback and technical score together with the audit record. The route takes part in checking the actor, the company and a compatible stage. Do not document the isolated method as if it checked the whole HTTP boundary by itself.

After the commit, the service tries to notify the candidate. A failure of that attempt does not mean that the move was reverted. Repeating the action only because a push did not appear can produce another improper change.

## States are not a universal mandatory order

`APPLIED`, `IN_REVIEW`, `TECHNICAL_CHALLENGE`, `DUEL`, `EVALUATION`, `INTERVIEW`, `OFFER` and `REJECTED` are alternatives of the application model. The existence of the enum does not prove a rigid engine that automatically goes through all the values in that order. Observe what the route allows and what the manager chooses in the flow.

## Events and hackathons

`Event` stores type, dates, creator, optional link with a company, minimum level, capacity and declared reward. Hackathon is one of the possible types. The effective status considers dates, so an event whose end has passed does not keep looking like a future one just because of the persisted state.

[EventService](../../../src/services/event.service.ts) handles queries, creation, participation, cancellation and deletion. The default values observed on creation include minimum level 1 and a declared reward of 250 when not provided. A declared reward is not an automatic credit on registration.

## Registration and capacity

`participate` uses a transaction and a per-event lock. It queries the person, the event and any existing participation. An existing participation is returned without duplication. For a new registration, it checks closing, capacity and the level calculated from the official XP.

The lock protects the last place disputed by two simultaneous registrations. A count check outside the transaction would not offer the same protection. `EventParticipant` starts with a score of zero.

Cancellation rejects a finished event according to the effective status; deletion requires the creator or an administrator in the flow. The number of participants loaded in a detail/leaderboard can be limited and must not be confused with the total count in the database.

## Event challenges

[event-challenges.ts](../../../src/lib/event-challenges.ts) defines the contract: a set with 3–20 challenges; a title of 3–120 characters; a statement of 10–10,000; an expected answer of 1–20,000; 1–5 examples per challenge. Examples limit input and output to 5,000 characters and the explanation to 2,000.

[EventChallengeService](../../../src/services/event-challenge.service.ts) delivers an ordered list and hides the expected answer from people who cannot manage it. Replacing the set requires authorization and happens in a transaction; the flow rejects changes after closing.

This expected answer is not automatically a set of public/hidden tests of the exercise judge. This manual did not establish a complete cycle of teams, repository submission and automatic hackathon ranking just from the existence of this table.

## Environment dependency

The schema and the versioned migration describe the planned structure. Before operating event challenges, check the environment's migrations; earlier work recorded a pending item specific to this area. Domain documentation must not claim that the table has already been applied in every database.

## Adequate data for a demonstration

Prepare a company owned by the presenter, an open job, stages and a separate candidate. Show an application and its move by an authorized manager. For events, use consistent dates, capacity and level that make clear why a registration is accepted or refused.

Do not move real users' applications to simulate a presentation. Prefer a controlled demonstration environment and identities. The [sequences](sequencias.md) relate these flows to the services and to persistence.

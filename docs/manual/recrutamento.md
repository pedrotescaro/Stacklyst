# Jobs, companies and recruiting

## Model and entry points

A company has someone responsible for it; a job belongs to the company and can have ordered stages. An application links a user, a job, a status and the current stage. Technical profile and internal feedback are not automatically public data.

Web entry points: `/jobs`, `/jobs/[id]`, `/recruiter`. Related APIs: jobs, companies and their mobile equivalents. Main use case: `services/job.service.ts`. `lib/mobile/company-access.ts` also protects the company's web operations; its folder name does not limit its use to the app.

## Searching and applying

`listJobs` filters by search, level, work mode, contract, technology, company and status. Without an explicit status, it looks for open jobs. `getJobById` aggregates company, stages and the user's application when identified.

`applyForJob` rejects duplicates and a job that does not exist/is closed. It creates an `APPLIED` application linked to the first stage, when there is one. The real status/work mode/contract enums are in the [database](referencias/banco.md); the interface must not invent strings that the contract does not accept.

## Managing the pipeline

Listing applications requires a recruiter/administrator and access to the company. Knowing the job's ID is not enough. `requireCompanyAccess` prevents the recruiter role from giving access to every company.

`updateApplicationStage` changes stage, status, feedback and technical score in a transaction with auditing. The route must check actor, company and stage compatibility before calling the method; the method alone does not replace all access control.

After the commit, it tries to notify the candidate. A failure of that attempt is recorded and does not mean a rollback of the application. Do not repeat a move only because a push is missing.

## Privacy and maintenance

The public job list must not expose internal feedback. Private application data depends on the identity and the route. Reference tests: `recruitment-privacy.test.ts`, `job.service.test.ts` and `job-notifications.test.ts` in `src/services/__tests__`.

This flow records applications and decisions. Do not document automatic hiring by AI, interviews held or integration with external HR without an implementation. A new type of stage requires updating the enum/validation, job creation, interface and transitions.

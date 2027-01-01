# Development, security and operations

## Preparation

Read `package.json`, the lockfiles and `AGENTS.md`. Consult the guides of the installed version of Next.js in `node_modules/next/dist/docs` before changing APIs/conventions. Mobile has its own instructions in `apps/mobile/AGENTS.md`.

Copy `.env.example` to `.env.local`; configure your environment. The inventory includes only names/comments from the template, never real values. `DATABASE_URL` serves the runtime; `DIRECT_URL` is for Prisma operations. Privileged keys cannot have a public prefix or go into Markdown, logs or bundles.

## Development cycle

```bash
npm install
npx prisma generate
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```

`postbuild` runs smoke tests of the compiled judge and of certificates. Tests skipped by configuration are not passed tests. Typecheck does not prove the database, remote compilers, login or layout.

```bash
npm run mobile:build-mundinho
npm run mobile:typecheck
```

The embedded HTML has to be generated again when components/assets change. That does not generate or validate an APK on a physical device.

## Database and deployment

Check the state of the migrations before applying them. Do not replace reviewed migrations with `db push` in production, and do not run `migrate reset` on a database with useful data. The seed creates/changes demonstration data; read it first and choose the environment.

Separate pending files that belong to other tasks. Do not edit applied SQL without handling the history/checksum. `docs/DEPLOYMENT.md` contains earlier instructions: validate the current scripts and variables before following them. A local build is not a published deployment; publishing does not prove every authenticated flow and provider.

## Security

`auth.ts`, `auth-session.ts`, the `supabase` modules and the middleware/proxy handle the session. An editable profile is not authorization. Never accept `userId`, role, damage or price from the client as authority. Preserve checks of origin, participation, ownership and blocks on the appropriate routes.

Transactions must contain limited database work; external execution stays outside. Rewards need uniqueness and protection against concurrency. Push is an effect after the commit, not proof of persistence.

## Diagnosis

| Symptom            | Check                                                          |
| ------------------ | -------------------------------------------------------------- |
| Login fails        | Configuration, session, provider and network                   |
| Empty list         | Authorization, filters, pagination and publication of the data |
| Activity not saved | `submit`, grading and commit                                   |
| Duplicated XP      | First completion, key and concurrency                          |
| Unexpected ranking | Period, language, source and tiebreak                          |
| Missing invitation | Friendship, block, validity, presence and polling              |
| Pending duel       | Deadline, maintenance, submissions and resolution              |
| Missing push       | Record, device and provider, separately                        |

## Maintaining this manual

Update the chapter of the rule and the matching tests. Run `node scripts/build-platform-reference.mjs` to refresh structure, symbols, routes, models and dependencies. The generator does not explain algorithms or replace reading the chapters. Check the local links after renaming files.

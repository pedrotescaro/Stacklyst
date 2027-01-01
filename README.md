# Stacklyst

A social network for developers. Share code that runs inside the post, learn a language by writing it, duel with other people and earn XP along the way.

**Website:** [stacklyst.vercel.app](https://stacklyst.vercel.app/landing)

## What is inside

- **Community:** feed, technical questions, replies, notifications, messages and profiles.
- **Learning:** trails for JavaScript, TypeScript, Python, Rust, Go and Java, plus a daily quiz and study streaks. Every lesson in the fundamentals asks you to answer and write code.
- **Code duels:** 1v1 challenges, matchmaking, direct invitations, a CodeMirror editor and community votes.
- **Achievements:** titles, badges and certificates with criteria anyone can check.
- **Mundinho:** a small pixel art world where studying moves your character forward.
- **Mobile app:** a React Native client in [`apps/mobile`](apps/mobile).

Duel invitations last 72 hours and can be published in the arena after they expire. Declining or ignoring one does not cost XP. The full rules are in [docs/RULES.md](docs/RULES.md).

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 7, PostgreSQL and Supabase.

## Run it locally

```bash
git clone https://github.com/pedrotescaro/Stacklyst.git
cd Stacklyst
```

### With Docker

Install [Docker](https://docs.docker.com/get-docker/) and copy the environment file:

```bash
cp .env.docker.example .env.docker
```

Fill in the Supabase credentials in `.env.docker` to enable sign-up and login. To look only at the public pages, leave them empty.

```bash
# Development, with hot reload
docker compose up

# Production, with an optimized build
docker compose -f docker-compose.prod.yml up --build -d
```

Docker creates the PostgreSQL database. The first run in development installs the dependencies and applies the migrations, which can take a few minutes.

To fill the database with test data, set `SEED_DEFAULT_PASSWORD` in `.env.local` and run:

```bash
docker compose exec web sh -c "npx prisma db seed"
```

### Without Docker

You need Node.js 20.9 or newer (CI uses 24) and PostgreSQL 15 or newer.

**1. Install the dependencies.**

```bash
npm install
```

**2. Copy `.env.example` to `.env.local` and fill it in.**

```bash
cp .env.example .env.local
```

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://..."
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."
SUPABASE_SECRET_KEY="sb_secret_..."
SEED_DEFAULT_PASSWORD="choose-a-password-with-at-least-12-characters"
```

The URL and the publishable key enable Supabase Auth. Sign-up, the feed and the rest of the data also need a PostgreSQL connection in `DIRECT_URL` or `DATABASE_URL`. `SUPABASE_SECRET_KEY` stays on the server and is used by the seed and the REST fallback.

**3. Generate the Prisma client, sync the database and add the initial data.**

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

**4. Start the server.**

```bash
npm run dev
```

Either way, open [localhost:3000](http://localhost:3000).

### Test accounts

The seed creates these accounts. Their password is the value of `SEED_DEFAULT_PASSWORD`.

| Name   | Email                  | Specialty                 |
| ------ | ---------------------- | ------------------------- |
| Pedro  | `pedro@stacklyst.dev`  | TypeScript and JavaScript |
| Ana    | `ana@stacklyst.dev`    | Python and Django         |
| Carlos | `carlos@stacklyst.dev` | Rust and C++              |

## Development

| Command              | What it does                    |
| -------------------- | ------------------------------- |
| `npm run typecheck`  | Checks the TypeScript types     |
| `npm run lint`       | Runs ESLint                     |
| `npm run format`     | Formats the files with Prettier |
| `npm test`           | Runs the tests with Vitest      |
| `npm run test:watch` | Runs the tests as files change  |

Husky and lint-staged run ESLint and Prettier on the JavaScript and TypeScript files of each commit. A lint error blocks the commit.

## Documentation

- [Contributing](CONTRIBUTING.md): bugs, ideas and pull requests
- [Architecture](docs/ARCHITECTURE.md): structure, technical choices and data flow
- [Database](docs/DATABASE.md): models, diagrams and search indexes
- [Deployment](docs/DEPLOYMENT.md): Vercel and Supabase
- [Full manual](docs/manual/README.md): every area in depth
- [Mobile app](apps/mobile/README.md): how to run and build it

The [code of conduct](CODE_OF_CONDUCT.md) and the [security policy](SECURITY.md) apply to everyone who takes part.

## License

Distributed under the [MIT license](LICENSE).

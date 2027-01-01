# Technologies and dependencies

Inventory of the local declarations; version ranges come from the manifest, resolved versions belong to the lockfile. A declared dependency does not prove use on every screen or an active external service.

## Languages and formats

TypeScript/TSX implement the application and contracts; JavaScript/MJS implement tools; JSX describes React trees; CSS defines presentation; SQL describes PostgreSQL migrations; the Prisma DSL defines models; JSON defines catalogs/configuration; Markdown documents; YAML configures automations when present; HTML takes part in embedded documents. Python appears in auxiliary tools when listed in the repository. The languages offered to students are a separate catalog: see `LANGUAGES` and the executor.

## Main families

Next.js/React: pages and components. Prisma/pg/PostgreSQL: persistence. Supabase: authentication and configured infrastructure. Zod: input contracts. CodeMirror: code editing. QuickJS: JS sandbox. Tailwind/CSS and motion libraries: presentation. Expo/React Native/WebView: mobile app. Vitest/Testing Library/Puppeteer: tests. LibreSprite: pixel art sources and export, a tool outside npm. PDF/QR/font libraries: certificates. Optional integrations depend on configuration, quota and availability.

## package.json

### Commands

| Command               | Declared execution                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| dev                   | next dev --webpack                                                                                       |
| build                 | next build                                                                                               |
| postbuild             | node scripts/check-code-execution-build.mjs                                                              |
| start                 | next start                                                                                               |
| postinstall           | prisma generate                                                                                          |
| lint                  | eslint                                                                                                   |
| typecheck             | tsc --noEmit                                                                                             |
| format                | prettier --write .                                                                                       |
| format:check          | prettier --check .                                                                                       |
| test                  | vitest run                                                                                               |
| test:watch            | vitest                                                                                                   |
| test:mundinho-sprites | node scripts/check-mundinho-body.mjs                                                                     |
| mobile:build-mundinho | node apps/mobile/scripts/build-mundinho.mjs                                                              |
| prepare               | husky                                                                                                    |
| mobile:install        | npm --prefix apps/mobile ci                                                                              |
| mobile:start          | npm --prefix apps/mobile run start                                                                       |
| mobile:typecheck      | npm --prefix apps/mobile run typecheck                                                                   |
| community:seed        | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/publish-demo-community.ts |
| graph:backfill        | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/graph-backfill.ts         |
| graph:sync            | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/graph-sync.ts             |
| graph:verify          | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/graph-verify.ts           |
| graph:write-benchmark | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/graph-write-benchmark.ts  |
| graph:sync-benchmark  | ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/graph-sync-benchmark.ts   |

### dependencies

| Package                                       | Version/configuration |
| --------------------------------------------- | --------------------- |
| @base-ui/react                                | ^1.6.0                |
| @codemirror/lang-cpp                          | ^6.0.3                |
| @codemirror/lang-java                         | ^6.0.2                |
| @codemirror/lang-javascript                   | ^6.2.5                |
| @codemirror/lang-python                       | ^6.2.1                |
| @codemirror/lang-rust                         | ^6.0.2                |
| @codemirror/state                             | ^6.6.0                |
| @codemirror/theme-one-dark                    | ^6.1.3                |
| @jitl/quickjs-singlefile-browser-release-sync | 0.32.0                |
| @pdf-lib/fontkit                              | 1.1.1                 |
| @prisma/adapter-pg                            | ^7.9.1                |
| @prisma/client                                | ^7.9.1                |
| @radix-ui/react-icons                         | ^1.3.2                |
| @supabase/server                              | ^1.1.0                |
| @supabase/ssr                                 | ^0.12.0               |
| @supabase/supabase-js                         | ^2.108.2              |
| @tabler/icons-react                           | ^3.46.0               |
| @tiptap/core                                  | ^3.31.3               |
| @tiptap/extension-bubble-menu                 | ^3.31.3               |
| @tiptap/extension-code-block                  | ^3.31.3               |
| @tiptap/extension-link                        | ^3.31.3               |
| @tiptap/extension-placeholder                 | ^3.31.3               |
| @tiptap/pm                                    | ^3.31.3               |
| @tiptap/react                                 | ^3.31.3               |
| @tiptap/starter-kit                           | ^3.31.3               |
| @tiptap/suggestion                            | ^3.31.3               |
| @tsparticles/engine                           | ^4.3.2                |
| @tsparticles/react                            | ^4.3.2                |
| @tsparticles/slim                             | ^4.3.2                |
| @uiw/react-codemirror                         | ^4.25.10              |
| @uiw/react-md-editor                          | ^4.1.1                |
| @upstash/ratelimit                            | ^2.0.8                |
| @upstash/redis                                | ^1.38.0               |
| animejs                                       | ^4.5.0                |
| class-variance-authority                      | ^0.7.1                |
| clsx                                          | ^2.1.1                |
| cn                                            | ^0.3.0                |
| devicon                                       | ^2.17.0               |
| dompurify                                     | ^3.4.14               |
| framer-motion                                 | ^12.40.0              |
| gsap                                          | ^3.15.0               |
| highlight.js                                  | ^11.11.1              |
| jose                                          | ^6.2.3                |
| katex                                         | ^0.16.22              |
| lucide-react                                  | ^1.20.0               |
| motion                                        | ^12.43.0              |
| neo4j-driver                                  | 5.28.3                |
| next                                          | ^16.4.6               |
| ogl                                           | ^1.0.11               |
| pdf-lib                                       | 1.17.1                |
| pg                                            | ^8.21.0               |
| qrcode                                        | 1.5.4                 |
| quickjs-emscripten-core                       | 0.32.0                |
| react                                         | 19.2.4                |
| react-dom                                     | 19.2.4                |
| react-markdown                                | ^10.1.0               |
| react-zoom-pan-pinch                          | ^4.0.4                |
| rehype-highlight                              | ^7.0.2                |
| rehype-katex                                  | ^7.0.1                |
| remark-gfm                                    | ^4.0.1                |
| remark-math                                   | ^6.0.0                |
| remark-parse                                  | ^11.0.0               |
| remark-stringify                              | ^11.0.0               |
| shadcn                                        | ^4.16.0               |
| sharp                                         | 0.35.5                |
| tailwind-merge                                | ^3.6.0                |
| tippy.js                                      | ^6.3.7                |
| tw-animate-css                                | ^1.4.0                |
| unified                                       | ^11.0.5               |
| zod                                           | ^4.4.3                |

### devDependencies

| Package                         | Version/configuration |
| ------------------------------- | --------------------- |
| @commitlint/cli                 | ^21.0.2               |
| @commitlint/config-conventional | ^21.0.2               |
| @jridgewell/trace-mapping       | ^0.3.31               |
| @tailwindcss/postcss            | ^4.3.3                |
| @testing-library/jest-dom       | ^6.9.1                |
| @testing-library/react          | ^16.3.2               |
| @testing-library/user-event     | ^14.6.1               |
| @types/dompurify                | ^3.0.5                |
| @types/node                     | ^20                   |
| @types/pg                       | ^8.20.0               |
| @types/qrcode                   | 1.5.6                 |
| @types/react                    | ^19                   |
| @types/react-dom                | ^19                   |
| @vitejs/plugin-react            | ^6.0.2                |
| @vitest/coverage-v8             | ^4.1.12               |
| axe-core                        | ^4.14.0               |
| dotenv                          | ^17.4.2               |
| eslint                          | ^9                    |
| eslint-config-next              | ^16.4.6               |
| husky                           | ^9.1.7                |
| jsdom                           | ^29.1.1               |
| lint-staged                     | ^17.0.7               |
| prettier                        | ^3.8.4                |
| prisma                          | ^7.9.1                |
| puppeteer                       | ^25.1.0               |
| tailwindcss                     | ^4                    |
| ts-node                         | ^10.9.2               |
| tsconfig-paths                  | 3.15.0                |
| typescript                      | ^5                    |
| vitest                          | ^4.1.12               |

### overrides

| Package        | Version/configuration                      |
| -------------- | ------------------------------------------ |
| @prisma/config | {"deepmerge-ts":"8.0.2","effect":"3.22.1"} |
| browserslist   | 4.28.9                                     |
| fast-uri       | ^3.1.9                                     |
| mysql2         | 3.27.0                                     |
| qs             | 6.16.0                                     |

## apps/mobile/package.json

### Commands

| Command                | Declared execution                                                        |
| ---------------------- | ------------------------------------------------------------------------- |
| start                  | expo start                                                                |
| android                | expo run:android                                                          |
| ios                    | expo run:ios                                                              |
| web                    | expo start --web                                                          |
| typecheck              | tsc --noEmit                                                              |
| build:editor           | node scripts/build-editor.mjs                                             |
| postinstall            | node scripts/build-editor.mjs                                             |
| test:preview           | node scripts/check-preview.mjs                                            |
| test:logout            | node scripts/check-logout.mjs                                             |
| test:notifications     | node scripts/check-notifications.mjs                                      |
| test:auth              | node scripts/check-auth.mjs                                               |
| test:config            | node scripts/check-config.mjs                                             |
| test:interactions      | node scripts/check-interactions.mjs                                       |
| test:chat              | node scripts/check-chat.mjs                                               |
| test:thread            | node scripts/check-thread.mjs                                             |
| test:snippets          | node scripts/check-snippets.mjs                                           |
| test:social            | npm run test:chat && npm run test:thread && npm run test:snippets         |
| test:sounds            | node scripts/check-sounds.mjs                                             |
| test:profile           | node scripts/check-profile.mjs                                            |
| test:personalization   | node scripts/check-personalization.mjs                                    |
| check:release          | node scripts/check-release.mjs                                            |
| build:apk:windows      | powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build-apk.ps1 |
| eas-build-post-install | npm run build:editor                                                      |
| export                 | npm run build:editor && expo export --platform all                        |
| lint                   | eslint .                                                                  |

### dependencies

| Package                                   | Version/configuration |
| ----------------------------------------- | --------------------- |
| @codemirror/commands                      | 6.11.1                |
| @codemirror/lang-cpp                      | 6.0.3                 |
| @codemirror/lang-java                     | 6.0.2                 |
| @codemirror/lang-javascript               | 6.2.5                 |
| @codemirror/lang-python                   | 6.2.1                 |
| @codemirror/lang-rust                     | 6.0.2                 |
| @codemirror/state                         | 6.7.5                 |
| @codemirror/theme-one-dark                | 6.1.3                 |
| @codemirror/view                          | 6.43.12               |
| @react-native-async-storage/async-storage | 2.2.0                 |
| @react-native-community/netinfo           | 12.0.1                |
| @shopify/flash-list                       | 2.0.2                 |
| @supabase/supabase-js                     | 2.116.0               |
| @tabler/icons-react-native                | 3.46.0                |
| @tanstack/react-query                     | 5.103.0               |
| expo                                      | ^57.0.0               |
| expo-asset                                | ~57.0.20              |
| expo-audio                                | ~57.0.5               |
| expo-clipboard                            | ~57.0.2               |
| expo-constants                            | ~57.0.22              |
| expo-crypto                               | ~57.0.4               |
| expo-device                               | ~57.0.2               |
| expo-font                                 | ~57.0.4               |
| expo-image-picker                         | ~57.0.20              |
| expo-linking                              | ~57.0.13              |
| expo-notifications                        | ~57.0.24              |
| expo-router                               | ~57.0.28              |
| expo-secure-store                         | ~57.0.4               |
| expo-splash-screen                        | ~57.0.10              |
| expo-status-bar                           | ~57.0.1               |
| expo-system-ui                            | ~57.0.4               |
| expo-web-browser                          | ~57.0.3               |
| punycode                                  | 2.3.1                 |
| react                                     | 19.2.3                |
| react-dom                                 | 19.2.3                |
| react-native                              | 0.86.3                |
| react-native-gesture-handler              | ~2.32.0               |
| react-native-markdown-display             | 7.0.2                 |
| react-native-reanimated                   | 4.5.1                 |
| react-native-render-html                  | 6.3.4                 |
| react-native-safe-area-context            | ~5.7.0                |
| react-native-screens                      | ~4.26.0               |
| react-native-svg                          | 15.15.4               |
| react-native-url-polyfill                 | 4.0.0                 |
| react-native-web                          | ^0.21.0               |
| react-native-webview                      | 13.16.1               |
| react-native-worklets                     | 0.10.1                |

### devDependencies

| Package            | Version/configuration |
| ------------------ | --------------------- |
| @types/react       | ~19.2.2               |
| esbuild            | 0.28.2                |
| eslint             | 9.39.5                |
| eslint-config-expo | ~57.0.2               |
| typescript         | ~6.0.3                |

### overrides

| Package     | Version/configuration |
| ----------- | --------------------- |
| markdown-it | 15.0.3                |
| linkify-it  | 6.1.0                 |
| css-select  | 7.0.0                 |
| domutils    | 4.1.2                 |

## Environment: template names, without real values

| Variable                             | Context declared in the template                                                                                                                                                                                             |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DB_PASSWORD                          | ── Docker (optional) ───────────────────────────────────────── PostgreSQL database password in docker-compose. If not set, it falls back to 'postgres_stacklyst_2024' (local dev only!).                                     |
| DATABASE_URL                         | Database (Supabase Postgres) Required for sign-up, the feed and the rest of the application data. Transaction mode pooler (port 6543): use it at runtime/on Vercel.                                                          |
| DIRECT_URL                           | Direct connection or session mode pooler (port 5432): use it only in the Prisma CLI for migrations, introspection and seeding.                                                                                               |
| DATABASE_POOL_MAX                    | Pool settings (optional). The defaults favor fast reconnection without letting idle connections pile up in serverless deploys. The default is 1 on Vercel/AWS Lambda and 10 outside those environments.                      |
| DATABASE_CONNECTION_TIMEOUT_MS       |                                                                                                                                                                                                                              |
| DATABASE_IDLE_TIMEOUT_MS             |                                                                                                                                                                                                                              |
| NEXT_PUBLIC_SUPABASE_URL             | Supabase — Auth + DB                                                                                                                                                                                                         |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY |                                                                                                                                                                                                                              |
| SUPABASE_SECRET_KEY                  | Compatibility with legacy projects (optional if PUBLISHABLE*KEY is set): NEXT_PUBLIC_SUPABASE_ANON_KEY="your_legacy_anon_key_here" Server-side only (seed, admin). Never use the NEXT_PUBLIC* prefix on this key.            |
| SEED_DEFAULT_PASSWORD                | Password of the test accounts created by the seed. Set it BEFORE running `npx prisma db seed`. REQUIRED: at least 12 characters. There is no fallback: the seed fails if it is not set.                                      |
| JWT_SECRET                           | JWT Secret for secondary auth layer. Generate it with: `openssl rand -hex 32` REQUIRED in production: the app throws an error at startup if it is not set.                                                                   |
| JWT_EXPIRES_IN                       |                                                                                                                                                                                                                              |
| NEXT_PUBLIC_APP_URL                  | Public URL of the app (used in email links, OAuth, etc.)                                                                                                                                                                     |
| SUPABASE_SSL_INSECURE                | Local dev (Windows/antivirus): if login/sign-up returns "fetch failed", set it to true. Never use it in production.                                                                                                          |
| UPSTASH_REDIS_REST_URL               | ── Optional (phase 3 of the roadmap) ────────────────────── Upstash Redis for rate limiting and shared cache. Without credentials, the limiter uses a local limit per instance and the cache reads straight from the source. |
| UPSTASH_REDIS_REST_TOKEN             |                                                                                                                                                                                                                              |
| CRON_SECRET                          | Secret that protects the cron endpoints of the daily quiz and duel maintenance. Generate it with: `openssl rand -hex 32`                                                                                                     |
| NEXT_PUBLIC_AVATAR_API_URL           | Configurable Endpoints (Hardcoding improvements)                                                                                                                                                                             |
| PISTON_API_URL                       |                                                                                                                                                                                                                              |
| GITHUB_API_URL                       |                                                                                                                                                                                                                              |
| SPOTIFY_CLIENT_ID                    | Search by name in the Spotify catalog (optional, server only). Track links and the official player work without these credentials.                                                                                           |
| SPOTIFY_CLIENT_SECRET                |                                                                                                                                                                                                                              |
| SPOTIFY_REDIRECT_URI                 | connects their own account (full songs require Spotify Premium). Register the redirect URI <app>/api/spotify/callback in the Spotify Dashboard; locally, Spotify does not accept "localhost": use http://127.0.0.1:3000.     |
| SPOTIFY_TOKEN_SECRET                 | Key (32+ characters) that encrypts the tokens in the cookie. Without it, a derivation of JWT_SECRET is used. Generate it with: openssl rand -hex 32                                                                          |
| NEXT_PUBLIC_KLIPY_API_KEY            | In test mode it is limited to 100 requests per hour; request production access in the dashboard. Without the key, posts and covers still accept GIFs from the device.                                                        |
| NEO4J_URI                            | Neo4j read projection used by the internal synchronization job.                                                                                                                                                              |
| NEO4J_USERNAME                       |                                                                                                                                                                                                                              |
| NEO4J_PASSWORD                       |                                                                                                                                                                                                                              |
| GRAPH_SYNC_ENABLED                   | Synchronization over HTTP. The local CLI uses its explicit database settings.                                                                                                                                                |
| GRAPH_SYNC_SECRET                    | Optional route-specific bearer for an external scheduler.                                                                                                                                                                    |
| GRAPH_FOLLOW_RECS                    | Shadow measurement only. The public response always uses PostgreSQL.                                                                                                                                                         |
| GRAPH_FOLLOW_RECS_SAMPLE_RATE        |                                                                                                                                                                                                                              |

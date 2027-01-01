# Code: domain

[Index](README.md) · [Manual](../README.md)

## src/lib/answer-threads.ts

Source: [src/lib/answer-threads.ts](../../../src/lib/answer-threads.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `buildAnswerThreads`, `findAnswerPath`, `AnswerThread`.

Contract comments in the source:

> Assemble every reply while leaving visual indentation to the client.

> Finds the chain `[rootReply, ..., parentReply, targetReply]` inside a thread
> tree, returning `null` when the target answer is absent.

Tests associated by name: [src/lib/**tests**/answer-threads.test.ts](../../../src/lib/__tests__/answer-threads.test.ts). Other integration tests may cover this module.

## src/lib/api-handler.ts

Source: [src/lib/api-handler.ts](../../../src/lib/api-handler.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `apiHandler`, `RateLimitStore`, `rateLimitStorage`, `ApiContext`.

Declared local dependencies: `./errors`, `./logger`, `./auth`.

External integrations/imports: `next/server`, `node:async_hooks`, `zod`.

Tests associated by name: [src/lib/**tests**/api-handler.test.ts](../../../src/lib/__tests__/api-handler.test.ts). Other integration tests may cover this module.

## src/lib/auth-redirect.ts

Source: [src/lib/auth-redirect.ts](../../../src/lib/auth-redirect.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getAuthReturnPath`, `RECOVERY_LOGIN_EMAIL_KEY`.

Contract comments in the source:

> Keep post-auth navigation on this site, including deep-link queries/fragments.

Tests associated by name: [src/lib/**tests**/auth-redirect.test.ts](../../../src/lib/__tests__/auth-redirect.test.ts). Other integration tests may cover this module.

## src/lib/auth-session.ts

Source: [src/lib/auth-session.ts](../../../src/lib/auth-session.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getAuthUserId`, `getAuthIdentity`.

Declared local dependencies: `@/lib/supabase/bearer`, `@/lib/supabase/server`, `@/lib/errors`, `@/lib/jwt`, `@/lib/logger`, `@/lib/connection-errors`, `@/lib/supabase/auth-errors`, `@/lib/supabase/env`.

External integrations/imports: `react`, `next/headers`.

Contract comments in the source:

> Resolve a verified Supabase user ID without loading application data.

> The public landing page only needs to know whether a session exists. Auth or
> database outages must not make the marketing page unavailable.

Tests associated by name: [src/lib/**tests**/auth-session.test.ts](../../../src/lib/__tests__/auth-session.test.ts). Other integration tests may cover this module.

## src/lib/auth.ts

Source: [src/lib/auth.ts](../../../src/lib/auth.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `fetchUserViaPrisma`, `fetchUserViaRest`, `findUserWithFallback`, `syncUserStreaks`, `requireAuth`, `requireOwnership`, `requireRole`, `requireAdmin`, `requireEvaluator`, `requireRecruiter`, `getAuthUser`.

Declared local dependencies: `@/lib/auth-session`, `@/lib/prisma`, `@/lib/supabase/admin`, `@/lib/errors`, `@/lib/logger`, `@/lib/connection-errors`, `@/lib/streak`.

External integrations/imports: `react`.

Contract comments in the source:

> Fetch a user through the direct PostgreSQL connection.

> Fetch a user through the Supabase Data API on port 443. This is the fallback
> for networks that temporarily cannot reach the PostgreSQL pooler.

> Try PostgreSQL first and fail over to HTTPS only for transient errors.

> Resolve the authenticated application user.
>
> Supabase verified claims remain authoritative and keep refresh-token rotation
> working. The secondary JWT is accepted only for a temporary Auth/network
> failure, never for an invalid, missing, expired or revoked session.

> Keep aggregate streak fields synchronized without blocking the request.

## src/lib/avatar.ts

Source: [src/lib/avatar.ts](../../../src/lib/avatar.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hashUsername`, `getDefaultAvatarConfig`, `normalizeAvatarConfig`, `SKIN_TONES`, `HAIR_COLORS`, `OUTFIT_COLORS`, `AVATAR_BACKGROUNDS`, `avatarConfigSchema`, `AvatarConfig`.

External integrations/imports: `zod`.

Tests associated by name: [src/lib/**tests**/avatar.test.ts](../../../src/lib/__tests__/avatar.test.ts). Other integration tests may cover this module.

## src/lib/brand-geometry.ts

Source: [src/lib/brand-geometry.ts](../../../src/lib/brand-geometry.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BrandMarkPart`, `brandMark`, `brandGeometry`.

Contract comments in the source:

> The mark: the mascot's face, winking. Parts are drawn in order.

> Both eyes open, drawn like the "wink" part.

> Box shared by the mark and by `path`, its one-colour version.

## src/lib/brand-wordmark-paths.ts

Source: [src/lib/brand-wordmark-paths.ts](../../../src/lib/brand-wordmark-paths.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `brandWordmarkPaths`.

Contract comments in the source:

> The full logo is the mark, in the square box on the left, plus these letters.

## src/lib/brand-wordmark.ts

Source: [src/lib/brand-wordmark.ts](../../../src/lib/brand-wordmark.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `brandWordmark`, `WORDMARK_HEIGHT_RATIO`, `WORDMARK_WIDTH_RATIO`.

Declared local dependencies: `./brand-wordmark-paths`.

Contract comments in the source:

> The full Stacklyst logo: the winking robot plus the name, drawn as vectors by
> `scripts/build-brand-logo.mjs`. `path` is the name alone, placed next to the
> mark; `file` is the whole logo rasterised for the certificate PDF.

> Path on disk, for server-side use (PDF certificates).

> Height of the robot's tile; sizes elsewhere are given as this height.

> Wordmark height and width relative to the mark height.

## src/lib/cache.ts

Source: [src/lib/cache.ts](../../../src/lib/cache.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getRedis`, `cacheGet`, `cacheSet`, `cacheDelete`, `cacheDeleteByPrefix`, `withCache`.

Declared local dependencies: `@/lib/logger`.

External integrations/imports: `server-only`, `node:v8`, `@upstash/redis`.

Contract comments in the source:

> Get a cached value by key. Missing, expired and unavailable entries are misses.

> Set a cached value with a TTL in seconds, preserving values such as Date.

> Invalidate one key across application instances.

> Invalidate keys that start with a literal prefix within the application namespace.

Tests associated by name: [src/lib/**tests**/cache.test.ts](../../../src/lib/__tests__/cache.test.ts). Other integration tests may cover this module.

## src/lib/chat-conversations.ts

Source: [src/lib/chat-conversations.ts](../../../src/lib/chat-conversations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createConversation`, `resolveProfileConversation`, `ChatItem`.

Contract comments in the source:

> Frame, name style, flags and title, as on posts.

> Resolve profile links without sending a message or creating a server record.

Tests associated by name: [src/lib/**tests**/chat-conversations.test.ts](../../../src/lib/__tests__/chat-conversations.test.ts). Other integration tests may cover this module.

## src/lib/chat-privacy.ts

Source: [src/lib/chat-privacy.ts](../../../src/lib/chat-privacy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `chatAudience`, `ChatAudience`, `ChatPrivacy`, `defaultChatPrivacy`, `chatPrivacyChange`, `ChatPrivacyChange`.

External integrations/imports: `zod`.

Tests associated by name: [src/services/**tests**/chat-privacy.test.ts](../../../src/services/__tests__/chat-privacy.test.ts). Other integration tests may cover this module.

## src/lib/checkpointData.ts

Source: [src/lib/checkpointData.ts](../../../src/lib/checkpointData.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `filtrarMaiores`, `somarDobroPares`, `criarContador`, `contarFrequencia`, `parseJSONSeguro`, `identidade`, `ehNumero`, `obterPropriedade`, `formatarResposta`, `primeiroItem`, `CheckpointChallenge`, `CheckpointData`, `CHECKPOINTS_DATA`, `constructor`, `depositar`, `sacar`, `add`, `runAll`, `on`, `emit`.

External integrations/imports: `errors`.

## src/lib/client/current-user.ts

Source: [src/lib/client/current-user.ts](../../../src/lib/client/current-user.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `wait`, `reportConnectionState`, `browserSessionIsValid`, `requestCurrentUser`, `getCurrentUser`, `invalidateCurrentUser`.

Declared local dependencies: `@/lib/supabase/client`.

Tests associated by name: [src/lib/client/**tests**/current-user.test.ts](../../../src/lib/client/__tests__/current-user.test.ts). Other integration tests may cover this module.

## src/lib/client/page-cache.ts

Source: [src/lib/client/page-cache.ts](../../../src/lib/client/page-cache.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `readCachedPage`, `writeCachedPage`, `patchCachedPage`, `upsertCachedPage`, `clearPageCache`, `fetchPage`, `prefetchPage`, `whenIdle`, `PAGE_CACHE_FRESH_MS`.

Contract comments in the source:

> Small in-memory cache for first pages of lists (feed filters, profile tabs).
>
> Switching back to a tab shows the last page instantly while a background
> request refreshes it, and tabs can be prefetched before the user opens them.
> It lives only for the current page session, so a reload always starts fresh.

> Entries younger than this are shown without a background refresh.

> Older entries are dropped instead of being shown.

> Updates an entry in place without marking it as freshly fetched.

> Patches an existing entry, or stores a new one when the key has never been cached.

> Fetches JSON with `no-store` semantics, shares concurrent requests for the same
> URL (a prefetch in flight is reused by the click), and caches the result.

> Warms the cache in the background; failures are ignored.

> Runs work when the browser is idle so prefetching never competes with the first paint.

## src/lib/client/post-bookmarks.ts

Source: [src/lib/client/post-bookmarks.ts](../../../src/lib/client/post-bookmarks.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `readPostBookmark`, `writePostBookmark`, `readAnswerBookmark`, `writeAnswerBookmark`, `POST_BOOKMARK_CHANGED`, `PostBookmarkChange`, `ANSWER_BOOKMARK_CHANGED`, `AnswerBookmarkChange`.

Contract comments in the source:

> Replies are saved on their own, never through the thread's original post.

## src/lib/client/post-pins.ts

Source: [src/lib/client/post-pins.ts](../../../src/lib/client/post-pins.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `writePostPin`, `POST_PIN_CHANGED`, `PostPinChange`.

Declared local dependencies: `./page-cache`.

Contract comments in the source:

> Persists whether a post is pinned as the author's main profile post.
> Clears cached profile lists so navigating back shows the updated pin order.

## src/lib/client/spotify-connection.ts

Source: [src/lib/client/spotify-connection.ts](../../../src/lib/client/spotify-connection.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `fetchSpotifyConnection`, `getSpotifyAccessToken`, `forgetSpotifyAccessToken`, `disconnectSpotify`, `notifySpotifyConnectionChanged`, `SpotifyConnectionStatus`, `SPOTIFY_CONNECTION_EVENT`.

Contract comments in the source:

> Browser helpers for the per-user Spotify connection. Tokens stay in memory only.

## src/lib/cn.ts

Source: [src/lib/cn.ts](../../../src/lib/cn.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `cn`.

## src/lib/code-execution/javascript-sandbox.ts

Source: [src/lib/code-execution/javascript-sandbox.ts](../../../src/lib/code-execution/javascript-sandbox.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getQuickJsModule`, `formatOutputValue`, `appendOutput`, `exposeOutputApi`, `exposeTimerApi`, `executionError`, `disposeSafely`, `runJavaScriptInSandbox`.

Declared local dependencies: `@/lib/code-execution/server`, `@/lib/logger`.

External integrations/imports: `server-only`, `@jitl/quickjs-singlefile-browser-release-sync`, `quickjs-emscripten-core`.

Tests associated by name: [src/lib/code-execution/javascript-sandbox.test.ts](../../../src/lib/code-execution/javascript-sandbox.test.ts). Other integration tests may cover this module.

## src/lib/code-execution/server.ts

Source: [src/lib/code-execution/server.ts](../../../src/lib/code-execution/server.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `cleanJvmWarnings`, `indent`, `prepareCode`, `runOnJudge0`, `runOnWandbox`, `executeCode`, `ServerExecutionResult`.

Declared local dependencies: `@/lib/config`, `@/lib/code-execution/javascript-sandbox`.

External integrations/imports: `server-only`, `typescript`, `fmt`.

Tests associated by name: [src/lib/code-execution/server.test.ts](../../../src/lib/code-execution/server.test.ts). Other integration tests may cover this module.

## src/lib/code-runner.ts

Source: [src/lib/code-runner.ts](../../../src/lib/code-runner.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `runCodeInSandbox`, `CodeRunResult`.

Tests associated by name: [src/lib/**tests**/code-runner.test.ts](../../../src/lib/__tests__/code-runner.test.ts). Other integration tests may cover this module.

## src/lib/config.ts

Source: [src/lib/config.ts](../../../src/lib/config.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `resolveJwtSecret`, `jwtExpirationToSeconds`, `getNeo4jConfig`, `getGraphFollowShadowRate`, `AVATAR_API_URL`, `WANDBOX_API_URL`, `GITHUB_API_URL`, `XP_LEVEL_THRESHOLDS`, `XP_LEVEL_6_BASE`, `XP_LEVEL_6_INCREMENT`, `XP_LEVEL_INCREMENT_GROWTH`, `XP_QUIZ_CORRECT`, `XP_POST_QUESTION`, `XP_POST_ANSWER`, `XP_PER_LEVEL_DISPLAY`, `BADGE_STREAK_7_DAYS`, `BADGE_STREAK_30_DAYS`, `BADGE_ACCEPTED_ANSWERS`, `BADGE_QUIZ_MASTER_CORRECT`, `DEFAULT_LANGUAGE_TRAILS`, `WandboxLanguageConfig`, `WANDBOX_LANGUAGES`, `JUDGE0_API_URL`, `JUDGE0_LANGUAGES`, `WANDBOX_RUN_TIMEOUT_MS`, `RATE_LIMIT_REGISTER`, `RATE_LIMIT_CODE_RUN`, `RATE_LIMIT_POST_CREATE`, `RATE_LIMIT_AI_CHAT`, `RATE_LIMIT_AI_REPOSITORY`, `RATE_LIMIT_AI_GLOBAL`, `RATE_LIMIT_AI_REPOSITORY_GLOBAL`, `AI_CHAT_HISTORY_MESSAGES`, `AI_CHAT_MESSAGE_CHARACTERS`, `POST_CHAR_LIMIT`, `VIEW_COUNT_ABBREVIATION_THRESHOLD`, `CACHE_TTL_DAILY_QUIZ`, `CACHE_TTL_LEADERBOARD`, `CACHE_TTL_USER_PROFILE`, `FALLBACK_QUIZZES`, `HERO_CODE_IMAGES`, `HERO_AVATAR_IMAGES`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `JWT_COOKIE_NAME`, `JWT_COOKIE_OPTIONS`.

Contract comments in the source:

> Centralized configuration for Stacklyst.
>
> All magic numbers, thresholds, URLs, and constants that were previously
> hardcoded are extracted here. Values can be overridden via environment
> variables when needed, with sensible defaults for development.

> Increment per level beyond level 5. Starts at 600 and grows by 100 each level.

> XP amount for a correct quiz answer.

> XP amount for posting a question.

> XP amount for posting an answer.

> XP per level bracket used in UI for "Lvl X" display.

> Maximum conversation context forwarded to an AI provider per request.

> Character limit for post content.

> View count threshold for abbreviated display (e.g., "1 mil").

> Resolve the JWT secret key.
>
> - In production, MUST be set via JWT_SECRET env var (use `openssl rand -hex 32` to generate).
> - In development, falls back to a deterministic dev-only key.
>
> ⚠️ Never run in production without setting this env var.

> JWT token expiration time. Default: 7 days.

> JWT cookie name used for the secondary auth token.

> Cookie configuration for the JWT token.

> Read at job startup so builds and requests can run without graph credentials.

> Percentage of authenticated suggestion responses measured in the background.

## src/lib/connection-errors.ts

Source: [src/lib/connection-errors.ts](../../../src/lib/connection-errors.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isTransientConnectionError`, `getErrorSummary`.

Contract comments in the source:

> Identifies infrastructure failures that may succeed on a retry or fallback.
> Authentication/validation errors intentionally do not match this helper.

Tests associated by name: [src/lib/**tests**/connection-errors.test.ts](../../../src/lib/__tests__/connection-errors.test.ts). Other integration tests may cover this module.

## src/lib/copy.ts

Source: [src/lib/copy.ts](../../../src/lib/copy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `COPY`.

## src/lib/credentials/badge-art.ts

Source: [src/lib/credentials/badge-art.ts](../../../src/lib/credentials/badge-art.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `rounded`, `seal`, `credentialBadgePalette`, `credentialBadgeLabel`, `credentialBadgeIdPrefix`, `escapeXml`, `credentialBadgeTitle`, `renderCredentialBadgeContents`, `renderCredentialBadgeSvg`, `credentialBadgeShapes`, `CredentialBadgeKind`, `CredentialBadgeSvgOptions`.

Declared local dependencies: `./language-logos`.

Contract comments in the source:

> How far the piece stands out from the page, like the blocks of a trail.

> Closed polygon whose corners are cut `radius` before each vertex and curved.

> Wavy seal: the control points outside and inside the edge alternate.

> JS and TS sit on their own colour, so the square of the logo becomes the piece.

> Supply a distinct prefix when multiple SVG badges share a document.

> Only local, reviewed vector data enters this markup; all caller text is escaped separately.

> Pure standalone badge renderer shared by the browser and offline certificate/PDF output.

Tests associated by name: [src/lib/credentials/**tests**/badge-art.test.ts](../../../src/lib/credentials/__tests__/badge-art.test.ts). Other integration tests may cover this module.

## src/lib/credentials/catalog.ts

Source: [src/lib/credentials/catalog.ts](../../../src/lib/credentials/catalog.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `lessonCheck`, `minutes`, `goal`, `buildCredentialCatalog`, `credentialGoalProgress`, `firstLessonGoal`, `CREDENTIAL_VERSION`, `CredentialCheck`, `CredentialGoal`, `CredentialExercise`, `CredentialPath`, `credentialLanguage`.

Declared local dependencies: `@/lib/learning/catalog`, `@/lib/lessons/registry`, `@/lib/lessons/types`, `@/app/trails/trailCurriculum`, `./types`.

External integrations/imports: `server-only`.

Contract comments in the source:

> Every source is an exact catalog lookup. UI title inference and fallback paths never grant awards.

Tests associated by name: [src/lib/credentials/**tests**/catalog.test.ts](../../../src/lib/credentials/__tests__/catalog.test.ts), [src/lib/learning/**tests**/catalog.test.ts](../../../src/lib/learning/__tests__/catalog.test.ts). Other integration tests may cover this module.

## src/lib/credentials/integrity.ts

Source: [src/lib/credentials/integrity.ts](../../../src/lib/credentials/integrity.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `canonicalCredentialJson`, `createCredentialHash`, `verifyCredentialIntegrity`.

Declared local dependencies: `./types`.

External integrations/imports: `node:crypto`.

Contract comments in the source:

> Stable object-key ordering; arrays retain their authored requirement order.

Tests associated by name: [src/lib/credentials/**tests**/integrity.test.ts](../../../src/lib/credentials/__tests__/integrity.test.ts). Other integration tests may cover this module.

## src/lib/credentials/language-logos.ts

Source: [src/lib/credentials/language-logos.ts](../../../src/lib/credentials/language-logos.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `credentialLanguageLogo`, `credentialLanguageLogos`, `credentialFallbackLogo`.

Declared local dependencies: `@/lib/brand-geometry`.

Contract comments in the source:

> Trusted inline geometry copied from the installed Devicon 2.17.0 SVG assets.
> Devicon: Copyright (c) 2015 konpa, MIT. Full notice: public/languages/LICENSE-devicon.
> The Stacklyst fallback is the product's existing public/brand/monogram.svg.
> JS and TS crop the empty part of their square (viewBox), so the letters end up centred.
> Keep paths and original colors intact. IDs are namespaced when rendering each badge.

## src/lib/credentials/pdf.ts

Source: [src/lib/credentials/pdf.ts](../../../src/lib/credentials/pdf.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `color`, `loadAssets`, `cleanText`, `wrapText`, `fittedText`, `centerText`, `loadBadge`, `drawBadge`, `dateLabel`, `estimatedWorkload`, `renderCredentialPdf`.

Declared local dependencies: `@/lib/brand-wordmark`, `@/lib/credentials/types`, `@/lib/credentials/badge-art`.

External integrations/imports: `node:fs/promises`, `node:path`, `pdf-lib`, `@pdf-lib/fontkit`, `qrcode`, `sharp`.

Contract comments in the source:

> A visual issuer signature accompanies an independently verifiable credential record.

Tests associated by name: [src/lib/credentials/pdf.test.ts](../../../src/lib/credentials/pdf.test.ts). Other integration tests may cover this module.

## src/lib/credentials/repository.ts

Source: [src/lib/credentials/repository.ts](../../../src/lib/credentials/repository.ts)

Domain queries and persistence; check transactions and access control.

Symbols found: `publicRecord`, `reconcileCredentialsInTransaction`, `reconcileCredentials`, `getEarnedCredentials`, `getPublicCredential`, `getCredentialCollection`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/learning/transaction`, `./catalog`, `./types`, `./integrity`.

External integrations/imports: `server-only`, `node:crypto`, `@prisma/client`.

Contract comments in the source:

> The caller holds learning:<userId>'s transaction lock when granting credentials.

> Public profile reads never grant certificates or modify progress.

Tests associated by name: [src/lib/credentials/**tests**/repository.test.ts](../../../src/lib/credentials/__tests__/repository.test.ts), [src/lib/mundinho/**tests**/repository.test.ts](../../../src/lib/mundinho/__tests__/repository.test.ts). Other integration tests may cover this module.

## src/lib/credentials/types.ts

Source: [src/lib/credentials/types.ts](../../../src/lib/credentials/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `CREDENTIAL_LANGUAGES`, `CredentialLanguage`, `CREDENTIAL_KINDS`, `CredentialKind`, `credentialRequirementSchema`, `credentialDefinitionSchema`, `CredentialRequirement`, `CredentialDefinition`, `credentialSnapshotSchema`, `CredentialSnapshot`, `CredentialRecord`, `CredentialCollection`.

External integrations/imports: `zod`.

## src/lib/credentials/urls.ts

Source: [src/lib/credentials/urls.ts](../../../src/lib/credentials/urls.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `credentialVerificationUrl`.

Contract comments in the source:

> Use a trusted configured origin; certificate links must not trust a request Host header.

## src/lib/date.ts

Source: [src/lib/date.ts](../../../src/lib/date.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `toDate`, `formatAbsoluteDate`, `pluralizeEnglish`, `formatRelativeTime`, `DateInput`, `DateLanguage`.

Tests associated by name: [src/lib/**tests**/date.test.ts](../../../src/lib/__tests__/date.test.ts). Other integration tests may cover this module.

## src/lib/duel-challenge-generator.ts

Source: [src/lib/duel-challenge-generator.ts](../../../src/lib/duel-challenge-generator.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isAnagram`, `factorial`, `sumDigits`, `findMax`, `isPrime`, `isValidParentheses`, `maxSubArray`, `binarySearch`, `compressString`, `mergeIntervals`, `lengthOfLongestSubstring`, `generateProceduralDuelProblem`, `ChallengeTemplate`, `CHALLENGE_LIBRARY`.

Declared local dependencies: `./duel-problems`, `./duel-extra-challenges`.

Contract comments in the source:

> Procedural challenge generator when no external AI provider is configured
> or when the AI provider times out/fails.

Tests associated by name: [src/lib/duel-challenge-generator.test.ts](../../../src/lib/duel-challenge-generator.test.ts). Other integration tests may cover this module.

## src/lib/duel-extra-challenges.ts

Source: [src/lib/duel-extra-challenges.ts](../../../src/lib/duel-extra-challenges.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `template`, `EXTRA_DUEL_CHALLENGES`.

Declared local dependencies: `./duel-challenge-generator`.

## src/lib/duel-problems.ts

Source: [src/lib/duel-problems.ts](../../../src/lib/duel-problems.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `reverseString`, `twoSum`, `isPalindrome`, `fizzBuzz`, `countVowels`, `getDuelProblemById`, `getRandomDuelProblem`, `buildTestHarness`, `scope`, `parseProblemFromJson`, `DuelTestCase`, `DuelProblem`, `DUEL_PROBLEMS`, `DuelHarnessMarkers`.

Contract comments in the source:

> Try to parse a `problem_body` string as a serialised DuelProblem.
> Returns `null` when the string is not valid JSON or doesn't match the shape.

Tests associated by name: [src/lib/**tests**/duel-problems.test.ts](../../../src/lib/__tests__/duel-problems.test.ts). Other integration tests may cover this module.

## src/lib/duels/complexity.ts

Source: [src/lib/duels/complexity.ts](../../../src/lib/duels/complexity.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `complexityRank`, `estimateCodeComplexity`, `text`, `walk`, `scoreComplexity`, `ComplexityClass`, `ComplexityEstimate`.

Declared local dependencies: `./source-analysis`.

External integrations/imports: `@prisma/client`, `@lezer/common`.

Contract comments in the source:

> Structural upper-bound heuristic, never a formal Big-O proof. Parse real syntax
> (including unbraced loops, comprehensions and strings containing comment signs).
> Opaque calls/recursion stay low confidence and cannot decide a duel by Big-O.

> Legacy diagnostic field; no longer added to correctness or used as match score.

Tests associated by name: [src/lib/duels/**tests**/complexity.test.ts](../../../src/lib/duels/__tests__/complexity.test.ts). Other integration tests may cover this module.

## src/lib/duels/constants.ts

Source: [src/lib/duels/constants.ts](../../../src/lib/duels/constants.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DUEL_TIME_LIMIT_SECONDS`, `DUEL_REQUEST_TIMEOUT_SECONDS`, `PUBLIC_DUEL_MATCH_WINDOW_SECONDS`, `MAX_CONSECUTIVE_DUEL_ABANDONS`, `DUEL_ABANDON_COOLDOWN_HOURS`, `PENDING_DUEL_POLL_INTERVAL_MS`, `ACTIVE_DUEL_POLL_INTERVAL_MS`.

## src/lib/duels/function-name.ts

Source: [src/lib/duels/function-name.ts](../../../src/lib/duels/function-name.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `toPythonFunctionName`, `escapeRegExp`, `findContestantFunctionName`, `adaptTestsToContestantFunction`, `DuelJudgeLanguage`.

Declared local dependencies: `@/lib/duel-problems`.

External integrations/imports: `typescript`.

Tests associated by name: [src/lib/duels/**tests**/function-name.test.ts](../../../src/lib/duels/__tests__/function-name.test.ts). Other integration tests may cover this module.

## src/lib/duels/invitations.ts

Source: [src/lib/duels/invitations.ts](../../../src/lib/duels/invitations.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `expireDuelInvitations`, `ExpiredInvitationResult`.

Declared local dependencies: `@/lib/prisma`, `@/lib/duel-problems`, `@/lib/duels/problems`, `@/lib/duels/constants`.

External integrations/imports: `server-only`.

## src/lib/duels/judge.ts

Source: [src/lib/duels/judge.ts](../../../src/lib/duels/judge.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `test`, `isSupportedDuelLanguage`, `executionLanguage`, `executableContestantCode`, `parseResults`, `failureStatus`, `judgeDuelCode`, `judgeDuelSubmission`, `unavailableResult`, `SUPPORTED_DUEL_LANGUAGES`, `PublicDuelTestResult`, `JudgedSubmission`.

Declared local dependencies: `@/lib/code-execution/server`, `@/lib/duel-problems`, `@/lib/duels/complexity`, `@/lib/duels/function-name`, `@/lib/duels/problems`.

External integrations/imports: `server-only`, `node:crypto`, `@prisma/client`, `typescript`.

Tests associated by name: [src/lib/duels/**tests**/judge.test.ts](../../../src/lib/duels/__tests__/judge.test.ts). Other integration tests may cover this module.

## src/lib/duels/lifecycle.ts

Source: [src/lib/duels/lifecycle.ts](../../../src/lib/duels/lifecycle.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `runDuelMaintenance`, `DuelMaintenanceResult`.

Declared local dependencies: `@/lib/prisma`, `@/lib/duels/resolution`, `@/lib/duels/constants`, `@/lib/duels/invitations`.

External integrations/imports: `server-only`.

## src/lib/duels/listing.ts

Source: [src/lib/duels/listing.ts](../../../src/lib/duels/listing.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getDuelListingWhere`, `isDuelVisibleInListing`, `getDuelListingExpiryAt`, `RECENTLY_FINISHED_DUEL_WINDOW_MS`, `OPEN_DUEL_STATUSES`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/duels/**tests**/listing.test.ts](../../../src/lib/duels/__tests__/listing.test.ts). Other integration tests may cover this module.

## src/lib/duels/participation-policy.ts

Source: [src/lib/duels/participation-policy.ts](../../../src/lib/duels/participation-policy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getAbandonmentUpdate`, `getDuelCooldownMessage`.

Declared local dependencies: `@/lib/duels/constants`.

## src/lib/duels/problems.ts

Source: [src/lib/duels/problems.ts](../../../src/lib/duels/problems.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getTrustedDuelProblem`, `findTrustedDuelProblemByTitle`, `serializePublicDuelProblem`, `getTrustedDuelProblemIds`.

Declared local dependencies: `@/lib/duel-challenge-generator`, `@/lib/duel-problems`.

External integrations/imports: `server-only`.

## src/lib/duels/resolution-policy.ts

Source: [src/lib/duels/resolution-policy.ts](../../../src/lib/duels/resolution-policy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `metrics`, `valid`, `correctness`, `compareEfficiency`, `chooseBestDuelSubmission`, `decideDuelResolution`, `DUEL_POLICY_VERSION`, `ComparableSubmission`, `DuelResolutionDecision`.

Declared local dependencies: `./complexity`, `./source-analysis`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/duels/**tests**/resolution-policy.test.ts](../../../src/lib/duels/__tests__/resolution-policy.test.ts). Other integration tests may cover this module.

## src/lib/duels/resolution.ts

Source: [src/lib/duels/resolution.ts](../../../src/lib/duels/resolution.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `resolveDuelIfReady`, `resolveDuelAtDeadline`, `reconcileDuelReview`, `persistResolution`, `awardDuelWinnerXP`.

Declared local dependencies: `@/lib/prisma`, `@/lib/xp`, `@/lib/duels/resolution-policy`, `@/lib/duels/participation-policy`, `@/lib/evaluators/notifications`.

External integrations/imports: `server-only`, `@prisma/client`.

Contract comments in the source:

> Adopt the current policy for legacy pending ties only. Human decisions and
> already closed results remain immutable. The status/reason CAS below permits
> retries across workers without duplicate XP or requests.

## src/lib/duels/result-presentation.ts

Source: [src/lib/duels/result-presentation.ts](../../../src/lib/duels/result-presentation.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `duelResultExplanation`.

Contract comments in the source:

> Public explanation only: no opponent source or hidden test inputs.

## src/lib/duels/source-analysis.ts

Source: [src/lib/duels/source-analysis.ts](../../../src/lib/duels/source-analysis.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `duelSourceTree`, `analyzeDuelSource`, `visit`.

External integrations/imports: `@codemirror/lang-javascript`, `@codemirror/lang-python`, `@lezer/common`.

Contract comments in the source:

> Exact syntax comparison, not plagiarism detection. Preserve literals, names and
> Python block structure; discard comments, whitespace and optional semicolons.

## src/lib/editor/extract-metadata.ts

Source: [src/lib/editor/extract-metadata.ts](../../../src/lib/editor/extract-metadata.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `extractPostMetadata`, `PostContentMetadata`.

Declared local dependencies: `@/lib/editor/languages`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/**tests**/extract-metadata.test.ts](../../../src/lib/__tests__/extract-metadata.test.ts). Other integration tests may cover this module.

## src/lib/editor/languages.ts

Source: [src/lib/editor/languages.ts](../../../src/lib/editor/languages.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `editorLanguageToPrisma`, `prismaLanguageToEditor`, `isRunnableLanguage`, `codemirrorLanguageId`, `CodeLanguageOption`, `CODE_LANGUAGES`.

External integrations/imports: `@prisma/client`.

## src/lib/editor/markdown.ts

Source: [src/lib/editor/markdown.ts](../../../src/lib/editor/markdown.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `serializeInline`, `serializeBlock`, `docToMarkdown`, `parseInline`, `parseBlock`, `markdownToDoc`.

Declared local dependencies: `./text-colors`, `./safe-inline`.

External integrations/imports: `@tiptap/core`, `mdast`, `unified`, `remark-parse`, `remark-stringify`, `remark-gfm`.

Tests associated by name: [src/lib/editor/**tests**/markdown.test.ts](../../../src/lib/editor/__tests__/markdown.test.ts). Other integration tests may cover this module.

## src/lib/editor/safe-inline.ts

Source: [src/lib/editor/safe-inline.ts](../../../src/lib/editor/safe-inline.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `openingTag`, `transformPostFormatting`, `remarkPostFormatting`, `RichMarkdownNode`.

Declared local dependencies: `./text-colors`.

Contract comments in the source:

> Recognize only our exact inline tags. Arbitrary HTML remains disabled.

## src/lib/editor/text-colors.ts

Source: [src/lib/editor/text-colors.ts](../../../src/lib/editor/text-colors.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isPostTextColor`, `POST_TEXT_COLORS`, `PostTextColor`.

Contract comments in the source:

> Semantic tokens keep saved posts readable in both application themes.

## src/lib/enade/aids.server.ts

Source: [src/lib/enade/aids.server.ts](../../../src/lib/enade/aids.server.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `studyAids`.

Declared local dependencies: `./insights`, `./simulator`, `./topics`, `./library/load`.

External integrations/imports: `server-only`.

Contract comments in the source:

> Commentary, library links and similar official questions for each question.

## src/lib/enade/attempts.server.ts

Source: [src/lib/enade/attempts.server.ts](../../../src/lib/enade/attempts.server.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `seed`, `attemptDto`, `createAttempt`, `getOwnedAttempt`, `lockEnadeUser`, `addDaily`, `toSchedule`, `recordAnswers`, `saveAttempt`, `keepsCheckedAnswers`, `persistSnapshot`, `abandonAttempt`, `isLegacyEnadeKey`, `legacySession`, `persistLegacy`, `importBrowserProgress`, `importLegacyProgress`, `CreateAttemptInput`, `AttemptDto`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `./simulator-schema`, `./simulator`, `./attempts`, `./srs`, `./stats`, `./types`.

External integrations/imports: `server-only`, `@prisma/client`.

Contract comments in the source:

> Persists newly revealed answers once (idempotent per attempt and question),
> then updates the error notebook and the daily history from those rows only.

> Saves an autosave snapshot. Older snapshots never overwrite newer ones.

> One-time import of progress saved before the history existed (one slot per
> edition plus the custom workspace in MobileState). Original rows stay intact.

> Users whose legacy import is known to be done in this server process. The marker
> never goes away once written, so later page loads skip the extra database round trip.

## src/lib/enade/attempts.ts

Source: [src/lib/enade/attempts.ts](../../../src/lib/enade/attempts.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `focusedConfig`, `attemptTitle`, `buildSession`, `revealedAnswers`, `attemptCounters`, `sameStructure`, `sameOrder`, `restartAttempt`, `KIND_LABELS`, `RevealedAnswer`.

Declared local dependencies: `./simulator`, `./topics`, `./stats`.

Contract comments in the source:

> Pure attempt rules shared by the API, the server pages and tests.

> A focused set of questions (review, topic practice, a single question).

> Answers that are final and visible to the learner: everything once the attempt
> is finished, or each question checked in training mode. Annulled questions are
> never graded. Discursive answers are recorded without automatic correction.

> Structural fields that cannot change after an attempt is created.

Tests associated by name: [src/lib/enade/attempts.test.ts](../../../src/lib/enade/attempts.test.ts). Other integration tests may cover this module.

## src/lib/enade/discursive.ts

Source: [src/lib/enade/discursive.ts](../../../src/lib/enade/discursive.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isDiagram`, `parseDiscursive`, `serializeDiscursive`, `discursiveSummary`, `asksForDiagram`, `diagramTypeFor`, `NOTEBOOK_LINES`, `ANSWER_MAX_LENGTH`, `DiagramType`, `DiagramNodeKind`, `DiagramNode`, `DiagramEdgeKind`, `DiagramEdge`, `Diagram`, `DiscursiveAnswer`, `DIAGRAM_LIMITS`, `nodeKind`.

Contract comments in the source:

> A discursive answer is stored as one string (max 10 000 chars, see
> simulator-schema). Plain text stays plain; when the student also draws a
> diagram, both are kept in a small JSON envelope so older answers and the
> server never need to change.

> Missing on boxes saved before use cases existed: a class.

> Only the system boundary is resizable.

> Class attributes, one per line.

> Class methods, one per line.

> Multiplicity at the target end (associations).

> Multiplicity at the source end (associations).

> Human-readable answer for lists and results.

> Diagram questions open the drawing board by default.

> Which palette the board starts with for this statement.

Tests associated by name: [src/lib/enade/**tests**/discursive.test.ts](../../../src/lib/enade/__tests__/discursive.test.ts). Other integration tests may cover this module.

## src/lib/enade/economics.ts

Source: [src/lib/enade/economics.ts](../../../src/lib/enade/economics.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `lorenzPoints`, `giniFromShares`, `roi`, `payback`.

Contract comments in the source:

> Lorenz curve from equal population groups (shares in %, poorest first).

> Gini by the trapezoid (Brown) formula: G = 1 − Σ (Xk − Xk−1)(Yk + Yk−1).

> Simple payback: periods until cumulative cash flow covers the investment.

## src/lib/enade/feedback.ts

Source: [src/lib/enade/feedback.ts](../../../src/lib/enade/feedback.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `explanationFor`, `questionPresentation`, `QuestionPresentation`.

Declared local dependencies: `./explanations.json`, `./simulator`, `./types`.

## src/lib/enade/flowgraph.ts

Source: [src/lib/enade/flowgraph.ts](../../../src/lib/enade/flowgraph.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `cyclomatic`, `enumeratePaths`, `basisPaths`, `independent`, `complexityFromCode`, `FlowNode`, `FlowGraph`.

Contract comments in the source:

> Control-flow graphs for McCabe's cyclomatic complexity and basis paths.

> Paths from start to end that never repeat an edge (so each loop runs at most once more).

> A set of linearly independent paths (edge-incidence vectors), as many as V(G).

> V(G) from source code: decision points + 1 (if, laços, case, operadores lógicos).

## src/lib/enade/format.ts

Source: [src/lib/enade/format.ts](../../../src/lib/enade/format.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `percent`, `studyTime`, `shortDate`, `dateTime`, `plural`.

## src/lib/enade/hub.server.ts

Source: [src/lib/enade/hub.server.ts](../../../src/lib/enade/hub.server.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `requireEnadeUser`, `shellUser`, `libraryOutline`, `topicCategories`, `topicTitles`, `requireEnadeUserId`, `ShellUser`, `LibraryOutline`, `loadStudyState`, `loadHistory`, `loadReviewItems`.

Declared local dependencies: `@/lib/auth`, `@/lib/auth-session`, `@/lib/prisma`, `./library/load`, `./library/catalog`, `./attempts.server`, `./stats`, `./simulator`, `./topics`.

External integrations/imports: `server-only`, `next/navigation`, `react`.

Contract comments in the source:

> Only the verified user ID, without loading the profile. Pages need nothing else, so
> their queries start right away while the layout loads the full user for the sidebar.

> Navigation tree of the library (titles only, no article bodies).

> The learner's complete private history, mapped to the analytics records.

## src/lib/enade/insights.ts

Source: [src/lib/enade/insights.ts](../../../src/lib/enade/insights.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `insightFor`, `insightIds`, `QuestionInsight`, `QuestionStudyAids`.

Declared local dependencies: `./question-insights.json`.

Contract comments in the source:

> Versioned editorial commentary for official questions. The answer key always
> comes from the official Inep gabarito
> (exams.json); a commentary never changes it. Letters are the canonical ones
> printed in the official booklet, mapped to the shuffled order on screen.

## src/lib/enade/library/catalog.ts

Source: [src/lib/enade/library/catalog.ts](../../../src/lib/enade/library/catalog.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `text`, `list`, `compileArticle`, `buildLibrary`, `articleMeta`, `searchLibrary`, `LibraryCategory`, `ArticleLevel`, `ArticleMeta`, `Article`, `Library`, `SearchHit`.

Declared local dependencies: `./markdown`.

Contract comments in the source:

> Builds one article from its Markdown source. Throws on any authoring error.

> Light projection sent to client components (no article bodies).

> Ranked full-text search over titles, headings, tags and body text.

Tests associated by name: [src/lib/credentials/**tests**/catalog.test.ts](../../../src/lib/credentials/__tests__/catalog.test.ts), [src/lib/learning/**tests**/catalog.test.ts](../../../src/lib/learning/__tests__/catalog.test.ts). Other integration tests may cover this module.

## src/lib/enade/library/load.ts

Source: [src/lib/enade/library/load.ts](../../../src/lib/enade/library/load.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `loadLibrary`, `LIBRARY_ROOT`.

Declared local dependencies: `./catalog`.

External integrations/imports: `server-only`, `node:fs`, `node:path`.

Contract comments in the source:

> Reads the versioned library from `content/enade`. Production keeps the parsed
> result in memory; development re-reads so edits show up on refresh.

## src/lib/enade/library/markdown.ts

Source: [src/lib/enade/library/markdown.ts](../../../src/lib/enade/library/markdown.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseFrontmatter`, `parseValue`, `unquote`, `parseAttributes`, `rejectLegacyDiagram`, `parseBlocks`, `parseQuiz`, `slugify`, `inlineText`, `tableOfContents`, `plainText`, `readingMinutes`, `summaryBlocks`, `CALLOUT_VARIANTS`, `CalloutVariant`, `QuizItem`, `ArticleBlock`, `TocEntry`, `Frontmatter`.

Contract comments in the source:

> Authoring format of the ENADE study library.
>
> Articles are Markdown (GFM + `$math$`) with a small set of block directives,
> so maintainers can write rich pages without touching the interface:
>
> :::tip Título opcional callouts: tip, trap, enade, example, note,
> texto em Markdown definition, mnemonic, warning, summary
> :::
> :::details Título collapsible block
> :::quiz JSON array of authored questions
> ::widget truth-table expr="p -> q"
> ::figure{id="modelo-v"} authored SVG from the figure registry
> ::question 2014-objective-24 card linking to an official INEP question
>
> Directive lines inside fenced code are ignored, so code samples can contain
> anything. This module is pure: it is shared by the server loader and tests.

> Attributes in `key=value` or `key="value with spaces"` form.

> Inline Markdown reduced to readable text (links keep their label).

> Searchable, readable text of an article: no code, markup or JSON.

> Summary View: the article reduced to what is worth reviewing the night before
> the exam: definitions, summaries, mnemonics, traps and comparison sections.

Tests associated by name: [src/lib/editor/**tests**/markdown.test.ts](../../../src/lib/editor/__tests__/markdown.test.ts). Other integration tests may cover this module.

## src/lib/enade/library/title.ts

Source: [src/lib/enade/library/title.ts](../../../src/lib/enade/library/title.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `splitTitle`.

Contract comments in the source:

> Library titles follow "Subject — what it covers". Navigation and headings show the
> subject on its own and the list of contents as a quieter second line.

## src/lib/enade/library/widgets.ts

Source: [src/lib/enade/library/widgets.ts](../../../src/lib/enade/library/widgets.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `WIDGET_NAMES`, `WidgetName`, `REQUIRED_SECTIONS`.

Contract comments in the source:

> Widget names authors can use with `::widget <name>` (rendered by biblioteca/widgets/Widget.tsx).

> Methodology sections every article must contain (others are optional).

## src/lib/enade/logic.ts

Source: [src/lib/enade/logic.ts](../../../src/lib/enade/logic.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `tokenize`, `parseLogic`, `variables`, `evaluate`, `format`, `subformulas`, `truthTable`, `LogicNode`.

Contract comments in the source:

> Propositional logic for the truth-table simulator.
> Accepts ¬ ~ ! ∧ & ^ ∨ | ⊕ xor → -> ↔ <-> and parentheses.
> Variables are single lowercase letters (except v, reserved for "ou").

> Sub-formulas in evaluation order (innermost first), without the bare variables.

## src/lib/enade/recommendations.ts

Source: [src/lib/enade/recommendations.ts](../../../src/lib/enade/recommendations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `recommendStudy`, `Recommendation`.

Declared local dependencies: `./stats`.

Contract comments in the source:

> Study recommendations derived only from evidence: the learner's own misses,
> open notebook items, and how often a subject appeared in official editions.

## src/lib/enade/scheduling.ts

Source: [src/lib/enade/scheduling.ts](../../../src/lib/enade/scheduling.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `schedule`, `Job`, `Policy`.

Contract comments in the source:

> CPU scheduling simulation with a Gantt timeline (consecutive slots merged).

## src/lib/enade/simulator-schema.ts

Source: [src/lib/enade/simulator-schema.ts](../../../src/lib/enade/simulator-schema.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `enadeConfigSchema`, `enadeSessionSchema`, `enadeWorkspaceSchema`.

Declared local dependencies: `./simulator`.

External integrations/imports: `zod`.

## src/lib/enade/simulator.ts

Source: [src/lib/enade/simulator.ts](../../../src/lib/enade/simulator.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `availableQuestions`, `sectionTotals`, `configErrors`, `random`, `hash`, `shuffle`, `createSession`, `standardConfig`, `sessionFromLegacy`, `sessionQuestions`, `elapsedTime`, `remainingTime`, `checkpoint`, `finishSession`, `pauseSession`, `answerQuestion`, `navigateSession`, `toggleReview`, `checkDiscursive`, `randomUnanswered`, `displayLetter`, `gradeSession`, `repeatSession`, `formatDuration`, `EnadeSectionFilter`, `EnadeConfig`, `SessionQuestion`, `EnadeSession`, `EnadeWorkspace`, `WORKSPACE_KEY`, `ENADE_YEARS`, `QUESTION_BANK`, `QUESTION_BY_ID`, `EMPTY_WORKSPACE`, `DEFAULT_CONFIG`, `SECTION_LABELS`.

Declared local dependencies: `./exams.json`, `./types`.

Contract comments in the source:

> Which part of the exam to practise: interpretation/general culture, the ADS/IT component, or both.

> Pool size for each section choice, so the picker can show what every option offers.

Tests associated by name: [src/lib/enade/simulator.test.ts](../../../src/lib/enade/simulator.test.ts). Other integration tests may cover this module.

## src/lib/enade/srs.ts

Source: [src/lib/enade/srs.ts](../../../src/lib/enade/srs.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `addDays`, `scheduleReview`, `isRecurring`, `ReviewSchedule`, `RECOVERY_STREAK`.

Contract comments in the source:

> Spaced repetition for the error notebook (an SM-2 variant).
>
> A miss opens (or reopens) the item and schedules it for the next day. Each
> correct answer afterwards stretches the interval by the item's ease. Two
> consecutive correct answers mark the concept as recovered; it stays in the
> notebook with a long maintenance interval instead of disappearing.

> Recurring errors: the same question missed more than once.

## src/lib/enade/statistics.ts

Source: [src/lib/enade/statistics.ts](../../../src/lib/enade/statistics.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `describe`.

## src/lib/enade/stats.ts

Source: [src/lib/enade/stats.ts](../../../src/lib/enade/stats.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `dayKey`, `shiftDay`, `weekKey`, `topicStats`, `latestPerQuestion`, `firstPerQuestion`, `isMastered`, `isStruggling`, `attemptPercent`, `computeStats`, `computeStreak`, `AttemptKind`, `AnswerRecord`, `AttemptRecord`, `DailyRecord`, `StatsPeriod`, `StatsActivity`, `StatsFilter`, `STUDY_TIME_ZONE`, `ACTIVITY_KINDS`, `SIMULATION_KINDS`, `TopicStat`, `EnadeStats`, `StudyCalendarDay`.

Contract comments in the source:

> Learning analytics computed from the learner's real history. Pure functions:
> the server loads the rows and the pages render the result.
>
> Two different counts are always kept apart so nothing is inflated:
>
> - responses: every graded answer, including repeated attempts;
> - unique questions: each official question counted once.

> Attempts shown as "simulados" in history and averages (single-question practice is not).

> A subject counts as mastered with ≥ 3 distinct questions and ≥ 80% on the latest answers.

> A subject needs attention with ≥ 2 graded answers and < 60% of them correct.

> Consecutive study days (reading or answering), ending today or yesterday.

## src/lib/enade/topics.ts

Source: [src/lib/enade/topics.ts](../../../src/lib/enade/topics.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `topicsFor`, `primaryTopic`, `questionsForTopic`, `topicFrequency`, `similarQuestions`, `questionLabel`.

Declared local dependencies: `./question-topics.json`, `./simulator`.

Contract comments in the source:

> Every official question is tagged with the library articles it exercises,
> primary subject first. The tags are curated content, versioned with the bank.

> How often each subject appeared in the official editions (objective and discursive).

> Other official questions that share the primary subject, nearest editions first.

## src/lib/enade/types.ts

Source: [src/lib/enade/types.ts](../../../src/lib/enade/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `gradeEnade`, `EnadeQuestion`, `EnadeExam`, `EnadeAttempt`, `EnadeQuestionImage`, `EnadeStatementBlock`, `EnadeQuestionContent`.

## src/lib/errors.ts

Source: [src/lib/errors.ts](../../../src/lib/errors.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `AppError`, `NotFoundError`, `ForbiddenError`, `RateLimitError`, `ValidationError`, `UnauthorizedError`, `ConnectionError`, `SessionExpiredError`, `constructor`.

## src/lib/evaluators/notifications.ts

Source: [src/lib/evaluators/notifications.ts](../../../src/lib/evaluators/notifications.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `pushEvaluatorNotifications`, `findDuelReviewers`, `notifyEvaluatorApplication`, `notifyDuelReviewers`, `getEvaluatorNotificationPresentation`, `EvaluatorPushTarget`, `EVALUATOR_APPLICATION_RESOURCE`, `DUEL_REVIEW_RESOURCE`.

Declared local dependencies: `./policy`, `@/lib/mobile/push`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Persist first, then call outside the transaction. Provider failure never loses inbox activity.

> Resource types keep governance notices distinct from ordinary duel invitations.

Tests associated by name: [src/lib/evaluators/**tests**/notifications.test.ts](../../../src/lib/evaluators/__tests__/notifications.test.ts). Other integration tests may cover this module.

## src/lib/evaluators/policy.ts

Source: [src/lib/evaluators/policy.ts](../../../src/lib/evaluators/policy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalizedTechs`, `hasReviewableTechnology`, `evaluatorCanReviewLanguage`, `getReviewableLanguages`, `getEvaluatorStanding`, `getEvaluatorLevel`, `getApplicationRubric`, `EVALUATOR_MIN_XP`, `EVALUATOR_MIN_MOTIVATION_LENGTH`, `EVALUATOR_REVIEW_XP_REWARD`, `EVALUATOR_ACTIVE_REPUTATION`, `EVALUATOR_SUSPENSION_REPUTATION`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/evaluators/**tests**/policy.test.ts](../../../src/lib/evaluators/__tests__/policy.test.ts). Other integration tests may cover this module.

## src/lib/event-challenges.ts

Source: [src/lib/event-challenges.ts](../../../src/lib/event-challenges.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `MIN_EVENT_CHALLENGES`, `MAX_EVENT_CHALLENGES`, `MAX_EVENT_CHALLENGE_EXAMPLES`, `eventChallengeExampleSchema`, `eventChallengeSchema`, `eventChallengeSetSchema`, `EventChallengeInput`, `EventChallengeExample`.

External integrations/imports: `@prisma/client`, `zod`.

Tests associated by name: [src/lib/**tests**/event-challenges.test.ts](../../../src/lib/__tests__/event-challenges.test.ts). Other integration tests may cover this module.

## src/lib/event-display.ts

Source: [src/lib/event-display.ts](../../../src/lib/event-display.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `formatEventDate`, `formatEventDuration`.

## src/lib/event-status.ts

Source: [src/lib/event-status.ts](../../../src/lib/event-status.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `effectiveEventStatus`, `eventStatusWhere`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/**tests**/event-status.test.ts](../../../src/lib/__tests__/event-status.test.ts). Other integration tests may cover this module.

## src/lib/exercises/evaluator.ts

Source: [src/lib/exercises/evaluator.ts](../../../src/lib/exercises/evaluator.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `buildInvocation`, `buildExerciseHarness`, `parseHarnessOutput`, `stripHarnessOutput`, `evaluateExerciseCode`, `EvaluatorTestCase`, `ExerciseTestResult`, `ExerciseEvaluation`.

Declared local dependencies: `@/lib/code-execution/server`.

External integrations/imports: `server-only`, `node:crypto`.

Tests associated by name: [src/lib/exercises/**tests**/evaluator.test.ts](../../../src/lib/exercises/__tests__/evaluator.test.ts). Other integration tests may cover this module.

## src/lib/exercises/progression.ts

Source: [src/lib/exercises/progression.ts](../../../src/lib/exercises/progression.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `calculateExerciseXp`, `calculateNodeMastery`, `deriveCompletedNodeStatus`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/exercises/**tests**/progression.test.ts](../../../src/lib/exercises/__tests__/progression.test.ts). Other integration tests may cover this module.

## src/lib/exercises/repository.ts

Source: [src/lib/exercises/repository.ts](../../../src/lib/exercises/repository.ts)

Domain queries and persistence; check transactions and access control.

Symbols found: `requireExerciseAccess`, `getExerciseForEvaluation`, `getExerciseWorkspaceForUser`, `recordExerciseRun`, `getExerciseRunCount`, `getSubmissionStatus`, `requireValidEvaluation`, `recordExerciseSubmission`, `recordAssistanceEvent`.

Declared local dependencies: `@/lib/learning/xp-periods`, `@/lib/prisma`, `@/lib/exercises/evaluator`, `@/lib/exercises/progression`, `@/lib/gamification/gems`, `@/lib/exercises/types`, `@/lib/learning/types`, `@/lib/errors`, `@/lib/learning/transaction`, `@/lib/credentials/repository`, `@/lib/recruitment-exercise-access`.

External integrations/imports: `server-only`, `@prisma/client`.

Tests associated by name: [src/lib/credentials/**tests**/repository.test.ts](../../../src/lib/credentials/__tests__/repository.test.ts), [src/lib/mundinho/**tests**/repository.test.ts](../../../src/lib/mundinho/__tests__/repository.test.ts). Other integration tests may cover this module.

## src/lib/exercises/types.ts

Source: [src/lib/exercises/types.ts](../../../src/lib/exercises/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `AssistanceMode`, `ExerciseWorkspaceData`, `ExerciseApiTestResult`.

Declared local dependencies: `@/lib/learning/types`.

## src/lib/explore-search.ts

Source: [src/lib/explore-search.ts](../../../src/lib/explore-search.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `exploreSearchUrl`, `EXPLORE_QUERY_MAX_LENGTH`, `ExploreTab`.

## src/lib/feed-preferences.ts

Source: [src/lib/feed-preferences.ts](../../../src/lib/feed-preferences.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createFeed`, `feedDisplayName`, `getFeedSettings`, `feedLanguageSchema`, `FEED_LANGUAGES`, `feedDefinitionSchema`, `FeedDefinition`, `feedSettingsSchema`, `FeedSettings`.

External integrations/imports: `zod`.

Contract comments in the source:

> Names the two built-in feeds are created with, in Portuguese and English.

> The name to show for a feed. Built-in feeds still carrying their default name
> follow the interface language; a name the user typed is shown as written.

Tests associated by name: [src/lib/**tests**/feed-preferences.test.ts](../../../src/lib/__tests__/feed-preferences.test.ts). Other integration tests may cover this module.

## src/lib/feed-ranking.ts

Source: [src/lib/feed-ranking.ts](../../../src/lib/feed-ranking.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `rankRecentFeedPage`, `encodePopularFeedCursor`, `buildPopularFeedCursorWhere`.

Declared local dependencies: `./pagination`, `./errors`.

Contract comments in the source:

> Rank an already paginated chronological block. No candidate is discarded, so
> the chronological cursor keeps every visible post reachable exactly once.

> Popular is an explicit following-feed choice, with the complete order in its cursor.

Tests associated by name: [src/lib/**tests**/feed-ranking.test.ts](../../../src/lib/__tests__/feed-ranking.test.ts). Other integration tests may cover this module.

## src/lib/follow-recommendations.ts

Source: [src/lib/follow-recommendations.ts](../../../src/lib/follow-recommendations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalizeFollowRecommendationExclusions`, `parseFollowRecommendationQuery`, `getFollowProfileIdentity`, `getFollowProfileBanner`, `scoreFollowCandidate`, `FOLLOW_RECOMMENDATION_MAX_EXCLUDE`, `FOLLOW_RECOMMENDATION_ID_MAX_LENGTH`, `FollowProfileIdentity`, `FollowProfileBanner`, `FollowRecommendation`, `RecommendationCandidate`.

Declared local dependencies: `@/lib/profile-style`, `@/lib/profile-customization`.

External integrations/imports: `@prisma/client`, `zod`.

Contract comments in the source:

> UUIDs and existing text IDs are accepted without looking up or echoing them.

> Only the public decorations needed by a suggestion, never the full avatar config.

> The cover shown behind a suggestion, read from the profile's banner settings.

> Mirrors the profile page: an image/GIF banner, a color or gradient, or the
> legacy uploaded cover when the banner is left on its default setting.

> Signals are capped so a large account cannot overwhelm personal relevance.

Tests associated by name: [src/lib/**tests**/follow-recommendations.test.ts](../../../src/lib/__tests__/follow-recommendations.test.ts), [src/services/**tests**/follow-recommendations.test.ts](../../../src/services/__tests__/follow-recommendations.test.ts). Other integration tests may cover this module.

## src/lib/game-icons.ts

Source: [src/lib/game-icons.ts](../../../src/lib/game-icons.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `languageIcons`, `GameIconPart`, `gameIcons`.

Contract comments in the source:

> Width of the same-colour stroke that rounds the corners.

## src/lib/gamification/gems.ts

Source: [src/lib/gamification/gems.ts](../../../src/lib/gamification/gems.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `calculateGemBalance`, `calculateGemReward`, `GEMS_PER_EXERCISE_COMPLETION`.

Tests associated by name: [src/lib/gamification/**tests**/gems.test.ts](../../../src/lib/gamification/__tests__/gems.test.ts). Other integration tests may cover this module.

## src/lib/graph/backfill.ts

Source: [src/lib/graph/backfill.ts](../../../src/lib/graph/backfill.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `report`, `backfillGraph`.

Declared local dependencies: `./database`, `./projector`, `./source`.

External integrations/imports: `node:crypto`, `node:timers/promises`, `neo4j-driver`, `pg`.

## src/lib/graph/client.ts

Source: [src/lib/graph/client.ts](../../../src/lib/graph/client.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createGraphDriver`, `getGraphDriver`.

Declared local dependencies: `@/lib/config`.

External integrations/imports: `neo4j-driver`.

## src/lib/graph/database.ts

Source: [src/lib/graph/database.ts](../../../src/lib/graph/database.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getGraphDatabase`, `createGraphDatabase`, `graphTransaction`, `lockProjection`, `allocateProjectionRevision`.

External integrations/imports: `pg`.

## src/lib/graph/follow-candidates.ts

Source: [src/lib/graph/follow-candidates.ts](../../../src/lib/graph/follow-candidates.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `graphFollowQuery`, `readGraphFollowCandidates`, `GRAPH_FOLLOW_TIMEOUT_MS`, `GraphFollowTimeout`, `CALL`.

Declared local dependencies: `@/lib/follow-recommendations`.

External integrations/imports: `@prisma/client`, `neo4j-driver`, `zod`.

Tests associated by name: [src/lib/graph/follow-candidates.test.ts](../../../src/lib/graph/follow-candidates.test.ts). Other integration tests may cover this module.

## src/lib/graph/outbox-worker.ts

Source: [src/lib/graph/outbox-worker.ts](../../../src/lib/graph/outbox-worker.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `reconcileBatch`, `unavailable`, `processGraphBatch`, `purgeGraphOutbox`, `runGraphWorker`.

Declared local dependencies: `@/lib/logger`, `./database`, `./projector`, `./source`.

External integrations/imports: `neo4j-driver`, `pg`.

## src/lib/graph/projector.ts

Source: [src/lib/graph/projector.ts](../../../src/lib/graph/projector.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `applyChanges`, `writeProjection`, `ProjectionChange`.

Declared local dependencies: `./source`.

External integrations/imports: `neo4j-driver`.

## src/lib/graph/source.ts

Source: [src/lib/graph/source.ts](../../../src/lib/graph/source.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isEntity`, `keyFromRow`, `keyId`, `columns`, `sourceRows`, `sourcePage`, `GraphRow`, `GraphKey`, `sources`, `Entity`, `entities`.

External integrations/imports: `pg`.

## src/lib/graph/verify.ts

Source: [src/lib/graph/verify.ts](../../../src/lib/graph/verify.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `queueState`, `sameProjectedFields`, `membershipSamples`, `countMembership`, `verifyGraph`.

Declared local dependencies: `./source`.

External integrations/imports: `neo4j-driver`, `pg`.

## src/lib/image-reveal.ts

Source: [src/lib/image-reveal.ts](../../../src/lib/image-reveal.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `optedOut`, `hide`, `reveal`, `scan`, `imageRevealBootstrap`.

Contract comments in the source:

> Platform-wide image reveal, inlined in <head> by the root layout.
>
> Browsers paint a downloading image progressively (top rows first, the rest
> blank), which reads as the picture being "cut" from the top down. This hides
> every <img> that is still downloading and fades it in, already decoded, once
> it is complete. Images that are already cached or that fail to load are left
> alone, so nothing can stay hidden.
>
> It runs before the body is parsed so server-rendered images are caught before
> their first paint. The hide/fade uses the Web Animations API instead of
> attributes or classes: changing the DOM before hydration would make React
> report extra attributes on every image.
>
> Opt out on an image (or any ancestor) with data-image-reveal="off", e.g. for
> sprite frames that swap src many times per second.

## src/lib/index.ts

Source: [src/lib/index.ts](../../../src/lib/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `./errors`, `./logger`, `./pagination`, `./api-handler`, `./auth`, `./validators`, `./ratelimit`, `./prisma`.

## src/lib/job-availability.ts

Source: [src/lib/job-availability.ts](../../../src/lib/job-availability.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isJobAcceptingApplications`.

Contract comments in the source:

> One availability rule shared by public listings, detail controls and application writes.

Tests associated by name: [src/lib/**tests**/job-availability.test.ts](../../../src/lib/__tests__/job-availability.test.ts). Other integration tests may cover this module.

## src/lib/jwt.ts

Source: [src/lib/jwt.ts](../../../src/lib/jwt.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `signJwt`, `verifyJwt`, `setJwtCookie`, `removeJwtCookie`, `getJwtFromCookie`, `getJwtUser`, `getEncodedJwtSecret`, `normalizeJwtPayload`, `JwtPayload`.

Declared local dependencies: `@/lib/config`, `@/lib/logger`.

External integrations/imports: `jose`, `next/headers`.

Contract comments in the source:

> JWT utility module for Stacklyst.
>
> Provides token signing, verification, and cookie management.
> This serves as a secondary authentication layer on top of Supabase Auth.
>
> Flow:
>
> 1. User authenticates via Supabase (OAuth or email/password)
> 2. After successful auth, we sign a JWT with user data
> 3. JWT is stored as an httpOnly cookie
> 4. On each request, we verify the JWT as a secondary check
> 5. If JWT is invalid/expired, we fall back to Supabase session verification

> Sign a new JWT token for the given user.

> Verify and decode a JWT token.
> Returns the decoded payload if valid, null otherwise.

> Set the JWT token as an httpOnly cookie.
> Call this after successful authentication.

> Remove the JWT cookie (used during logout).

> Get the JWT token from the cookie.
> Returns null if not found.

> Extract and verify JWT from cookies.
> Returns the decoded payload if valid, null otherwise.

Tests associated by name: [src/lib/**tests**/jwt.test.ts](../../../src/lib/__tests__/jwt.test.ts). Other integration tests may cover this module.

## src/lib/klipy.ts

Source: [src/lib/klipy.ts](../../../src/lib/klipy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isKlipyMediaUrl`, `klipyApiKey`, `klipyCustomerId`, `toGif`, `isKlipyRateLimited`, `resetKlipySearchCache`, `waitFor`, `retryAtFromResponse`, `searchKlipyGifs`, `registerKlipyShare`, `KlipyGif`, `KlipyRequestError`.

Contract comments in the source:

> KLIPY GIF API (https://docs.klipy.com). KLIPY's integration rules require the
> requests and media loads to come from the user's browser and forbid
> re-hosting the media, so a chosen GIF is stored as the KLIPY URL itself.

> Keeps a single feed or banner GIF from costing viewers more than a few MB.

> Small animated preview for the picker grid.

> Animated file (WebP when available) used once the item is chosen.

> Only KLIPY's media CDN may be stored as a GIF attachment, banner, or avatar.

> KLIPY asks for a stable, anonymous customer id. A random id kept in this
> browser avoids sending the account id or any personal data.

> A KLIPY response that was not a success, kept so callers can explain a rate limit.

> The API key has a small request quota, so each search is remembered for a few
> minutes: reopening a picker or retyping a word does not spend it again.

> Tells KLIPY a GIF was chosen. Failures never block the user's action.

Tests associated by name: [src/lib/**tests**/klipy.test.ts](../../../src/lib/__tests__/klipy.test.ts). Other integration tests may cover this module.

## src/lib/leaderboard-identity.ts

Source: [src/lib/leaderboard-identity.ts](../../../src/lib/leaderboard-identity.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getLeaderboardAvatarConfig`.

Declared local dependencies: `@/lib/profile-style`.

Contract comments in the source:

> Expose only the fields used to render a public identity in the leaderboard.

## src/lib/learning/assessment.ts

Source: [src/lib/learning/assessment.ts](../../../src/lib/learning/assessment.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `assessLessonStep`, `publicLesson`, `lessonAnswerSchema`, `LessonAnswer`.

Declared local dependencies: `@/lib/code-execution/server`, `@/lib/exercises/evaluator`, `@/lib/lessons/types`.

External integrations/imports: `server-only`, `zod`.

## src/lib/learning/boss-ids.ts

Source: [src/lib/learning/boss-ids.ts](../../../src/lib/learning/boss-ids.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `learningBossId`, `parseLearningBossId`, `isLearningBossId`, `completedLearningBossIds`, `LEARNING_BOSS_STEPS`.

Contract comments in the source:

> Unit boss ids, shared by the server (lesson building) and the trail map (links).

> A unit boss is keyed by the unit's first lesson, so every route shares it.

> Bosses whose seven steps were all answered correctly.

## src/lib/learning/catalog-types.ts

Source: [src/lib/learning/catalog-types.ts](../../../src/lib/learning/catalog-types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `defineLesson`, `LearningLesson`, `LearningCourse`, `StepDraft`.

Declared local dependencies: `@/lib/lessons/types`, `./rewards`.

## src/lib/learning/catalog.ts

Source: [src/lib/learning/catalog.ts](../../../src/lib/learning/catalog.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `getLearningLesson`, `isLessonComplete`, `buildLearningMap`, `mergeLearningMaps`, `LEARNING_COURSES`, `LEARNING_LESSONS`.

Declared local dependencies: `@/lib/trailsData`, `./foundations`, `./specializations`, `./catalog-types`, `./types`, `./progress`.

Tests associated by name: [src/lib/credentials/**tests**/catalog.test.ts](../../../src/lib/credentials/__tests__/catalog.test.ts), [src/lib/learning/**tests**/catalog.test.ts](../../../src/lib/learning/__tests__/catalog.test.ts). Other integration tests may cover this module.

## src/lib/learning/catalogEnglish.ts

Source: [src/lib/learning/catalogEnglish.ts](../../../src/lib/learning/catalogEnglish.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `translateCatalogText`, `localizeNode`, `localizePath`, `localizeKnowledgeMap`, `LEARNING_CATALOG_EN`.

Declared local dependencies: `./types`.

Contract comments in the source:

> English copy for the lesson-map metadata: courses, units, lesson titles and objectives.

> Display copy of the knowledge map in the chosen language; ids and slugs are untouched.

## src/lib/learning/continue-studying.ts

Source: [src/lib/learning/continue-studying.ts](../../../src/lib/learning/continue-studying.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isStarted`, `pickContinueTrail`, `continueStudyingHref`, `ContinueStudyingTrail`.

Contract comments in the source:

> The trail the learner has invested the most in, or null when none is started.

> Link from the feed back into studying. `resume=1` skips the course dashboard and opens
> the learner's course in their saved view (trail or map), one tap from the next lesson.

Tests associated by name: [src/lib/learning/**tests**/continue-studying.test.ts](../../../src/lib/learning/__tests__/continue-studying.test.ts). Other integration tests may cover this module.

## src/lib/learning/foundations.ts

Source: [src/lib/learning/foundations.ts](../../../src/lib/learning/foundations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `wrapProgram`, `dobro`, `total`, `fullProgram`, `buildFoundations`, `FOUNDATION_COURSES`.

Declared local dependencies: `./catalog-types`.

External integrations/imports: `fmt`.

## src/lib/learning/gamify.ts

Source: [src/lib/learning/gamify.ts](../../../src/lib/learning/gamify.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `foundationSlug`, `lessonScope`, `lessonTopic`, `shuffleOptions`, `practiceSteps`, `gamifyLearningLesson`, `buildLearningBoss`.

Declared local dependencies: `@/lib/lessons/types`, `@/lib/lessons/bank/dialect`, `@/lib/lessons/bank`, `@/lib/lessons/bank/types`, `./catalog-types`, `./boss-ids`.

Contract comments in the source:

> Game layer for the learning catalog. The catalog itself (used by progress,
> certificates and the knowledge map) is never modified: this module only
> shapes the copy that is served to the learner and graded by the lesson API.
>
> - Original step ids and their completion contract stay untouched.
> - Extra practice steps get new ids and `practice: true`, so they add XP and
>   variety without ever re-opening a completed lesson.
> - Options are shuffled deterministically, so the right answer is not always first.

> Topics taught up to each unit of the beginner course, in order.

> Beginner lessons only draw exercises about what the learner has already met.

> Deterministic option shuffle that keeps the answer pointing at the same text.

Tests associated by name: [src/lib/learning/**tests**/gamify.test.ts](../../../src/lib/learning/__tests__/gamify.test.ts). Other integration tests may cover this module.

## src/lib/learning/language-xp.ts

Source: [src/lib/learning/language-xp.ts](../../../src/lib/learning/language-xp.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getUserLanguageXp`, `getLanguageLeaderboard`.

Declared local dependencies: `@/lib/prisma`, `./rewards`.

External integrations/imports: `server-only`, `@prisma/client`.

## src/lib/learning/leaderboard.ts

Source: [src/lib/learning/leaderboard.ts](../../../src/lib/learning/leaderboard.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getGlobalLeaderboard`.

Declared local dependencies: `@/lib/prisma`, `@/lib/leaderboard-identity`, `@/lib/streak`, `@/lib/learning/rewards`.

External integrations/imports: `server-only`.

## src/lib/learning/lesson-progress.ts

Source: [src/lib/learning/lesson-progress.ts](../../../src/lib/learning/lesson-progress.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getLessonProgress`, `requireLessonAccess`, `saveLessonAssessment`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/xp`, `./catalog`, `@/lib/lessons/types`, `./transaction`, `@/lib/credentials/repository`.

External integrations/imports: `server-only`, `@prisma/client`.

## src/lib/learning/period-leaderboard.ts

Source: [src/lib/learning/period-leaderboard.ts](../../../src/lib/learning/period-leaderboard.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `getPeriodLeaderboard`.

Declared local dependencies: `./rewards`, `@/lib/prisma`, `./xp-periods`, `@/lib/leaderboard-identity`.

External integrations/imports: `server-only`, `@prisma/client`.

## src/lib/learning/progress.ts

Source: [src/lib/learning/progress.ts](../../../src/lib/learning/progress.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isKnowledgeCompleted`, `deriveKnowledgeStatus`, `calculatePathProgress`.

Declared local dependencies: `@/lib/learning/types`.

Tests associated by name: [src/lib/learning/**tests**/progress.test.ts](../../../src/lib/learning/__tests__/progress.test.ts). Other integration tests may cover this module.

## src/lib/learning/repository.ts

Source: [src/lib/learning/repository.ts](../../../src/lib/learning/repository.ts)

Domain queries and persistence; check transactions and access control.

Symbols found: `getKnowledgeMapForUser`.

Declared local dependencies: `@/lib/prisma`, `@/lib/learning/progress`, `@/lib/learning/types`.

External integrations/imports: `server-only`.

Tests associated by name: [src/lib/credentials/**tests**/repository.test.ts](../../../src/lib/credentials/__tests__/repository.test.ts), [src/lib/mundinho/**tests**/repository.test.ts](../../../src/lib/mundinho/__tests__/repository.test.ts). Other integration tests may cover this module.

## src/lib/learning/rewards.ts

Source: [src/lib/learning/rewards.ts](../../../src/lib/learning/rewards.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getXpBand`, `calculateLevel`, `usersAheadWhere`, `LEARNING_XP`, `XP_BANDS`, `XP_RANK_ORDER`.

## src/lib/learning/specializations.ts

Source: [src/lib/learning/specializations.ts](../../../src/lib/learning/specializations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `localizar`, `frequencias`, `balanceado`, `buscaBinaria`, `unirIntervalos`, `somarArvore`, `formas`, `ordenarTarefas`, `media`, `criar`, `sequencia`, `ativar`, `lotes`, `transformar`, `tentar`, `totalUnico`, `importar`, `responder`, `validarCadastro`, `podeEditar`, `paginar`, `totais`, `atualizar`, `reservar`, `eventoSeguro`, `escapar`, `proximoContador`, `Item`, `resumoItem`, `buscarItens`, `errosFormulario`, `reduzirBusca`, `receberResposta`, `reduzirTarefas`, `SPECIALIZATION_COURSES`.

Declared local dependencies: `./catalog-types`.

## src/lib/learning/transaction.ts

Source: [src/lib/learning/transaction.ts](../../../src/lib/learning/transaction.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `learningTransaction`, `LEARNING_TRANSACTION_OPTIONS`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/logger`.

External integrations/imports: `server-only`, `@prisma/client`.

Tests associated by name: [src/lib/learning/**tests**/transaction.test.ts](../../../src/lib/learning/__tests__/transaction.test.ts). Other integration tests may cover this module.

## src/lib/learning/types.ts

Source: [src/lib/learning/types.ts](../../../src/lib/learning/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `KnowledgeNodeType`, `KnowledgeRelation`, `KnowledgeProgressStatus`, `KnowledgeExerciseSummary`, `KnowledgePrerequisite`, `KnowledgeMapNode`, `KnowledgeMapEdge`, `LearningPathSummary`, `KnowledgeMapData`.

## src/lib/learning/xp-periods.ts

Source: [src/lib/learning/xp-periods.ts](../../../src/lib/learning/xp-periods.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `periodStart`, `recordPeriodXp`, `RankingPeriod`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/learning/**tests**/xp-periods.test.ts](../../../src/lib/learning/__tests__/xp-periods.test.ts). Other integration tests may cover this module.

## src/lib/lessons/bank/dialect.ts

Source: [src/lib/lessons/bank/dialect.ts](../../../src/lib/lessons/bank/dialect.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `braceBlock`, `braceIfChain`, `dialectFor`, `BankLanguage`, `ValueKind`, `Dialect`, `DIALECTS`, `comment`, `declare`, `assign`, `addAssign`, `print`, `printText`, `str`, `bool`, `boolOut`, `not`, `ifChain`, `whileLoop`, `ret`, `call`, `list`, `len`, `last`, `forEach`.

Contract comments in the source:

> Tiny code writer that renders the same small program in each trail language.
> Exercise generators describe intent once (declare, loop, print…) and get
> idiomatic, syntactically valid snippets for JS, TS, Python, Go, Rust and Java.

> How a boolean looks when printed.

> The exact token used to print, used by "complete the code" exercises.

## src/lib/lessons/bank/index.ts

Source: [src/lib/lessons/bank/index.ts](../../../src/lib/lessons/bank/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalize`, `hashOffset`, `pickTopic`, `trailQuiz`, `isValid`, `drawExercise`, `toStep`, `CHALLENGE_SECONDS`, `BOSS_SECONDS`, `TRAIL_LESSON_LIVES`, `DrawScope`.

Declared local dependencies: `@/lib/trailsData`, `../types`, `./dialect`, `./languages`, `./shared`, `./types`.

Contract comments in the source:

> Seconds per step in timed lessons.

> Topic from the unit title when it says something concrete; otherwise a steady rotation.

> Topics the learner has already met; exercises never come from outside them.

> Beginner course: only exercises that need no idioms beyond the basics.

> Picks an exercise of the requested kind, preferring the lesson topic and never
> repeating one. Inside a beginner scope it would rather change the format than
> show something the learner has not been taught.

## src/lib/lessons/bank/languages.ts

Source: [src/lib/lessons/bank/languages.ts](../../../src/lib/lessons/bank/languages.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `toExercise`, `soma`, `LANGUAGE_GENERATORS`.

Declared local dependencies: `./dialect`, `./types`.

Contract comments in the source:

> Hand-written, language-specific exercises: idioms and error handling that do
> not translate between languages. Options are shuffled by the lesson seed.

> `easy` marks exercises that fit the beginner course.

## src/lib/lessons/bank/shared.ts

Source: [src/lib/lessons/bank/shared.ts](../../../src/lib/lessons/bank/shared.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `trueFalse`, `findBug`, `printCompletion`, `loopHeaderCompletion`, `SHARED_GENERATORS`.

Declared local dependencies: `./types`, `./dialect`.

Contract comments in the source:

> "Find the bug": every option is a numbered line of the snippet.

## src/lib/lessons/bank/types.ts

Source: [src/lib/lessons/bank/types.ts](../../../src/lib/lessons/bank/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `hashString`, `seededRng`, `numericOptions`, `BankTopic`, `BankKind`, `BANK_TOPICS`, `BankExercise`, `Rng`, `GeneratorContext`, `BankGenerator`, `next`, `int`, `make`.

Declared local dependencies: `./dialect`.

Contract comments in the source:

> Language-neutral exercise content; the lesson builder turns it into a LessonStep.

> Restricts a generator to some languages (idioms, error handling…).

> Idioms and concepts beyond the beginner course; hidden from foundation lessons.

> Deterministic PRNG (mulberry32): the same lesson id always builds the same lesson.

> Unique distractors around a numeric answer, never equal to it.

## src/lib/lessons/evaluators.ts

Source: [src/lib/lessons/evaluators.ts](../../../src/lib/lessons/evaluators.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `evaluateMultipleChoice`, `evaluateCodeCompletion`, `evaluateOrdering`, `evaluateMatching`, `evaluateTerminal`, `evaluateCodeEditor`, `evaluateBlockBuilder`, `EvaluationOutcome`.

Declared local dependencies: `@/lib/code-runner`, `./types`.

Tests associated by name: [src/lib/lessons/**tests**/evaluators.test.ts](../../../src/lib/lessons/__tests__/evaluators.test.ts). Other integration tests may cover this module.

## src/lib/lessons/game.ts

Source: [src/lib/lessons/game.ts](../../../src/lib/lessons/game.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `starsForMistakes`, `parseStoredStars`, `COMBO_MILESTONES`, `TRAIL_STARS_STATE_KEY`, `STAR_LESSON_ID_PATTERN`.

Contract comments in the source:

> Stars for a finished lesson: 3 without mistakes, 2 with up to two, 1 otherwise.

> Combo milestones that deserve a celebration on screen.

> Ids that can earn stars: catalog lessons and unit bosses.

## src/lib/lessons/registry.ts

Source: [src/lib/lessons/registry.ts](../../../src/lib/lessons/registry.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `calcularDesconto`, `isNull`, `identificarTipo`, `saudar`, `dobro`, `formatarPreco`, `generateTopicChallenge`, `classificar`, `somarAte`, `filtrarPares`, `checarTipo`, `buildDynamicLesson`, `generateCurriculumChallenge`, `listarVisiveis`, `normalizarEventos`, `resolver`, `resumirResposta`, `buildCurriculumLesson`, `Item`, `buscaBinaria`, `GET`, `findCurriculumLessonStepById`, `getLessonById`, `HANDCRAFTED_LESSONS`.

Declared local dependencies: `@/lib/trailsData`, `@/app/trails/trailCurriculum`, `./types`, `./trailCodeChallenges`, `@/lib/learning/catalog`, `@/lib/learning/gamify`.

External integrations/imports: `fmt`.

Contract comments in the source:

> Constrói dinamicamente uma lição gamificada rica baseada no nível da trilha.

> Busca uma lição pelo ID (ex: "js-l1", "ts-l2", "js-frontend-react-s1-u1")

## src/lib/lessons/trailCodeChallenges.ts

Source: [src/lib/lessons/trailCodeChallenges.ts](../../../src/lib/lessons/trailCodeChallenges.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `buildJavascriptCheck`, `createJavascriptProfile`, `buildJavascriptProfile`, `selecionarComponentes`, `resumirEventos`, `normalizarFila`, `compactarLogs`, `encontrarDoisIndices`, `maiorJanelaUnica`, `resumirRespostas`, `encontrarIdsDuplicados`, `buildLanguageFallbackProfile`, `buildCurriculumCodeLesson`.

Declared local dependencies: `@/app/trails/trailCurriculum`, `./types`.

External integrations/imports: `fmt`.

## src/lib/lessons/types.ts

Source: [src/lib/lessons/types.ts](../../../src/lib/lessons/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `ExerciseType`, `MatchingPair`, `OrderItem`, `BlankSlot`, `TestCase`, `StepVariant`, `LessonStep`, `Lesson`, `LessonSessionState`.

Contract comments in the source:

> Presentation-only flavours of an existing step type; assessment does not change.

> Extra practice: earns XP and stars but never gates lesson completion.

> Seconds to answer before the attempt counts as a miss (timed challenges).

> Game rules for the session. Lessons without it keep the classic behaviour.

> Plain-language summary of what makes this lesson different, shown at the start.

## src/lib/logger.ts

Source: [src/lib/logger.ts](../../../src/lib/logger.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LogMeta`, `logger`, `info`, `warn`, `error`, `debug`.

## src/lib/mention-text.ts

Source: [src/lib/mention-text.ts](../../../src/lib/mention-text.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `mentionedUsernames`, `activeMention`, `mentionPattern`.

Contract comments in the source:

> Usernames are ASCII, case-insensitive and may contain a hyphen.

Tests associated by name: [src/lib/**tests**/mention-text.test.ts](../../../src/lib/__tests__/mention-text.test.ts). Other integration tests may cover this module.

## src/lib/mentions.tsx

Source: [src/lib/mentions.tsx](../../../src/lib/mentions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseMentions`.

Declared local dependencies: `./mention-text`.

External integrations/imports: `next/link`, `react`.

Tests associated by name: [src/lib/**tests**/mentions.test.tsx](../../../src/lib/__tests__/mentions.test.tsx). Other integration tests may cover this module.

## src/lib/microcopy.ts

Source: [src/lib/microcopy.ts](../../../src/lib/microcopy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `MICROCOPY`.

## src/lib/mobile/auth-bootstrap.ts

Source: [src/lib/mobile/auth-bootstrap.ts](../../../src/lib/mobile/auth-bootstrap.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `metadataText`, `initialUsername`, `usernameForAttempt`, `avatarUrl`, `errorCode`, `bootstrapMobileUser`, `syncApplicationProfile`.

Declared local dependencies: `@/lib/prisma`, `@/lib/config`, `@/lib/errors`, `@/lib/supabase/oauth`, `@/lib/connection-errors`.

External integrations/imports: `server-only`, `node:crypto`, `@supabase/supabase-js`.

Contract comments in the source:

> Only call with the User returned by Supabase Auth's verified getUser(token).

Tests associated by name: [src/lib/mobile/**tests**/auth-bootstrap.test.ts](../../../src/lib/mobile/__tests__/auth-bootstrap.test.ts). Other integration tests may cover this module.

## src/lib/mobile/company-access.ts

Source: [src/lib/mobile/company-access.ts](../../../src/lib/mobile/company-access.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `requireCompanyAccess`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`.

Tests associated by name: [src/lib/mobile/**tests**/company-access.test.ts](../../../src/lib/mobile/__tests__/company-access.test.ts). Other integration tests may cover this module.

## src/lib/mobile/lesson.ts

Source: [src/lib/mobile/lesson.ts](../../../src/lib/mobile/lesson.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `publicLesson`, `PublicLesson`.

Declared local dependencies: `@/lib/lessons/types`.

Contract comments in the source:

> Allowlist, so future server-only answer keys cannot accidentally enter a bundle.

Tests associated by name: [src/lib/mobile/**tests**/lesson.test.ts](../../../src/lib/mobile/__tests__/lesson.test.ts). Other integration tests may cover this module.

## src/lib/mobile/push.ts

Source: [src/lib/mobile/push.ts](../../../src/lib/mobile/push.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `sendMobilePush`.

Declared local dependencies: `@/lib/prisma`.

Contract comments in the source:

> Called only for persisted activity; notification contents stay private on lock screens.

## src/lib/motion.ts

Source: [src/lib/motion.ts](../../../src/lib/motion.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `springSnappy`, `springBouncy`, `springGentle`, `springReaction`, `fadeVariants`, `modalContentVariants`, `staggerContainerVariants`, `staggerItemVariants`, `newPostsPillVariants`, `reactionPickerVariants`, `reactionItemVariants`, `bottomSheetVariants`, `optimisticPostVariants`, `levelUpOverlayVariants`, `levelUpBadgeVariants`, `crossfadeVariants`, `slideDownVariants`, `mentionDropdownVariants`, `popoverMenuVariants`, `dmMessageVariants`, `dmStaggerContainer`, `notifStaggerContainer`, `notifItemVariants`.

Declared local dependencies: `@/lib/config`.

External integrations/imports: `framer-motion`.

## src/lib/mundinho/arena-rules.ts

Source: [src/lib/mundinho/arena-rules.ts](../../../src/lib/mundinho/arena-rules.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `arenaCanWalk`, `arenaMove`, `validArenaPosition`, `arenaOpponent`, `advanceArenaTurn`, `arenaNeedsExercise`, `arenaAttackDamage`, `chooseArenaAttack`, `ARENA`, `ARENA_EXIT_MOUTH`, `ARENA_TURN_MS`, `ARENA_ONLINE_MS`, `ARENA_INVITE_MS`.

Declared local dependencies: `./arena-types`, `./equipment`, `./rules`.

Contract comments in the source:

> Dark opening of the stairs painted into blue-arena.png (x 361–406,
> y 424–445). Like the clearing's hole, the player drops in once their feet
> reach it.

Tests associated by name: [src/lib/mundinho/**tests**/arena-rules.test.ts](../../../src/lib/mundinho/__tests__/arena-rules.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/arena-types.ts

Source: [src/lib/mundinho/arena-types.ts](../../../src/lib/mundinho/arena-types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `ArenaSkill`, `ArenaTurnOutcome`, `ArenaPosition`, `ArenaMatch`, `ArenaPlayer`, `ArenaInvitation`, `ArenaState`, `ArenaAction`, `ArenaTransport`.

Declared local dependencies: `./types`, `./equipment`, `./rules`.

## src/lib/mundinho/arena.ts

Source: [src/lib/mundinho/arena.ts](../../../src/lib/mundinho/arena.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `arenaChallenge`, `invalid`, `member`, `mutual`, `activeRoom`, `roomSnapshot`, `view`, `arena`, `arenaActionSchema`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/profile-style`, `@/lib/code-execution/server`, `@/lib/ratelimit`, `./types`, `./codeChallenges`, `./equipment`, `./quizzes`, `./rules`, `./codeChallengeStructures`, `./arena-rules`, `./arena-types`.

External integrations/imports: `server-only`, `node:crypto`, `@prisma/client`, `zod`.

Contract comments in the source:

> The exercise guarding this turn's blow. The skill picks the kind (concept
> quiz, find the bug or code); the scenario and turn pick the entry, so both
> players' views and every retry agree without storing it.

## src/lib/mundinho/avatar-palettes.ts

Source: [src/lib/mundinho/avatar-palettes.ts](../../../src/lib/mundinho/avatar-palettes.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SkinPalette`, `SKIN_PALETTES`, `SKIN`, `HAIR_SHADES`, `EYE_COLORS`, `OUTFIT_SPECS`, `OUTFIT`.

Contract comments in the source:

> 9 Shaded Skin Palettes with 4-level shading ramps + blush,
> matching the user reference grid and original 32x32 spr_stacklyst001 chibi.

## src/lib/mundinho/battleAudio.ts

Source: [src/lib/mundinho/battleAudio.ts](../../../src/lib/mundinho/battleAudio.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BattleCue`, `BattleAudio`, `unlock`, `setEnabled`, `setForeground`, `setBattle`, `setWorld`, `setBoss`, `setScene`, `play`, `dispose`.

Contract comments in the source:

> Every fight, creature or boss, shares the boss song; exploring plays the world song.

> Original game audio, decoded once and looped on the audio clock after a gesture.

Tests associated by name: [src/lib/mundinho/**tests**/battleAudio.test.ts](../../../src/lib/mundinho/__tests__/battleAudio.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/code-paths.ts

Source: [src/lib/mundinho/code-paths.ts](../../../src/lib/mundinho/code-paths.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `codePathInfo`.

Declared local dependencies: `./types`.

Contract comments in the source:

> A path label describes the whole segment between objectives, never a hidden tile cost.

Tests associated by name: [src/lib/mundinho/**tests**/code-paths.test.ts](../../../src/lib/mundinho/__tests__/code-paths.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/codeChallengeStructures.ts

Source: [src/lib/mundinho/codeChallengeStructures.ts](../../../src/lib/mundinho/codeChallengeStructures.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `children`, `visit`, `callName`, `hasCall`, `hasFinalElse`, `instrumentLoopBody`, `parsedStructures`, `goTokens`, `goStructures`, `worldCall`, `bodyAt`, `finalElse`, `instrumentChallengeSource`.

Declared local dependencies: `./types`.

External integrations/imports: `server-only`, `@codemirror/lang-javascript`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-java`, `@lezer/common`.

Contract comments in the source:

> Go's quoted strings, raw strings, runes and both comment forms are excluded before keyword analysis.

> Parse real control flow on the server; instrumentation is observed by the isolated runtime.

Tests associated by name: [src/lib/mundinho/**tests**/codeChallengeStructures.test.ts](../../../src/lib/mundinho/__tests__/codeChallengeStructures.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/codeChallenges.ts

Source: [src/lib/mundinho/codeChallenges.ts](../../../src/lib/mundinho/codeChallenges.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `challengeExecutionLanguage`, `starter`, `learningLevel`, `publicScenario`, `codeChallenges`, `codeChallenge`, `challengeProgram`, `replayTrace`, `evaluateTrace`.

Declared local dependencies: `./types`.

External integrations/imports: `fmt`.

Contract comments in the source:

> New challenges are stable by id, so an active battle remains resumable.

> The original crystal id is retained for battles already in progress.

> User code only runs through the existing isolated execution service.

> Simulates only the trace; it is also shared by the animated board.

Tests associated by name: [src/lib/mundinho/**tests**/codeChallenges.test.ts](../../../src/lib/mundinho/__tests__/codeChallenges.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/equipment.ts

Source: [src/lib/mundinho/equipment.ts](../../../src/lib/mundinho/equipment.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `equipmentPrice`, `hasBugHunterTitle`, `equipmentStats`, `directAttack`, `equipmentDropPool`, `equipmentBonusLabel`, `EquipmentSlot`, `Equipment`, `EQUIPMENT`, `EQUIPMENT_SLOTS`, `BUG_HUNTER_TITLE_ID`, `CombatStats`.

Contract comments in the source:

> Store prices are server-owned and shared with the client display.

> A forged equipped value never grants the title's ability.

> Only owned catalog items in their matching slot contribute; the client never supplies stats.

> Rarity weights are 6:3:1; tougher creatures add rare and epic items to the pool.

Tests associated by name: [src/lib/mundinho/**tests**/equipment.test.ts](../../../src/lib/mundinho/__tests__/equipment.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/hair-colors.ts

Source: [src/lib/mundinho/hair-colors.ts](../../../src/lib/mundinho/hair-colors.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `avatarHairColor`, `withAvatarHairColor`, `hairColorTransfer`, `LEGACY_HAIR_COLORS`, `LEGACY_HAIR_NAMES`, `NATURAL_HAIR_OPTIONS`.

Declared local dependencies: `./types`.

Contract comments in the source:

> Persisted indices and sprite rows must stay stable for existing avatars.

> Transfer the existing silver pixels to a new base, preserving ink, shading and alpha.

Tests associated by name: [src/lib/mundinho/**tests**/hair-colors.test.ts](../../../src/lib/mundinho/__tests__/hair-colors.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/i18n.server.ts

Source: [src/lib/mundinho/i18n.server.ts](../../../src/lib/mundinho/i18n.server.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `always`, `wraps`, `preserves`, `translateServerString`, `localizeMundinhoPayload`, `translateMundinhoError`, `wantsEnglish`.

Declared local dependencies: `./i18n`, `./quizzes`.

Contract comments in the source:

> Comments inside starter code that should read in English.

> Deep-translates every known pt-BR string in a Mundinho API payload.

> Translates the message of an error thrown by the Mundinho services, keeping its type.

## src/lib/mundinho/i18n.ts

Source: [src/lib/mundinho/i18n.ts](../../../src/lib/mundinho/i18n.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `trTail`, `translateSentences`, `createMundinhoTranslator`, `translateMundinho`, `MundinhoLanguage`, `MUNDINHO_EN`, `MUNDINHO_EN_PATTERNS`, `MUNDINHO_LANGUAGE_HEADER`.

Contract comments in the source:

> Exact pt-BR → English strings shown by Mundinho screens or sent by its API.

> Templated messages composed on the server; captured names are translated recursively.

> Builds a translator from a dictionary; used on the client and, with more entries, on the server.

Tests associated by name: [src/lib/mundinho/**tests**/i18n.test.ts](../../../src/lib/mundinho/__tests__/i18n.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/potions.ts

Source: [src/lib/mundinho/potions.ts](../../../src/lib/mundinho/potions.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isPotion`, `potionCounts`, `potionForRoll`, `withoutOnePotion`, `readBattleUsed`, `writeBattleUsed`, `POTIONS`, `PotionId`, `POTION_IDS`, `POTION_HEAL`, `REGEN_HP`, `REGEN_TURNS`, `STRENGTH_BONUS`, `POTION_DROP_CHANCE`, `POTION_WEIGHTS`, `BattleEffects`.

Contract comments in the source:

> Potions drop from defeated creatures and are used during creature battles.
> Drinking one is the turn's action: the creature counters afterwards.
>
> Storage needs no schema change: each potion owned is one `potion-*` entry in
> the player's inventory array (equipment code only looks up equipment ids),
> and a battle's active effects live in its `used` array as `fx:` entries
> beside the question ids it has already asked.

> Chance (in %) that a won battle drops a potion, and how likely each one is.

> Picks a potion from a 0–99 roll, following POTION_WEIGHTS.

> Removes a single owned potion from an inventory, keeping everything else.

> Splits a battle's `used` list into the asked question ids and its potion effects.

## src/lib/mundinho/questions.ts

Source: [src/lib/mundinho/questions.ts](../../../src/lib/mundinho/questions.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `id`, `publicQuestion`, `QUESTIONS`.

Declared local dependencies: `./types`.

## src/lib/mundinho/quizzes.ts

Source: [src/lib/mundinho/quizzes.ts](../../../src/lib/mundinho/quizzes.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `usually`, `should`, `is`, `works`, `says`, `maiorDeIdade`, `precisa`, `needs`, `carregar`, `saudacao`, `to`, `dominio`, `does`, `with`, `quizPool`, `findQuiz`, `publicQuiz`, `QuizKind`, `ChallengeKind`, `Quiz`, `QUIZZES`, `QUIZ_EN`.

Declared local dependencies: `./questions`, `./rules`, `./types`.

External integrations/imports: `],
    answer: 1,
    explanation: [
      `.

Contract comments in the source:

> Core programming ideas, asked in every programming language.

> Web basics, asked in HTML and CSS battles.

> Find the bug: four short snippets per language, each with one real mistake.

> What the client may see: no answer, no explanation.

> English copy for the new quizzes, merged into the server translator.

Tests associated by name: [src/lib/mundinho/**tests**/quizzes.test.ts](../../../src/lib/mundinho/__tests__/quizzes.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/repository.ts

Source: [src/lib/mundinho/repository.ts](../../../src/lib/mundinho/repository.ts)

Domain queries and persistence; check transactions and access control.

Symbols found: `fail`, `encounterLevel`, `battleView`, `credit`, `endTurn`, `resolveBattleAction`, `missions`, `adventure`, `actionSchema`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/learning/catalog`, `./types`, `./rules`, `./quizzes`, `./potions`, `./codeChallenges`, `@/lib/code-execution/server`, `./codeChallengeStructures`, `./avatar-palettes`, `./hairstyles.json`, `./equipment`.

External integrations/imports: `node:crypto`, `@prisma/client`, `zod`.

Contract comments in the source:

> Closes a creature battle turn after the creature's counter: an active
> regeneration heals, and running out of turns loses the battle. Returns the
> regeneration feedback, if any.

> All mutations for one player serialize on a database row, across servers/devices.

Tests associated by name: [src/lib/credentials/**tests**/repository.test.ts](../../../src/lib/credentials/__tests__/repository.test.ts), [src/lib/mundinho/**tests**/repository.test.ts](../../../src/lib/mundinho/__tests__/repository.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/rules.ts

Source: [src/lib/mundinho/rules.ts](../../../src/lib/mundinho/rules.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `canChallengeCreature`, `creatureStats`, `dayKey`, `checkinStatus`, `enemyCounterDamage`, `resolveTurn`, `SKILLS`, `SKILL_CHALLENGE`.

Declared local dependencies: `./types`.

Contract comments in the source:

> Each skill is guarded by a different kind of challenge when the blow is not
> direct: a concept quiz, finding a bug, or a code exercise.

> What the creature deals back at the end of a turn: a full hit after a missed
> blow, a lighter one otherwise (a landed blow or drinking a potion).

> Extra damage on a landed blow, e.g. from a strength potion.

Tests associated by name: [src/lib/mundinho/**tests**/rules.test.ts](../../../src/lib/mundinho/__tests__/rules.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/types.ts

Source: [src/lib/mundinho/types.ts](../../../src/lib/mundinho/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `levelProgress`, `LANGUAGES`, `BattleLanguage`, `LANGUAGE_NAMES`, `Avatar`, `DEFAULT_AVATAR`, `Item`, `ITEMS`, `CHECKIN_REWARDS`, `CREATURES`, `CodeAction`, `CodeTile`, `PublicQuestion`, `CodeRun`, `BattleView`, `Mission`, `AdventureState`, `Course`, `AdventureAction`, `AdventureTransport`.

Declared local dependencies: `../learning/rewards`, `./equipment`.

Contract comments in the source:

> concept: multiple-choice quiz · bug: find the mistake in `snippet` · code: exercise.

> Source shown with line numbers for find-the-bug questions.

> Potion effects in play this battle.

## src/lib/mundinho/veil-boss.ts

Source: [src/lib/mundinho/veil-boss.ts](../../../src/lib/mundinho/veil-boss.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `aimMarker`, `strikeDamage`, `volley`, `advanceShots`, `FIELD`, `VEIL_BOSS_HP`, `DODGE_SECONDS`, `FIRST_VOLLEY`, `VOLLEY_INTERVAL`, `Shot`, `Soul`, `freshSoul`, `limit`.

Contract comments in the source:

> Three alternating attacks: falling gates, crossing rows, then aimed volleys.

Tests associated by name: [src/lib/mundinho/**tests**/veil-boss.test.ts](../../../src/lib/mundinho/__tests__/veil-boss.test.ts). Other integration tests may cover this module.

## src/lib/mundinho/world.ts

Source: [src/lib/mundinho/world.ts](../../../src/lib/mundinho/world.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `holeMouth`, `insideZone`, `movementDirection`, `canWalk`, `movePlayer`, `walkablePosition`, `WORLD`, `PROP_GEOMETRY`, `SCENERY`, `ROCKS`, `WORLD_OBJECTS`, `COLLISIONS`, `worldDepth`, `GROUND_DEPTH`.

Declared local dependencies: `./geometry.json`.

Contract comments in the source:

> Holes and rifts are flat on the grass, so every standing sprite covers them.

> Dark opening of the 64×48 hole sprite (pixels 14–49 × 16–31), relative to the
> object's anchor at the sprite's bottom centre. The feet must reach the
> opening, not the lower rim, before the player drops in.

> The forest edge is solid: nobody disappears under the crowns around the clearing.

Tests associated by name: [src/lib/mundinho/**tests**/world.test.ts](../../../src/lib/mundinho/__tests__/world.test.ts). Other integration tests may cover this module.

## src/lib/onboarding.ts

Source: [src/lib/onboarding.ts](../../../src/lib/onboarding.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseOnboarding`, `ONBOARDING_STATE_KEY`, `onboardingLanguageSchema`, `studySchema`, `Study`, `onboardingSchema`, `OnboardingPreferences`.

Declared local dependencies: `./feed-preferences`.

External integrations/imports: `zod`.

Contract comments in the source:

> What the person said about themselves. Only the onboarding writes it.

> In the order they were picked: the first one weighs the most.

> Days of the week, 0 is Sunday.

## src/lib/pagination.ts

Source: [src/lib/pagination.ts](../../../src/lib/pagination.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `encodeCursor`, `decodeCursor`, `buildCursorWhere`.

Declared local dependencies: `./errors`.

## src/lib/platform-presence.ts

Source: [src/lib/platform-presence.ts](../../../src/lib/platform-presence.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `recordPlatformPresence`, `getPlatformPresence`, `PRESENCE_WINDOW_SECONDS`, `PRESENCE_KEY`, `PlatformPresenceSummary`.

Declared local dependencies: `@/lib/prisma`.

Contract comments in the source:

> One row per verified account, shared by devices/tabs. Never touches learning activity.

> A single database snapshot; samples are public community photos, not invented online members.

## src/lib/platform-sounds.ts

Source: [src/lib/platform-sounds.ts](../../../src/lib/platform-sounds.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `soundOnset`, `SoundType`, `PlatformSounds`, `unlock`, `prepare`, `play`, `stop`.

Contract comments in the source:

> Slides to this pitch by the end of the note.

> Seconds after the sound starts.

> The answer sounds lessons have always used: a rising E-A-E chord for a right
> answer and a falling buzz for a wrong one. They are synthesized so they start
> with the click, even before any audio file has downloaded.

> Skip encoded leading silence, retaining a short attack margin to avoid clicks.

> Assets decode before interaction. A cold click gets immediate synthesized feedback,
> never a second, late sound when a download or decoder eventually finishes.

> One synthesized note with a 4 ms attack, so it never clicks.

Tests associated by name: [src/lib/**tests**/platform-sounds.test.ts](../../../src/lib/__tests__/platform-sounds.test.ts). Other integration tests may cover this module.

## src/lib/post-composer.ts

Source: [src/lib/post-composer.ts](../../../src/lib/post-composer.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `insertAtCursor`, `insertAtEditor`, `appendPostExtras`, `readReplyAudience`, `withReplyAudience`, `parsePostExtras`, `resetPostComposerExtras`, `ReplyAudience`, `REPLY_AUDIENCE_OPTIONS`, `EMOJI_CATEGORIES`, `EMOJI_NAMES`, `QUICK_LOCATIONS`, `ParsedPostExtras`.

Contract comments in the source:

> Portuguese and English names, used by the emoji picker's search and preview.

> Reads who may reply from the trailing composer marker (no marker means everyone).

> Rewrites the trailing reply-audience marker, keeping the rest of the body as is.

> Separates the legacy composer markers from the visible post copy.
> Posts already published keep working without a database migration.

Tests associated by name: [src/lib/**tests**/post-composer.test.ts](../../../src/lib/__tests__/post-composer.test.ts). Other integration tests may cover this module.

## src/lib/post-content.ts

Source: [src/lib/post-content.ts](../../../src/lib/post-content.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isUploadedPostMediaUrl`, `uploadedMediaIds`, `PostAttachment`, `PostPollDraft`, `PostPoll`, `PostAudience`.

Contract comments in the source:

> Shared persisted composer data. Text remains backwards-compatible Markdown.

> A file uploaded through /api/posts/media (as opposed to a KLIPY GIF URL).

> Uploaded attachments must be claimed in post_media; KLIPY GIFs have no row.

## src/lib/post-detail.server.ts

Source: [src/lib/post-detail.server.ts](../../../src/lib/post-detail.server.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `loadPostDetail`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/quiz-public`, `@/lib/auth`, `@/lib/answer-threads`, `@/services/post-access.service`, `@/lib/post-poll`.

External integrations/imports: `next/navigation`.

## src/lib/post-poll.ts

Source: [src/lib/post-poll.ts](../../../src/lib/post-poll.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `postPollInclude`, `publicPostPoll`.

Declared local dependencies: `@/lib/post-content`.

External integrations/imports: `@prisma/client`.

## src/lib/post-quiz.ts

Source: [src/lib/post-quiz.ts](../../../src/lib/post-quiz.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `explanatoryText`, `wordCount`, `stableRank`, `selectPostQuiz`, `QuizSourcePost`.

External integrations/imports: `server-only`.

Contract comments in the source:

> Selects a reviewed question about an explained topic, with no random fallback.

Tests associated by name: [src/lib/**tests**/post-quiz.test.ts](../../../src/lib/__tests__/post-quiz.test.ts). Other integration tests may cover this module.

## src/lib/prisma.ts

Source: [src/lib/prisma.ts](../../../src/lib/prisma.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getDatabaseConnectionString`, `hasDatabaseConnection`, `createMissingDatabaseError`, `readPositiveInteger`, `getDatabasePoolMax`, `prisma`.

External integrations/imports: `@prisma/client`, `@prisma/adapter-pg`, `pg`, `dns`.

Contract comments in the source:

> Runtime traffic must use the pooled URL when one is available. DIRECT_URL is
> reserved for Prisma CLI workflows such as migrations and introspection.

## src/lib/profile-customization.ts

Source: [src/lib/profile-customization.ts](../../../src/lib/profile-customization.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalizeProfileTitleName`, `getLocalizedEventName`, `getLocalizedTitleName`, `getAchievementInstructions`, `getProfileFlags`, `getSelectedProfileFlags`, `getProfileStudies`, `normalizeProfilePreferenceAliases`, `parseProfilePreferences`, `parsePrivateChat`, `colorContrast`, `PROFILE_RARITIES`, `PROFILE_METRICS`, `ProfileRarity`, `ProfileMetric`, `profileStudySchema`, `ProfileStudy`, `profileSocialLinkSchema`, `profileBasicsSchema`, `ProfileBasics`, `profilePreferencesSchema`, `privateChatSchema`, `ProfilePreferences`, `PrivateChatPreferences`, `DEFAULT_PROFILE_PREFERENCES`, `DEFAULT_CHAT_PREFERENCES`, `achievementDefinitionSchema`, `AchievementDefinition`, `avatarFrameSchema`, `AvatarFrameDefinition`, `profileEventSchema`, `profileCatalogSchema`, `ProfileCatalog`, `AchievementInstructionInfo`, `PROFILE_ACHIEVEMENT_TIME_ZONE`, `NEW_PROFILE_TITLE_IDS`, `TITLE_NAMES_EN`, `EVENT_NAMES_EN`, `DEFAULT_PROFILE_CATALOG`, `AchievementProgress`, `ProfileCustomizationState`.

Declared local dependencies: `@/lib/profile-frames`, `@/lib/profile-flags`.

External integrations/imports: `zod`.

Contract comments in the source:

> Canonical persisted legacy banner, including removal after a reset.

> Private editable fields, returned only to the authenticated owner.

> Upgrade old JSON and old client payloads without resetting unrelated preferences.

Tests associated by name: [src/lib/**tests**/profile-customization.test.ts](../../../src/lib/__tests__/profile-customization.test.ts), [src/services/**tests**/profile-customization.test.ts](../../../src/services/__tests__/profile-customization.test.ts). Other integration tests may cover this module.

## src/lib/profile-flag-names.ts

Source: [src/lib/profile-flag-names.ts](../../../src/lib/profile-flag-names.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PROFILE_COUNTRY_NAMES`.

Contract comments in the source:

> Country names for the profile flag catalog, in Portuguese and English.
>
> Kept as data instead of `Intl.DisplayNames`: the server (Node) and the
> browser ship different CLDR versions, so names such as PS, HK, MO and FK
> came out differently on each side and broke hydration. Generated from
> Chrome 156 CLDR data; edit by hand if a name needs to change.

## src/lib/profile-flags.ts

Source: [src/lib/profile-flags.ts](../../../src/lib/profile-flags.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isProfileFlagId`, `getProfileFlagCatalog`, `ProfileFlagCategory`, `ProfileFlagDefinition`, `PROFILE_COUNTRY_CODES`, `PROFILE_BRAZIL_STATES`, `PROFILE_FLAG_IDS`, `getProfileFlags`.

Declared local dependencies: `./profile-flag-names`.

Contract comments in the source:

> Public, user-selected decoration catalog. A selection never infers an identity.

> Flag catalog in Portuguese (default) or English (`locale` starting with `en`).
> Labels never depend on the runtime's ICU data, so the server and the browser
> always render the same text.

Tests associated by name: [src/lib/**tests**/profile-flags.test.ts](../../../src/lib/__tests__/profile-flags.test.ts). Other integration tests may cover this module.

## src/lib/profile-frame-art/blood.ts

Source: [src/lib/profile-frame-art/blood.ts](../../../src/lib/profile-frame-art/blood.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BLOOD_FRAME_ART`.

## src/lib/profile-frame-art/jester.ts

Source: [src/lib/profile-frame-art/jester.ts](../../../src/lib/profile-frame-art/jester.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `JESTER_FRAME_ART`.

Contract comments in the source:

> A court jester's hat: red and blue horns that rise and then flop down beside
> the head, a yellow band resting on the avatar and a bell on each tip. Drawn
> in a 140x100 box whose avatar circle starts at y=43, so the band sits on the head.

## src/lib/profile-frames.ts

Source: [src/lib/profile-frames.ts](../../../src/lib/profile-frames.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getFrameRingBackground`, `EXTRA_PROFILE_FRAMES`.

Declared local dependencies: `@/lib/profile-customization`, `@/lib/profile-frame-art/blood`, `@/lib/profile-frame-art/jester`.

Contract comments in the source:

> Curated colors only: no user CSS or remote assets enter the avatar ring.

## src/lib/profile-music.ts

Source: [src/lib/profile-music.ts](../../../src/lib/profile-music.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalizeSpotifyTrackId`, `safeArtwork`, `getSpotifyCredentials`, `spotifySearchAvailability`, `spotifySearchConfigured`, `spotifyResponseError`, `spotifyToken`, `apiTrack`, `authorizedSpotifyRequest`, `resolveSpotifyTrack`, `searchSpotifyTrackPage`, `searchSpotifyTracks`, `SpotifyProfileTrack`, `SpotifySearchReason`, `SpotifyCatalogError`, `SpotifySearchPage`.

Declared local dependencies: `@/lib/errors`.

Contract comments in the source:

> Spotify app credentials come only from server environment variables. Never
> commit fallbacks: a Client Secret in source lets anyone act as this app.

> Backwards-compatible helper for callers that need only the first page.

Tests associated by name: [src/lib/**tests**/profile-music.test.ts](../../../src/lib/__tests__/profile-music.test.ts). Other integration tests may cover this module.

## src/lib/profile-style.ts

Source: [src/lib/profile-style.ts](../../../src/lib/profile-style.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `contrastRatio`, `foregroundOn`, `readableColor`, `getAuthorDisplayName`, `readProfileIdentity`, `profileAppearanceStyle`, `privateChatStyle`, `ProfileIdentityStyle`.

Declared local dependencies: `@/lib/profile-customization`, `@/lib/profile-flags`.

External integrations/imports: `react`.

## src/lib/profile-upload.ts

Source: [src/lib/profile-upload.ts](../../../src/lib/profile-upload.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isOwnedProfileUpload`.

Declared local dependencies: `@/lib/supabase/env`.

Contract comments in the source:

> A profile image must come from this account's authenticated upload endpoint.

## src/lib/profile-version.ts

Source: [src/lib/profile-version.ts](../../../src/lib/profile-version.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `bumpProfileVersion`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Called while the shared profile advisory lock is held by the writer.

## src/lib/quiz-public.ts

Source: [src/lib/quiz-public.ts](../../../src/lib/quiz-public.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `publicQuiz`.

Contract comments in the source:

> Attempts must already be filtered to the current viewer by the database query.

Tests associated by name: [src/lib/**tests**/quiz-public.test.ts](../../../src/lib/__tests__/quiz-public.test.ts). Other integration tests may cover this module.

## src/lib/ratelimit.ts

Source: [src/lib/ratelimit.ts](../../../src/lib/ratelimit.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseWindowToMs`, `localRateLimit`, `rateLimit`.

Declared local dependencies: `./errors`, `./logger`, `./api-handler`.

External integrations/imports: `@upstash/ratelimit`, `@upstash/redis`.

## src/lib/recruitment-exercise-access.ts

Source: [src/lib/recruitment-exercise-access.ts](../../../src/lib/recruitment-exercise-access.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `hasRecruitmentExerciseAccess`.

Declared local dependencies: `@/lib/prisma`.

External integrations/imports: `server-only`.

## src/lib/reply-media.ts

Source: [src/lib/reply-media.ts](../../../src/lib/reply-media.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `stripReplyMedia`, `toBase64Url`, `fromBase64Url`, `encodeReplyMedia`, `parseReplyMedia`, `ReplyMedia`.

Declared local dependencies: `@/lib/post-content`, `@/lib/klipy`, `@/lib/profile-music`.

Contract comments in the source:

> Replies have no media columns, so their attachments travel as a Markdown link
> reference definition at the end of the body. Markdown renders nothing for it,
> which keeps older readers clean, and no database migration is needed.

> Drops any hand-written marker so only server-validated media is stored.

Tests associated by name: [src/lib/**tests**/reply-media.test.ts](../../../src/lib/__tests__/reply-media.test.ts). Other integration tests may cover this module.

## src/lib/security-audit.ts

Source: [src/lib/security-audit.ts](../../../src/lib/security-audit.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `auditRetentionDays`, `recordSecurityAudit`, `purgeExpiredSecurityAudit`.

Declared local dependencies: `@/lib/prisma`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/**tests**/security-audit.test.ts](../../../src/lib/__tests__/security-audit.test.ts). Other integration tests may cover this module.

## src/lib/site-entry.ts

Source: [src/lib/site-entry.ts](../../../src/lib/site-entry.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hasPlayedEntry`, `markEntryPlayed`, `SITE_ENTRY_COOKIE`.

Contract comments in the source:

> Remembers, per browser, that the logo opening was already shown.

## src/lib/spotify-connect.ts

Source: [src/lib/spotify-connect.ts](../../../src/lib/spotify-connect.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `encryptionKey`, `spotifyConnectConfigured`, `requireConfig`, `spotifyRedirectUri`, `cookieOptions`, `seal`, `unseal`, `createAuthorization`, `sameSecret`, `readOAuthState`, `tokenRequest`, `fetchAccount`, `exchangeCode`, `sealSession`, `readSession`, `freshSession`, `publicAccount`, `isSameOriginRequest`, `SPOTIFY_SESSION_COOKIE`, `SPOTIFY_STATE_COOKIE`, `SPOTIFY_COOKIE_PATH`, `SPOTIFY_CONNECT_SCOPES`, `SpotifyOAuthState`, `SpotifyAccount`, `SpotifySession`, `SpotifyConnectError`.

Declared local dependencies: `@/lib/profile-music`.

External integrations/imports: `node:crypto`, `jose`.

Contract comments in the source:

> Per-user Spotify connection (Authorization Code + PKCE), server only.
>
> Security model:
>
> - The Client Secret and the user's refresh token never reach the browser.
> - Tokens live in an encrypted (JWE, A256GCM), httpOnly, SameSite=Lax cookie
>   scoped to /api/spotify, so ordinary page requests never carry it.
> - Every cookie payload is bound to the Stacklyst user id. Another account
>   signing in on the same browser cannot reuse the connection.
> - OAuth `state` is random, single use, expires in 10 minutes and is compared
>   in constant time; the PKCE verifier stays server side in that cookie.
> - Only fixed Spotify hosts are contacted, with redirects disabled.

> Minimum scopes for the Web Playback SDK plus starting playback on its device.

> Epoch milliseconds.

> The redirect URI must match one registered in the Spotify dashboard exactly,
> so it comes from configuration and never from the request Host header.
> Spotify rejects "localhost"; local development uses http://127.0.0.1:3000.

> Returns a session whose access token stays valid for at least a minute.

> Cookie-authenticated endpoints accept only same-origin browser requests.
> SameSite=Lax already blocks cross-site POSTs; this also covers GETs that
> return tokens and older browsers.

Tests associated by name: [src/lib/**tests**/spotify-connect.test.ts](../../../src/lib/__tests__/spotify-connect.test.ts). Other integration tests may cover this module.

## src/lib/spotify-preview.ts

Source: [src/lib/spotify-preview.ts](../../../src/lib/spotify-preview.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseSpotifyPreviewUrl`, `getSpotifyPreviewUrl`, `remember`, `clearSpotifyPreviewCache`, `SpotifyPreviewError`.

Contract comments in the source:

> Spotify's 30-second track previews, for listeners without a connected
> Premium account. The Web API stopped returning `preview_url` for new apps,
> but the public track embed still lists the same MP3 its own player uses.

> Only Spotify's preview CDN is accepted, so the player never loads other hosts.

> Returns the preview MP3 URL, or null when Spotify has no preview for the track.

> Test hook.

Tests associated by name: [src/lib/**tests**/spotify-preview.test.ts](../../../src/lib/__tests__/spotify-preview.test.ts). Other integration tests may cover this module.

## src/lib/spotify-web-playback.ts

Source: [src/lib/spotify-web-playback.ts](../../../src/lib/spotify-web-playback.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `waitForDevice`, `onAbort`, `startSpotifyTrack`, `loadSpotifyWebPlaybackSdk`, `SpotifySdkTrack`, `SpotifySdkState`, `SpotifySdkPlayer`, `SpotifySdk`.

Contract comments in the source:

> Minimal typings and loader for Spotify's Web Playback SDK (Premium only).

> An SDK device can emit ready before it appears in Spotify Connect.

## src/lib/streak.ts

Source: [src/lib/streak.ts](../../../src/lib/streak.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `utcDayTimestamp`, `getCalendarDayDifference`, `calculateNextStreak`, `getEffectiveStreak`, `getRecentStreakDayIndexes`.

Tests associated by name: [src/lib/**tests**/streak.test.ts](../../../src/lib/__tests__/streak.test.ts). Other integration tests may cover this module.

## src/lib/supabase/account-vault.ts

Source: [src/lib/supabase/account-vault.ts](../../../src/lib/supabase/account-vault.ts)

Server-only module; rules or infrastructure must not enter the browser bundle.

Symbols found: `key`, `sealAccount`, `openAccount`, `ACCOUNT_COOKIE`, `ACCOUNT_COOKIE_OPTIONS`, `SavedAccount`.

Declared local dependencies: `@/lib/config`.

External integrations/imports: `server-only`, `node:crypto`.

Tests associated by name: [src/lib/supabase/**tests**/account-vault.test.ts](../../../src/lib/supabase/__tests__/account-vault.test.ts). Other integration tests may cover this module.

## src/lib/supabase/admin.ts

Source: [src/lib/supabase/admin.ts](../../../src/lib/supabase/admin.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isValidHttpUrl`, `getSupabaseAdminClient`.

Declared local dependencies: `@/lib/supabase/env`.

External integrations/imports: `@supabase/supabase-js`.

Contract comments in the source:

> Supabase admin client (service role) for server-side operations.
> Uses HTTPS (port 443) — works even on networks that block PostgreSQL ports.

Tests associated by name: [src/lib/supabase/**tests**/admin.test.ts](../../../src/lib/supabase/__tests__/admin.test.ts). Other integration tests may cover this module.

## src/lib/supabase/auth-errors.ts

Source: [src/lib/supabase/auth-errors.ts](../../../src/lib/supabase/auth-errors.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isTemporaryAuthFailure`.

Declared local dependencies: `@/lib/connection-errors`.

External integrations/imports: `@supabase/supabase-js`.

Contract comments in the source:

> Auth failures for which a short-lived, locally signed fallback is acceptable.
> Invalid, expired, missing or revoked sessions are deliberately excluded.

## src/lib/supabase/bearer.ts

Source: [src/lib/supabase/bearer.ts](../../../src/lib/supabase/bearer.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `verifyBearerUser`, `verifyBearerIdentity`.

Declared local dependencies: `./env`, `./auth-errors`, `@/lib/errors`.

External integrations/imports: `@supabase/supabase-js`.

Contract comments in the source:

> Explicit authorization never falls back to the browser's cookies.

> Existing consumers only need the verified subject, never unverified JWT contents.

Tests associated by name: [src/lib/supabase/**tests**/bearer.test.ts](../../../src/lib/supabase/__tests__/bearer.test.ts). Other integration tests may cover this module.

## src/lib/supabase/client.ts

Source: [src/lib/supabase/client.ts](../../../src/lib/supabase/client.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createClient`.

Declared local dependencies: `@/lib/supabase/env`.

External integrations/imports: `@supabase/ssr`.

## src/lib/supabase/dev-ssl.ts

Source: [src/lib/supabase/dev-ssl.ts](../../../src/lib/supabase/dev-ssl.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `dns`.

Contract comments in the source:

> Em alguns ambientes Windows (antivírus, proxy corporativo), o Node.js
> não confia no certificado HTTPS do Supabase e o auth retorna "fetch failed".
> Ative com SUPABASE_SSL_INSECURE=true no .env.local apenas em desenvolvimento.

## src/lib/supabase/env.ts

Source: [src/lib/supabase/env.ts](../../../src/lib/supabase/env.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `readEnv`, `getSupabaseUrl`, `getSupabasePublishableKey`, `isSupabasePublicConfigured`, `getSupabasePublicConfig`.

Tests associated by name: [src/lib/supabase/**tests**/env.test.ts](../../../src/lib/supabase/__tests__/env.test.ts). Other integration tests may cover this module.

## src/lib/supabase/middleware.ts

Source: [src/lib/supabase/middleware.ts](../../../src/lib/supabase/middleware.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `copySessionState`, `loginDestination`, `updateSession`.

Declared local dependencies: `./dev-ssl`, `@/lib/jwt`, `@/lib/config`, `@/lib/supabase/auth-errors`, `@/lib/connection-errors`, `@/lib/logger`, `@/lib/supabase/env`, `@/lib/auth-redirect`.

External integrations/imports: `@supabase/ssr`, `next/server`.

Tests associated by name: [src/lib/supabase/**tests**/middleware.test.ts](../../../src/lib/supabase/__tests__/middleware.test.ts). Other integration tests may cover this module.

## src/lib/supabase/oauth.ts

Source: [src/lib/supabase/oauth.ts](../../../src/lib/supabase/oauth.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getOAuthSignupBio`, `OAUTH_PROVIDER_LABELS`, `OAuthProvider`.

Tests associated by name: [src/lib/supabase/**tests**/oauth.test.ts](../../../src/lib/supabase/__tests__/oauth.test.ts). Other integration tests may cover this module.

## src/lib/supabase/password-recovery.ts

Source: [src/lib/supabase/password-recovery.ts](../../../src/lib/supabase/password-recovery.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `signature`, `issueRecoveryProof`, `verifyRecoveryProof`, `RECOVERY_COOKIE`, `RECOVERY_COOKIE_OPTIONS`.

Declared local dependencies: `@/lib/config`.

External integrations/imports: `node:crypto`.

## src/lib/supabase/reachable.ts

Source: [src/lib/supabase/reachable.ts](../../../src/lib/supabase/reachable.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isAuthReachable`.

Declared local dependencies: `@/lib/supabase/env`.

Contract comments in the source:

> Whether the auth service answers at all. OAuth leaves the site, so when the
> project is paused or offline the person would land on a browser error page.
> Any HTTP answer counts as reachable; the sign-in itself reports real errors.

Tests associated by name: [src/lib/supabase/**tests**/reachable.test.ts](../../../src/lib/supabase/__tests__/reachable.test.ts). Other integration tests may cover this module.

## src/lib/supabase/server.ts

Source: [src/lib/supabase/server.ts](../../../src/lib/supabase/server.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createClient`.

Declared local dependencies: `./dev-ssl`, `@/lib/supabase/env`.

External integrations/imports: `@supabase/ssr`, `next/headers`.

Tests associated by name: [src/lib/code-execution/server.test.ts](../../../src/lib/code-execution/server.test.ts). Other integration tests may cover this module.

## src/lib/theme.ts

Source: [src/lib/theme.ts](../../../src/lib/theme.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `syncTheme`, `saveTheme`, `themeBootstrap`.

Contract comments in the source:

> Self-contained so the same resolver can run before hydration and on page restore.

## src/lib/trails/go.ts

Source: [src/lib/trails/go.ts](../../../src/lib/trails/go.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `dividir`, `GO_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trails/java.ts

Source: [src/lib/trails/java.ts](../../../src/lib/trails/java.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `JAVA_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trails/js.ts

Source: [src/lib/trails/js.ts](../../../src/lib/trails/js.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `soma`, `ValidacaoError`, `JS_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trails/jump.ts

Source: [src/lib/trails/jump.ts](../../../src/lib/trails/jump.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `safeSegment`, `buildTrailJumpId`, `getHighestJumpedSection`, `TRAIL_SECTION_COUNT`.

Tests associated by name: [src/lib/trails/**tests**/jump.test.ts](../../../src/lib/trails/__tests__/jump.test.ts). Other integration tests may cover this module.

## src/lib/trails/python.ts

Source: [src/lib/trails/python.ts](../../../src/lib/trails/python.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PYTHON_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trails/rust.ts

Source: [src/lib/trails/rust.ts](../../../src/lib/trails/rust.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RUST_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trails/ts.ts

Source: [src/lib/trails/ts.ts](../../../src/lib/trails/ts.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `primeiroElemento`, `mapear`, `isPeixe`, `buscar`, `assertExhaustive`, `TS_TRAIL`.

Declared local dependencies: `../trailsData`.

## src/lib/trailsData.ts

Source: [src/lib/trailsData.ts](../../../src/lib/trailsData.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `findTrailQuestionById`, `TrailQuestion`, `TrailLevel`, `TRAILS_DATA`.

Declared local dependencies: `./trails/js`, `./trails/ts`, `./trails/python`, `./trails/rust`, `./trails/go`, `./trails/java`.

## src/lib/username.ts

Source: [src/lib/username.ts](../../../src/lib/username.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `USERNAME_COOLDOWN_MS`.

## src/lib/utils.ts

Source: [src/lib/utils.ts](../../../src/lib/utils.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `cn`.

External integrations/imports: `clsx`, `tailwind-merge`.

## src/lib/validators.ts

Source: [src/lib/validators.ts](../../../src/lib/validators.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isPrivateIpOrHost`, `deriveTitleFromBody`, `replyTextLengthError`, `postMusicSchema`, `createPostSchema`, `CreatePostInput`, `createAnswerSchema`, `updateAnswerSchema`, `quizAttemptSchema`, `createDuelSchema`, `duelVoteSchema`, `registerSchema`, `loginSchema`.

Declared local dependencies: `./mention-text`, `@/lib/klipy`, `@/lib/post-content`.

External integrations/imports: `zod`, `@prisma/client`.

Contract comments in the source:

> Editing a reply changes its text only; its media and markers are kept by the server.

Tests associated by name: [src/lib/**tests**/validators.test.ts](../../../src/lib/__tests__/validators.test.ts). Other integration tests may cover this module.

## src/lib/xp.ts

Source: [src/lib/xp.ts](../../../src/lib/xp.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `awardXP`, `awardXPInTransaction`, `checkBadgeEligibility`.

Declared local dependencies: `@/lib/learning/xp-periods`, `@/lib/streak`, `@/lib/learning/transaction`, `@/lib/learning/rewards`.

External integrations/imports: `@prisma/client`.

Tests associated by name: [src/lib/**tests**/xp.test.ts](../../../src/lib/__tests__/xp.test.ts). Other integration tests may cover this module.

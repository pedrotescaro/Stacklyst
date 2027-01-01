# Code: pages and API

[Index](README.md) · [Manual](../README.md)

## src/app/about/layout.tsx

Source: [src/app/about/layout.tsx](../../../src/app/about/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/about/page.tsx

Source: [src/app/about/page.tsx](../../../src/app/about/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `AboutPage`, `metadata`, `dynamic`.

Declared local dependencies: `@/components/community/CommunityPage`, `@/lib/auth-session`.

External integrations/imports: `next`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/achievements/page.tsx

Source: [src/app/achievements/page.tsx](../../../src/app/achievements/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `AchievementsPage`, `dynamic`.

Declared local dependencies: `@/lib/auth`, `@/services/profile-customization.service`, `@/components/titles/TitlesShowcaseView`, `@/components/Sidebar`, `@/components/FeedRightSidebar`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/admin/AdminContent.tsx

Source: [src/app/admin/AdminContent.tsx](../../../src/app/admin/AdminContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `AdminContent`, `loadDashboard`, `loadUsers`, `selectTab`, `handleTabKey`, `performAction`, `reviewApplication`, `moderateEvaluator`, `searchUsers`.

Declared local dependencies: `@/components/PlatformPageShell`, `./admin.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/admin/AdminContent.test.tsx](../../../src/app/admin/AdminContent.test.tsx). Other integration tests may cover this module.

## src/app/admin/admin.module.css

Source: [src/app/admin/admin.module.css](../../../src/app/admin/admin.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/admin/page.tsx

Source: [src/app/admin/page.tsx](../../../src/app/admin/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `AdminPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./AdminContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/admin/profile-catalog/page.tsx

Source: [src/app/admin/profile-catalog/page.tsx](../../../src/app/admin/profile-catalog/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ProfileCatalogPage`, `dynamic`.

Declared local dependencies: `@/lib/auth`, `@/components/profile-customization/ProfileCatalogEditor`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/api/admin/duels/maintain/route.ts

Source: [src/app/api/admin/duels/maintain/route.ts](../../../src/app/api/admin/duels/maintain/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `dynamic`.

Declared local dependencies: `@/lib/duels/lifecycle`, `@/services/evaluator.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/evaluators/route.ts

Source: [src/app/api/admin/evaluators/route.ts](../../../src/app/api/admin/evaluators/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`, `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/evaluator.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/metrics/route.ts

Source: [src/app/api/admin/metrics/route.ts](../../../src/app/api/admin/metrics/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/admin.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/profile-catalog/route.ts

Source: [src/app/api/admin/profile-catalog/route.ts](../../../src/app/api/admin/profile-catalog/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/services/profile-customization.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/quiz/generate-daily/route.ts

Source: [src/app/api/admin/quiz/generate-daily/route.ts](../../../src/app/api/admin/quiz/generate-daily/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/services/quiz.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/reports/route.ts

Source: [src/app/api/admin/reports/route.ts](../../../src/app/api/admin/reports/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `DELETE`, `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/admin.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/admin/users/route.ts

Source: [src/app/api/admin/users/route.ts](../../../src/app/api/admin/users/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/admin.service`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/answers/[id]/accept/route.ts

Source: [src/app/api/answers/[id]/accept/route.ts](../../../src/app/api/answers/[id]/accept/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/errors`, `@/lib/auth`, `@/lib/xp`, `@/lib/learning/transaction`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/answers/[id]/bookmark/route.ts

Source: [src/app/api/answers/[id]/bookmark/route.ts](../../../src/app/api/answers/[id]/bookmark/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `findVisibleAnswer`, `GET`, `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/auth`, `@/services/post-access.service`.

External integrations/imports: `next/server`, `zod`.

Contract comments in the source:

> Loads a reply the viewer may see, with the conversation it belongs to.

> Saves exactly this reply: other replies in the thread and the original post are untouched.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/answers/[id]/route.ts

Source: [src/app/api/answers/[id]/route.ts](../../../src/app/api/answers/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `@/lib/post-content`, `@/lib/reply-media`, `@/lib/post-composer`, `@/lib/validators`.

External integrations/imports: `next/server`.

Contract comments in the source:

> Edits the text of a reply written by the signed-in user. The reply's media
> (attachments, Spotify track) and composer markers (sensitive content,
> location) are taken from the stored reply, so editing never drops them.

> Deletes a reply written by the signed-in user.
>
> Replies below it may belong to other people, so they are not deleted with
> it (the schema would cascade): they move up to the deleted reply's parent
> and stay in the thread. Files uploaded for the reply are released too.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/answers/[id]/vote/route.ts

Source: [src/app/api/answers/[id]/vote/route.ts](../../../src/app/api/answers/[id]/vote/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/errors`, `@/lib/auth`, `@/services/profile-customization.service`, `@/services/post-access.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/accounts/route.ts

Source: [src/app/api/auth/accounts/route.ts](../../../src/app/api/auth/accounts/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `sameOrigin`, `json`, `extractRefreshToken`, `currentAccount`, `GET`, `POST`, `DELETE`, `dynamic`.

Declared local dependencies: `@/lib/supabase/server`, `@/lib/supabase/env`, `@/lib/jwt`, `@/lib/supabase/account-vault`.

External integrations/imports: `next/headers`, `next/server`, `@supabase/supabase-js`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/callback/route.ts

Source: [src/app/api/auth/callback/route.ts](../../../src/app/api/auth/callback/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `mobileCallback`, `authRedirect`, `GET`.

Declared local dependencies: `@/lib/prisma`, `@/lib/supabase/server`, `@/lib/config`, `@/lib/jwt`, `@/lib/logger`, `@/lib/supabase/oauth`, `@/lib/auth-redirect`, `@/lib/supabase/password-recovery`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/confirm-email/route.ts

Source: [src/app/api/auth/confirm-email/route.ts](../../../src/app/api/auth/confirm-email/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/supabase/server`, `@/lib/logger`, `@/lib/ratelimit`, `@/lib/auth-redirect`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/forgot-password/route.ts

Source: [src/app/api/auth/forgot-password/route.ts](../../../src/app/api/auth/forgot-password/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/ratelimit`, `@/lib/supabase/server`, `@/lib/logger`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/logout/route.ts

Source: [src/app/api/auth/logout/route.ts](../../../src/app/api/auth/logout/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/supabase/server`, `@/lib/jwt`, `@/lib/supabase/account-vault`, `@/lib/spotify-connect`.

External integrations/imports: `next/server`, `next/headers`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/register/route.ts

Source: [src/app/api/auth/register/route.ts](../../../src/app/api/auth/register/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/lib/supabase/server`, `@/lib/validators`, `@/lib/ratelimit`, `@/lib/api-handler`, `@/lib/config`, `@/lib/logger`, `@/lib/auth-redirect`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/auth/reset-password/route.ts

Source: [src/app/api/auth/reset-password/route.ts](../../../src/app/api/auth/reset-password/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `recoverySession`, `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/config`, `@/lib/logger`, `@/lib/spotify-connect`, `@/lib/supabase/account-vault`, `@/lib/supabase/env`, `@/lib/supabase/server`, `@/lib/supabase/password-recovery`, `@/lib/errors`, `@/lib/ratelimit`.

External integrations/imports: `@supabase/ssr`, `next/headers`, `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/avatar/route.ts

Source: [src/app/api/avatar/route.ts](../../../src/app/api/avatar/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PUT`.

Declared local dependencies: `@/lib/auth`, `@/lib/avatar`, `@/lib/prisma`, `@/lib/profile-version`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/certificates/[id]/pdf/route.ts

Source: [src/app/api/certificates/[id]/pdf/route.ts](../../../src/app/api/certificates/[id]/pdf/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `runtime`, `dynamic`.

Declared local dependencies: `@/lib/credentials/repository`, `@/lib/credentials/integrity`, `@/lib/credentials/pdf`, `@/lib/credentials/urls`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/certificates/[id]/route.ts

Source: [src/app/api/certificates/[id]/route.ts](../../../src/app/api/certificates/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/credentials/repository`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/certificates/route.ts

Source: [src/app/api/certificates/route.ts](../../../src/app/api/certificates/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/credentials/repository`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/companies/[id]/route.ts

Source: [src/app/api/companies/[id]/route.ts](../../../src/app/api/companies/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/companies/route.ts

Source: [src/app/api/companies/route.ts](../../../src/app/api/companies/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`, `@/lib/prisma`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/cron/security-audit/route.ts

Source: [src/app/api/cron/security-audit/route.ts](../../../src/app/api/cron/security-audit/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `runtime`, `POST`.

Declared local dependencies: `@/lib/security-audit`, `@/lib/api-handler`.

External integrations/imports: `node:crypto`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/[id]/route.ts

Source: [src/app/api/duels/[id]/route.ts](../../../src/app/api/duels/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/auth`, `@/lib/prisma`, `@/lib/duels/resolution`, `@/lib/duels/constants`, `@/lib/duels/participation-policy`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/[id]/run/route.ts

Source: [src/app/api/duels/[id]/run/route.ts](../../../src/app/api/duels/[id]/run/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/auth`, `@/lib/config`, `@/lib/prisma`, `@/lib/duels/judge`, `@/lib/duels/problems`, `@/lib/ratelimit`, `@/lib/duels/resolution`, `@/lib/api-handler`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/[id]/solution/route.ts

Source: [src/app/api/duels/[id]/solution/route.ts](../../../src/app/api/duels/[id]/solution/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `@/lib/config`, `@/lib/ratelimit`, `@/lib/duels/judge`, `@/lib/duels/resolution`, `@/lib/duels/problems`, `@/lib/api-handler`.

External integrations/imports: `next/server`, `@prisma/client`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/[id]/vote/route.ts

Source: [src/app/api/duels/[id]/vote/route.ts](../../../src/app/api/duels/[id]/vote/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `@/lib/validators`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/generate/route.ts

Source: [src/app/api/duels/generate/route.ts](../../../src/app/api/duels/generate/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/auth`, `@/lib/logger`, `@/lib/duel-problems`, `@/lib/duel-challenge-generator`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/pending-requests/route.ts

Source: [src/app/api/duels/pending-requests/route.ts](../../../src/app/api/duels/pending-requests/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/lib/duels/invitations`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/request/route.ts

Source: [src/app/api/duels/request/route.ts](../../../src/app/api/duels/request/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/duel.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/respond/route.ts

Source: [src/app/api/duels/respond/route.ts](../../../src/app/api/duels/respond/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/duel.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/duels/route.ts

Source: [src/app/api/duels/route.ts](../../../src/app/api/duels/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`, `matchOrCreateDuel`, `claimPendingDuel`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `@/lib/validators`, `@/lib/duel-problems`, `@/lib/duels/constants`, `@/lib/duels/listing`, `@/lib/duels/judge`, `@/lib/duels/problems`, `@/lib/duels/participation-policy`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/attempts/[id]/route.ts

Source: [src/app/api/enade/attempts/[id]/route.ts](../../../src/app/api/enade/attempts/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `attemptId`, `GET`, `PUT`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/enade/attempts.server`, `@/lib/ratelimit`, `../../read-json`.

External integrations/imports: `next/server`, `zod`.

Contract comments in the source:

> Autosave: accepts the newest snapshot and returns the stored one when it is newer.

> Discards an attempt that is still in progress. Finished attempts stay in the history.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/attempts/import/route.ts

Source: [src/app/api/enade/attempts/import/route.ts](../../../src/app/api/enade/attempts/import/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/enade/attempts.server`, `@/lib/ratelimit`, `../../read-json`.

External integrations/imports: `next/server`, `zod`, ` });
  const { userId: owner, key, value } = legacyDraft.parse(await readEnadeJson(request, 400_000));
  if (owner !== userId)
    throw new ForbiddenError(`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/attempts/route.ts

Source: [src/app/api/enade/attempts/route.ts](../../../src/app/api/enade/attempts/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/prisma`, `@/lib/ratelimit`, `@/lib/enade/simulator-schema`, `@/lib/enade/simulator`, `@/lib/enade/topics`, `@/lib/enade/attempts.server`, `@/lib/enade/library/load`, `../read-json`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/favorites/route.ts

Source: [src/app/api/enade/favorites/route.ts](../../../src/app/api/enade/favorites/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/prisma`, `@/lib/ratelimit`, `@/lib/enade/library/load`, `@/lib/enade/simulator`, `../read-json`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/library/progress/route.ts

Source: [src/app/api/enade/library/progress/route.ts](../../../src/app/api/enade/library/progress/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/prisma`, `@/lib/ratelimit`, `@/lib/enade/library/load`, `@/lib/enade/attempts.server`, `../../read-json`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/library/search/route.ts

Source: [src/app/api/enade/library/search/route.ts](../../../src/app/api/enade/library/search/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/enade/library/load`, `@/lib/enade/library/catalog`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/enade/read-json.ts

Source: [src/app/api/enade/read-json.ts](../../../src/app/api/enade/read-json.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `readEnadeJson`.

Declared local dependencies: `@/lib/errors`.

## src/app/api/evaluations/route.ts

Source: [src/app/api/evaluations/route.ts](../../../src/app/api/evaluations/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/evaluator.service`, `@/lib/prisma`, `@/lib/evaluators/policy`, `@/lib/errors`, `@/lib/duels/resolution`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/evaluators/apply/route.ts

Source: [src/app/api/evaluators/apply/route.ts](../../../src/app/api/evaluators/apply/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/evaluator.service`, `@/lib/evaluators/policy`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/evaluators/eligibility/route.ts

Source: [src/app/api/evaluators/eligibility/route.ts](../../../src/app/api/evaluators/eligibility/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/evaluator.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/events/[id]/challenges/route.ts

Source: [src/app/api/events/[id]/challenges/route.ts](../../../src/app/api/events/[id]/challenges/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/event-challenges`, `@/services/event-challenge.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/events/[id]/participate/route.ts

Source: [src/app/api/events/[id]/participate/route.ts](../../../src/app/api/events/[id]/participate/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/event.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/events/[id]/route.ts

Source: [src/app/api/events/[id]/route.ts](../../../src/app/api/events/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/event.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/events/route.ts

Source: [src/app/api/events/route.ts](../../../src/app/api/events/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/event.service`, `@/lib/mobile/company-access`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/exercises/[exerciseId]/events/route.ts

Source: [src/app/api/exercises/[exerciseId]/events/route.ts](../../../src/app/api/exercises/[exerciseId]/events/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/exercises/repository`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/exercises/[exerciseId]/run/route.ts

Source: [src/app/api/exercises/[exerciseId]/run/route.ts](../../../src/app/api/exercises/[exerciseId]/run/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/config`, `@/lib/errors`, `@/lib/exercises/evaluator`, `@/lib/exercises/repository`, `@/lib/ratelimit`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/exercises/[exerciseId]/submit/route.ts

Source: [src/app/api/exercises/[exerciseId]/submit/route.ts](../../../src/app/api/exercises/[exerciseId]/submit/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/config`, `@/lib/errors`, `@/lib/exercises/evaluator`, `@/lib/exercises/repository`, `@/lib/ratelimit`, `@/services/profile-customization.service`, `@/services/job-activity.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/explore/hashtags/route.ts

Source: [src/app/api/explore/hashtags/route.ts](../../../src/app/api/explore/hashtags/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `dynamic`, `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/hashtag.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/health/route.ts

Source: [src/app/api/health/route.ts](../../../src/app/api/health/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `HEAD`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/internal/graph-sync/route.ts

Source: [src/app/api/internal/graph-sync/route.ts](../../../src/app/api/internal/graph-sync/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `digest`, `GET`, `runtime`, `maxDuration`.

Declared local dependencies: `@/lib/graph/client`, `@/lib/graph/database`, `@/lib/graph/outbox-worker`, `@/lib/logger`.

External integrations/imports: `node:crypto`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/[id]/activity/route.ts

Source: [src/app/api/jobs/[id]/activity/route.ts](../../../src/app/api/jobs/[id]/activity/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job-activity.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/[id]/applications/route.ts

Source: [src/app/api/jobs/[id]/applications/route.ts](../../../src/app/api/jobs/[id]/applications/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/[id]/apply/route.ts

Source: [src/app/api/jobs/[id]/apply/route.ts](../../../src/app/api/jobs/[id]/apply/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/[id]/route.ts

Source: [src/app/api/jobs/[id]/route.ts](../../../src/app/api/jobs/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`, `@/lib/prisma`, `@/lib/mobile/company-access`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/[id]/stages/[stageId]/route.ts

Source: [src/app/api/jobs/[id]/stages/[stageId]/route.ts](../../../src/app/api/jobs/[id]/stages/[stageId]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job-activity.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/activities/route.ts

Source: [src/app/api/jobs/activities/route.ts](../../../src/app/api/jobs/activities/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job-activity.service`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/jobs/route.ts

Source: [src/app/api/jobs/route.ts](../../../src/app/api/jobs/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/job.service`, `@/lib/mobile/company-access`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/leaderboard/route.ts

Source: [src/app/api/leaderboard/route.ts](../../../src/app/api/leaderboard/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/learning/period-leaderboard`, `@/lib/learning/rewards`, `@/lib/learning/leaderboard`, `@/lib/learning/language-xp`, `@/lib/streak`, `@/lib/leaderboard-identity`.

External integrations/imports: `next/server`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/lessons/[lessonId]/attempt/route.ts

Source: [src/app/api/lessons/[lessonId]/attempt/route.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/ratelimit`, `@/lib/lessons/registry`, `@/lib/learning/assessment`, `@/lib/learning/lesson-progress`, `@/services/profile-customization.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/[id]/react/route.ts

Source: [src/app/api/messages/[id]/react/route.ts](../../../src/app/api/messages/[id]/react/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `ensureMessageReactionTable`, `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/auth`.

External integrations/imports: `next/server`, `crypto`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/[id]/route.ts

Source: [src/app/api/messages/[id]/route.ts](../../../src/app/api/messages/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/errors`, `@/lib/auth`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/access/route.ts

Source: [src/app/api/messages/access/route.ts](../../../src/app/api/messages/access/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/block.service`, `@/services/chat-privacy.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/chats/route.ts

Source: [src/app/api/messages/chats/route.ts](../../../src/app/api/messages/chats/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/auth`, `@/lib/klipy`, `@/lib/connection-errors`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/route.ts

Source: [src/app/api/messages/route.ts](../../../src/app/api/messages/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `ensureMessageReactionTable`, `POST`, `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/services/chat-privacy.service`, `@/lib/api-handler`, `@/lib/auth`, `@/services/notification.service`, `@/lib/ratelimit`, `@/lib/pagination`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/messages/settings/route.ts

Source: [src/app/api/messages/settings/route.ts](../../../src/app/api/messages/settings/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/chat-privacy`, `@/services/chat-privacy.service`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/applications/route.ts

Source: [src/app/api/mobile/applications/route.ts](../../../src/app/api/mobile/applications/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/auth/bootstrap/route.ts

Source: [src/app/api/mobile/auth/bootstrap/route.ts](../../../src/app/api/mobile/auth/bootstrap/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/mobile/auth-bootstrap`, `@/lib/supabase/bearer`.

External integrations/imports: `next/server`.

Contract comments in the source:

> Complete the application profile after a native Supabase sign-in, without web cookies.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/bookmarks/route.ts

Source: [src/app/api/mobile/bookmarks/route.ts](../../../src/app/api/mobile/bookmarks/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/services/post-access.service`, `@/lib/post-poll`, `@/lib/pagination`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/companies/[id]/route.ts

Source: [src/app/api/mobile/companies/[id]/route.ts](../../../src/app/api/mobile/companies/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/mobile/company-access`, `@/lib/prisma`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/devices/route.ts

Source: [src/app/api/mobile/devices/route.ts](../../../src/app/api/mobile/devices/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PUT`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/exercises/[id]/route.ts

Source: [src/app/api/mobile/exercises/[id]/route.ts](../../../src/app/api/mobile/exercises/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/exercises/repository`, `@/lib/errors`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/jobs/[id]/route.ts

Source: [src/app/api/mobile/jobs/[id]/route.ts](../../../src/app/api/mobile/jobs/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PATCH`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/mobile/company-access`, `@/lib/prisma`.

External integrations/imports: `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/learning/route.ts

Source: [src/app/api/mobile/learning/route.ts](../../../src/app/api/mobile/learning/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/lib/learning/repository`, `@/lib/learning/catalog`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/lessons/[id]/route.ts

Source: [src/app/api/mobile/lessons/[id]/route.ts](../../../src/app/api/mobile/lessons/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/learning/catalog`, `@/lib/mobile/lesson`, `@/lib/learning/lesson-progress`, `@/lib/prisma`, `@/lib/errors`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/messages/route.ts

Source: [src/app/api/mobile/messages/route.ts](../../../src/app/api/mobile/messages/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`, `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/services/block.service`, `@/services/chat-privacy.service`, `@/lib/errors`, `@/lib/ratelimit`, `@/services/notification.service`, `@/lib/pagination`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mobile/state/[key]/route.ts

Source: [src/app/api/mobile/state/[key]/route.ts](../../../src/app/api/mobile/state/[key]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/lib/errors`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/mundinho/route.ts

Source: [src/app/api/mundinho/route.ts](../../../src/app/api/mundinho/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `mundinhoError`, `maxDuration`, `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/connection-errors`, `@/lib/logger`, `@/lib/mundinho/repository`, `@/lib/mundinho/arena`, `@/lib/mundinho/i18n.server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/notifications/[id]/route.ts

Source: [src/app/api/notifications/[id]/route.ts](../../../src/app/api/notifications/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/notification.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/notifications/route.ts

Source: [src/app/api/notifications/route.ts](../../../src/app/api/notifications/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/notification.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/notifications/unread-count/handler.ts

Source: [src/app/api/notifications/unread-count/handler.ts](../../../src/app/api/notifications/unread-count/handler.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `handleUnreadCountRequest`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/connection-errors`, `@/lib/logger`, `@/services/notification.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/notifications/unread-count/**tests**/handler.test.ts](../../../src/app/api/notifications/unread-count/__tests__/handler.test.ts). Other integration tests may cover this module.

## src/app/api/notifications/unread-count/route.ts

Source: [src/app/api/notifications/unread-count/route.ts](../../../src/app/api/notifications/unread-count/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `./handler`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/onboarding/route.ts

Source: [src/app/api/onboarding/route.ts](../../../src/app/api/onboarding/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/lib/onboarding`, `@/app/trails/trailCoursePreferences`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/answer/route.ts

Source: [src/app/api/posts/[id]/answer/route.ts](../../../src/app/api/posts/[id]/answer/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/services/mention-notifications`, `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/auth`, `@/lib/validators`, `@/services/xp.service`, `@/services/notification.service`, `@/lib/errors`, `@/lib/reply-media`, `@/lib/post-content`, `@/services/profile-customization.service`, `@/services/post-access.service`, `@/lib/logger`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/bookmark/route.ts

Source: [src/app/api/posts/[id]/bookmark/route.ts](../../../src/app/api/posts/[id]/bookmark/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/auth`, `@/services/post-access.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/pin/route.ts

Source: [src/app/api/posts/[id]/pin/route.ts](../../../src/app/api/posts/[id]/pin/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/lib/api-handler`, `@/lib/auth`, `@/lib/errors`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/poll/route.ts

Source: [src/app/api/posts/[id]/poll/route.ts](../../../src/app/api/posts/[id]/poll/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/lib/api-handler`, `@/lib/auth`, `@/services/post-access.service`, `@/lib/post-poll`, `@/lib/errors`.

External integrations/imports: `next/server`, `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/react/route.ts

Source: [src/app/api/posts/[id]/react/route.ts](../../../src/app/api/posts/[id]/react/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/reaction.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/report/route.ts

Source: [src/app/api/posts/[id]/report/route.ts](../../../src/app/api/posts/[id]/report/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/prisma`, `@/services/post-access.service`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/route.ts

Source: [src/app/api/posts/[id]/route.ts](../../../src/app/api/posts/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PATCH`, `DELETE`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/auth`, `@/lib/editor/extract-metadata`, `@/lib/quiz-public`, `@/lib/answer-threads`, `@/services/post-access.service`, `@/lib/post-poll`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/[id]/vote/route.ts

Source: [src/app/api/posts/[id]/vote/route.ts](../../../src/app/api/posts/[id]/vote/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/auth`, `@/services/notification.service`, `@/lib/errors`, `@/services/profile-customization.service`, `@/services/post-access.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/media/[id]/route.ts

Source: [src/app/api/posts/media/[id]/route.ts](../../../src/app/api/posts/media/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `runtime`.

Declared local dependencies: `@/lib/auth`, `@/lib/prisma`, `@/lib/supabase/admin`, `@/services/post-access.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/media/route.ts

Source: [src/app/api/posts/media/route.ts](../../../src/app/api/posts/media/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `runtime`, `POST`.

Declared local dependencies: `@/lib/auth`, `@/lib/api-handler`, `@/lib/ratelimit`, `@/lib/supabase/admin`, `@/lib/prisma`, `@/lib/errors`.

External integrations/imports: `next/server`, `sharp`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/posts/route.ts

Source: [src/app/api/posts/route.ts](../../../src/app/api/posts/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/services/post.service`, `@/lib/validators`, `@/lib/ratelimit`, `@/lib/auth`, `@/lib/onboarding`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/presence/route.ts

Source: [src/app/api/presence/route.ts](../../../src/app/api/presence/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `dynamic`, `GET`, `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth-session`, `@/lib/errors`, `@/lib/platform-presence`, `@/lib/ratelimit`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/[username]/activity/route.ts

Source: [src/app/api/profile/[username]/activity/route.ts](../../../src/app/api/profile/[username]/activity/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/services/profile-activity.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/[username]/media/route.ts

Source: [src/app/api/profile/[username]/media/route.ts](../../../src/app/api/profile/[username]/media/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/lib/errors`, `@/services/post-access.service`.

External integrations/imports: `zod`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/[username]/replies/route.ts

Source: [src/app/api/profile/[username]/replies/route.ts](../../../src/app/api/profile/[username]/replies/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`, `@/services/post-access.service`, `@/lib/post-poll`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/[username]/route.ts

Source: [src/app/api/profile/[username]/route.ts](../../../src/app/api/profile/[username]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/services/profile-activity.service`, `@/lib/auth-session`, `@/lib/learning/language-xp`, `@/lib/streak`, `@/services/profile-customization.service`, `@/services/post-access.service`, `@/lib/post-poll`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/achievements/route.ts

Source: [src/app/api/profile/achievements/route.ts](../../../src/app/api/profile/achievements/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/profile-customization.service`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/customization/route.ts

Source: [src/app/api/profile/customization/route.ts](../../../src/app/api/profile/customization/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/ratelimit`, `@/services/profile-customization.service`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/music/resolve/route.ts

Source: [src/app/api/profile/music/resolve/route.ts](../../../src/app/api/profile/music/resolve/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/ratelimit`, `@/lib/profile-music`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/music/search/route.ts

Source: [src/app/api/profile/music/search/route.ts](../../../src/app/api/profile/music/search/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/ratelimit`, `@/lib/profile-music`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/tags/route.ts

Source: [src/app/api/profile/tags/route.ts](../../../src/app/api/profile/tags/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/prisma`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/profile/update/route.ts

Source: [src/app/api/profile/update/route.ts](../../../src/app/api/profile/update/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/services/mention-notifications`, `@/lib/prisma`, `@/lib/auth`, `@/lib/profile-upload`, `@/lib/klipy`, `@/lib/profile-version`, `@/lib/username`, `@/lib/errors`.

External integrations/imports: `next/server`, `@prisma/client`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/quiz/[id]/attempt/route.ts

Source: [src/app/api/quiz/[id]/attempt/route.ts](../../../src/app/api/quiz/[id]/attempt/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/validators`, `@/services/quiz.service`, `@/lib/prisma`, `@/services/profile-customization.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/quiz/[id]/route.ts

Source: [src/app/api/quiz/[id]/route.ts](../../../src/app/api/quiz/[id]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/post-access.service`, `@/lib/auth-session`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/quiz/daily/route.ts

Source: [src/app/api/quiz/daily/route.ts](../../../src/app/api/quiz/daily/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/services/block.service`, `@/lib/cache`, `@/lib/config`, `@/services/daily-quiz.service`, `@/services/post-access.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/quiz/reset-level/route.ts

Source: [src/app/api/quiz/reset-level/route.ts](../../../src/app/api/quiz/reset-level/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/quiz/weekly-activity/route.ts

Source: [src/app/api/quiz/weekly-activity/route.ts](../../../src/app/api/quiz/weekly-activity/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/run/route.ts

Source: [src/app/api/run/route.ts](../../../src/app/api/run/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/code-execution/server`, `@/lib/config`, `@/lib/ratelimit`, `@/lib/auth`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/search/route.ts

Source: [src/app/api/search/route.ts](../../../src/app/api/search/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/search.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/callback/route.ts

Source: [src/app/api/spotify/callback/route.ts](../../../src/app/api/spotify/callback/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `finish`, `GET`.

Declared local dependencies: `@/lib/auth`, `@/lib/logger`, `@/lib/spotify-connect`.

External integrations/imports: `next/server`, `next/headers`.

Contract comments in the source:

> Spotify redirects here after the user approves or denies access.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/connect/route.ts

Source: [src/app/api/spotify/connect/route.ts](../../../src/app/api/spotify/connect/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/auth`, `@/lib/ratelimit`, `@/lib/spotify-connect`.

External integrations/imports: `next/server`.

Contract comments in the source:

> Starts the per-user Spotify OAuth flow from the settings page.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/disconnect/route.ts

Source: [src/app/api/spotify/disconnect/route.ts](../../../src/app/api/spotify/disconnect/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/lib/spotify-connect`.

External integrations/imports: `next/headers`.

Contract comments in the source:

> Forgets this browser's Spotify tokens. Works even after sign-out.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/preview/[trackId]/route.ts

Source: [src/app/api/spotify/preview/[trackId]/route.ts](../../../src/app/api/spotify/preview/[trackId]/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/ratelimit`, `@/lib/spotify-preview`.

External integrations/imports: `zod`.

Contract comments in the source:

> Preview MP3 for the in-app player when the listener has no Premium account.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/session/route.ts

Source: [src/app/api/spotify/session/route.ts](../../../src/app/api/spotify/session/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/spotify-connect`.

External integrations/imports: `next/headers`.

Contract comments in the source:

> Connection status for settings and the player. Never returns tokens.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/spotify/token/route.ts

Source: [src/app/api/spotify/token/route.ts](../../../src/app/api/spotify/token/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/errors`, `@/lib/ratelimit`, `@/lib/spotify-connect`.

External integrations/imports: `next/headers`.

Contract comments in the source:

> Short-lived access token for the Web Playback SDK running in this browser.
> The refresh token and client secret stay on the server.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/trails/checkpoint/route.ts

Source: [src/app/api/trails/checkpoint/route.ts](../../../src/app/api/trails/checkpoint/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/prisma`, `@/lib/errors`, `@/lib/trailsData`, `@/lib/learning/lesson-progress`, `@/lib/lessons/types`.

External integrations/imports: `@prisma/client`, `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/trails/chest/route.ts

Source: [src/app/api/trails/chest/route.ts](../../../src/app/api/trails/chest/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/errors`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/trails/course-preferences/route.ts

Source: [src/app/api/trails/course-preferences/route.ts](../../../src/app/api/trails/course-preferences/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`, `@/app/trails/trailCoursePreferences`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/trails/jump/route.ts

Source: [src/app/api/trails/jump/route.ts](../../../src/app/api/trails/jump/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/errors`, `@/lib/prisma`, `@/lib/trails/jump`.

External integrations/imports: `next/server`, `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/trails/stars/route.ts

Source: [src/app/api/trails/stars/route.ts](../../../src/app/api/trails/stars/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/errors`, `@/lib/prisma`, `@/lib/lessons/registry`, `@/lib/learning/lesson-progress`, `@/lib/lessons/game`.

External integrations/imports: `next/server`, `zod`.

Contract comments in the source:

> Records the best star rating of a finished trail lesson. Stars are cosmetic
> (no XP); they only go up and only for lessons whose steps are all completed.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/upload/route.ts

Source: [src/app/api/upload/route.ts](../../../src/app/api/upload/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`.

Declared local dependencies: `@/lib/auth`, `@/lib/supabase/server`.

External integrations/imports: `next/server`, `sharp`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/[id]/block/route.ts

Source: [src/app/api/users/[id]/block/route.ts](../../../src/app/api/users/[id]/block/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`, `DELETE`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/lib/ratelimit`, `@/services/block.service`.

External integrations/imports: `zod`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/[id]/follow/route.ts

Source: [src/app/api/users/[id]/follow/route.ts](../../../src/app/api/users/[id]/follow/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `POST`, `PUT`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/follow.service`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/[id]/followers/route.ts

Source: [src/app/api/users/[id]/followers/route.ts](../../../src/app/api/users/[id]/followers/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/[id]/following/route.ts

Source: [src/app/api/users/[id]/following/route.ts](../../../src/app/api/users/[id]/following/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/api-handler`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/blocked/route.ts

Source: [src/app/api/users/blocked/route.ts](../../../src/app/api/users/blocked/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/auth`, `@/services/block.service`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/me/route.ts

Source: [src/app/api/users/me/route.ts](../../../src/app/api/users/me/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/errors`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/search/route.ts

Source: [src/app/api/users/search/route.ts](../../../src/app/api/users/search/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `GET`.

Declared local dependencies: `@/lib/prisma`, `@/services/block.service`, `@/lib/auth`.

External integrations/imports: `@prisma/client`, `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/api/users/suggestions/route.ts

Source: [src/app/api/users/suggestions/route.ts](../../../src/app/api/users/suggestions/route.ts)

HTTP adapter: methods, validation and the call to the domain; check the authorization in the body.

Symbols found: `dynamic`, `GET`.

Declared local dependencies: `@/lib/api-handler`, `@/lib/config`, `@/services/follow-recommendation.service`, `@/lib/follow-recommendations`, `@/lib/errors`, `@/lib/logger`.

External integrations/imports: `next/server`.

Tests associated by name: [src/app/api/answers/[id]/accept/route.test.ts](../../../src/app/api/answers/[id]/accept/route.test.ts), [src/app/api/answers/[id]/bookmark/route.test.ts](../../../src/app/api/answers/[id]/bookmark/route.test.ts), [src/app/api/answers/[id]/route.test.ts](../../../src/app/api/answers/[id]/route.test.ts), [src/app/api/auth/accounts/route.test.ts](../../../src/app/api/auth/accounts/route.test.ts), [src/app/api/auth/callback/route.test.ts](../../../src/app/api/auth/callback/route.test.ts), [src/app/api/auth/reset-password/route.test.ts](../../../src/app/api/auth/reset-password/route.test.ts), [src/app/api/avatar/route.test.ts](../../../src/app/api/avatar/route.test.ts), [src/app/api/certificates/[id]/pdf/route.test.ts](../../../src/app/api/certificates/[id]/pdf/route.test.ts), [src/app/api/certificates/route.test.ts](../../../src/app/api/certificates/route.test.ts), [src/app/api/companies/[id]/**tests**/route.test.ts](../../../src/app/api/companies/[id]/__tests__/route.test.ts), [src/app/api/cron/security-audit/route.test.ts](../../../src/app/api/cron/security-audit/route.test.ts), [src/app/api/evaluations/route.test.ts](../../../src/app/api/evaluations/route.test.ts), [src/app/api/internal/graph-sync/route.test.ts](../../../src/app/api/internal/graph-sync/route.test.ts), [src/app/api/jobs/[id]/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/__tests__/route.test.ts), [src/app/api/jobs/[id]/applications/**tests**/route.test.ts](../../../src/app/api/jobs/[id]/applications/__tests__/route.test.ts), [src/app/api/leaderboard/route.test.ts](../../../src/app/api/leaderboard/route.test.ts), [src/app/api/lessons/[lessonId]/attempt/route.test.ts](../../../src/app/api/lessons/[lessonId]/attempt/route.test.ts), [src/app/api/messages/chats/**tests**/route.test.ts](../../../src/app/api/messages/chats/__tests__/route.test.ts), [src/app/api/mobile/auth/bootstrap/route.test.ts](../../../src/app/api/mobile/auth/bootstrap/route.test.ts), [src/app/api/mobile/messages/**tests**/route.test.ts](../../../src/app/api/mobile/messages/__tests__/route.test.ts), [src/app/api/mobile/state/[key]/**tests**/route.test.ts](../../../src/app/api/mobile/state/[key]/__tests__/route.test.ts), [src/app/api/mundinho/route.test.ts](../../../src/app/api/mundinho/route.test.ts), [src/app/api/notifications/route.test.ts](../../../src/app/api/notifications/route.test.ts), [src/app/api/onboarding/route.test.ts](../../../src/app/api/onboarding/route.test.ts), [src/app/api/posts/[id]/answer/route.test.ts](../../../src/app/api/posts/[id]/answer/route.test.ts), [src/app/api/posts/[id]/bookmark/route.test.ts](../../../src/app/api/posts/[id]/bookmark/route.test.ts), [src/app/api/posts/[id]/pin/route.test.ts](../../../src/app/api/posts/[id]/pin/route.test.ts), [src/app/api/posts/[id]/poll/route.test.ts](../../../src/app/api/posts/[id]/poll/route.test.ts), [src/app/api/posts/[id]/report/route.test.ts](../../../src/app/api/posts/[id]/report/route.test.ts), [src/app/api/posts/media/[id]/route.test.ts](../../../src/app/api/posts/media/[id]/route.test.ts), [src/app/api/presence/route.test.ts](../../../src/app/api/presence/route.test.ts), [src/app/api/profile/[username]/media/route.test.ts](../../../src/app/api/profile/[username]/media/route.test.ts), [src/app/api/profile/[username]/replies/route.test.ts](../../../src/app/api/profile/[username]/replies/route.test.ts), [src/app/api/profile/customization/route.test.ts](../../../src/app/api/profile/customization/route.test.ts), [src/app/api/profile/music/search/route.test.ts](../../../src/app/api/profile/music/search/route.test.ts), [src/app/api/profile/update/route.test.ts](../../../src/app/api/profile/update/route.test.ts), [src/app/api/quiz/daily/route.test.ts](../../../src/app/api/quiz/daily/route.test.ts), [src/app/api/run/**tests**/route.test.ts](../../../src/app/api/run/__tests__/route.test.ts), [src/app/api/users/suggestions/route.test.ts](../../../src/app/api/users/suggestions/route.test.ts). Other integration tests may cover this module.

## src/app/avatar/AvatarCustomizer.tsx

Source: [src/app/avatar/AvatarCustomizer.tsx](../../../src/app/avatar/AvatarCustomizer.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `AvatarCustomizer`.

Declared local dependencies: `@/components/Sidebar`, `@/components/CharacterAvatar`, `@/lib/avatar`, `@/lib/client/current-user`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

## src/app/avatar/page.tsx

Source: [src/app/avatar/page.tsx](../../../src/app/avatar/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `AvatarPage`, `revalidate`.

Declared local dependencies: `@/lib/auth`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/bookmarks/BookmarksContent.module.css

Source: [src/app/bookmarks/BookmarksContent.module.css](../../../src/app/bookmarks/BookmarksContent.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/bookmarks/BookmarksContent.tsx

Source: [src/app/bookmarks/BookmarksContent.tsx](../../../src/app/bookmarks/BookmarksContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hasCode`, `hasMedia`, `replyHasCode`, `replyHasMedia`, `BookmarksContent`, `SavedReply`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/components/PostCard`, `@/components/ProfileReplyThread`, `@/lib/reply-media`, `@/lib/client/post-bookmarks`, `@/hooks/useReducedMotion`, `@/i18n/useLocalizedText`, `./BookmarksContent.module.css`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> A saved reply, shaped like the profile's reply items.

Tests associated by name: [src/app/bookmarks/BookmarksContent.test.tsx](../../../src/app/bookmarks/BookmarksContent.test.tsx). Other integration tests may cover this module.

## src/app/bookmarks/page.tsx

Source: [src/app/bookmarks/page.tsx](../../../src/app/bookmarks/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `BookmarksPage`, `revalidate`.

Declared local dependencies: `@/lib/prisma`, `@/services/post-access.service`, `@/services/block.service`, `@/lib/post-poll`, `@/lib/auth`, `./BookmarksContent`, `@/lib/quiz-public`, `@/lib/post-content`, `@/lib/profile-music`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/certificates/[id]/certificate.module.css

Source: [src/app/certificates/[id]/certificate.module.css](../../../src/app/certificates/[id]/certificate.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/certificates/[id]/page.tsx

Source: [src/app/certificates/[id]/page.tsx](../../../src/app/certificates/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `CertificatePage`, `dynamic`.

Declared local dependencies: `@/components/credentials/CertificateView`, `@/lib/credentials/repository`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/certificates/error.tsx

Source: [src/app/certificates/error.tsx](../../../src/app/certificates/error.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CertificatesError`.

External integrations/imports: `next/link`.

## src/app/certificates/loading.tsx

Source: [src/app/certificates/loading.tsx](../../../src/app/certificates/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CertificatesLoading`.

## src/app/certificates/page.tsx

Source: [src/app/certificates/page.tsx](../../../src/app/certificates/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `CertificatesPage`, `dynamic`.

Declared local dependencies: `@/lib/auth`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/check-email/layout.tsx

Source: [src/app/check-email/layout.tsx](../../../src/app/check-email/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/check-email/page.tsx

Source: [src/app/check-email/page.tsx](../../../src/app/check-email/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `CheckEmailPage`.

Declared local dependencies: `@/components/auth/AuthEmailFlow`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/duels/CreateDuel.tsx

Source: [src/app/duels/CreateDuel.tsx](../../../src/app/duels/CreateDuel.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CreateDuel`.

Declared local dependencies: `@/components/Pills`, `@/i18n/useLocalizedText`, `@/lib/duel-problems`, `./labels`, `./DuelsContent.module.css`.

External integrations/imports: `react`, `next/navigation`, `framer-motion`, `@prisma/client`.

Contract comments in the source:

> Builds a challenge with tests and publishes it for the community.

## src/app/duels/DuelsContent.module.css

Source: [src/app/duels/DuelsContent.module.css](../../../src/app/duels/DuelsContent.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/duels/DuelsContent.tsx

Source: [src/app/duels/DuelsContent.tsx](../../../src/app/duels/DuelsContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `formatInvitationTime`, `pickPlayer`, `DuelsContent`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/BotSheet`, `@/components/Pills`, `@/components/Sidebar`, `@/components/duels/VersusStage`, `@/components/home/Bot`, `@/i18n/useLocalizedText`, `@/lib/duel-problems`, `@/lib/duels/listing`, `./CreateDuel`, `./labels`, `./DuelsContent.module.css`.

External integrations/imports: `react`, `next/image`, `next/link`, `next/navigation`, `framer-motion`, `@prisma/client`, `lucide-react`.

Contract comments in the source:

> Closed without an answer: still valid, but not shown again on this visit.

Tests associated by name: [src/app/duels/DuelsContent.test.tsx](../../../src/app/duels/DuelsContent.test.tsx). Other integration tests may cover this module.

## src/app/duels/[id]/DuelDetailContent.module.css

Source: [src/app/duels/[id]/DuelDetailContent.module.css](../../../src/app/duels/[id]/DuelDetailContent.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/duels/[id]/DuelDetailContent.tsx

Source: [src/app/duels/[id]/DuelDetailContent.tsx](../../../src/app/duels/[id]/DuelDetailContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `secondsUntil`, `formatTime`, `statusTone`, `Statement`, `DuelDetailContent`, `Metric`.

Declared local dependencies: `@/components/BotSheet`, `@/components/Pills`, `@/components/Sidebar`, `@/components/CodeEditor`, `@/components/duels/VersusStage`, `@/components/home/Bot`, `@/lib/duel-problems`, `@/lib/duels/constants`, `@/components/duels/DuelJudgingRules`, `@/lib/duels/result-presentation`, `@/i18n/useLocalizedText`, `../labels`, `./DuelDetailContent.module.css`.

External integrations/imports: `next/link`, `react`, `next/navigation`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Problem statements mark code with backticks.

Tests associated by name: [src/app/duels/[id]/DuelDetailContent.test.tsx](../../../src/app/duels/[id]/DuelDetailContent.test.tsx). Other integration tests may cover this module.

## src/app/duels/[id]/page.tsx

Source: [src/app/duels/[id]/page.tsx](../../../src/app/duels/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `DuelDetailPage`, `revalidate`.

Declared local dependencies: `@/lib/auth`, `@/lib/prisma`, `@/lib/duels/resolution`, `./DuelDetailContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/duels/labels.ts

Source: [src/app/duels/labels.ts](../../../src/app/duels/labels.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `difficultyLabel`, `DUEL_LANGUAGES`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Languages the duel judge can run.

> Difficulties are stored in Portuguese.

## src/app/duels/page.tsx

Source: [src/app/duels/page.tsx](../../../src/app/duels/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `DuelsPage`, `revalidate`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `./DuelsContent`, `@/lib/duels/lifecycle`, `@/lib/duels/listing`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/error.tsx

Source: [src/app/error.tsx](../../../src/app/error.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isConnectionError`, `isSessionError`, `Error`.

External integrations/imports: `react`, `next/link`.

## src/app/evaluations/EvaluationsContent.tsx

Source: [src/app/evaluations/EvaluationsContent.tsx](../../../src/app/evaluations/EvaluationsContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EvaluationsContent`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/components/evaluators/EvaluatorGuide`, `@/components/evaluators/EvaluatorPages.module.css`, `@/lib/duel-problems`, `@/lib/evaluators/policy`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/evaluations/**tests**/EvaluationsContent.test.tsx](../../../src/app/evaluations/__tests__/EvaluationsContent.test.tsx). Other integration tests may cover this module.

## src/app/evaluations/page.tsx

Source: [src/app/evaluations/page.tsx](../../../src/app/evaluations/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `EvaluationsPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./EvaluationsContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/evaluators/apply/EvaluatorApplyContent.tsx

Source: [src/app/evaluators/apply/EvaluatorApplyContent.tsx](../../../src/app/evaluators/apply/EvaluatorApplyContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EvaluatorApplyContent`, `loadEligibility`, `handleApply`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/components/evaluators/EvaluatorGuide`, `@/lib/evaluators/policy`, `@/components/evaluators/EvaluatorPages.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/evaluators/apply/EvaluatorApplyContent.test.tsx](../../../src/app/evaluators/apply/EvaluatorApplyContent.test.tsx). Other integration tests may cover this module.

## src/app/evaluators/apply/page.tsx

Source: [src/app/evaluators/apply/page.tsx](../../../src/app/evaluators/apply/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `EvaluatorApplyPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./EvaluatorApplyContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/events/EventsContent.tsx

Source: [src/app/events/EventsContent.tsx](../../../src/app/events/EventsContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getEventTypeLabel`, `filterEvents`, `EventFiltersPanel`, `EventsContent`, `loadEvents`, `EventType`, `EventItem`, `EventFilters`.

Declared local dependencies: `@/components/PlatformPageShell`, `./events.module.css`, `@/lib/event-display`, `@/i18n/useLocalizedText`, `@/components/events/CreateEventModal`, `@/components/events/EventDetailsModal`.

External integrations/imports: `react`, `next/image`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/events/EventsContent.test.tsx](../../../src/app/events/EventsContent.test.tsx). Other integration tests may cover this module.

## src/app/events/events.module.css

Source: [src/app/events/events.module.css](../../../src/app/events/events.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/events/page.tsx

Source: [src/app/events/page.tsx](../../../src/app/events/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `EventsPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./EventsContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/explore/ExploreContent.module.css

Source: [src/app/explore/ExploreContent.module.css](../../../src/app/explore/ExploreContent.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/explore/ExploreContent.tsx

Source: [src/app/explore/ExploreContent.tsx](../../../src/app/explore/ExploreContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ExploreContent`, `EmptyMessage`, `usePagedSearch`, `PostResults`, `PeopleResults`, `RetryRow`, `PopularHashtags`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/components/ExploreSearchField`, `@/components/PostCard`, `@/components/motion/PostSkeleton`, `@/components/motion/FollowButton`, `@/components/AuthorAvatar`, `@/components/profile/ProfileIdentity`, `@/components/WhoToFollow`, `@/i18n/useLocalizedText`, `@/lib/follow-recommendations`, `@/lib/cn`, `@/lib/explore-search`, `./ExploreContent.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Contract comments in the source:

> Loads cursor pages from an endpoint and appends the next one when the sentinel scrolls in.

## src/app/explore/page.tsx

Source: [src/app/explore/page.tsx](../../../src/app/explore/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ExplorePage`, `revalidate`.

Declared local dependencies: `@/lib/auth`, `@/lib/explore-search`, `./ExploreContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/feed/FeedContent.tsx

Source: [src/app/feed/FeedContent.tsx](../../../src/app/feed/FeedContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getLevelFromXp`, `hasStartedTrail`, `isAbortedRequest`, `fetchWithSingleRetry`, `RailSectionHeading`, `feedFirstPageUrl`, `getInitialCursor`, `FeedContent`.

Declared local dependencies: `@/components/Sidebar`, `@/components/PostCard`, `@/components/LanguageTag`, `@/components/Footer`, `@/components/AchievementShowcase`, `@/components/AuthorAvatar`, `@/components/MarkdownRenderer`, `@/components/motion/PostSkeleton`, `@/components/motion/NewPostsPill`, `@/components/motion/XPProgressBar`, `@/app/feed/FeedEngagementCard`, `@/app/feed/FeedControls`, `@/app/feed/FeedContinueStudying`, `@/components/MobilePullToRefresh`, `@/components/FeedRankingSwitcher`, `@/components/motion/EmptyState`, `@/components/motion/LevelUpOverlay`, `@/components/FeedRightSidebar`, `@/components/FeedEntryBoundary`, `@/lib/motion`, `@/components/composer/PostComposerDialog`, `@/lib/cn`, `@/lib/client/current-user`, `@/hooks/useInfiniteScroll`, `@/hooks/useSoundEffects`, `@/i18n/useLocalizedText`, `@/lib/onboarding`, `@/lib/feed-preferences`, `@/lib/client/page-cache`.

External integrations/imports: `react`, `next/link`, `next/image`, `next/dynamic`, `next/navigation`, `framer-motion`, `@prisma/client`, `lucide-react`.

Contract comments in the source:

> One canonical first-page URL per feed filter, shared by fetching, caching and prefetching.

## src/app/feed/FeedContinueStudying.tsx

Source: [src/app/feed/FeedContinueStudying.tsx](../../../src/app/feed/FeedContinueStudying.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FeedContinueStudying`.

Declared local dependencies: `@/components/LanguageTag`, `@/lib/learning/rewards`, `@/lib/learning/continue-studying`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`, `lucide-react`.

Contract comments in the source:

> Inline study shortcut for screens without the right rail (phones and tablets),
> so the feed always has a one-tap route back into the learner's course.

Tests associated by name: [src/app/feed/**tests**/FeedContinueStudying.test.tsx](../../../src/app/feed/__tests__/FeedContinueStudying.test.tsx). Other integration tests may cover this module.

## src/app/feed/FeedControls.tsx

Source: [src/app/feed/FeedControls.tsx](../../../src/app/feed/FeedControls.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FeedControls`.

Declared local dependencies: `@/components/FeedPreferencesEditor`, `@/components/FeedRankingSwitcher`, `@/lib/cn`, `@/i18n/useLocalizedText`, `@/lib/feed-preferences`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/app/feed/**tests**/FeedControls.test.tsx](../../../src/app/feed/__tests__/FeedControls.test.tsx). Other integration tests may cover this module.

## src/app/feed/FeedEngagementCard.tsx

Source: [src/app/feed/FeedEngagementCard.tsx](../../../src/app/feed/FeedEngagementCard.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FeedEngagementCard`.

Declared local dependencies: `@/components/StreakSummary`, `@/i18n/useLocalizedText`, `@/lib/streak`, `@/components/RailCard.module.css`.

Tests associated by name: [src/app/feed/**tests**/FeedEngagementCard.test.tsx](../../../src/app/feed/__tests__/FeedEngagementCard.test.tsx). Other integration tests may cover this module.

## src/app/feed/error.tsx

Source: [src/app/feed/error.tsx](../../../src/app/feed/error.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FeedError`.

Declared local dependencies: `@/app/error`, `@/components/FeedEntryBoundary`.

## src/app/feed/layout.tsx

Source: [src/app/feed/layout.tsx](../../../src/app/feed/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: `FeedLayout`.

Declared local dependencies: `@/components/FeedEntryBoundary`, `@/lib/site-entry`.

External integrations/imports: `next/headers`.

## src/app/feed/loading.tsx

Source: [src/app/feed/loading.tsx](../../../src/app/feed/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FeedLoading`.

Declared local dependencies: `@/components/FeedRankingSwitcher`, `@/components/motion/PostSkeleton`, `@/components/Sidebar`, `@/lib/cn`.

Contract comments in the source:

> The feed's own frame with placeholder posts, so returning never covers the screen.

## src/app/feed/page.tsx

Source: [src/app/feed/page.tsx](../../../src/app/feed/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `FeedPage`, `revalidate`.

Declared local dependencies: `@/lib/auth`, `@/lib/prisma`, `@/services/post.service`, `./FeedContent`, `@/lib/onboarding`, `@/lib/explore-search`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/forgot-password/layout.tsx

Source: [src/app/forgot-password/layout.tsx](../../../src/app/forgot-password/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/forgot-password/page.tsx

Source: [src/app/forgot-password/page.tsx](../../../src/app/forgot-password/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ForgotPasswordPage`.

Declared local dependencies: `@/components/auth/AuthEmailFlow`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/globals.css

Source: [src/app/globals.css](../../../src/app/globals.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`.

## src/app/guidelines/layout.tsx

Source: [src/app/guidelines/layout.tsx](../../../src/app/guidelines/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/guidelines/page.tsx

Source: [src/app/guidelines/page.tsx](../../../src/app/guidelines/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `GuidelinesPage`, `metadata`, `dynamic`.

Declared local dependencies: `@/components/community/CommunityPage`, `@/lib/auth-session`.

External integrations/imports: `next`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/jobs/JobsContent.tsx

Source: [src/app/jobs/JobsContent.tsx](../../../src/app/jobs/JobsContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `normalizeSearchValue`, `filterJobs`, `getFilterCount`, `formatJobAge`, `formatSalary`, `getCompanyInitials`, `getOptionLabel`, `FilterTextField`, `CheckboxGroup`, `JobCard`, `LoadingJobs`, `JobsContent`, `loadJobs`, `JobLevel`, `JobModality`, `JobContract`, `JobItem`, `JobFilters`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/i18n/useLocalizedText`, `./jobs.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/jobs/JobsContent.test.tsx](../../../src/app/jobs/JobsContent.test.tsx). Other integration tests may cover this module.

## src/app/jobs/[id]/JobDetailContent.tsx

Source: [src/app/jobs/[id]/JobDetailContent.tsx](../../../src/app/jobs/[id]/JobDetailContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `salaryLabel`, `JobDetailContent`.

Declared local dependencies: `@/components/PlatformPageShell`, `../jobs.module.css`, `@/lib/job-availability`, `@/components/jobs/JobStageActivity`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/jobs/[id]/JobDetailContent.test.tsx](../../../src/app/jobs/[id]/JobDetailContent.test.tsx). Other integration tests may cover this module.

## src/app/jobs/[id]/page.tsx

Source: [src/app/jobs/[id]/page.tsx](../../../src/app/jobs/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `JobDetailPage`.

Declared local dependencies: `@/lib/auth`, `@/services/job.service`, `./JobDetailContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/jobs/jobs.module.css

Source: [src/app/jobs/jobs.module.css](../../../src/app/jobs/jobs.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/jobs/page.tsx

Source: [src/app/jobs/page.tsx](../../../src/app/jobs/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `JobsPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./JobsContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/knowledge/page.tsx

Source: [src/app/knowledge/page.tsx](../../../src/app/knowledge/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `KnowledgePage`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/landing.css

Source: [src/app/landing.css](../../../src/app/landing.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/landing/page.tsx

Source: [src/app/landing/page.tsx](../../../src/app/landing/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LandingPage`, `dynamic`.

Declared local dependencies: `@/lib/auth-session`, `@/components/HomeClient`, `@/components/home/font`, `@/lib/site-entry`.

External integrations/imports: `next/headers`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/layout.tsx

Source: [src/app/layout.tsx](../../../src/app/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: `RootLayout`, `metadata`.

Declared local dependencies: `./globals.css`, `./landing.css`, `@/components/ConnectionBanner`, `@/components/PlatformPresence`, `@/components/profile/AchievementNotifications`, `@/contexts/LanguageContext`, `@/contexts/MusicPlayerContext`, `@/components/music/FloatingMiniPlayer`, `@/components/ThemeSync`, `@/lib/theme`, `@/lib/image-reveal`.

External integrations/imports: `next`, `next/font/google`.

## src/app/leaderboard/LeaderboardClient.tsx

Source: [src/app/leaderboard/LeaderboardClient.tsx](../../../src/app/leaderboard/LeaderboardClient.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LeaderboardClient`, `LeaderboardRow`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/app/trails/TrailCourseSelector`, `@/components/FeedRightSidebar`, `@/components/Sidebar`, `./MobileRankingBoard`.

Tests associated by name: [src/app/leaderboard/LeaderboardClient.test.tsx](../../../src/app/leaderboard/LeaderboardClient.test.tsx). Other integration tests may cover this module.

## src/app/leaderboard/MobileRankingBoard.module.css

Source: [src/app/leaderboard/MobileRankingBoard.module.css](../../../src/app/leaderboard/MobileRankingBoard.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/leaderboard/MobileRankingBoard.tsx

Source: [src/app/leaderboard/MobileRankingBoard.tsx](../../../src/app/leaderboard/MobileRankingBoard.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RankingPlayer`, `PodiumBlock`, `RankingHeading`, `RankingFilters`, `RankingResults`, `MobileRankingBoard`, `load`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/FeedRankingSwitcher`, `@/components/home/Bot`, `@/components/profile/ProfileIdentity`, `@/lib/profile-style`, `@/i18n/useLocalizedText`, `@/app/trails/TrailLanguageLogo`, `@/lib/learning/xp-periods`, `./LeaderboardClient`, `./MobileRankingBoard.module.css`.

External integrations/imports: `react`, `next/link`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> `null` counts every XP since the account was created.

> One ranking entry: stands on a podium block when `featured`, otherwise a list row.

> The title with the robot sitting on the podium card below it.

> When and which language: everything that changes the list, in one line.

> Podium and list. Rows slide to their new place when the order changes.

> Whoever is looking: their place is highlighted.

Tests associated by name: [src/app/leaderboard/MobileRankingBoard.test.tsx](../../../src/app/leaderboard/MobileRankingBoard.test.tsx). Other integration tests may cover this module.

## src/app/leaderboard/page.tsx

Source: [src/app/leaderboard/page.tsx](../../../src/app/leaderboard/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LeaderboardPage`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/lesson/[lessonId]/ExerciseWorkspace.module.css

Source: [src/app/lesson/[lessonId]/ExerciseWorkspace.module.css](../../../src/app/lesson/[lessonId]/ExerciseWorkspace.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/lesson/[lessonId]/ExerciseWorkspace.tsx

Source: [src/app/lesson/[lessonId]/ExerciseWorkspace.tsx](../../../src/app/lesson/[lessonId]/ExerciseWorkspace.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `displayValue`, `TestResultRow`, `ExerciseWorkspace`.

Declared local dependencies: `@/components/lesson/AssistanceControls`, `@/hooks/useSoundEffects`, `@/components/CodeEditor`, `@/lib/cn`, `@/lib/exercises/types`, `./ExerciseWorkspace.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`, `react`, `lucide-react`.

Tests associated by name: [src/app/lesson/[lessonId]/**tests**/ExerciseWorkspace.test.tsx](../../../src/app/lesson/[lessonId]/__tests__/ExerciseWorkspace.test.tsx). Other integration tests may cover this module.

## src/app/lesson/[lessonId]/LessonClient.module.css

Source: [src/app/lesson/[lessonId]/LessonClient.module.css](../../../src/app/lesson/[lessonId]/LessonClient.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/lesson/[lessonId]/LessonClient.tsx

Source: [src/app/lesson/[lessonId]/LessonClient.tsx](../../../src/app/lesson/[lessonId]/LessonClient.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LessonClient`, `sendAnswer`.

Declared local dependencies: `@/hooks/useSoundEffects`, `./LessonSessionHeader`, `@/lib/lessons/types`, `@/components/lesson/LessonFooter`, `@/components/lesson/LessonSummary`, `@/components/lesson/ExitConfirmModal`, `@/components/lesson/LessonGameOver`, `@/components/lesson/lesson-stage`, `@/lib/lessons/game`, `@/components/lesson/renderers/ConceptStep`, `@/components/lesson/renderers/MultipleChoiceStep`, `@/components/lesson/renderers/MatchingPairsStep`, `@/components/lesson/renderers/OrderingStep`, `@/components/lesson/renderers/CodeCompletionStep`, `@/components/lesson/renderers/CodeEditorStep`, `@/components/lesson/renderers/DebugStep`, `@/components/lesson/renderers/OutputPredictionStep`, `@/components/lesson/renderers/TerminalStep`, `@/components/lesson/renderers/CodeBlockBuilderStep`, `@/app/trails/trailMascotProgress`, `./LessonClient.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/navigation`.

Tests associated by name: [src/app/lesson/[lessonId]/**tests**/LessonClient.test.tsx](../../../src/app/lesson/[lessonId]/__tests__/LessonClient.test.tsx). Other integration tests may cover this module.

## src/app/lesson/[lessonId]/LessonLockedNotice.tsx

Source: [src/app/lesson/[lessonId]/LessonLockedNotice.tsx](../../../src/app/lesson/[lessonId]/LessonLockedNotice.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LessonLockedNotice`.

Declared local dependencies: `@/components/home/Bot`, `@/components/lesson/LessonSummary.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`.

## src/app/lesson/[lessonId]/LessonSessionHeader.tsx

Source: [src/app/lesson/[lessonId]/LessonSessionHeader.tsx](../../../src/app/lesson/[lessonId]/LessonSessionHeader.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LessonSessionHeader`, `LessonSessionHeaderProps`.

Declared local dependencies: `@/components/GameIcon`, `@/components/lesson/LessonLives`, `@/i18n/useLocalizedText`, `./LessonClient.module.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Rules of a game-mode lesson, shown on its first step.

> The real lesson toolbar and step progress, without session or network state.

## src/app/lesson/[lessonId]/page.tsx

Source: [src/app/lesson/[lessonId]/page.tsx](../../../src/app/lesson/[lessonId]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `firstSearchValue`, `getSafeTrailReturnHref`, `LessonPage`.

Declared local dependencies: `@/lib/auth`, `@/lib/exercises/repository`, `@/lib/lessons/registry`, `./ExerciseWorkspace`, `./LessonClient`, `@/lib/learning/assessment`, `@/lib/learning/lesson-progress`, `@/lib/errors`, `./LessonLockedNotice`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/login/layout.tsx

Source: [src/app/login/layout.tsx](../../../src/app/login/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/login/page.tsx

Source: [src/app/login/page.tsx](../../../src/app/login/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LoginPage`.

Declared local dependencies: `@/lib/supabase/client`, `@/lib/supabase/env`, `@/lib/supabase/auth-errors`, `@/lib/supabase/reachable`, `@/lib/auth-redirect`, `@/lib/supabase/oauth`, `@/components/auth/AuthFields`, `@/components/auth/AuthShell`, `@/components/auth/Auth.module.css`, `@/contexts/LanguageContext`.

External integrations/imports: `react`, `next/link`, `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/messages/page.tsx

Source: [src/app/messages/page.tsx](../../../src/app/messages/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `useClickOutside`, `MessagesPage`, `MessagesContent`, `loadOlderMessages`, `MessageReactionItem`.

Declared local dependencies: `@/hooks/usePrivateChat`, `@/lib/profile-style`, `@/lib/chat-conversations`, `@/lib/supabase/client`, `@/lib/post-composer`, `@/components/Sidebar`, `@/components/AuthorAvatar`, `@/components/messages/DmIdentity`, `@/components/messages/ChatPrivacyDialog`, `@/components/messages/ConversationStatus`, `@/components/gif/KlipyGifSearch`, `@/components/icons/GifIcon`, `@/components/posts/PostActionDialog`, `@/lib/klipy`, `@/components/motion/EmptyState`, `@/components/motion/TypingIndicator`, `@/lib/cn`, `@/hooks/useSoundEffects`, `@/lib/client/current-user`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/navigation`, `next/image`, `framer-motion`, `@supabase/supabase-js`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/not-found.tsx

Source: [src/app/not-found.tsx](../../../src/app/not-found.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `NotFound`.

External integrations/imports: `next/link`.

## src/app/notifications/notifications.module.css

Source: [src/app/notifications/notifications.module.css](../../../src/app/notifications/notifications.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/notifications/page.tsx

Source: [src/app/notifications/page.tsx](../../../src/app/notifications/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `NotificationsPage`, `fetchPageData`, `deleteNotifications`, `formatTimeAgo`, `actorAction`, `notificationCopy`.

Declared local dependencies: `@/components/Sidebar`, `@/components/AuthorAvatar`, `@/components/profile/ProfileIdentity`, `@/components/FeedRightSidebar`, `@/components/motion/PostSkeleton`, `@/lib/client/current-user`, `@/lib/profile-style`, `@/i18n/useLocalizedText`, `./notifications.module.css`.

External integrations/imports: `react`, `next/navigation`, `next/link`, `@base-ui/react/dialog`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/onboarding/Onboarding.module.css

Source: [src/app/onboarding/Onboarding.module.css](../../../src/app/onboarding/Onboarding.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `../../components/home/Close.module.css`.

## src/app/onboarding/Onboarding.tsx

Source: [src/app/onboarding/Onboarding.tsx](../../../src/app/onboarding/Onboarding.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Onboarding`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/components/home/Bot`, `@/components/home/Home.module.css`, `@/components/home/scroll`, `@/components/home/useStill`, `@/contexts/LanguageContext`, `@/lib/onboarding`, `@/lib/site-entry`, `./content`, `./flow`, `./parts`, `./RobotStage`, `./Onboarding.module.css`.

External integrations/imports: `react`, `next/link`, `framer-motion`, `lucide-react`, `: direction } as React.CSSProperties}
              exit={{ opacity: 0, transition: { duration: 0.11 } }}
            >
              <div className={styles.form}>{screens[step]()}</div>
              <div className={styles.talk} data-away={away || undefined}>
                <div className={styles.bubblePlace}>
                  {speech && (
                    <p
                      key={speech.text}
                      className={styles.bubble}
                      data-code={speech.code || undefined}
                      aria-hidden=`.

Contract comments in the source:

> The whole robot has to be held for this long before it counts.

> People who earned XP, when there are enough to mention.

Tests associated by name: [src/app/onboarding/Onboarding.test.tsx](../../../src/app/onboarding/Onboarding.test.tsx). Other integration tests may cover this module.

## src/app/onboarding/RobotStage.tsx

Source: [src/app/onboarding/RobotStage.tsx](../../../src/app/onboarding/RobotStage.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `placeOf`, `RobotStage`.

Declared local dependencies: `@/components/home/Bot`, `@/components/home/scroll`, `./Onboarding.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Drawn once at this width and only scaled, so its strokes stay sharp while it flies.

> Where the chin is in the drawing: 222 of 240.

> Middle of the chin.

> Offsets ignore transforms, so the entrance animation of the page does not shift the target.

> How hard it is being held down, from 0 to 1.

> Every new number is one hop on the spot.

> The same robot through the whole conversation. Each screen marks where it stands with
> `data-slot` (the last visible one wins) and it jumps there from wherever it is.

## src/app/onboarding/content.ts

Source: [src/app/onboarding/content.ts](../../../src/app/onboarding/content.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `challengeFor`, `duration`, `Text`, `GOALS`, `LEVELS`, `BLOCKERS`, `LANGUAGES`, `DAYS`, `STUDY_URL`.

Declared local dependencies: `@/components/home/Bot`, `./flow`.

Contract comments in the source:

> `answer` is what Stacklyst really does about it. It comes back on the plan.

> How the robot says hi.

> The landing block that falls next to the robot.

> Adds five to a number.

> Adds 1, 2 and 3 in a loop.

> People who already know the basics get the loop. Written for this screen, not taken from a lesson.

## src/app/onboarding/flow.ts

Source: [src/app/onboarding/flow.ts](../../../src/app/onboarding/flow.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `initialAnswers`, `readDraft`, `neighbour`, `isAnswered`, `reachable`, `toggle`, `toggleBlocker`, `changeMinutes`, `paceFor`, `toPreferences`, `STEPS`, `Step`, `PART`, `Language`, `Goal`, `Level`, `Blocker`, `MINUTES`, `Answers`, `Course`.

Declared local dependencies: `@/lib/onboarding`.

External integrations/imports: `zod`.

Contract comments in the source:

> Three parts, in this order: who the person is, what gets in the way, and how
> Stacklyst deals with it. The robot opens the conversation and closes it.

> In the order they were picked: the first one is the course that opens.

> The challenge was answered correctly.

> Someone who already answered sees what they picked and can change it.

> Whether the answer on this screen is enough to go on.

> The furthest screen these answers allow, so a link never skips a question.

> "Nothing gets in the way" does not live with the others.

> Comes from the catalog's own time estimates, so it is always shown as "about".

Tests associated by name: [src/app/onboarding/flow.test.ts](../../../src/app/onboarding/flow.test.ts). Other integration tests may cover this module.

## src/app/onboarding/page.tsx

Source: [src/app/onboarding/page.tsx](../../../src/app/onboarding/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `countLearners`, `OnboardingPage`.

Declared local dependencies: `@/components/home/font`, `@/lib/auth`, `@/lib/learning/foundations`, `@/lib/onboarding`, `@/lib/prisma`, `./Onboarding`, `./flow`.

External integrations/imports: `next/navigation`.

Contract comments in the source:

> A number this small would not convince anyone.

> People who earned XP. The screen works without it, so a failure only hides the line.

> Only the numbers go to the browser, never the lessons and their answers.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/onboarding/parts.tsx

Source: [src/app/onboarding/parts.tsx](../../../src/app/onboarding/parts.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Title`, `Support`, `Option`, `Stepper`, `order`.

Declared local dependencies: `./Onboarding.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Things on a screen arrive one after the other, six at most.

> `*word*` is selected, as if someone dragged the cursor over it in an editor.

> What the robot says about it, shown here on phones, where it sits on the option.

> The robot lands on the edge of this one. Phones only.

## src/app/page.tsx

Source: [src/app/page.tsx](../../../src/app/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `Home`, `dynamic`.

Declared local dependencies: `@/lib/auth-session`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/personalize/page.tsx

Source: [src/app/personalize/page.tsx](../../../src/app/personalize/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `PersonalizePage`, `dynamic`.

Declared local dependencies: `@/lib/auth`, `@/components/profile-customization/ProfilePersonalizationEditor`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/post/[id]/PostDetailContent.tsx

Source: [src/app/post/[id]/PostDetailContent.tsx](../../../src/app/post/[id]/PostDetailContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `containsAnswerId`, `insertReplyIntoTree`, `updateAnswerInTree`, `readAnswerVote`, `computeVoteTransition`, `confirmDownvoteJustification`, `unwrapFocalContent`, `PostDetailContent`.

Declared local dependencies: `@/components/Sidebar`, `@/components/FeedRightSidebar`, `@/components/AchievementShowcase`, `@/components/LevelBadge`, `@/components/profile/ProfileIdentity`, `@/lib/profile-style`, `@/components/QuizWidget`, `@/components/AnswerThread`, `@/components/answer-types`, `@/hooks/useSoundEffects`, `@/components/PostActionsBar`, `@/components/motion/RepostMenu`, `@/components/motion/BookmarkButton`, `@/components/motion/LikeButton`, `@/components/composer/ReplyComposerDialog`, `@/components/MarkdownRenderer`, `@/components/posts/PostAttachments`, `@/components/posts/ReportPostDialog`, `@/components/posts/ThreadAncestors`, `@/components/replies/ReplyEditForm`, `@/components/replies/ReplyOwnerMenu`, `@/components/posts/PostOptionsMenu`, `@/components/AuthorAvatar`, `@/components/PostPresentation`, `@/lib/post-composer`, `@/lib/answer-threads`, `@/lib/reply-media`, `@/lib/klipy`, `@/lib/cn`, `@/i18n/useLocalizedText`, `@/lib/client/post-bookmarks`, `@/hooks/usePostBookmark`, `@/lib/client/post-pins`.

External integrations/imports: `react`, `next/link`, `next/image`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/post/[id]/PostDetailContent.test.tsx](../../../src/app/post/[id]/PostDetailContent.test.tsx). Other integration tests may cover this module.

## src/app/post/[id]/page.tsx

Source: [src/app/post/[id]/page.tsx](../../../src/app/post/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `PostDetailPage`, `revalidate`.

Declared local dependencies: `@/lib/post-detail.server`, `./PostDetailContent`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/post/[id]/reply/[answerId]/page.tsx

Source: [src/app/post/[id]/reply/[answerId]/page.tsx](../../../src/app/post/[id]/reply/[answerId]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ReplyDetailPage`, `revalidate`.

Declared local dependencies: `@/lib/post-detail.server`, `../../PostDetailContent`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/privacy/layout.tsx

Source: [src/app/privacy/layout.tsx](../../../src/app/privacy/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/privacy/page.tsx

Source: [src/app/privacy/page.tsx](../../../src/app/privacy/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `PrivacyPage`, `dynamic`.

Declared local dependencies: `@/components/legal/LegalPage`, `@/lib/auth-session`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/profile/[username]/ProfileContent.tsx

Source: [src/app/profile/[username]/ProfileContent.tsx](../../../src/app/profile/[username]/ProfileContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ProfileListPlaceholder`, `ProfileContent`, `updateItems`.

Declared local dependencies: `@/components/Sidebar`, `@/components/profile/ProfileRightRail`, `@/components/PostCard`, `@/components/ProfileReplyThread`, `@/components/motion/FollowersModal`, `@/components/credentials/ProfileCertificates`, `@/lib/credentials/types`, `./ProfileStatistics`, `@/components/profile-inline/SocialProfileOverview`, `@/app/trails/TrailsProgressSidebar`, `@/lib/profile-customization`, `@/lib/profile-style`, `@/i18n/useLocalizedText`, `@/components/profile/ProfilePublic.module.css`, `@/components/profile-inline/InlineProfile.module.css`, `./ProfileHeader.module.css`, `./ProfileList.module.css`, `@/lib/client/page-cache`, `@/lib/client/post-pins`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/profile/[username]/ProfileContent.test.tsx](../../../src/app/profile/[username]/ProfileContent.test.tsx). Other integration tests may cover this module.

## src/app/profile/[username]/ProfileHeader.module.css

Source: [src/app/profile/[username]/ProfileHeader.module.css](../../../src/app/profile/[username]/ProfileHeader.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/profile/[username]/ProfileList.module.css

Source: [src/app/profile/[username]/ProfileList.module.css](../../../src/app/profile/[username]/ProfileList.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/profile/[username]/ProfileStatistics.tsx

Source: [src/app/profile/[username]/ProfileStatistics.tsx](../../../src/app/profile/[username]/ProfileStatistics.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Metric`, `ProfileStatistics`, `ProfileStatisticsProps`.

Declared local dependencies: `@/components/LanguageTrailBar`, `@/lib/learning/rewards`, `@/i18n/useLocalizedText`, `@/components/profile-inline/InlineProfile.module.css`.

Contract comments in the source:

> The profile "Estatísticas" tab, rendered from already-loaded data.

## src/app/profile/[username]/page.tsx

Source: [src/app/profile/[username]/page.tsx](../../../src/app/profile/[username]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ProfilePage`, `revalidate`.

Declared local dependencies: `@/lib/prisma`, `@/lib/learning/language-xp`, `@/lib/streak`, `@/lib/auth`, `./ProfileContent`, `@/services/profile-activity.service`, `@/services/block.service`, `@/components/profile/BlockedProfile`, `@/services/profile-customization.service`, `@/lib/credentials/repository`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/ranking/page.tsx

Source: [src/app/ranking/page.tsx](../../../src/app/ranking/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `RankedPage`, `revalidate`, `metadata`.

Declared local dependencies: `@/lib/prisma`, `@/lib/auth`, `@/app/leaderboard/LeaderboardClient`, `@/lib/learning/rewards`, `@/lib/streak`, `@/lib/learning/language-xp`, `@/app/trails/TrailLanguageLogo`, `@/app/trails/TrailCourseSelector`, `@/lib/leaderboard-identity`, `@/lib/learning/leaderboard`.

External integrations/imports: `next`, `next/navigation`, `@prisma/client`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/recruiter/RecruiterContent.tsx

Source: [src/app/recruiter/RecruiterContent.tsx](../../../src/app/recruiter/RecruiterContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RecruiterContent`.

Declared local dependencies: `@/components/PlatformPageShell`, `@/components/AuthorAvatar`, `./recruiter.module.css`, `@/components/jobs/JobStageAssignments`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/recruiter/**tests**/RecruiterContent.test.tsx](../../../src/app/recruiter/__tests__/RecruiterContent.test.tsx). Other integration tests may cover this module.

## src/app/recruiter/page.tsx

Source: [src/app/recruiter/page.tsx](../../../src/app/recruiter/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `RecruiterPage`, `metadata`.

Declared local dependencies: `@/lib/auth`, `./RecruiterContent`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/recruiter/recruiter.module.css

Source: [src/app/recruiter/recruiter.module.css](../../../src/app/recruiter/recruiter.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/register/layout.tsx

Source: [src/app/register/layout.tsx](../../../src/app/register/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/register/page.tsx

Source: [src/app/register/page.tsx](../../../src/app/register/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `RegisterPage`.

Declared local dependencies: `@/lib/supabase/client`, `@/lib/supabase/env`, `@/lib/supabase/reachable`, `@/lib/auth-redirect`, `@/lib/supabase/oauth`, `@/components/auth/AuthFields`, `@/components/auth/AuthShell`, `@/components/auth/Auth.module.css`, `@/components/BrandReveal`, `@/components/landing/SiteEntryLoader`, `@/contexts/LanguageContext`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/reset-password/layout.tsx

Source: [src/app/reset-password/layout.tsx](../../../src/app/reset-password/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/reset-password/page.tsx

Source: [src/app/reset-password/page.tsx](../../../src/app/reset-password/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ResetPasswordPage`.

Declared local dependencies: `@/components/auth/AuthEmailFlow`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/settings/page.tsx

Source: [src/app/settings/page.tsx](../../../src/app/settings/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `SettingsPage`.

Declared local dependencies: `@/components/BlockedUsersSettings`, `@/components/home/Bot`, `@/components/icons/SpotifyLogo`, `@/components/settings/AccountSettings`, `@/components/settings/ProfileIdentitySettings`, `@/components/settings/SpotifyConnectionSettings`, `@/components/settings/Settings.module.css`, `@/components/Sidebar`, `@/contexts/LanguageContext`, `@/hooks/useSoundEffects`, `@/i18n/useLocalizedText`, `@/lib/client/current-user`, `@/lib/theme`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/terms/layout.tsx

Source: [src/app/terms/layout.tsx](../../../src/app/terms/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/home/PublicLayout`.

## src/app/terms/page.tsx

Source: [src/app/terms/page.tsx](../../../src/app/terms/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `TermsPage`, `dynamic`.

Declared local dependencies: `@/components/legal/LegalPage`, `@/lib/auth-session`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/AdventureEntry.tsx

Source: [src/app/trails/AdventureEntry.tsx](../../../src/app/trails/AdventureEntry.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `AdventureEntry`.

Declared local dependencies: `@/components/Sidebar`, `@/components/mundinho/AdventureHub`, `./TrailsProgressSidebar`, `@/lib/mundinho/types`, `./TrailCourseSelector`, `./TrailLanguageLogo`, `@/i18n/useLocalizedText`, `@/lib/mundinho/i18n`.

External integrations/imports: `react`, `next/navigation`.

## src/app/trails/JourneyOverview.module.css

Source: [src/app/trails/JourneyOverview.module.css](../../../src/app/trails/JourneyOverview.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/JourneyOverview.tsx

Source: [src/app/trails/JourneyOverview.tsx](../../../src/app/trails/JourneyOverview.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `JourneyOverview`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./JourneyOverview.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Top of a trail: its name, how much is done and a way to switch.

> Said once the trail is finished.

> Control that switches to another trail.

Tests associated by name: [src/app/trails/**tests**/JourneyOverview.test.tsx](../../../src/app/trails/__tests__/JourneyOverview.test.tsx). Other integration tests may cover this module.

## src/app/trails/JourneyPath.module.css

Source: [src/app/trails/JourneyPath.module.css](../../../src/app/trails/JourneyPath.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/JourneyPath.tsx

Source: [src/app/trails/JourneyPath.tsx](../../../src/app/trails/JourneyPath.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Stars`, `Block`, `StopAction`, `JourneyPath`, `JourneyStop`, `JourneyUnit`.

Declared local dependencies: `@/components/home/scroll`, `@/components/home/Bot`, `@/i18n/useLocalizedText`, `./JourneyRobot`, `./JourneyPath.module.css`.

External integrations/imports: `next/link`, `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Only one stop is `current`: the one the learner should open next.

> What to finish first, for locked stops.

> The numbered block of a stop. It pops in the first time it is scrolled to.

> A row that opens its lesson, or explains what is missing when it is locked.

> The whole trail as one list: units that open and close, one block per lesson
> and the robot standing on the lesson to do now. It has no session or storage,
> so the walkthrough on the landing page draws the very same path.

> Stop the robot stands on.

> Stop it comes from, when the learner has just moved forward.

> 0 = on `robotFrom`, 1 = on `robotAt`.

Tests associated by name: [src/app/trails/**tests**/JourneyPath.test.tsx](../../../src/app/trails/__tests__/JourneyPath.test.tsx). Other integration tests may cover this module.

## src/app/trails/JourneyRobot.tsx

Source: [src/app/trails/JourneyRobot.tsx](../../../src/app/trails/JourneyRobot.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hopAt`, `readSpots`, `JourneyRobot`.

Declared local dependencies: `@/components/home/Bot`, `@/components/home/scroll`, `./JourneyPath.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Longer walks skip the first blocks instead of dragging on.

> Where the robot is `p` (0 to 1) of the way along its blocks, one hop per block.

> Spots from `from` to `at` in reading order. A closed unit counts as one stop.

> The Stacklyst robot on the trail: it hops block by block and says where the learner is.

## src/app/trails/LearningJourney.tsx

Source: [src/app/trails/LearningJourney.tsx](../../../src/app/trails/LearningJourney.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getJourneyItems`, `nodeHref`, `LearningJourney`, `get`, `set`.

Declared local dependencies: `@/lib/learning/types`, `@/lib/learning/progress`, `@/lib/learning/boss-ids`, `@/i18n/useLocalizedText`, `./JourneyOverview`, `./JourneyPath`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Gives the page time to scroll to the lesson before the robot leaves.

> The learner's trail: what it is, how far along they are and one obvious next lesson.

> Best star rating per lesson id (1–3).

> Unit bosses already defeated.

> Control that switches to another trail of the same language.

## src/app/trails/TrailCourseSelector.module.css

Source: [src/app/trails/TrailCourseSelector.module.css](../../../src/app/trails/TrailCourseSelector.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/TrailCourseSelector.tsx

Source: [src/app/trails/TrailCourseSelector.tsx](../../../src/app/trails/TrailCourseSelector.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `formatXp`, `CourseRow`, `TrailCourseSelector`, `TrailCourseOption`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/i18n/useLocalizedText`, `./TrailCourseSelector.module.css`.

External integrations/imports: `react`, `@base-ui/react/menu`, `lucide-react`.

Tests associated by name: [src/app/trails/**tests**/TrailCourseSelector.test.tsx](../../../src/app/trails/__tests__/TrailCourseSelector.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailLanguageLogo.tsx

Source: [src/app/trails/TrailLanguageLogo.tsx](../../../src/app/trails/TrailLanguageLogo.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isTrailLanguage`, `isTrailCourse`, `getTrailLanguageMetadata`, `TrailLanguageLogo`, `TRAIL_LANGUAGE_CODES`, `TrailLanguageCode`, `TRAIL_COURSE_CODES`, `TrailCourseCode`, `TRAIL_LANGUAGE_METADATA`.

Declared local dependencies: `@/lib/game-icons`.

External integrations/imports: `next/image`.

Tests associated by name: [src/app/trails/**tests**/TrailLanguageLogo.test.tsx](../../../src/app/trails/__tests__/TrailLanguageLogo.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailMap.tsx

Source: [src/app/trails/TrailMap.tsx](../../../src/app/trails/TrailMap.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getSectorAngle`, `buildVisualSectors`, `sectorPoint`, `sectorLabelPoint`, `sectorRadiusEnd`, `buildRowCapacities`, `getRowPlacement`, `buildPlacedNodes`, `buildSectorConnections`, `GamifiedSkillNode`, `MobilePath`, `TrailMapCameraController`, `TrailMapControls`, `TrailMap`, `Point`, `PlacedNode`.

Declared local dependencies: `@/app/trails/TrailMapLessonPopover`, `@/lib/cn`, `@/i18n/useLocalizedText`, `@/app/trails/trailSectorVisuals`, `@/lib/learning/types`.

External integrations/imports: `react`, `next/image`, `lucide-react`, `react-zoom-pan-pinch`.

Tests associated by name: [src/app/trails/**tests**/TrailMap.test.tsx](../../../src/app/trails/__tests__/TrailMap.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailMapLessonPopover.tsx

Source: [src/app/trails/TrailMapLessonPopover.tsx](../../../src/app/trails/TrailMapLessonPopover.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TrailMapLessonPopover`, `TrailMapLessonPopoverProps`.

Declared local dependencies: `@/app/trails/TrailMap`, `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

## src/app/trails/TrailMascot.module.css

Source: [src/app/trails/TrailMascot.module.css](../../../src/app/trails/TrailMascot.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/TrailMascot.tsx

Source: [src/app/trails/TrailMascot.tsx](../../../src/app/trails/TrailMascot.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TrailMascot`.

Declared local dependencies: `@/components/mundinho/PixelArt`, `./mascotSprites`, `./trailMascotAvatar`, `./useTrailMascot`, `./TrailMascot.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> The learner's Mundinho hero walks the trail: four walking directions, breathing when still.

## src/app/trails/TrailPathView.tsx

Source: [src/app/trails/TrailPathView.tsx](../../../src/app/trails/TrailPathView.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hexToHsl`, `chestTintFilter`, `LessonStars`, `TrailActivityPopup`, `TrailJumpPopup`, `isCompleted`, `isAccessible`, `buildRouteMilestones`, `buildCodingMilestone`, `buildRouteSections`, `TrailPathView`.

Declared local dependencies: `@/lib/trailsData`, `@/lib/learning/types`, `@/lib/trails/jump`, `@/i18n/useLocalizedText`, `./trailCurriculum`, `./trailCurriculumEnglish`, `./trailTheme`, `./TrailMascot`, `./trailMascotProgress`, `./TrailSectionNavigation`.

External integrations/imports: `react`, `next/image`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Topo do primeiro nó de nível de cada unidade (abaixo da linha divisória).

> Espaçamento vertical entre os nós de nível.

> Distância entre cada atividade visual dentro de uma unidade.

> Distância do último nível até o checkpoint.

> Altura do botão do checkpoint.

> Respiro abaixo do checkpoint até a próxima unidade.

Tests associated by name: [src/app/trails/**tests**/TrailPathView.test.tsx](../../../src/app/trails/__tests__/TrailPathView.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailResourceBar.tsx

Source: [src/app/trails/TrailResourceBar.tsx](../../../src/app/trails/TrailResourceBar.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `formatMetric`, `TrailResourceBar`.

Declared local dependencies: `@/components/GameIcon`, `@/components/mundinho/PixelArt`, `@/app/trails/TrailCourseSelector`, `@/app/trails/TrailLanguageLogo`, `@/components/StreakPopover`, `@/i18n/useLocalizedText`.

Tests associated by name: [src/app/trails/**tests**/TrailResourceBar.test.tsx](../../../src/app/trails/__tests__/TrailResourceBar.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailResources.module.css

Source: [src/app/trails/TrailResources.module.css](../../../src/app/trails/TrailResources.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/TrailSectionNavigation.tsx

Source: [src/app/trails/TrailSectionNavigation.tsx](../../../src/app/trails/TrailSectionNavigation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getUnitNumberInSection`, `getLevelsForSection`, `buildTrailSections`, `TrailSectionNavigation`, `TrailSectionView`.

Declared local dependencies: `@/lib/trailsData`, `./trailTheme`, `@/i18n/useLocalizedText`.

External integrations/imports: `lucide-react`.

Tests associated by name: [src/app/trails/**tests**/TrailSectionNavigation.test.tsx](../../../src/app/trails/__tests__/TrailSectionNavigation.test.tsx). Other integration tests may cover this module.

## src/app/trails/TrailsContent.tsx

Source: [src/app/trails/TrailsContent.tsx](../../../src/app/trails/TrailsContent.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TrailsContent`, `selectCourse`.

Declared local dependencies: `@/components/Sidebar`, `./TrailResourceBar`, `./TrailsProgressSidebar`, `./TrailCourseSelector`, `./TrailLanguageLogo`, `./trailCourseKnowledge`, `@/lib/learning/types`, `./LearningJourney`, `@/i18n/useLocalizedText`, `@/lib/learning/catalogEnglish`, `@/components/ui/select`.

External integrations/imports: `react`, `next/navigation`, `next/link`, `lucide-react`.

## src/app/trails/TrailsProgressSidebar.module.css

Source: [src/app/trails/TrailsProgressSidebar.module.css](../../../src/app/trails/TrailsProgressSidebar.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `../../components/RailCard.module.css`.

## src/app/trails/TrailsProgressSidebar.tsx

Source: [src/app/trails/TrailsProgressSidebar.tsx](../../../src/app/trails/TrailsProgressSidebar.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `formatMetric`, `clampProgress`, `MissionProgress`, `Podium`, `TrailsProgressSidebar`, `TrailDailyProgress`.

Declared local dependencies: `@/components/home/Bot`, `@/components/GameIcon`, `@/components/mundinho/PixelArt`, `@/app/trails/TrailCourseSelector`, `@/app/trails/TrailLanguageLogo`, `@/components/StreakPopover`, `@/i18n/useLocalizedText`, `./TrailResources.module.css`, `./TrailsProgressSidebar.module.css`.

External integrations/imports: `next/link`, `react`, `lucide-react`.

Contract comments in the source:

> Podium with the learner on it: blocks rise once and the robot stands on theirs.

Tests associated by name: [src/app/trails/**tests**/TrailsProgressSidebar.test.tsx](../../../src/app/trails/__tests__/TrailsProgressSidebar.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/EnadeConfiguration.tsx

Source: [src/app/trails/enade/EnadeConfiguration.tsx](../../../src/app/trails/enade/EnadeConfiguration.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `yearsSummary`, `durationSummary`, `EnadeConfiguration`, `update`, `filter`, `start`.

Declared local dependencies: `@/lib/enade/simulator`, `./_components/StartAttemptButton`, `./EnadeCourse.module.css`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Changes that shrink the pool keep the question count inside what is still available.

> Every start is a new attempt; earlier ones stay in the history.

Tests associated by name: [src/app/trails/enade/EnadeConfiguration.test.tsx](../../../src/app/trails/enade/EnadeConfiguration.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/EnadeCourse.module.css

Source: [src/app/trails/enade/EnadeCourse.module.css](../../../src/app/trails/enade/EnadeCourse.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/EnadePageViewer.module.css

Source: [src/app/trails/enade/EnadePageViewer.module.css](../../../src/app/trails/enade/EnadePageViewer.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/EnadePageViewer.tsx

Source: [src/app/trails/enade/EnadePageViewer.tsx](../../../src/app/trails/enade/EnadePageViewer.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnadePageViewer`, `handleKeyDown`.

Declared local dependencies: `@/lib/enade/types`, `./EnadePageViewer.module.css`.

External integrations/imports: `react`, `@base-ui/react/dialog`, `lucide-react`, `react-zoom-pan-pinch`.

Tests associated by name: [src/app/trails/enade/EnadePageViewer.test.tsx](../../../src/app/trails/enade/EnadePageViewer.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/EnadeQuestion.tsx

Source: [src/app/trails/enade/EnadeQuestion.tsx](../../../src/app/trails/enade/EnadeQuestion.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `useStruckOptions`, `EnadeQuestion`.

Declared local dependencies: `@/lib/enade/feedback`, `./EnadePageViewer`, `./EnadeStatement`, `./_components/QuestionExplanation`, `./_components/FavoriteButton`, `./_components/DiscursiveAnswerField`, `./EnadeCourse.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Alternatives the student ruled out on this question, kept for the browser
> session so going back to a question shows the same struck options.

Tests associated by name: [src/app/trails/enade/EnadeQuestion.test.tsx](../../../src/app/trails/enade/EnadeQuestion.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/EnadeResults.tsx

Source: [src/app/trails/enade/EnadeResults.tsx](../../../src/app/trails/enade/EnadeResults.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnadeResults`.

Declared local dependencies: `@/lib/enade/simulator`, `@/lib/enade/feedback`, `@/lib/enade/discursive`, `./EnadePageViewer`, `./_components/QuestionExplanation`, `./EnadeCourse.module.css`.

External integrations/imports: `lucide-react`.

## src/app/trails/enade/EnadeSimulation.tsx

Source: [src/app/trails/enade/EnadeSimulation.tsx](../../../src/app/trails/enade/EnadeSimulation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LoadingState`, `EnadeSimulation`, `navigate`, `repeat`.

Declared local dependencies: `@/lib/enade/simulator`, `./useEnadeSession`, `./EnadeQuestion`, `./EnadeResults`, `./QuestionPicker`, `./_components/StartAttemptButton`, `./_components/QuestionExplanation`, `./EnadeCourse.module.css`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Label with three dots lighting up in turn, above a plain spinning ring.

> A repeat is a new attempt: the finished one stays untouched in the history.

Tests associated by name: [src/app/trails/enade/EnadeSimulation.test.tsx](../../../src/app/trails/enade/EnadeSimulation.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/EnadeStatement.tsx

Source: [src/app/trails/enade/EnadeStatement.tsx](../../../src/app/trails/enade/EnadeStatement.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StatementBlock`, `EnadeStatement`.

Declared local dependencies: `@/lib/enade/types`, `./EnadeCourse.module.css`.

## src/app/trails/enade/Overview.module.css

Source: [src/app/trails/enade/Overview.module.css](../../../src/app/trails/enade/Overview.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/QuestionPicker.tsx

Source: [src/app/trails/enade/QuestionPicker.tsx](../../../src/app/trails/enade/QuestionPicker.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `groupQuestions`, `describe`, `tileLabel`, `tileState`, `QuestionPicker`, `close`, `pick`.

Declared local dependencies: `@/lib/enade/feedback`, `./EnadeCourse.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Ordered sessions read best split by edition + section; shuffled ones fall back to blocks of 10.

> Discursives read "D1", "D2"…; objectives keep their position in the session.

## src/app/trails/enade/[year]/page.tsx

Source: [src/app/trails/enade/[year]/page.tsx](../../../src/app/trails/enade/[year]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LegacyEditionPage`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/exams.json`, `@/lib/enade/hub.server`, `@/lib/enade/attempts.server`.

External integrations/imports: `next/navigation`.

Contract comments in the source:

> Old edition links now open the latest attempt of that edition, or the simulations list.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/\_components/ActivityHeatmap.module.css

Source: [src/app/trails/enade/\_components/ActivityHeatmap.module.css](../../../src/app/trails/enade/_components/ActivityHeatmap.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/ActivityHeatmap.tsx

Source: [src/app/trails/enade/\_components/ActivityHeatmap.tsx](../../../src/app/trails/enade/_components/ActivityHeatmap.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `studyDetail`, `ActivityHeatmap`, `selectDay`, `moveFocus`.

Declared local dependencies: `@/lib/enade/format`, `@/lib/enade/stats`, `./ActivityHeatmap.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/\_components/Charts.module.css

Source: [src/app/trails/enade/\_components/Charts.module.css](../../../src/app/trails/enade/_components/Charts.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/Charts.tsx

Source: [src/app/trails/enade/\_components/Charts.tsx](../../../src/app/trails/enade/_components/Charts.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `onMarkKey`, `tooltipPosition`, `usePlotWidth`, `LineChart`, `ColumnChart`, `ColumnPlot`, `roundedTop`, `DataTable`, `LinePoint`, `Bar`.

Declared local dependencies: `./Charts.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/\_components/CoursePreference.tsx

Source: [src/app/trails/enade/\_components/CoursePreference.tsx](../../../src/app/trails/enade/_components/CoursePreference.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CoursePreference`.

External integrations/imports: `react`.

Contract comments in the source:

> Marks ENADE as the active course so /trails opens here next time.

## src/app/trails/enade/\_components/DiagramBoard.module.css

Source: [src/app/trails/enade/\_components/DiagramBoard.module.css](../../../src/app/trails/enade/_components/DiagramBoard.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/DiagramBoard.tsx

Source: [src/app/trails/enade/\_components/DiagramBoard.tsx](../../../src/app/trails/enade/_components/DiagramBoard.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `capture`, `edgePoint`, `endLabel`, `DiagramBoard`, `NodeFields`.

Declared local dependencies: `@/lib/enade/discursive`, `./DiagramBoard.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Keeps drags working past the shape's edge; harmless if the pointer is gone.

> Where the line from a shape's centre toward `target` leaves the shape.

> A point near one end of a line, nudged aside so a multiplicity can sit there.

> UML drawing board for discursive answers, drawn the way textbooks do:
> class diagrams (square boxes with name, attribute and method compartments)
> and use case diagrams (actors, ellipses and a system boundary). Shapes drag
> from anywhere, a click on any text edits it, and the round handle that shows
> on hover links two shapes. Right-click a shape for its actions.

> Right-click actions: add a line and open it for editing, name selected.

> The texts of one shape. They read as plain text, like a textbook diagram;
> a click (without dragging) turns one into a field, and leaving it saves.

## src/app/trails/enade/\_components/DiscardAttemptButton.tsx

Source: [src/app/trails/enade/\_components/DiscardAttemptButton.tsx](../../../src/app/trails/enade/_components/DiscardAttemptButton.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DiscardAttemptButton`.

Declared local dependencies: `./ui.module.css`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Discarding hides an unfinished attempt from the history; finished ones cannot be discarded.

## src/app/trails/enade/\_components/DiscursiveAnswerField.module.css

Source: [src/app/trails/enade/\_components/DiscursiveAnswerField.module.css](../../../src/app/trails/enade/_components/DiscursiveAnswerField.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/DiscursiveAnswerField.tsx

Source: [src/app/trails/enade/\_components/DiscursiveAnswerField.tsx](../../../src/app/trails/enade/_components/DiscursiveAnswerField.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DiscursiveAnswerField`.

Declared local dependencies: `@/lib/enade/discursive`, `./NotebookAnswer`, `./DiagramBoard`, `./DiscursiveAnswerField.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Discursive answer: a ruled 15-line sheet, plus a drawing board for questions
> that ask for a diagram. Both parts are saved together in the one answer.

## src/app/trails/enade/\_components/EnadeFrame.tsx

Source: [src/app/trails/enade/\_components/EnadeFrame.tsx](../../../src/app/trails/enade/_components/EnadeFrame.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnadeFrame`.

Declared local dependencies: `@/components/Sidebar`, `./LegacyDraftRecovery`, `./sections`, `./EnadeShell.module.css`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> A running or reviewed attempt is a focused, full-screen activity without the hub chrome.

> Persistent frame of the ENADE hub, mounted once by the route layout: sidebar, a
> timeline-style column with sticky title and tabs, and the right rail. Because it
> survives navigation only the page content swaps while the tabs and rail animate.

## src/app/trails/enade/\_components/EnadeRail.module.css

Source: [src/app/trails/enade/\_components/EnadeRail.module.css](../../../src/app/trails/enade/_components/EnadeRail.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/EnadeRail.tsx

Source: [src/app/trails/enade/\_components/EnadeRail.tsx](../../../src/app/trails/enade/_components/EnadeRail.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnadeRail`.

Declared local dependencies: `@/lib/enade/library/load`, `@/lib/enade/topics`, `./RailProgress`, `./EnadeRail.module.css`, `@/lib/enade/format`.

External integrations/imports: `next/link`.

Contract comments in the source:

> Right column of the hub, in the platform's rail style. Everything here comes from
> the content and the official question bank, so it renders without database work.

## src/app/trails/enade/\_components/EnadeShell.module.css

Source: [src/app/trails/enade/\_components/EnadeShell.module.css](../../../src/app/trails/enade/_components/EnadeShell.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/EnadeShell.tsx

Source: [src/app/trails/enade/\_components/EnadeShell.tsx](../../../src/app/trails/enade/_components/EnadeShell.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnadeShell`.

Declared local dependencies: `./EnadeShell.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Page header and content column of a hub page. The navigation around it is the
> persistent `EnadeFrame`, mounted once by the ENADE layout.

## src/app/trails/enade/\_components/FavoriteButton.module.css

Source: [src/app/trails/enade/\_components/FavoriteButton.module.css](../../../src/app/trails/enade/_components/FavoriteButton.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/FavoriteButton.tsx

Source: [src/app/trails/enade/\_components/FavoriteButton.tsx](../../../src/app/trails/enade/_components/FavoriteButton.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FavoriteButton`, `toggle`.

Declared local dependencies: `./FavoriteButton.module.css`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

## src/app/trails/enade/\_components/FilterSelect.tsx

Source: [src/app/trails/enade/\_components/FilterSelect.tsx](../../../src/app/trails/enade/_components/FilterSelect.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FilterSelect`.

Declared local dependencies: `./ui.module.css`.

## src/app/trails/enade/\_components/HubSkeleton.tsx

Source: [src/app/trails/enade/\_components/HubSkeleton.tsx](../../../src/app/trails/enade/_components/HubSkeleton.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `HubSkeleton`.

Declared local dependencies: `./ui.module.css`.

Contract comments in the source:

> Skeleton shown while a hub page loads its data on the server.

## src/app/trails/enade/\_components/LegacyDraftRecovery.tsx

Source: [src/app/trails/enade/\_components/LegacyDraftRecovery.tsx](../../../src/app/trails/enade/_components/LegacyDraftRecovery.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `recover`, `restoreDrafts`, `LegacyDraftRecovery`.

Declared local dependencies: `./ui.module.css`.

External integrations/imports: `react`, `next/navigation`, `, {
          method: `, `);
const result = await response.json();
changed ||= result.imported === true;
localStorage.setItem(marker, String(value.updatedAt));
} catch {
failed = true;
}
}
} catch {
// Browsers can disable local storage altogether.
}
return { changed, failed };
}

export function LegacyDraftRecovery({ userId }: { userId: string }) {
const router = useRouter();
const [retry, setRetry] = useState(0);
const [failed, setFailed] = useState(false);
useEffect(() => {
let active = true;
void recover(userId).then((result) => {
if (!active) return;
setFailed(result.failed);
if (result.changed) router.refresh();
});
return () => {
active = false;
};
}, [retry, router, userId]);
if (!failed) return null;
return (

<p className={ui.error} role=`.

Tests associated by name: [src/app/trails/enade/\_components/LegacyDraftRecovery.test.tsx](../../../src/app/trails/enade/_components/LegacyDraftRecovery.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/\_components/MenuSelect.tsx

Source: [src/app/trails/enade/\_components/MenuSelect.tsx](../../../src/app/trails/enade/_components/MenuSelect.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `MenuSelect`, `MenuOption`, `MenuGroup`.

Declared local dependencies: `@/components/ui/select`.

External integrations/imports: `react`.

Contract comments in the source:

> A select that opens as a floating menu, styled like the sidebar's "Mais"
> menu: rounded card, soft shadow, gray hover and a blue check on the choice.

## src/app/trails/enade/\_components/NotebookAnswer.module.css

Source: [src/app/trails/enade/\_components/NotebookAnswer.module.css](../../../src/app/trails/enade/_components/NotebookAnswer.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/NotebookAnswer.tsx

Source: [src/app/trails/enade/\_components/NotebookAnswer.tsx](../../../src/app/trails/enade/_components/NotebookAnswer.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `measureLines`, `NotebookAnswer`.

Declared local dependencies: `@/lib/enade/discursive`, `./NotebookAnswer.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Visual lines the text takes, wrapped lines included.

> Ruled answer sheet like the ENADE booklet: 15 numbered lines, and typing
> stops once the text would need a 16th line (wrapped lines count too).

## src/app/trails/enade/\_components/QuestionDetail.tsx

Source: [src/app/trails/enade/\_components/QuestionDetail.tsx](../../../src/app/trails/enade/_components/QuestionDetail.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `QuestionDetail`.

Declared local dependencies: `@/lib/enade/types`, `@/lib/enade/simulator`, `@/lib/enade/attempts`, `@/lib/enade/feedback`, `@/lib/enade/insights`, `../EnadePageViewer`, `../EnadeStatement`, `./QuestionExplanation`, `../EnadeCourse.module.css`, `./ui.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Read-only view of an official question with the commented answer behind a reveal.

## src/app/trails/enade/\_components/QuestionExplanation.module.css

Source: [src/app/trails/enade/\_components/QuestionExplanation.module.css](../../../src/app/trails/enade/_components/QuestionExplanation.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/\_components/QuestionExplanation.tsx

Source: [src/app/trails/enade/\_components/QuestionExplanation.tsx](../../../src/app/trails/enade/_components/QuestionExplanation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `QuestionExplanation`.

Declared local dependencies: `@/lib/enade/feedback`, `@/lib/enade/insights`, `./QuestionExplanation.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

Contract comments in the source:

> The commented correction shown after answering (study mode) or after
> finishing (exam mode): the answer, the reasoning and where to study next.

## src/app/trails/enade/\_components/RailProgress.tsx

Source: [src/app/trails/enade/\_components/RailProgress.tsx](../../../src/app/trails/enade/_components/RailProgress.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RailProgress`.

Declared local dependencies: `./sections`, `./EnadeRail.module.css`.

External integrations/imports: `next/link`, `next/navigation`.

Contract comments in the source:

> The learner's personal pages, kept in the rail so the section tabs stay uncluttered.

## src/app/trails/enade/\_components/Recommendations.tsx

Source: [src/app/trails/enade/\_components/Recommendations.tsx](../../../src/app/trails/enade/_components/Recommendations.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Recommendations`.

Declared local dependencies: `@/lib/enade/recommendations`, `@/lib/enade/format`, `./StartAttemptButton`, `./ui.module.css`.

External integrations/imports: `next/link`.

## src/app/trails/enade/\_components/StartAttemptButton.tsx

Source: [src/app/trails/enade/\_components/StartAttemptButton.tsx](../../../src/app/trails/enade/_components/StartAttemptButton.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `startAttempt`, `StartAttemptButton`, `StartAttemptPayload`.

Declared local dependencies: `./ui.module.css`.

External integrations/imports: `react`, `next/navigation`.

Contract comments in the source:

> Creates (or resumes) an attempt on the server and opens it.

## src/app/trails/enade/\_components/TopicPractice.tsx

Source: [src/app/trails/enade/\_components/TopicPractice.tsx](../../../src/app/trails/enade/_components/TopicPractice.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TopicPractice`.

Declared local dependencies: `./StartAttemptButton`, `./MenuSelect`, `./ui.module.css`, `@/lib/enade/format`.

External integrations/imports: `react`.

## src/app/trails/enade/\_components/sections.ts

Source: [src/app/trails/enade/\_components/sections.ts](../../../src/app/trails/enade/_components/sections.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `isSectionActive`, `EnadeSection`, `PRIMARY_SECTIONS`, `PROGRESS_SECTIONS`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Day-to-day study: always visible as tabs.

> Personal follow-up, grouped under "Meu progresso" and repeated in the rail.

## src/app/trails/enade/\_components/ui.module.css

Source: [src/app/trails/enade/\_components/ui.module.css](../../../src/app/trails/enade/_components/ui.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/biblioteca/[slug]/page.tsx

Source: [src/app/trails/enade/biblioteca/[slug]/page.tsx](../../../src/app/trails/enade/biblioteca/[slug]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `generateMetadata`, `ArticlePage`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/library/load`, `@/lib/enade/library/markdown`, `@/lib/enade/hub.server`, `@/lib/enade/topics`, `@/lib/enade/format`, `../_components/ArticleBody`, `../_components/ArticleActions`, `../_components/ViewSwitch`, `../_components/TableOfContents`, `../../_components/StartAttemptButton`, `../_components/IconTile`, `@/lib/enade/library/title`, `../_components/library.module.css`, `../../_components/ui.module.css`.

External integrations/imports: `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/biblioteca/\_components/ArticleActions.tsx

Source: [src/app/trails/enade/biblioteca/\_components/ArticleActions.tsx](../../../src/app/trails/enade/biblioteca/_components/ArticleActions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ArticleActions`, `toggle`.

Declared local dependencies: `../../_components/FavoriteButton`, `./library.module.css`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Studied toggle, favorite, and reading-time heartbeat. Time is only counted
> while the tab is visible and the reader interacted in the last two minutes.

## src/app/trails/enade/biblioteca/\_components/ArticleBody.tsx

Source: [src/app/trails/enade/biblioteca/\_components/ArticleBody.tsx](../../../src/app/trails/enade/biblioteca/_components/ArticleBody.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ArticleBody`, `groupQuestionComments`, `CALLOUT`.

Declared local dependencies: `@/lib/enade/library/markdown`, `@/lib/enade/simulator`, `@/lib/enade/topics`, `./ArticleMarkdown`, `./Quiz`, `./FigureFrame`, `../figures`, `../figures/bookFigures`, `../widgets/Widget`, `./article.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

## src/app/trails/enade/biblioteca/\_components/ArticleMarkdown.tsx

Source: [src/app/trails/enade/biblioteca/\_components/ArticleMarkdown.tsx](../../../src/app/trails/enade/biblioteca/_components/ArticleMarkdown.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `textOf`, `resolveHref`, `ArticleMarkdown`.

Declared local dependencies: `@/lib/enade/library/markdown`.

External integrations/imports: `next/link`, `react`, `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `rehype-highlight`.

Contract comments in the source:

> `lib:slug#secao` links to a library article, `q:id` to an official question.

## src/app/trails/enade/biblioteca/\_components/FigureFrame.module.css

Source: [src/app/trails/enade/biblioteca/\_components/FigureFrame.module.css](../../../src/app/trails/enade/biblioteca/_components/FigureFrame.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/biblioteca/\_components/FigureFrame.tsx

Source: [src/app/trails/enade/biblioteca/\_components/FigureFrame.tsx](../../../src/app/trails/enade/biblioteca/_components/FigureFrame.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FigureFrame`, `showFigure`.

Declared local dependencies: `../figures/types`, `./FigureFrame.module.css`.

External integrations/imports: `react`, `lucide-react`.

## src/app/trails/enade/biblioteca/\_components/IconTile.tsx

Source: [src/app/trails/enade/biblioteca/\_components/IconTile.tsx](../../../src/app/trails/enade/biblioteca/_components/IconTile.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `IconTile`, `hueStyle`.

Declared local dependencies: `./categoryLook`, `./gallery.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Notion-style page icon: the category glyph on a soft tile in its own hue.

> The CSS variable that tints cards and meters with the category hue.

## src/app/trails/enade/biblioteca/\_components/LibraryFrame.tsx

Source: [src/app/trails/enade/biblioteca/\_components/LibraryFrame.tsx](../../../src/app/trails/enade/biblioteca/_components/LibraryFrame.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `read`, `write`, `LibraryFrame`.

Declared local dependencies: `@/lib/enade/library/catalog`, `./LibrarySearch`, `./IconTile`, `@/lib/enade/library/title`, `./library.module.css`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

## src/app/trails/enade/biblioteca/\_components/LibrarySearch.tsx

Source: [src/app/trails/enade/biblioteca/\_components/LibrarySearch.tsx](../../../src/app/trails/enade/biblioteca/_components/LibrarySearch.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LibrarySearch`.

Declared local dependencies: `@/lib/enade/format`, `./library.module.css`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Command-palette search over every article (titles, headings, tags and text).

## src/app/trails/enade/biblioteca/\_components/Quiz.tsx

Source: [src/app/trails/enade/biblioteca/\_components/Quiz.tsx](../../../src/app/trails/enade/biblioteca/_components/Quiz.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Quiz`, `save`, `choose`.

Declared local dependencies: `@/lib/enade/library/markdown`, `./article.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Authored fixation quiz (not official INEP questions). The best score is saved.

## src/app/trails/enade/biblioteca/\_components/TableOfContents.tsx

Source: [src/app/trails/enade/biblioteca/\_components/TableOfContents.tsx](../../../src/app/trails/enade/biblioteca/_components/TableOfContents.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TableOfContents`.

Declared local dependencies: `@/lib/enade/library/markdown`, `./library.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> "Nesta página" index with the section being read highlighted.

## src/app/trails/enade/biblioteca/\_components/ViewSwitch.tsx

Source: [src/app/trails/enade/biblioteca/\_components/ViewSwitch.tsx](../../../src/app/trails/enade/biblioteca/_components/ViewSwitch.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ViewSwitch`.

Declared local dependencies: `./library.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Contract comments in the source:

> Full/summary reading switch. The blue pill slides to the clicked side right
> away, while the other version of the page loads behind it.

## src/app/trails/enade/biblioteca/\_components/article.module.css

Source: [src/app/trails/enade/biblioteca/\_components/article.module.css](../../../src/app/trails/enade/biblioteca/_components/article.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/biblioteca/\_components/categoryLook.ts

Source: [src/app/trails/enade/biblioteca/\_components/categoryLook.ts](../../../src/app/trails/enade/biblioteca/_components/categoryLook.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `categoryLook`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Icon and hue of each library category, so it is recognisable everywhere it appears.

## src/app/trails/enade/biblioteca/\_components/gallery.module.css

Source: [src/app/trails/enade/biblioteca/\_components/gallery.module.css](../../../src/app/trails/enade/biblioteca/_components/gallery.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/biblioteca/\_components/library.module.css

Source: [src/app/trails/enade/biblioteca/\_components/library.module.css](../../../src/app/trails/enade/biblioteca/_components/library.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/biblioteca/categoria/[slug]/page.tsx

Source: [src/app/trails/enade/biblioteca/categoria/[slug]/page.tsx](../../../src/app/trails/enade/biblioteca/categoria/[slug]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `generateMetadata`, `CategoryPage`.

Declared local dependencies: `@/lib/enade/library/load`, `@/lib/enade/hub.server`, `@/lib/enade/topics`, `@/lib/enade/format`, `../../_components/IconTile`, `@/lib/enade/library/title`, `../../_components/gallery.module.css`.

External integrations/imports: `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/biblioteca/figures/arquitetura/DeploymentUnits.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/DeploymentUnits.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/DeploymentUnits.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DeploymentUnits`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/HexagonalPorts.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/HexagonalPorts.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/HexagonalPorts.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `HexagonalPorts`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/LayeredRequestSequence.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/LayeredRequestSequence.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/LayeredRequestSequence.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LayeredRequestSequence`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/MvcNotifications.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/MvcNotifications.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/MvcNotifications.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `MvcNotifications`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/PassiveViewBinding.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/PassiveViewBinding.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/PassiveViewBinding.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PassiveViewBinding`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/PhysicalTiers.tsx

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/PhysicalTiers.tsx](../../../src/app/trails/enade/biblioteca/figures/arquitetura/PhysicalTiers.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PhysicalTiers`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/arquitetura/index.ts

Source: [src/app/trails/enade/biblioteca/figures/arquitetura/index.ts](../../../src/app/trails/enade/biblioteca/figures/arquitetura/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./DeploymentUnits`, `./HexagonalPorts`, `./LayeredRequestSequence`, `./MvcNotifications`, `./PassiveViewBinding`, `./PhysicalTiers`.

## src/app/trails/enade/biblioteca/figures/banco-de-dados/FunctionalDependencyNormalization.tsx

Source: [src/app/trails/enade/biblioteca/figures/banco-de-dados/FunctionalDependencyNormalization.tsx](../../../src/app/trails/enade/biblioteca/figures/banco-de-dados/FunctionalDependencyNormalization.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FunctionalDependencyNormalization`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/banco-de-dados/LibraryCardinalities.tsx

Source: [src/app/trails/enade/biblioteca/figures/banco-de-dados/LibraryCardinalities.tsx](../../../src/app/trails/enade/biblioteca/figures/banco-de-dados/LibraryCardinalities.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Relation`, `OneMark`, `OptionalMany`, `LibraryCardinalities`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/banco-de-dados/SqlJoinResults.tsx

Source: [src/app/trails/enade/biblioteca/figures/banco-de-dados/SqlJoinResults.tsx](../../../src/app/trails/enade/biblioteca/figures/banco-de-dados/SqlJoinResults.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SqlJoinResults`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/banco-de-dados/TransactionLifecycle.tsx

Source: [src/app/trails/enade/biblioteca/figures/banco-de-dados/TransactionLifecycle.tsx](../../../src/app/trails/enade/biblioteca/figures/banco-de-dados/TransactionLifecycle.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TransactionLifecycle`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/banco-de-dados/index.ts

Source: [src/app/trails/enade/biblioteca/figures/banco-de-dados/index.ts](../../../src/app/trails/enade/biblioteca/figures/banco-de-dados/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./FunctionalDependencyNormalization`, `./LibraryCardinalities`, `./SqlJoinResults`, `./TransactionLifecycle`.

## src/app/trails/enade/biblioteca/figures/bookFigures.ts

Source: [src/app/trails/enade/biblioteca/figures/bookFigures.ts](../../../src/app/trails/enade/biblioteca/figures/bookFigures.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getBookFigure`, `bookFigures`.

Declared local dependencies: `./book-crops.json`, `./types`.

## src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BuildMeasureLearn.tsx

Source: [src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BuildMeasureLearn.tsx](../../../src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BuildMeasureLearn.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BuildMeasureLearn`, `buildMeasureLearn`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BusinessPlanDimensions.tsx

Source: [src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BusinessPlanDimensions.tsx](../../../src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/BusinessPlanDimensions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BusinessPlanDimensions`, `businessPlanDimensions`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/EnterpriseInformationFlow.tsx

Source: [src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/EnterpriseInformationFlow.tsx](../../../src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/EnterpriseInformationFlow.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `EnterpriseInformationFlow`, `enterpriseInformationFlow`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/ProjectCashFlow.tsx

Source: [src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/ProjectCashFlow.tsx](../../../src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/ProjectCashFlow.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ProjectCashFlow`, `projectCashFlow`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/index.ts

Source: [src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/index.ts](../../../src/app/trails/enade/biblioteca/figures/empreendedorismo-e-gestao/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `./BuildMeasureLearn`, `./BusinessPlanDimensions`, `./EnterpriseInformationFlow`, `./ProjectCashFlow`, `../types`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/BpmLifecycle.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/BpmLifecycle.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/BpmLifecycle.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BpmLifecycle`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/CreditApprovalEpc.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/CreditApprovalEpc.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/CreditApprovalEpc.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Event`, `CreditApprovalEpc`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementKinds.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementKinds.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementKinds.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RequirementKinds`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementTestTraceability.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementTestTraceability.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementTestTraceability.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RequirementTestTraceability`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsElicitation.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsElicitation.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsElicitation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RequirementsElicitation`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsSpiral.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsSpiral.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/RequirementsSpiral.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RequirementsSpiral`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/index.ts

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/index.ts](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-requisitos/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./RequirementTestTraceability`, `./CreditApprovalEpc`, `./BpmLifecycle`, `./RequirementKinds`, `./RequirementsElicitation`, `./RequirementsSpiral`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/BaselineChange.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/BaselineChange.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/BaselineChange.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BaselineChange`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/BoehmSpiral.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/BoehmSpiral.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/BoehmSpiral.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BoehmSpiral`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/CriticalPathNetwork.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/CriticalPathNetwork.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/CriticalPathNetwork.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CriticalPathNetwork`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/LegacySystemDecisions.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/LegacySystemDecisions.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/LegacySystemDecisions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LegacySystemDecisions`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/ProcessMaturityScales.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/ProcessMaturityScales.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/ProcessMaturityScales.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ProcessMaturityScales`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/ScrumCycle.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/ScrumCycle.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/ScrumCycle.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ScrumCycle`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/SoftwareProcessActivities.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/SoftwareProcessActivities.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/SoftwareProcessActivities.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SoftwareProcessActivities`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/StoreNavigationMap.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/StoreNavigationMap.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/StoreNavigationMap.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StoreNavigationMap`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/TddLoop.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/TddLoop.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/TddLoop.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TddLoop`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/VModel.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/VModel.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/VModel.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `VModel`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/WaterfallModel.tsx

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/WaterfallModel.tsx](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/WaterfallModel.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `WaterfallModel`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/engenharia-de-software/index.ts

Source: [src/app/trails/enade/biblioteca/figures/engenharia-de-software/index.ts](../../../src/app/trails/enade/biblioteca/figures/engenharia-de-software/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./SoftwareProcessActivities`, `./BaselineChange`, `./CriticalPathNetwork`, `./StoreNavigationMap`, `./LegacySystemDecisions`, `./ScrumCycle`, `./TddLoop`, `./WaterfallModel`, `./VModel`, `./BoehmSpiral`, `./ProcessMaturityScales`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchIntervals.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchIntervals.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchIntervals.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BinarySearchIntervals`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchTreeOrder.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchTreeOrder.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/BinarySearchTreeOrder.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BinarySearchTreeOrder`, `title`, `alt`.

Declared local dependencies: `../primitives`, `./dataPrimitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/FibonacciCallTree.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/FibonacciCallTree.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/FibonacciCallTree.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FibonacciCallTree`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/HashTableChaining.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/HashTableChaining.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/HashTableChaining.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `HashTableChaining`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/LinkedListVariants.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/LinkedListVariants.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/LinkedListVariants.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LinkedListVariants`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/MatrixRowTraversal.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/MatrixRowTraversal.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/MatrixRowTraversal.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `MatrixRowTraversal`, `title`, `alt`.

Declared local dependencies: `../primitives`, `./dataPrimitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/PreconditionLoop.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/PreconditionLoop.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/PreconditionLoop.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PreconditionLoop`, `title`, `alt`.

Declared local dependencies: `../primitives`, `./dataPrimitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/StackAndQueueOperations.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/StackAndQueueOperations.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/StackAndQueueOperations.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StackAndQueueOperations`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/WeightedGraph.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/WeightedGraph.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/WeightedGraph.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `WeightedGraph`, `title`, `alt`.

Declared local dependencies: `../primitives`, `./dataPrimitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/dataPrimitives.tsx

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/dataPrimitives.tsx](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/dataPrimitives.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Vertex`, `Terminal`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/estruturas-de-dados/index.ts

Source: [src/app/trails/enade/biblioteca/figures/estruturas-de-dados/index.ts](../../../src/app/trails/enade/biblioteca/figures/estruturas-de-dados/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./BinarySearchIntervals`, `./BinarySearchTreeOrder`, `./FibonacciCallTree`, `./HashTableChaining`, `./LinkedListVariants`, `./MatrixRowTraversal`, `./PreconditionLoop`, `./StackAndQueueOperations`, `./WeightedGraph`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/AssertionReasonMatrix.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/AssertionReasonMatrix.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/AssertionReasonMatrix.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `AssertionReasonMatrix`, `assertionReasonMatrix`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/BrazilPoliticalTimeline.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/BrazilPoliticalTimeline.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/BrazilPoliticalTimeline.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BrazilPoliticalTimeline`, `brazilPoliticalTimeline`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/ComicsReadingLayers.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/ComicsReadingLayers.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/ComicsReadingLayers.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ComicsReadingLayers`, `comicsReadingLayers`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/DigitalAccessStages.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/DigitalAccessStages.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/DigitalAccessStages.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DigitalAccessStages`, `digitalAccessStages`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/PolicyCycle.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/PolicyCycle.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/PolicyCycle.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PolicyCycle`, `policyCycle`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/ReadingInference.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/ReadingInference.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/ReadingInference.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ReadingInference`, `readingInference`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/SocialInterventionElements.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/SocialInterventionElements.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/SocialInterventionElements.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SocialInterventionElements`, `socialInterventionElements`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/SustainabilityDimensions.tsx

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/SustainabilityDimensions.tsx](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/SustainabilityDimensions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SustainabilityDimensions`, `sustainabilityDimensions`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/formacao-geral/index.ts

Source: [src/app/trails/enade/biblioteca/figures/formacao-geral/index.ts](../../../src/app/trails/enade/biblioteca/figures/formacao-geral/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `./AssertionReasonMatrix`, `./BrazilPoliticalTimeline`, `./ComicsReadingLayers`, `./DigitalAccessStages`, `./PolicyCycle`, `./ReadingInference`, `./SocialInterventionElements`, `./SustainabilityDimensions`, `../types`.

## src/app/trails/enade/biblioteca/figures/index.ts

Source: [src/app/trails/enade/biblioteca/figures/index.ts](../../../src/app/trails/enade/biblioteca/figures/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getFigure`, `figureRegistry`.

Declared local dependencies: `./arquitetura`, `./banco-de-dados`, `./empreendedorismo-e-gestao`, `./engenharia-de-requisitos`, `./engenharia-de-software`, `./estruturas-de-dados`, `./formacao-geral`, `./logica`, `./matematica`, `./poo`, `./rup`, `./so-redes-seguranca`, `./testes`, `./uml`, `./types`.

## src/app/trails/enade/biblioteca/figures/logica/BinaryToHexConversion.tsx

Source: [src/app/trails/enade/biblioteca/figures/logica/BinaryToHexConversion.tsx](../../../src/app/trails/enade/biblioteca/figures/logica/BinaryToHexConversion.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BinaryToHexConversion`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/logica/ConditionalEquivalences.tsx

Source: [src/app/trails/enade/biblioteca/figures/logica/ConditionalEquivalences.tsx](../../../src/app/trails/enade/biblioteca/figures/logica/ConditionalEquivalences.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ConditionalEquivalences`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/logica/ConnectiveTruthConditions.tsx

Source: [src/app/trails/enade/biblioteca/figures/logica/ConnectiveTruthConditions.tsx](../../../src/app/trails/enade/biblioteca/figures/logica/ConnectiveTruthConditions.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ConnectiveTruthConditions`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/logica/ModusPonensContrast.tsx

Source: [src/app/trails/enade/biblioteca/figures/logica/ModusPonensContrast.tsx](../../../src/app/trails/enade/biblioteca/figures/logica/ModusPonensContrast.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ModusPonensContrast`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/logica/SequenceGrowthRules.tsx

Source: [src/app/trails/enade/biblioteca/figures/logica/SequenceGrowthRules.tsx](../../../src/app/trails/enade/biblioteca/figures/logica/SequenceGrowthRules.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SequenceGrowthRules`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/logica/index.ts

Source: [src/app/trails/enade/biblioteca/figures/logica/index.ts](../../../src/app/trails/enade/biblioteca/figures/logica/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./BinaryToHexConversion`, `./ConditionalEquivalences`, `./ConnectiveTruthConditions`, `./ModusPonensContrast`, `./SequenceGrowthRules`.

## src/app/trails/enade/biblioteca/figures/matematica/CentralTendencyShapes.tsx

Source: [src/app/trails/enade/biblioteca/figures/matematica/CentralTendencyShapes.tsx](../../../src/app/trails/enade/biblioteca/figures/matematica/CentralTendencyShapes.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CentralTendencyShapes`, `centralTendencyShapes`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/matematica/ChartReading.tsx

Source: [src/app/trails/enade/biblioteca/figures/matematica/ChartReading.tsx](../../../src/app/trails/enade/biblioteca/figures/matematica/ChartReading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ChartReading`, `chartReading`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/matematica/CoinTossTree.tsx

Source: [src/app/trails/enade/biblioteca/figures/matematica/CoinTossTree.tsx](../../../src/app/trails/enade/biblioteca/figures/matematica/CoinTossTree.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CoinTossTree`, `coinTossTree`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/matematica/DirectInverseVariation.tsx

Source: [src/app/trails/enade/biblioteca/figures/matematica/DirectInverseVariation.tsx](../../../src/app/trails/enade/biblioteca/figures/matematica/DirectInverseVariation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DirectInverseVariation`, `directInverseVariation`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/matematica/index.ts

Source: [src/app/trails/enade/biblioteca/figures/matematica/index.ts](../../../src/app/trails/enade/biblioteca/figures/matematica/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `./CentralTendencyShapes`, `./ChartReading`, `./CoinTossTree`, `./DirectInverseVariation`, `../types`.

## src/app/trails/enade/biblioteca/figures/poo/BankAccountClass.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/BankAccountClass.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/BankAccountClass.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BankAccountClass`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/DependencyInversion.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/DependencyInversion.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/DependencyInversion.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DependencyInversion`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/FlightStrategy.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/FlightStrategy.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/FlightStrategy.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `FlightStrategy`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/PrinterGeneralization.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/PrinterGeneralization.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/PrinterGeneralization.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `PrinterGeneralization`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/StockObserver.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/StockObserver.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/StockObserver.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StockObserver`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/StructuralRelationships.tsx

Source: [src/app/trails/enade/biblioteca/figures/poo/StructuralRelationships.tsx](../../../src/app/trails/enade/biblioteca/figures/poo/StructuralRelationships.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StructuralRelationships`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/poo/index.ts

Source: [src/app/trails/enade/biblioteca/figures/poo/index.ts](../../../src/app/trails/enade/biblioteca/figures/poo/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./BankAccountClass`, `./DependencyInversion`, `./FlightStrategy`, `./PrinterGeneralization`, `./StockObserver`, `./StructuralRelationships`.

## src/app/trails/enade/biblioteca/figures/primitives.tsx

Source: [src/app/trails/enade/biblioteca/figures/primitives.tsx](../../../src/app/trails/enade/biblioteca/figures/primitives.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `asLines`, `Diagram`, `Text`, `BoxText`, `Node`, `ArrowMarker`, `Arrow`, `Phase`, `Swimlane`, `Note`, `Diamond`, `UmlClass`, `Actor`, `UseCase`, `Lifeline`, `Activation`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/figures/rup/RupHumpChart.tsx

Source: [src/app/trails/enade/biblioteca/figures/rup/RupHumpChart.tsx](../../../src/app/trails/enade/biblioteca/figures/rup/RupHumpChart.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RupHumpChart`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/rup/RupIteration.tsx

Source: [src/app/trails/enade/biblioteca/figures/rup/RupIteration.tsx](../../../src/app/trails/enade/biblioteca/figures/rup/RupIteration.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RupIteration`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/rup/RupMilestoneTimeline.tsx

Source: [src/app/trails/enade/biblioteca/figures/rup/RupMilestoneTimeline.tsx](../../../src/app/trails/enade/biblioteca/figures/rup/RupMilestoneTimeline.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RupMilestoneTimeline`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/rup/RupUseCaseArtifacts.tsx

Source: [src/app/trails/enade/biblioteca/figures/rup/RupUseCaseArtifacts.tsx](../../../src/app/trails/enade/biblioteca/figures/rup/RupUseCaseArtifacts.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `RupUseCaseArtifacts`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/rup/index.ts

Source: [src/app/trails/enade/biblioteca/figures/rup/index.ts](../../../src/app/trails/enade/biblioteca/figures/rup/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./RupUseCaseArtifacts`, `./RupMilestoneTimeline`, `./RupIteration`, `./RupHumpChart`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/CloudResponsibilityMatrix.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/CloudResponsibilityMatrix.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/CloudResponsibilityMatrix.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CloudResponsibilityMatrix`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DigitalSignatureFlow.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DigitalSignatureFlow.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DigitalSignatureFlow.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DigitalSignatureFlow`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DnsRecursiveLookup.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DnsRecursiveLookup.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/DnsRecursiveLookup.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `DnsRecursiveLookup`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/OsiTcpIpStack.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/OsiTcpIpStack.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/OsiTcpIpStack.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `OsiTcpIpStack`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/ProcessStateDiagram.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/ProcessStateDiagram.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/ProcessStateDiagram.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ProcessStateDiagram`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualAddressTranslation.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualAddressTranslation.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualAddressTranslation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `VirtualAddressTranslation`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualMachinesAndContainers.tsx

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualMachinesAndContainers.tsx](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/VirtualMachinesAndContainers.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `VirtualMachinesAndContainers`, `title`, `alt`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/so-redes-seguranca/index.ts

Source: [src/app/trails/enade/biblioteca/figures/so-redes-seguranca/index.ts](../../../src/app/trails/enade/biblioteca/figures/so-redes-seguranca/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./CloudResponsibilityMatrix`, `./DigitalSignatureFlow`, `./DnsRecursiveLookup`, `./OsiTcpIpStack`, `./ProcessStateDiagram`, `./VirtualAddressTranslation`, `./VirtualMachinesAndContainers`.

## src/app/trails/enade/biblioteca/figures/testes/McCabeFlowGraph.tsx

Source: [src/app/trails/enade/biblioteca/figures/testes/McCabeFlowGraph.tsx](../../../src/app/trails/enade/biblioteca/figures/testes/McCabeFlowGraph.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `McCabeFlowGraph`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/testes/SoftwareTestingStrategy.tsx

Source: [src/app/trails/enade/biblioteca/figures/testes/SoftwareTestingStrategy.tsx](../../../src/app/trails/enade/biblioteca/figures/testes/SoftwareTestingStrategy.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SoftwareTestingStrategy`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/testes/TestingStages.tsx

Source: [src/app/trails/enade/biblioteca/figures/testes/TestingStages.tsx](../../../src/app/trails/enade/biblioteca/figures/testes/TestingStages.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TestingStages`, `details`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/testes/index.ts

Source: [src/app/trails/enade/biblioteca/figures/testes/index.ts](../../../src/app/trails/enade/biblioteca/figures/testes/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./McCabeFlowGraph`, `./SoftwareTestingStrategy`, `./TestingStages`.

## src/app/trails/enade/biblioteca/figures/types.ts

Source: [src/app/trails/enade/biblioteca/figures/types.ts](../../../src/app/trails/enade/biblioteca/figures/types.ts)

Domain contracts, validation or catalog; tell static types apart from runtime validation.

Symbols found: `FigureSource`, `FigureEntry`, `FigureRegistry`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/figures/uml/LoginSequence.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/LoginSequence.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/LoginSequence.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LoginSequence`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/OrderStateMachine.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/OrderStateMachine.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/OrderStateMachine.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `OrderStateMachine`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/SalesClassModel.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/SalesClassModel.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/SalesClassModel.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `SalesClassModel`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/ShippingActivity.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/ShippingActivity.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/ShippingActivity.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ShippingActivity`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/UmlDiagramFamilies.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/UmlDiagramFamilies.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/UmlDiagramFamilies.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `UmlDiagramFamilies`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/UseCaseNotation.tsx

Source: [src/app/trails/enade/biblioteca/figures/uml/UseCaseNotation.tsx](../../../src/app/trails/enade/biblioteca/figures/uml/UseCaseNotation.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `UseCaseNotation`, `description`.

Declared local dependencies: `../primitives`.

## src/app/trails/enade/biblioteca/figures/uml/index.ts

Source: [src/app/trails/enade/biblioteca/figures/uml/index.ts](../../../src/app/trails/enade/biblioteca/figures/uml/index.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `figures`.

Declared local dependencies: `../types`, `./LoginSequence`, `./OrderStateMachine`, `./SalesClassModel`, `./ShippingActivity`, `./UmlDiagramFamilies`, `./UseCaseNotation`.

## src/app/trails/enade/biblioteca/layout.tsx

Source: [src/app/trails/enade/biblioteca/layout.tsx](../../../src/app/trails/enade/biblioteca/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: `LibraryLayout`.

Declared local dependencies: `@/components/MarkdownRenderer.css`, `@/lib/enade/hub.server`, `./_components/LibraryFrame`.

External integrations/imports: `react`, `katex/dist/katex.min.css`.

Contract comments in the source:

> The library keeps its navigation tree mounted while moving between articles.

## src/app/trails/enade/biblioteca/loading.tsx

Source: [src/app/trails/enade/biblioteca/loading.tsx](../../../src/app/trails/enade/biblioteca/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/ui.module.css`.

## src/app/trails/enade/biblioteca/page.tsx

Source: [src/app/trails/enade/biblioteca/page.tsx](../../../src/app/trails/enade/biblioteca/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LibraryHome`, `metadata`.

Declared local dependencies: `@/lib/enade/library/load`, `@/lib/enade/hub.server`, `@/lib/enade/topics`, `./_components/IconTile`, `@/lib/enade/library/title`, `./_components/gallery.module.css`, `@/lib/enade/format`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/biblioteca/widgets/BPlusTree.tsx

Source: [src/app/trails/enade/biblioteca/widgets/BPlusTree.tsx](../../../src/app/trails/enade/biblioteca/widgets/BPlusTree.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BPlusTree`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/BaseConverter.tsx

Source: [src/app/trails/enade/biblioteca/widgets/BaseConverter.tsx](../../../src/app/trails/enade/biblioteca/widgets/BaseConverter.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BaseConverter`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/BigO.tsx

Source: [src/app/trails/enade/biblioteca/widgets/BigO.tsx](../../../src/app/trails/enade/biblioteca/widgets/BigO.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BigO`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/BinarySearchTree.tsx

Source: [src/app/trails/enade/biblioteca/widgets/BinarySearchTree.tsx](../../../src/app/trails/enade/biblioteca/widgets/BinarySearchTree.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `insert`, `remove`, `path`, `height`, `layout`, `BinarySearchTree`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/Cyclomatic.tsx

Source: [src/app/trails/enade/biblioteca/widgets/Cyclomatic.tsx](../../../src/app/trails/enade/biblioteca/widgets/Cyclomatic.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Cyclomatic`.

Declared local dependencies: `@/lib/enade/flowgraph`, `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/GraphTraversal.tsx

Source: [src/app/trails/enade/biblioteca/widgets/GraphTraversal.tsx](../../../src/app/trails/enade/biblioteca/widgets/GraphTraversal.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `neighbors`, `bfs`, `dfs`, `GraphTraversal`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/HashTable.tsx

Source: [src/app/trails/enade/biblioteca/widgets/HashTable.tsx](../../../src/app/trails/enade/biblioteca/widgets/HashTable.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `HashTable`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/LayersFlow.tsx

Source: [src/app/trails/enade/biblioteca/widgets/LayersFlow.tsx](../../../src/app/trails/enade/biblioteca/widgets/LayersFlow.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LayersFlow`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/LifecycleCurves.tsx

Source: [src/app/trails/enade/biblioteca/widgets/LifecycleCurves.tsx](../../../src/app/trails/enade/biblioteca/widgets/LifecycleCurves.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `ChangeCostCurve`, `BathtubCurve`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/LinkedList.tsx

Source: [src/app/trails/enade/biblioteca/widgets/LinkedList.tsx](../../../src/app/trails/enade/biblioteca/widgets/LinkedList.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LinkedList`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/LorenzGini.tsx

Source: [src/app/trails/enade/biblioteca/widgets/LorenzGini.tsx](../../../src/app/trails/enade/biblioteca/widgets/LorenzGini.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `LorenzGini`.

Declared local dependencies: `@/lib/enade/economics`, `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/OsiLayers.tsx

Source: [src/app/trails/enade/biblioteca/widgets/OsiLayers.tsx](../../../src/app/trails/enade/biblioteca/widgets/OsiLayers.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `OsiLayers`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/ProcessSpirals.tsx

Source: [src/app/trails/enade/biblioteca/widgets/ProcessSpirals.tsx](../../../src/app/trails/enade/biblioteca/widgets/ProcessSpirals.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `BoehmSpiral`, `RequirementsSpiral`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/RupWhale.tsx

Source: [src/app/trails/enade/biblioteca/widgets/RupWhale.tsx](../../../src/app/trails/enade/biblioteca/widgets/RupWhale.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `hump`, `RupWhale`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/Scheduling.tsx

Source: [src/app/trails/enade/biblioteca/widgets/Scheduling.tsx](../../../src/app/trails/enade/biblioteca/widgets/Scheduling.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Scheduling`.

Declared local dependencies: `@/lib/enade/scheduling`, `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/Sorting.tsx

Source: [src/app/trails/enade/biblioteca/widgets/Sorting.tsx](../../../src/app/trails/enade/biblioteca/widgets/Sorting.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `frames`, `range`, `Sorting`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/StackQueue.tsx

Source: [src/app/trails/enade/biblioteca/widgets/StackQueue.tsx](../../../src/app/trails/enade/biblioteca/widgets/StackQueue.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StackQueue`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/StatsCalculator.tsx

Source: [src/app/trails/enade/biblioteca/widgets/StatsCalculator.tsx](../../../src/app/trails/enade/biblioteca/widgets/StatsCalculator.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `StatsCalculator`.

Declared local dependencies: `@/lib/enade/statistics`, `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/TruthTable.tsx

Source: [src/app/trails/enade/biblioteca/widgets/TruthTable.tsx](../../../src/app/trails/enade/biblioteca/widgets/TruthTable.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `TruthTable`.

Declared local dependencies: `@/lib/enade/logic`, `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/UmlDiagrams.tsx

Source: [src/app/trails/enade/biblioteca/widgets/UmlDiagrams.tsx](../../../src/app/trails/enade/biblioteca/widgets/UmlDiagrams.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Markers`, `Actor`, `UseCase`, `Box`, `Label`, `UmlDiagram`, `UML_DIAGRAMS`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/VModel.tsx

Source: [src/app/trails/enade/biblioteca/widgets/VModel.tsx](../../../src/app/trails/enade/biblioteca/widgets/VModel.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `VModel`, `IncrementalTimeline`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/Venn.tsx

Source: [src/app/trails/enade/biblioteca/widgets/Venn.tsx](../../../src/app/trails/enade/biblioteca/widgets/Venn.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Venn`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `react`.

## src/app/trails/enade/biblioteca/widgets/Widget.tsx

Source: [src/app/trails/enade/biblioteca/widgets/Widget.tsx](../../../src/app/trails/enade/biblioteca/widgets/Widget.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Widget`, `WIDGETS`.

Declared local dependencies: `./widgets.module.css`.

External integrations/imports: `next/dynamic`, `react`.

Contract comments in the source:

> Interactive pieces referenced from Markdown as `::widget name key=value`.

## src/app/trails/enade/biblioteca/widgets/widgets.module.css

Source: [src/app/trails/enade/biblioteca/widgets/widgets.module.css](../../../src/app/trails/enade/biblioteca/widgets/widgets.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/erros/loading.tsx

Source: [src/app/trails/enade/erros/loading.tsx](../../../src/app/trails/enade/erros/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/erros/page.tsx

Source: [src/app/trails/enade/erros/page.tsx](../../../src/app/trails/enade/erros/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `ErrorNotebookPage`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/simulator`, `@/lib/enade/feedback`, `@/lib/enade/topics`, `@/lib/enade/srs`, `@/lib/enade/format`, `../_components/EnadeShell`, `../_components/StartAttemptButton`, `../_components/ui.module.css`.

External integrations/imports: `next/link`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/evolucao/Evolution.module.css

Source: [src/app/trails/enade/evolucao/Evolution.module.css](../../../src/app/trails/enade/evolucao/Evolution.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/app/trails/enade/evolucao/loading.tsx

Source: [src/app/trails/enade/evolucao/loading.tsx](../../../src/app/trails/enade/evolucao/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/evolucao/page.tsx

Source: [src/app/trails/enade/evolucao/page.tsx](../../../src/app/trails/enade/evolucao/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `weekLabel`, `monthLabel`, `EvolutionPage`, `OverviewMetrics`, `TopicTable`, `TopicList`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/stats`, `@/lib/enade/simulator`, `@/lib/enade/format`, `../_components/EnadeShell`, `../_components/ActivityHeatmap`, `../_components/Charts`, `../_components/FilterSelect`, `../_components/ui.module.css`, `./Evolution.module.css`.

External integrations/imports: `next/link`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/favoritos/loading.tsx

Source: [src/app/trails/enade/favoritos/loading.tsx](../../../src/app/trails/enade/favoritos/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/favoritos/page.tsx

Source: [src/app/trails/enade/favoritos/page.tsx](../../../src/app/trails/enade/favoritos/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `FavoritesPage`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/simulator`, `@/lib/enade/topics`, `@/lib/enade/format`, `../_components/EnadeShell`, `../_components/FavoriteButton`, `../_components/StartAttemptButton`, `../_components/ui.module.css`.

External integrations/imports: `next/link`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/historico/loading.tsx

Source: [src/app/trails/enade/historico/loading.tsx](../../../src/app/trails/enade/historico/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/historico/page.tsx

Source: [src/app/trails/enade/historico/page.tsx](../../../src/app/trails/enade/historico/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `HistoryPage`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/stats`, `@/lib/enade/attempts`, `@/lib/enade/format`, `@/lib/enade/simulator`, `../_components/EnadeShell`, `../_components/StartAttemptButton`, `../_components/ui.module.css`.

External integrations/imports: `next/link`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/layout.tsx

Source: [src/app/trails/enade/layout.tsx](../../../src/app/trails/enade/layout.tsx)

Shared structure and composition of the descendant pages.

Symbols found: `EnadeLayout`.

Declared local dependencies: `@/lib/enade/hub.server`, `./_components/EnadeFrame`, `./_components/EnadeRail`.

External integrations/imports: `react`.

Contract comments in the source:

> The hub frame (sidebar, section tabs and right rail) lives here so it stays mounted
> while moving between sections: only the page below swaps, and loading states render inside it.

## src/app/trails/enade/loading.tsx

Source: [src/app/trails/enade/loading.tsx](../../../src/app/trails/enade/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `./_components/HubSkeleton`.

## src/app/trails/enade/page.tsx

Source: [src/app/trails/enade/page.tsx](../../../src/app/trails/enade/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `EnadeOverviewPage`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/stats`, `@/lib/enade/recommendations`, `@/lib/enade/topics`, `@/lib/enade/format`, `../trailCoursePreferences`, `./_components/EnadeShell`, `./_components/CoursePreference`, `./_components/StartAttemptButton`, `./_components/Recommendations`, `./_components/ui.module.css`, `./Overview.module.css`.

External integrations/imports: `next/link`, `next/headers`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/personalizado/page.tsx

Source: [src/app/trails/enade/personalizado/page.tsx](../../../src/app/trails/enade/personalizado/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `LegacyCustomPage`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/hub.server`, `@/lib/enade/attempts.server`.

External integrations/imports: `next/navigation`.

Contract comments in the source:

> The former single custom slot: resume the running custom attempt or configure a new one.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/questoes/[id]/page.tsx

Source: [src/app/trails/enade/questoes/[id]/page.tsx](../../../src/app/trails/enade/questoes/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `QuestionPage`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/hub.server`, `@/lib/enade/simulator`, `@/lib/enade/topics`, `@/lib/enade/aids.server`, `@/lib/enade/format`, `@/lib/enade/discursive`, `../../_components/EnadeShell`, `../../_components/StartAttemptButton`, `../../_components/FavoriteButton`, `../../_components/QuestionDetail`, `../../_components/ui.module.css`.

External integrations/imports: `next/link`, `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/questoes/loading.tsx

Source: [src/app/trails/enade/questoes/loading.tsx](../../../src/app/trails/enade/questoes/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/questoes/page.tsx

Source: [src/app/trails/enade/questoes/page.tsx](../../../src/app/trails/enade/questoes/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `QuestionBankPage`, `metadata`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/hub.server`, `@/lib/enade/simulator`, `@/lib/enade/topics`, `@/lib/enade/insights`, `../_components/EnadeShell`, `../_components/FilterSelect`, `../_components/StartAttemptButton`, `../_components/FavoriteButton`, `../_components/ui.module.css`.

External integrations/imports: `next/link`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/revisao/loading.tsx

Source: [src/app/trails/enade/revisao/loading.tsx](../../../src/app/trails/enade/revisao/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/revisao/page.tsx

Source: [src/app/trails/enade/revisao/page.tsx](../../../src/app/trails/enade/revisao/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `SmartReviewPage`, `metadata`.

Declared local dependencies: `@/lib/enade/hub.server`, `@/lib/enade/stats`, `@/lib/enade/recommendations`, `@/lib/enade/topics`, `@/lib/enade/format`, `@/lib/enade/srs`, `../_components/EnadeShell`, `../_components/StartAttemptButton`, `../_components/Recommendations`, `../_components/Charts`, `../_components/ui.module.css`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/simulados/[id]/page.tsx

Source: [src/app/trails/enade/simulados/[id]/page.tsx](../../../src/app/trails/enade/simulados/[id]/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `AttemptPage`, `metadata`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/hub.server`, `@/lib/enade/simulator-schema`, `@/lib/enade/simulator`, `@/lib/enade/attempts`, `@/lib/enade/aids.server`, `../../EnadeSimulation`.

External integrations/imports: `next/navigation`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/simulados/loading.tsx

Source: [src/app/trails/enade/simulados/loading.tsx](../../../src/app/trails/enade/simulados/loading.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Loading`.

Declared local dependencies: `../_components/HubSkeleton`.

## src/app/trails/enade/simulados/page.tsx

Source: [src/app/trails/enade/simulados/page.tsx](../../../src/app/trails/enade/simulados/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `SimulationsPage`, `metadata`.

Declared local dependencies: `@/lib/prisma`, `@/lib/enade/exams.json`, `@/lib/enade/simulator`, `@/lib/enade/stats`, `@/lib/enade/attempts`, `@/lib/enade/format`, `@/lib/enade/topics`, `@/lib/enade/hub.server`, `../_components/EnadeShell`, `../_components/StartAttemptButton`, `../_components/DiscardAttemptButton`, `../_components/TopicPractice`, `../EnadeConfiguration`, `../_components/ui.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/enade/useEnadeSession.ts

Source: [src/app/trails/enade/useEnadeSession.ts](../../../src/app/trails/enade/useEnadeSession.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `newEnadeSeed`, `useAttemptSync`, `useEnadeSession`, `act`.

Declared local dependencies: `@/lib/enade/types`, `@/lib/enade/simulator`, `@/lib/enade/simulator-schema`, `@/lib/enade/feedback`.

External integrations/imports: `react`.

Contract comments in the source:

> Autosave for one attempt: the browser keeps a draft immediately and the
> account copy is synced shortly after every change (and on tab hide). The
> server keeps whichever snapshot is newest, so two tabs cannot regress it.

## src/app/trails/mascotSprites.ts

Source: [src/app/trails/mascotSprites.ts](../../../src/app/trails/mascotSprites.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `preloadMascotSprites`, `MascotDirection`, `MASCOT_SPRITE_FRAMES`, `MASCOT_IDLE_FRAMES`, `ALL_MASCOT_SPRITES`.

Contract comments in the source:

> The idle set is intentionally separate from the walking set. Walking keeps
> the compact three/four-frame sprite animation, while a settled mascot uses
> the supplied directional idle poses and never reuses a walk frame.

## src/app/trails/page.tsx

Source: [src/app/trails/page.tsx](../../../src/app/trails/page.tsx)

App Router page entry; loads or composes the experience of this route.

Symbols found: `firstSearchValue`, `TrailsPage`, `revalidate`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/app/trails/trailCoursePreferences`, `@/app/trails/trailCurriculum`, `@/app/trails/trailDailyProgress`, `@/lib/auth`, `@/lib/learning/repository`, `@/lib/prisma`, `@/app/trails/TrailsContent`, `@/lib/learning/catalog`, `./trailRailStats`, `@/lib/learning/rewards`, `./AdventureEntry`, `@/lib/lessons/game`, `@/lib/learning/boss-ids`.

External integrations/imports: `next/navigation`, `next/headers`.

Tests associated by name: [src/app/certificates/page.test.tsx](../../../src/app/certificates/page.test.tsx), [src/app/feed/page.test.tsx](../../../src/app/feed/page.test.tsx), [src/app/notifications/page.test.tsx](../../../src/app/notifications/page.test.tsx), [src/app/page.test.tsx](../../../src/app/page.test.tsx), [src/app/post/[id]/page.test.tsx](../../../src/app/post/[id]/page.test.tsx), [src/app/post/[id]/reply/[answerId]/page.test.tsx](../../../src/app/post/[id]/reply/[answerId]/page.test.tsx), [src/app/settings/page.test.tsx](../../../src/app/settings/page.test.tsx), [src/app/trails/enade/[year]/page.test.tsx](../../../src/app/trails/enade/[year]/page.test.tsx), [src/app/trails/enade/evolucao/page.test.tsx](../../../src/app/trails/enade/evolucao/page.test.tsx). Other integration tests may cover this module.

## src/app/trails/trailCourseKnowledge.ts

Source: [src/app/trails/trailCourseKnowledge.ts](../../../src/app/trails/trailCourseKnowledge.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getCourseKnowledgeNodes`, `getCourseLearningPaths`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/lib/learning/types`.

Tests associated by name: [src/app/trails/**tests**/trailCourseKnowledge.test.ts](../../../src/app/trails/__tests__/trailCourseKnowledge.test.ts). Other integration tests may cover this module.

## src/app/trails/trailCoursePreferences.ts

Source: [src/app/trails/trailCoursePreferences.ts](../../../src/app/trails/trailCoursePreferences.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `parseTrailCoursePreferences`, `serializeTrailCoursePreferences`, `TRAIL_COURSE_PREFERENCES_COOKIE`, `TrailCoursePreferences`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`.

Tests associated by name: [src/app/trails/**tests**/trailCoursePreferences.test.ts](../../../src/app/trails/__tests__/trailCoursePreferences.test.ts). Other integration tests may cover this module.

## src/app/trails/trailCurriculum.ts

Source: [src/app/trails/trailCurriculum.ts](../../../src/app/trails/trailCurriculum.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `sentenceCase`, `sentenceSubject`, `describeUnit`, `defineCurriculum`, `buildTrailLessonId`, `buildTrailCodeLessonId`, `parseTrailLessonId`, `parseTrailLessonStepId`, `getCompletedTrailLessonIds`, `inferCurriculum`, `getTrailCurriculum`, `findCurriculumUnit`, `findCurriculumUnitByTitle`, `TrailActivityKind`, `TrailCurriculumUnit`, `TrailCurriculumSection`, `TrailCurriculum`, `CURRICULUM_BY_SLUG`, `TRAIL_CURRICULUM_STEPS_PER_LESSON`, `TRAIL_CODE_CHALLENGE_STEPS_PER_LESSON`.

Declared local dependencies: `@/lib/learning/types`.

Tests associated by name: [src/app/trails/**tests**/trailCurriculum.test.ts](../../../src/app/trails/__tests__/trailCurriculum.test.ts). Other integration tests may cover this module.

## src/app/trails/trailCurriculumEnglish.ts

Source: [src/app/trails/trailCurriculumEnglish.ts](../../../src/app/trails/trailCurriculumEnglish.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `lowerFirst`, `englishSubject`, `translateCurriculumText`, `localizeActivityKind`, `describeUnitInEnglish`, `localizeUnit`, `localizeTrailCurriculum`, `TRAIL_ACTIVITY_KIND_EN`, `TRAIL_CURRICULUM_EN`.

Declared local dependencies: `./trailCurriculum`.

Contract comments in the source:

> English copy for every curriculum title, section goal and unit title (keyed by the pt-BR text).

> Returns an English copy of the curriculum for display; the pt-BR source stays the identity.

Tests associated by name: [src/app/trails/**tests**/trailCurriculumEnglish.test.ts](../../../src/app/trails/__tests__/trailCurriculumEnglish.test.ts). Other integration tests may cover this module.

## src/app/trails/trailDailyProgress.ts

Source: [src/app/trails/trailDailyProgress.ts](../../../src/app/trails/trailDailyProgress.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `calculateTrailDailyProgress`.

Declared local dependencies: `@/app/trails/trailCurriculum`.

Tests associated by name: [src/app/trails/**tests**/trailDailyProgress.test.ts](../../../src/app/trails/__tests__/trailDailyProgress.test.ts). Other integration tests may cover this module.

## src/app/trails/trailMascotAvatar.tsx

Source: [src/app/trails/trailMascotAvatar.tsx](../../../src/app/trails/trailMascotAvatar.tsx)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `useTrailMascotAvatar`, `TrailMascotAvatarProvider`.

Declared local dependencies: `@/lib/mundinho/types`.

External integrations/imports: `react`.

Contract comments in the source:

> The learner's own Mundinho hero, who walks the trail in place of a generic mascot.

## src/app/trails/trailMascotProgress.ts

Source: [src/app/trails/trailMascotProgress.ts](../../../src/app/trails/trailMascotProgress.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getTrailMascotProgressKey`, `rememberTrailMascotDeparture`, `rememberTrailMascotReturn`, `readPendingTrailMascotMovement`, `clearPendingTrailMascotMovement`, `PendingMascotMovement`.

## src/app/trails/trailMascotRoute.ts

Source: [src/app/trails/trailMascotRoute.ts](../../../src/app/trails/trailMascotRoute.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `mascotStandPoint`, `cubic`, `quadratic`, `sampleConnectors`, `buildMascotRoute`, `JOURNEY_CONNECTOR_BEND`, `MASCOT_FOOT_ANCHOR`, `MascotNodeBox`, `MascotSpriteSize`.

Declared local dependencies: `./trailPath`.

Contract comments in the source:

> Vertical share of the row gap held by each control point of the dotted map
> connector (`M 0 0 C 0 b 100 1-b 100 100`). The mascot walks the same curve.

> The mascot's feet sit at 88% of the sprite height (`translate(-50%, -88%)`).

> Node centre, in container coordinates.

> Map stops alternate sides and keep their label on the inner side, so the
> mascot stands on the outer side. `null` for layouts without sides, where
> the mascot keeps standing on top of the node.

> Gap above the node for layouts without sides.

> Where the mascot's feet rest while it idles at a node.

> Points along the dotted connectors joining consecutive node centres.

> Walking route from the first box to the last, through every box between.
> On the map it steps out from beside the start node, follows the dotted
> connector between rows and steps around the destination to stand beside
> it, so the sprite never walks across labels.

Tests associated by name: [src/app/trails/**tests**/trailMascotRoute.test.ts](../../../src/app/trails/__tests__/trailMascotRoute.test.ts). Other integration tests may cover this module.

## src/app/trails/trailPath.ts

Source: [src/app/trails/trailPath.ts](../../../src/app/trails/trailPath.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `distanceBetween`, `catmullRomPoint`, `sampleSmoothPoints`, `createSmoothTrailPath`, `createPolylineTrailPath`, `TrailPoint`, `SmoothTrailPath`, `getPointAtLength`.

Contract comments in the source:

> Distance-addressable path along already-sampled points, joined by straight segments.

## src/app/trails/trailRailStats.ts

Source: [src/app/trails/trailRailStats.ts](../../../src/app/trails/trailRailStats.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `calculateTrailGems`, `getTrailRailStats`, `TrailRailStats`.

Declared local dependencies: `@/lib/gamification/gems`, `@/lib/learning/catalog`, `@/lib/learning/rewards`, `@/lib/prisma`, `./trailDailyProgress`, `./TrailsProgressSidebar`.

Contract comments in the source:

> Gems shown in the trails rail: the RPG wallet when it exists, otherwise earned completions.

> Numbers for `TrailsProgressSidebar` on pages that don't already load the full trail data.

## src/app/trails/trailSectorVisuals.ts

Source: [src/app/trails/trailSectorVisuals.ts](../../../src/app/trails/trailSectorVisuals.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getTrailSectorAccent`, `getTrailSectorRegionLabel`.

## src/app/trails/trailTheme.ts

Source: [src/app/trails/trailTheme.ts](../../../src/app/trails/trailTheme.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `getSectionTheme`, `TrailSectionTheme`, `SECTION_THEMES`.

## src/app/trails/useResponsiveTrailViewMode.ts

Source: [src/app/trails/useResponsiveTrailViewMode.ts](../../../src/app/trails/useResponsiveTrailViewMode.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `resolveTrailViewMode`, `useResponsiveTrailViewMode`, `TrailViewMode`, `MOBILE_TRAIL_ONLY_QUERY`.

External integrations/imports: `react`.

## src/app/trails/useTrailMascot.ts

Source: [src/app/trails/useTrailMascot.ts](../../../src/app/trails/useTrailMascot.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `boxInContainer`, `readSpriteSize`, `readTrailLayout`, `resolveCurrentNodeKey`, `createRoute`, `applyPosition`, `isHorizontal`, `resolveMascotMovementRange`, `chooseMascotDirection`, `findScrollableAncestor`, `followMascotWithCamera`, `playArrivalEffect`, `useTrailMascot`, `MascotPose`.

Declared local dependencies: `./mascotSprites`, `./trailMascotProgress`, `./trailPath`, `./trailMascotRoute`.

External integrations/imports: `react`.

Contract comments in the source:

> Long routes (several rows, or across a unit) speed up instead of dragging on.

> How often a standing mascot checks whether a dialog now covers it.

> Which way the hero faces and whether it is walking; the sprite animates each pose itself.

> The drawn hero, bounced on arrival.

> One continuous route through every waypoint (bosses included) between two nodes.

# Code: state and infrastructure

[Index](README.md) · [Manual](../README.md)

## src/contexts/LanguageContext.tsx

Source: [src/contexts/LanguageContext.tsx](../../../src/contexts/LanguageContext.tsx)

Context/provider of state shared between components.

Symbols found: `getInitialLanguage`, `LanguageProvider`, `useLanguage`.

Declared local dependencies: `@/i18n/translations`.

External integrations/imports: `react`.

Tests associated by name: [src/contexts/**tests**/LanguageContext.test.tsx](../../../src/contexts/__tests__/LanguageContext.test.tsx). Other integration tests may cover this module.

## src/contexts/MusicPlayerContext.tsx

Source: [src/contexts/MusicPlayerContext.tsx](../../../src/contexts/MusicPlayerContext.tsx)

Context/provider of state shared between components.

Symbols found: `isSameTrack`, `MusicPlayerProvider`, `useMusicPlayer`, `useMusicPlayerControls`, `ActiveTrack`, `PlaybackSource`.

Declared local dependencies: `@/lib/spotify-web-playback`, `@/lib/client/spotify-connection`.

External integrations/imports: `react`.

Contract comments in the source:

> `account`: full tracks through the listener's own connected Spotify Premium
> account (Web Playback SDK). `preview`: Spotify's 30-second preview, played in
> our own player for everyone else.

> Spotify has no preview for the current track (or it failed to load).

> The last position we saw counts as "at the end" within this margin. Position
> polls arrive once per second, so the final one lands up to ~1s before the end.

> Plays once inside a tap so Safari lets this element start audio later on.

> The current track plays its preview in our audio element.

> Preview URL loaded in the audio element; events from anything else are ignored.

> Set when the track played to the end, until the listener plays again.

> Runs inside the tap so later play() calls still work after awaiting fetch.

> No Premium playback for this track: play its preview in our own player.

> The track played once to the end: stop there instead of letting Spotify's
> autoplay continue with another song, and rewind so play starts it again.

Tests associated by name: [src/contexts/**tests**/MusicPlayerContext.test.tsx](../../../src/contexts/__tests__/MusicPlayerContext.test.tsx). Other integration tests may cover this module.

## src/hooks/use-auto-resize-textarea.ts

Source: [src/hooks/use-auto-resize-textarea.ts](../../../src/hooks/use-auto-resize-textarea.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useAutoResizeTextarea`.

External integrations/imports: `react`.

Contract comments in the source:

> Keeps a textarea's height in sync with its content, growing up to `maxHeight`.
> Based on the KokonutUI AI Input pattern (`useAutoResizeTextarea`).

## src/hooks/useCharCounter.ts

Source: [src/hooks/useCharCounter.ts](../../../src/hooks/useCharCounter.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useCharCounter`.

External integrations/imports: `react`.

## src/hooks/useComposeExpansion.ts

Source: [src/hooks/useComposeExpansion.ts](../../../src/hooks/useComposeExpansion.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useComposeExpansion`.

External integrations/imports: `react`.

## src/hooks/useDuelRealtime.ts

Source: [src/hooks/useDuelRealtime.ts](../../../src/hooks/useDuelRealtime.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useDuelRealtime`, `DuelPlayerPresence`, `OpponentLiveState`.

Declared local dependencies: `@/lib/supabase/client`.

External integrations/imports: `react`.

## src/hooks/useHydrationSafeRelativeTime.ts

Source: [src/hooks/useHydrationSafeRelativeTime.ts](../../../src/hooks/useHydrationSafeRelativeTime.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useHydrationSafeRelativeTime`.

Declared local dependencies: `@/contexts/LanguageContext`, `@/lib/date`.

External integrations/imports: `react`.

## src/hooks/useInfiniteScroll.ts

Source: [src/hooks/useInfiniteScroll.ts](../../../src/hooks/useInfiniteScroll.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useInfiniteScroll`.

External integrations/imports: `react`.

## src/hooks/useLevelUp.ts

Source: [src/hooks/useLevelUp.ts](../../../src/hooks/useLevelUp.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useLevelUp`.

Declared local dependencies: `./useReducedMotion`.

External integrations/imports: `react`.

## src/hooks/useLongPress.ts

Source: [src/hooks/useLongPress.ts](../../../src/hooks/useLongPress.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useLongPress`.

External integrations/imports: `react`.

## src/hooks/useOptimisticPost.ts

Source: [src/hooks/useOptimisticPost.ts](../../../src/hooks/useOptimisticPost.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useOptimisticPost`.

External integrations/imports: `react`.

## src/hooks/usePlatformPresence.ts

Source: [src/hooks/usePlatformPresence.ts](../../../src/hooks/usePlatformPresence.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `usePlatformPresence`.

Declared local dependencies: `@/lib/platform-presence`.

External integrations/imports: `react`.

## src/hooks/usePostBookmark.ts

Source: [src/hooks/usePostBookmark.ts](../../../src/hooks/usePostBookmark.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useBookmark`, `usePostBookmark`, `useAnswerBookmark`.

Declared local dependencies: `@/lib/client/post-bookmarks`.

External integrations/imports: `react`.

Contract comments in the source:

> Each reply has its own saved state, so saving one never saves the rest of the thread.

## src/hooks/usePostPin.ts

Source: [src/hooks/usePostPin.ts](../../../src/hooks/usePostPin.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `usePostPin`.

Declared local dependencies: `@/lib/client/post-pins`.

External integrations/imports: `react`.

Contract comments in the source:

> Pinned state of one post, kept in sync with every other surface showing it.
> Pinning a post unpins the owner's previous one, so other pins of theirs reset.

## src/hooks/usePostTypeToggle.ts

Source: [src/hooks/usePostTypeToggle.ts](../../../src/hooks/usePostTypeToggle.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `usePostTypeToggle`.

External integrations/imports: `react`.

## src/hooks/usePrivateChat.ts

Source: [src/hooks/usePrivateChat.ts](../../../src/hooks/usePrivateChat.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `usePrivateChat`.

Declared local dependencies: `@/lib/profile-customization`.

External integrations/imports: `react`.

## src/hooks/useReactionBurst.ts

Source: [src/hooks/useReactionBurst.ts](../../../src/hooks/useReactionBurst.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useReactionBurst`.

Declared local dependencies: `./useReducedMotion`.

External integrations/imports: `react`.

## src/hooks/useReducedMotion.ts

Source: [src/hooks/useReducedMotion.ts](../../../src/hooks/useReducedMotion.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useReducedMotion`.

External integrations/imports: `react`.

## src/hooks/useSavedAccounts.ts

Source: [src/hooks/useSavedAccounts.ts](../../../src/hooks/useSavedAccounts.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useSavedAccounts`, `AccountInfo`.

Declared local dependencies: `@/lib/client/current-user`.

External integrations/imports: `react`.

## src/hooks/useSearchWithDebounce.ts

Source: [src/hooks/useSearchWithDebounce.ts](../../../src/hooks/useSearchWithDebounce.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useSearchWithDebounce`.

External integrations/imports: `react`.

## src/hooks/useSoundEffects.ts

Source: [src/hooks/useSoundEffects.ts](../../../src/hooks/useSoundEffects.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `playSoundPreview`, `useSoundPreference`, `useSoundEffects`.

Declared local dependencies: `../lib/platform-sounds`.

External integrations/imports: `react`.

Contract comments in the source:

> Explicit settings preview, including when the saved preference is disabled.

> The saved "Efeitos sonoros" setting, kept in sync when Settings changes it.

## src/hooks/useTextToSpeech.ts

Source: [src/hooks/useTextToSpeech.ts](../../../src/hooks/useTextToSpeech.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useTextToSpeech`.

External integrations/imports: `react`.

## src/hooks/useXPFloat.ts

Source: [src/hooks/useXPFloat.ts](../../../src/hooks/useXPFloat.ts)

Hook that reuses state, effects or interface integration.

Symbols found: `useXPFloat`.

Declared local dependencies: `./useReducedMotion`.

External integrations/imports: `react`.

## src/i18n/translations.ts

Source: [src/i18n/translations.ts](../../../src/i18n/translations.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `Language`, `Translations`, `translations`.

## src/i18n/useLocalizedText.ts

Source: [src/i18n/useLocalizedText.ts](../../../src/i18n/useLocalizedText.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `useLocalizedText`.

Declared local dependencies: `@/contexts/LanguageContext`.

External integrations/imports: `react`.

## src/proxy.ts

Source: [src/proxy.ts](../../../src/proxy.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `proxy`, `config`.

Declared local dependencies: `@/lib/supabase/middleware`, `@/lib/supabase/bearer`, `@/lib/errors`.

External integrations/imports: `next/server`.

## src/services/admin.service.ts

Source: [src/services/admin.service.ts](../../../src/services/admin.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `getDashboardMetrics`, `listUsers`, `updateUserRole`, `listReports`, `dismissReport`, `deleteReportedPost`, `AdminService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/logger`, `@/lib/errors`, `@/lib/security-audit`, `@/lib/event-status`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Get general platform executive metrics for the admin dashboard.

> List users with pagination, search, and role filtering.

> Update a user's role (USER, EVALUATOR, ADMIN, RECRUITER).

> List reports for content moderation.

> Resolve a false positive while keeping the post and retaining the decision.

> Delete reported post and resolve report.

## src/services/block.service.ts

Source: [src/services/block.service.ts](../../../src/services/block.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `hasBlock`, `assertCanInteract`, `block`, `unblock`, `list`, `visibleUserWhere`, `BlockService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Compose inside AND so username, search and following filters stay intact.

Tests associated by name: [src/services/**tests**/block.service.test.ts](../../../src/services/__tests__/block.service.test.ts). Other integration tests may cover this module.

## src/services/chat-privacy.service.ts

Source: [src/services/chat-privacy.service.ts](../../../src/services/chat-privacy.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `readPreferences`, `getChatPrivacy`, `saveChatPrivacy`, `getConversationAccess`, `assertCanSendMessage`.

Declared local dependencies: `@/lib/chat-privacy`, `@/lib/errors`, `@/lib/platform-presence`, `@/lib/prisma`.

## src/services/daily-quiz.service.ts

Source: [src/services/daily-quiz.service.ts](../../../src/services/daily-quiz.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `generateDailyQuiz`.

Declared local dependencies: `@/lib/prisma`, `@/lib/logger`, `@/lib/errors`, `@/lib/post-quiz`.

External integrations/imports: `server-only`.

Contract comments in the source:

> Publish at most one reviewed, post-related question per UTC day, without AI.

## src/services/duel.service.ts

Source: [src/services/duel.service.ts](../../../src/services/duel.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `findMatchmakingOpponent`, `createDuelRequest`, `respondDuelRequest`, `getUserRankTier`, `DuelService`.

Declared local dependencies: `@/lib/prisma`, `./block.service`, `@/lib/logger`, `@/lib/duel-problems`, `./notification.service`, `@/lib/learning/rewards`, `@/lib/duels/problems`, `@/lib/duels/constants`, `@/lib/duels/invitations`, `@/lib/duels/participation-policy`, `@/lib/errors`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Find compatible opponent for matchmaking with progressive tier expansion.

> Create a 72-hour direct duel request to a specific player.

> Respond to a duel request (ACCEPT or REJECT).

## src/services/evaluator.service.ts

Source: [src/services/evaluator.service.ts](../../../src/services/evaluator.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `checkEligibility`, `applyForEvaluator`, `listApplications`, `reviewApplication`, `moderateEvaluator`, `submitDuelEvaluation`, `recoverPendingNotifications`, `EvaluatorService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/logger`, `@/lib/trailsData`, `@/lib/learning/catalog`, `@/lib/xp`, `@/lib/evaluators/policy`, `@/lib/errors`, `@/lib/security-audit`, `@/lib/evaluators/notifications`.

Contract comments in the source:

> Check if a user meets the minimum requirements to become an evaluator.
> Requirement: User must have completed at least 1 full trail (all levels and unit checkpoints) OR has >= 1000 total XP.

> Submit an application to become a code evaluator.

> List all pending evaluator applications for admin review.

> Admin approve or reject an evaluator application.

> Submit a code evaluation for a duel solution.

> Repair earlier undelivered pending work. Deterministic notification IDs make retries safe.

## src/services/event-challenge.service.ts

Source: [src/services/event-challenge.service.ts](../../../src/services/event-challenge.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `list`, `replaceSet`, `findEvent`, `EventChallengeService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/event-challenges`, `@/lib/logger`, `@/lib/event-status`.

Tests associated by name: [src/services/**tests**/event-challenge.service.test.ts](../../../src/services/__tests__/event-challenge.service.test.ts). Other integration tests may cover this module.

## src/services/event.service.ts

Source: [src/services/event.service.ts](../../../src/services/event.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `listEvents`, `getEventById`, `getEventBySlug`, `createEvent`, `participate`, `cancelParticipation`, `deleteEvent`, `EventService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/logger`, `@/lib/learning/rewards`, `@/lib/errors`, `@/lib/event-status`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> List all platform events with filtering and user participation status.

> Get single event by ID with participants leaderboard.

> Get single event by slug with participants leaderboard.

> Create an official event (requires ADMIN or RECRUITER role or community organizer).

> Join an event as a participant.

> Cancel participation in an event.

> Delete an event by creator or admin.

## src/services/feed-preferences.service.ts

Source: [src/services/feed-preferences.service.ts](../../../src/services/feed-preferences.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `loadFeedDefinition`, `feedDefinitionWhere`.

Declared local dependencies: `@/lib/prisma`, `@/lib/onboarding`, `@/lib/feed-preferences`, `@/lib/errors`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Apply exclusions before pagination, so hidden posts never produce short or missing pages.

## src/services/follow-recommendation-shadow.ts

Source: [src/services/follow-recommendation-shadow.ts](../../../src/services/follow-recommendation-shadow.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `recordFollowRecommendationShadow`.

Declared local dependencies: `@/lib/follow-recommendations`, `@/lib/logger`, `./graph-follow-recommendation.service`.

External integrations/imports: `node:util`.

Tests associated by name: [src/services/**tests**/follow-recommendation-shadow.test.ts](../../../src/services/__tests__/follow-recommendation-shadow.test.ts). Other integration tests may cover this module.

## src/services/follow-recommendation.service.ts

Source: [src/services/follow-recommendation.service.ts](../../../src/services/follow-recommendation.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `eligibleUsers`, `followRecommendationSignals`, `getFollowRecommendations`, `hydrateFollowRecommendations`.

Declared local dependencies: `@/lib/prisma`, `@/lib/profile-style`, `@/lib/follow-recommendations`, `./block.service`, `./post-access.service`.

External integrations/imports: `@prisma/client`.

## src/services/follow.service.ts

Source: [src/services/follow.service.ts](../../../src/services/follow.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `toggleFollow`, `FollowService`.

Declared local dependencies: `@/lib/prisma`, `./block.service`, `@/lib/errors`, `@/lib/logger`, `./profile-customization.service`.

## src/services/graph-follow-recommendation.service.ts

Source: [src/services/graph-follow-recommendation.service.ts](../../../src/services/graph-follow-recommendation.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `projectionRevision`, `classify`, `probeGraphFollowRecommendations`, `getFollowRecommendationsWithGraph`.

Declared local dependencies: `@/lib/graph/client`, `@/lib/graph/follow-candidates`, `@/lib/follow-recommendations`, `@/lib/prisma`, `./follow-recommendation.service`.

External integrations/imports: `@prisma/client`, `neo4j-driver`, `zod`.

Contract comments in the source:

> Measure the hybrid path without another PostgreSQL ranking run on failure.

> Experimental entry point. The public handler continues to use the PostgreSQL service.

## src/services/hashtag.service.ts

Source: [src/services/hashtag.service.ts](../../../src/services/hashtag.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `popular`, `PopularHashtag`, `HashtagService`.

Declared local dependencies: `@/lib/prisma`.

Contract comments in the source:

> A hashtag starts after a non-word boundary (so URL fragments like `/#x` and
> HTML entities like `&#123;` are ignored), begins with a letter, and is at most
> 50 characters. Accented letters are included through the POSIX classes.

> Most used hashtags in public posts the viewer is allowed to see.

## src/services/index.ts

Source: [src/services/index.ts](../../../src/services/index.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `./xp.service`, `./notification.service`, `./post.service`, `./quiz.service`, `./reaction.service`, `./search.service`, `./follow.service`.

## src/services/job-activity.service.ts

Source: [src/services/job-activity.service.ts](../../../src/services/job-activity.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `duelAssignment`, `getRecruitmentActivities`, `assignRecruitmentActivity`, `recruitmentActivity`, `syncRecruitmentResultsSafely`, `isTechnicalStage`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/mobile/company-access`, `@/lib/job-availability`, `@/lib/duels/problems`, `@/lib/duels/constants`, `@/lib/duels/participation-policy`, `@/lib/security-audit`, `@/lib/logger`.

External integrations/imports: `server-only`, `zod`.

## src/services/job.service.ts

Source: [src/services/job.service.ts](../../../src/services/job.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `listJobs`, `getJobApplications`, `getJobById`, `createJob`, `applyForJob`, `updateApplicationStage`, `createCompany`, `updateCompany`, `deleteCompany`, `deleteJob`, `JobService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/mobile/company-access`, `@/lib/logger`, `./notification.service`, `@/lib/security-audit`, `@/lib/job-availability`, `@/lib/errors`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> List jobs with rich filters (technology, level, modality, contract).

> Get all applications for a specific job with applicant user and stage info.
> Only accessible by Recruiter or Admin.

> Get job by ID with all details and recruitment stages.

> Create a new Job opportunity with customizable recruitment stages.

> Apply for a job and link developer's platform technical profile.

> Advance or update candidate application status in recruitment pipeline.

> Create or register a company profile.

> Update the registration data of a company managed by the actor.
> Only the owning Recruiter or an Admin may change it; the slug stays stable.

> Delete a company managed by the actor.
> A company that still has job openings cannot be deleted: removing it would also
> remove those openings and every application they received.

> Delete a job opportunity.
> Only accessible by Recruiter (owner of the company) or Admin.

Tests associated by name: [src/services/**tests**/job.service.test.ts](../../../src/services/__tests__/job.service.test.ts). Other integration tests may cover this module.

## src/services/mention-notifications.ts

Source: [src/services/mention-notifications.ts](../../../src/services/mention-notifications.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `postUsernames`, `visit`, `notifyMentions`.

Declared local dependencies: `@/lib/editor/markdown`, `@/lib/post-composer`, `@/lib/mention-text`, `@/services/block.service`.

External integrations/imports: `@tiptap/core`, `@prisma/client`.

Tests associated by name: [src/services/**tests**/mention-notifications.test.ts](../../../src/services/__tests__/mention-notifications.test.ts). Other integration tests may cover this module.

## src/services/notification.service.ts

Source: [src/services/notification.service.ts](../../../src/services/notification.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `create`, `getUserNotifications`, `markAllAsRead`, `deleteNotification`, `deleteAll`, `getUnreadCount`, `resolveLinkedPostId`, `resolveProfileUsername`, `mapApiType`, `getNotificationTitle`, `getNotificationContent`, `getNotificationLink`, `CreateNotificationInput`, `NotificationService`.

Declared local dependencies: `@/lib/prisma`, `./block.service`, `@/lib/mobile/push`, `@/lib/pagination`, `./post-access.service`, `@/lib/profile-customization`, `@/lib/evaluators/notifications`.

External integrations/imports: `@prisma/client`.

## src/services/post-access.service.ts

Source: [src/services/post-access.service.ts](../../../src/services/post-access.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `visiblePostWhere`, `assertPostAccess`, `assertPostAudience`.

Declared local dependencies: `@/services/block.service`, `@/lib/prisma`, `@/lib/errors`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> Apply in SQL before selecting post content, including nested replies and media.

## src/services/post.service.ts

Source: [src/services/post.service.ts](../../../src/services/post.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `create`, `getFeed`, `countNewer`, `PostService`.

Declared local dependencies: `@/services/mention-notifications`, `@/lib/prisma`, `@/services/block.service`, `@/lib/validators`, `@/lib/pagination`, `./xp.service`, `./notification.service`, `@/lib/logger`, `@/lib/quiz-public`, `./profile-customization.service`, `./post-access.service`, `@/lib/post-poll`, `@/lib/errors`, `@/lib/post-content`, `./feed-preferences.service`, `@/lib/feed-ranking`.

External integrations/imports: `@prisma/client`.

## src/services/profile-activity.service.ts

Source: [src/services/profile-activity.service.ts](../../../src/services/profile-activity.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `visibleProfileReplyWhere`, `activityCursorWhere`, `getProfilePublicationCounts`, `getProfileActivity`.

Declared local dependencies: `@/lib/prisma`, `@/lib/errors`, `@/lib/pagination`, `@/lib/quiz-public`, `./block.service`, `./post-access.service`, `@/lib/post-poll`.

External integrations/imports: `@prisma/client`.

Contract comments in the source:

> One ordering across both tables, including rows created at the same instant.

## src/services/profile-customization.service.ts

Source: [src/services/profile-customization.service.ts](../../../src/services/profile-customization.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `editableProfile`, `getProfileCatalog`, `saveProfileCatalog`, `profileActivityMetrics`, `hashtagPostMetrics`, `eventIsActive`, `eventHashtagPattern`, `eventMetrics`, `unlockedDefinitions`, `reconcileInTransaction`, `reconcileProfileAchievements`, `syncProfileAchievementsSafely`, `getProfileCustomization`, `getPublicProfileCustomization`, `saveProfileCustomization`, `findProfileCustomizationByUsername`, `saveProfileCustomizationSchema`.

Declared local dependencies: `@/services/mention-notifications`, `@/lib/profile-frames`, `@/lib/prisma`, `@/lib/errors`, `@/lib/logger`, `@/lib/profile-customization`, `@/lib/profile-music`, `@/lib/profile-upload`, `@/lib/klipy`, `@/lib/learning/catalog`.

External integrations/imports: `@prisma/client`, `zod`.

Contract comments in the source:

> Server-only counters. Deleted activities disappear from progress; existing awards remain earned.

> One bounded query for all evergreen hashtag goals, using the normal post quality rules.

## src/services/quiz.service.ts

Source: [src/services/quiz.service.ts](../../../src/services/quiz.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `validateQuizAnswer`, `QuizService`.

Declared local dependencies: `@/lib/prisma`, `./block.service`, `@/lib/learning/lesson-progress`, `@/lib/learning/catalog`, `@/lib/errors`, `@/lib/lessons/types`, `@/lib/trailsData`, `@/lib/config`, `@/lib/lessons/registry`, `./daily-quiz.service`, `./post-access.service`.

Tests associated by name: [src/services/**tests**/quiz.service.test.ts](../../../src/services/__tests__/quiz.service.test.ts). Other integration tests may cover this module.

## src/services/reaction.service.ts

Source: [src/services/reaction.service.ts](../../../src/services/reaction.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `toggleReaction`, `ReactionService`.

Declared local dependencies: `@/lib/learning/xp-periods`, `@/lib/prisma`, `./block.service`, `@/lib/errors`, `@/lib/xp`, `@/lib/learning/rewards`, `@/lib/logger`, `./post-access.service`.

## src/services/search.service.ts

Source: [src/services/search.service.ts](../../../src/services/search.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `searchPosts`, `searchUsers`, `SearchService`.

Declared local dependencies: `@/lib/prisma`, `./block.service`, `@/lib/errors`, `@/lib/logger`, `@/lib/profile-style`, `@/lib/follow-recommendations`.

External integrations/imports: `@prisma/client`.

## src/services/xp.service.ts

Source: [src/services/xp.service.ts](../../../src/services/xp.service.ts)

Domain use case that brings together rules, persistence and associated effects.

Symbols found: `awardXP`, `awardXPInTransaction`, `XpService`.

Declared local dependencies: `@/lib/prisma`, `@/lib/xp`, `@/lib/learning/rewards`, `./notification.service`, `@/lib/logger`.

External integrations/imports: `@prisma/client`.

## src/test/audio-mock.ts

Source: [src/test/audio-mock.ts](../../../src/test/audio-mock.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `installFakeAudio`, `FakeAudio`, `constructor`, `removeAttribute`, `startPlaying`, `advanceTo`, `finish`.

External integrations/imports: `vitest`.

Contract comments in the source:

> jsdom has no media playback; this stands in for `new Audio()`.

> Source of every play() call, so tests can ignore the silent unlock clip.

> Simulates the browser starting playback of the loaded preview.

## src/test/server-only.ts

Source: [src/test/server-only.ts](../../../src/test/server-only.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: no recognized named declaration; read the composition of the file.

## src/test/setup.ts

Source: [src/test/setup.ts](../../../src/test/setup.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `observe`, `unobserve`, `disconnect`.

Declared local dependencies: `@/lib/client/page-cache`.

External integrations/imports: `@testing-library/jest-dom`, `vitest`.

## src/test/spotify-sdk-mock.ts

Source: [src/test/spotify-sdk-mock.ts](../../../src/test/spotify-sdk-mock.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `createSpotifySdkHarness`.

Declared local dependencies: `@/lib/spotify-web-playback`.

External integrations/imports: `vitest`.

## src/types/api.ts

Source: [src/types/api.ts](../../../src/types/api.ts)

Support module: see its symbols, comments and dependencies for its exact role in the flow.

Symbols found: `CreatePostRequest`, `AuthorResponse`, `PostResponse`, `PaginatedResponse`, `SearchResultResponse`, `XPResult`, `NotificationResponse`.

External integrations/imports: `@prisma/client`.

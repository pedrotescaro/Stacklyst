# Code: components

[Index](README.md) · [Manual](../README.md)

## src/components/AchievementShowcase.tsx

Source: [src/components/AchievementShowcase.tsx](../../../src/components/AchievementShowcase.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `sortAchievements`, `AchievementCard`, `AchievementShowcase`, `AchievementBadge`.

External integrations/imports: `next/link`, `lucide-react`.

Tests associated by name: [src/components/**tests**/AchievementShowcase.test.tsx](../../../src/components/__tests__/AchievementShowcase.test.tsx). Other integration tests may cover this module.

## src/components/AnswerCard.tsx

Source: [src/components/AnswerCard.tsx](../../../src/components/AnswerCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AnswerCard`.

Declared local dependencies: `@/hooks/useHydrationSafeRelativeTime`, `@/hooks/usePostBookmark`, `@/components/PostActionsBar`, `@/components/motion/LikeButton`, `@/components/motion/BookmarkButton`, `@/components/motion/RepostMenu`, `@/components/MarkdownRenderer`, `@/components/posts/PostAttachments`, `@/components/replies/ReplyOwnerMenu`, `@/components/posts/ShareLinkButton`, `@/components/replies/ReplyEditForm`, `@/components/PostPresentation`, `@/lib/post-composer`, `@/lib/reply-media`, `@/components/composer/ReplyComposerDialog`, `@/components/AuthorAvatar`, `@/components/profile/ProfileIdentity`, `@/components/LevelBadge`, `@/lib/profile-style`, `@/components/answer-types`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Indentation depth: 0 = top-level reply to the post, 1 = reply to a top-level answer, etc.

> Called after the signed-in author deletes this answer.

> Rendered as the next step of its parent's thread, in the same column (no card chrome).

> Draw the thread line below this answer even when it has no replies of its own.

> Username shown as "Respondendo a @user" when a branch is flattened past the indent cap.

## src/components/AnswerThread.tsx

Source: [src/components/AnswerThread.tsx](../../../src/components/AnswerThread.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `countAnswers`, `removeAnswerFromTree`, `AnswerThread`.

Declared local dependencies: `@/components/AnswerCard`, `@/components/answer-types`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Called after the signed-in author deletes one of their answers.

> Recursively counts every answer in a tree (top-level + all nested replies).
> Used for the "Respostas (N)" header so the total reflects the whole thread.

> Removes an answer from the tree the way the server does: its replies move up
> to its parent, in its place, instead of disappearing with it.

## src/components/Aurora.tsx

Source: [src/components/Aurora.tsx](../../../src/components/Aurora.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `createColorStops`, `Aurora`.

External integrations/imports: `react`, `ogl`.

## src/components/AuthorAvatar.tsx

Source: [src/components/AuthorAvatar.tsx](../../../src/components/AuthorAvatar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AuthorAvatar`.

Declared local dependencies: `@/components/profile/ProfileIdentity`, `@/lib/profile-style`, `@/lib/klipy`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/image`.

Tests associated by name: [src/components/**tests**/AuthorAvatar.test.tsx](../../../src/components/__tests__/AuthorAvatar.test.tsx). Other integration tests may cover this module.

## src/components/BadgeGrid.tsx

Source: [src/components/BadgeGrid.tsx](../../../src/components/BadgeGrid.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BadgeEmblem`, `BadgeItem`, `BadgeGrid`, `badgeDesigns`.

External integrations/imports: `react`, `next/image`.

## src/components/BlockUserButton.tsx

Source: [src/components/BlockUserButton.tsx](../../../src/components/BlockUserButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BlockUserButton`, `submit`.

Declared local dependencies: `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/components/**tests**/BlockUserButton.test.tsx](../../../src/components/__tests__/BlockUserButton.test.tsx). Other integration tests may cover this module.

## src/components/BlockedUsersSettings.tsx

Source: [src/components/BlockedUsersSettings.tsx](../../../src/components/BlockedUsersSettings.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BlockedUsersSettings`.

Declared local dependencies: `@/components/BlockUserButton`, `@/components/home/Bot`, `@/i18n/useLocalizedText`, `./settings/Settings.module.css`.

External integrations/imports: `react`.

## src/components/BotSheet.module.css

Source: [src/components/BotSheet.module.css](../../../src/components/BotSheet.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/BotSheet.tsx

Source: [src/components/BotSheet.tsx](../../../src/components/BotSheet.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BotSheet`.

Declared local dependencies: `@/components/home/Bot`, `./BotSheet.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Escape and a click outside.

> A question from the robot. Wrap it in AnimatePresence to also animate the way out.

Tests associated by name: [src/components/**tests**/BotSheet.test.tsx](../../../src/components/__tests__/BotSheet.test.tsx). Other integration tests may cover this module.

## src/components/BraceLoader.tsx

Source: [src/components/BraceLoader.tsx](../../../src/components/BraceLoader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `react`.

Contract comments in the source:

> Cor das chaves {}

> Cor de fundo do container

> Escala do loader

## src/components/BrandLogo.module.css

Source: [src/components/BrandLogo.module.css](../../../src/components/BrandLogo.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/BrandLogo.tsx

Source: [src/components/BrandLogo.tsx](../../../src/components/BrandLogo.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BrandLogo`, `BrandLogoProps`.

Declared local dependencies: `@/lib/brand-geometry`, `./BrandMark`, `@/lib/brand-wordmark`, `./BrandLogo.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Height of the robot's box in px.

> Full logo (robot + name). `false` shows only the robot, e.g. in a collapsed sidebar.

> The name uses `currentColor`, so callers choose its colour; the robot never changes.

Tests associated by name: [src/components/**tests**/BrandLogo.test.tsx](../../../src/components/__tests__/BrandLogo.test.tsx). Other integration tests may cover this module.

## src/components/BrandMark.module.css

Source: [src/components/BrandMark.module.css](../../../src/components/BrandMark.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/BrandMark.tsx

Source: [src/components/BrandMark.tsx](../../../src/components/BrandMark.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BrandMark`.

Declared local dependencies: `@/lib/brand-geometry`, `./BrandMark.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> The robot's face, for use inside an SVG with the brand's viewBox.
> It rests winking; with `blink` it opens both eyes now and then and winks again.

## src/components/BrandReveal.module.css

Source: [src/components/BrandReveal.module.css](../../../src/components/BrandReveal.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/BrandReveal.tsx

Source: [src/components/BrandReveal.tsx](../../../src/components/BrandReveal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BrandReveal`.

Declared local dependencies: `./BrandWordmarkTrace`, `./BrandReveal.module.css`.

External integrations/imports: `react`.

## src/components/BrandWordmarkTrace.module.css

Source: [src/components/BrandWordmarkTrace.module.css](../../../src/components/BrandWordmarkTrace.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/BrandWordmarkTrace.tsx

Source: [src/components/BrandWordmarkTrace.tsx](../../../src/components/BrandWordmarkTrace.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BrandWordmarkTrace`.

Declared local dependencies: `@/lib/brand-geometry`, `@/lib/brand-wordmark-paths`, `./BrandWordmarkTrace.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> The full logo coming to life: the robot is awake while each letter is traced
> and fills up from the bottom, left to right, and it winks when the name is
> complete. Decorative; the caller provides the accessible label or status.

## src/components/CharacterAvatar.tsx

Source: [src/components/CharacterAvatar.tsx](../../../src/components/CharacterAvatar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CharacterAvatar`.

Declared local dependencies: `@/lib/avatar`.

Contract comments in the source:

> A code-native pixel sprite used only by the character customizer.
> The account identity remains the provider photo rendered by AuthorAvatar.

Tests associated by name: [src/components/**tests**/CharacterAvatar.test.tsx](../../../src/components/__tests__/CharacterAvatar.test.tsx). Other integration tests may cover this module.

## src/components/CodeBlockFrame.css

Source: [src/components/CodeBlockFrame.css](../../../src/components/CodeBlockFrame.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/CodeBlockFrame.tsx

Source: [src/components/CodeBlockFrame.tsx](../../../src/components/CodeBlockFrame.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeOutput`, `CodeBlockFrame`, `NUMBERED_FROM_LINES`, `CodeBlockFrameProps`.

Declared local dependencies: `@/lib/cn`, `@/lib/editor/languages`, `@/i18n/useLocalizedText`, `./MarkdownRenderer.css`, `./CodeBlockFrame.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Longer snippets get line numbers; short ones read better without them.

> Highlighted code nodes rendered inside the `<code>` element.

> How many lines the whole snippet has, also while it is collapsed.

> The band that opens under the code with what the program printed.

> Presentational executable code block shared by the markdown renderer and
> any read-only projection of a post. State, clipboard and the sandbox stay
> with the caller; this component only draws the real block.

## src/components/CodeEditor.tsx

Source: [src/components/CodeEditor.tsx](../../../src/components/CodeEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeEditor`, `CodeEditorInner`, `loadExtensions`, `loadLanguageExtension`.

External integrations/imports: `react`, `next/dynamic`.

Contract comments in the source:

> Inner component that handles dynamic language extension loading

## src/components/ColorPalette.module.css

Source: [src/components/ColorPalette.module.css](../../../src/components/ColorPalette.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/ColorPalette.tsx

Source: [src/components/ColorPalette.tsx](../../../src/components/ColorPalette.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ColorPalette`, `PROFILE_COLORS`.

Declared local dependencies: `./ColorPalette.module.css`, `@/lib/profile-style`.

Contract comments in the source:

> Fixed swatches. The change payload matches the value field used by form controls.

Tests associated by name: [src/components/**tests**/ColorPalette.test.tsx](../../../src/components/__tests__/ColorPalette.test.tsx). Other integration tests may cover this module.

## src/components/ConnectionBanner.tsx

Source: [src/components/ConnectionBanner.tsx](../../../src/components/ConnectionBanner.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ConnectionBanner`.

External integrations/imports: `react`, `lucide-react`.

## src/components/DuelCard.tsx

Source: [src/components/DuelCard.tsx](../../../src/components/DuelCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DuelCard`.

Declared local dependencies: `./LanguageTag`.

## src/components/EditProfileModal.tsx

Source: [src/components/EditProfileModal.tsx](../../../src/components/EditProfileModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EditProfileModal`.

Declared local dependencies: `@/lib/username`, `@/components/MentionTextarea`, `@/lib/avatar`, `@/lib/klipy`, `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `framer-motion`, `next/image`, `next/link`, `lucide-react`.

## src/components/ExploreSearchField.module.css

Source: [src/components/ExploreSearchField.module.css](../../../src/components/ExploreSearchField.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/ExploreSearchField.tsx

Source: [src/components/ExploreSearchField.tsx](../../../src/components/ExploreSearchField.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExploreSearchField`.

Declared local dependencies: `@/i18n/useLocalizedText`, `@/lib/explore-search`, `./ExploreSearchField.module.css`.

External integrations/imports: `react`, `lucide-react`.

## src/components/FeedEntryBoundary.tsx

Source: [src/components/FeedEntryBoundary.tsx](../../../src/components/FeedEntryBoundary.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useFeedEntryReady`, `FeedEntryBoundary`.

Declared local dependencies: `@/components/landing/SiteEntryLoader`, `@/lib/site-entry`.

External integrations/imports: `react`.

Contract comments in the source:

> Signals that the streamed feed (or its recovery screen) can be revealed.

> Plays the logo sequence only the first time this browser opens the feed.

Tests associated by name: [src/components/**tests**/FeedEntryBoundary.test.tsx](../../../src/components/__tests__/FeedEntryBoundary.test.tsx). Other integration tests may cover this module.

## src/components/FeedPreferencesEditor.module.css

Source: [src/components/FeedPreferencesEditor.module.css](../../../src/components/FeedPreferencesEditor.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/FeedPreferencesEditor.tsx

Source: [src/components/FeedPreferencesEditor.tsx](../../../src/components/FeedPreferencesEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FeedPreferencesEditor`, `close`, `show`, `edit`, `updateFeed`, `toggleVisibility`, `move`, `addTerm`, `save`.

Declared local dependencies: `@/lib/onboarding`, `@/lib/feed-preferences`, `@/i18n/useLocalizedText`, `./FeedPreferencesEditor.module.css`.

External integrations/imports: `react`, `react-dom`, `lucide-react`, `)}
                              <select
                                value={editing.source}
                                onChange={(event) =>
                                  updateFeed({
                                    source: event.target.value as FeedDefinition[`.

Tests associated by name: [src/components/**tests**/FeedPreferencesEditor.test.tsx](../../../src/components/__tests__/FeedPreferencesEditor.test.tsx). Other integration tests may cover this module.

## src/components/FeedRankingSwitcher.module.css

Source: [src/components/FeedRankingSwitcher.module.css](../../../src/components/FeedRankingSwitcher.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/FeedRankingSwitcher.tsx

Source: [src/components/FeedRankingSwitcher.tsx](../../../src/components/FeedRankingSwitcher.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FeedRankingSwitcher`, `feedRankingSurfaceClassName`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./FeedRankingSwitcher.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

Tests associated by name: [src/components/**tests**/FeedRankingSwitcher.test.tsx](../../../src/components/__tests__/FeedRankingSwitcher.test.tsx). Other integration tests may cover this module.

## src/components/FeedRightSidebar.tsx

Source: [src/components/FeedRightSidebar.tsx](../../../src/components/FeedRightSidebar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FeedRightSidebar`.

Declared local dependencies: `@/app/feed/FeedEngagementCard`, `@/components/MyStudies`, `@/components/WhoToFollow`, `@/components/ExploreSearchField`, `@/lib/cn`, `@/i18n/useLocalizedText`, `@/lib/explore-search`.

External integrations/imports: `react`, `next/link`, `next/navigation`.

Contract comments in the source:

> Pages with their own search (Explore) hide the rail search box.

> Pages that already list follow suggestions hide the rail widget.

## src/components/Footer.tsx

Source: [src/components/Footer.tsx](../../../src/components/Footer.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Footer`.

Declared local dependencies: `@/components/BrandLogo`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`.

## src/components/GameIcon.tsx

Source: [src/components/GameIcon.tsx](../../../src/components/GameIcon.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `GameIcon`.

Declared local dependencies: `../lib/game-icons`.

External integrations/imports: `react`.

Contract comments in the source:

> Greyed out, e.g. a streak that still needs today's activity.

> Streak flame, XP bolt, life heart and target, drawn like the robot. Decorative: label the text beside it.

## src/components/HeaderRefreshLogo.module.css

Source: [src/components/HeaderRefreshLogo.module.css](../../../src/components/HeaderRefreshLogo.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/HeaderRefreshLogo.tsx

Source: [src/components/HeaderRefreshLogo.tsx](../../../src/components/HeaderRefreshLogo.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `HeaderRefreshLogo`.

Declared local dependencies: `@/lib/brand-geometry`, `./BrandMark`, `./HeaderRefreshLogo.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Mobile header robot: while pulling, it rises from the bottom with the gesture;
> while refreshing, it replays that bottom-up reveal in a loop.

## src/components/HeroMockup.tsx

Source: [src/components/HeroMockup.tsx](../../../src/components/HeroMockup.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `HeroMockup`.

External integrations/imports: `react`, `lucide-react`.

## src/components/HomeClient.tsx

Source: [src/components/HomeClient.tsx](../../../src/components/HomeClient.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `HomeClient`.

Declared local dependencies: `@/components/home/Chrome`, `@/components/home/Close`, `@/components/home/Duel`, `@/components/home/Feed`, `@/components/home/Inside`, `@/components/home/Journey`, `@/components/home/Proof`, `@/components/home/Quiz`, `@/components/home/Sheet`, `@/components/home/Home.module.css`, `@/components/landing/SiteEntryLoader`, `@/lib/site-entry`.

External integrations/imports: `react`.

## src/components/LanguageTag.tsx

Source: [src/components/LanguageTag.tsx](../../../src/components/LanguageTag.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `getLanguageColor`, `getLanguageLabel`, `LanguageTag`.

Declared local dependencies: `@/lib/cn`.

## src/components/LanguageToggle.module.css

Source: [src/components/LanguageToggle.module.css](../../../src/components/LanguageToggle.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/LanguageToggle.tsx

Source: [src/components/LanguageToggle.tsx](../../../src/components/LanguageToggle.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LanguageToggle`.

Declared local dependencies: `@/contexts/LanguageContext`, `./LanguageToggle.module.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Shows the current language and switches to the other one. Same size as the header links.

Tests associated by name: [src/components/**tests**/LanguageToggle.test.tsx](../../../src/components/__tests__/LanguageToggle.test.tsx). Other integration tests may cover this module.

## src/components/LanguageTrailBar.module.css

Source: [src/components/LanguageTrailBar.module.css](../../../src/components/LanguageTrailBar.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/LanguageTrailBar.tsx

Source: [src/components/LanguageTrailBar.tsx](../../../src/components/LanguageTrailBar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LanguageTrailBar`.

Declared local dependencies: `./LanguageTag`, `@/i18n/useLocalizedText`, `./LanguageTrailBar.module.css`.

## src/components/LeaderboardMedal.tsx

Source: [src/components/LeaderboardMedal.tsx](../../../src/components/LeaderboardMedal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LeaderboardMedal`.

External integrations/imports: `react`.

Tests associated by name: [src/components/**tests**/LeaderboardMedal.test.tsx](../../../src/components/__tests__/LeaderboardMedal.test.tsx). Other integration tests may cover this module.

## src/components/LevelBadge.tsx

Source: [src/components/LevelBadge.tsx](../../../src/components/LevelBadge.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `getLevelFromTotalXp`, `LevelBadge`.

Declared local dependencies: `@/i18n/useLocalizedText`, `@/lib/cn`.

Tests associated by name: [src/components/**tests**/LevelBadge.test.tsx](../../../src/components/__tests__/LevelBadge.test.tsx). Other integration tests may cover this module.

## src/components/Loader.tsx

Source: [src/components/Loader.tsx](../../../src/components/Loader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Loader`.

Declared local dependencies: `./BrandReveal`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`.

## src/components/MarkdownEditor.tsx

Source: [src/components/MarkdownEditor.tsx](../../../src/components/MarkdownEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/components/editor/NotionEditor`.

## src/components/MarkdownRenderer.css

Source: [src/components/MarkdownRenderer.css](../../../src/components/MarkdownRenderer.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/MarkdownRenderer.tsx

Source: [src/components/MarkdownRenderer.tsx](../../../src/components/MarkdownRenderer.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `prosePreviewHeight`, `splitMentions`, `transformMentions`, `remarkMentions`, `rehypeStaticCode`, `isSafeHref`, `isExternalHref`, `extractText`, `SafeLink`, `SafeImage`, `CodeBlock`, `MarkdownRenderer`.

Declared local dependencies: `@/lib/mention-text`, `./MarkdownRenderer.css`, `./editor/PostTextFormatting.css`, `@/lib/cn`, `@/components/CodeBlockFrame`, `@/lib/code-runner`, `@/lib/editor/languages`, `@/lib/editor/safe-inline`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/image`, `next/link`, `react-markdown`, `rehype-highlight`, `remark-gfm`, `highlight.js/styles/github.css`, `highlight.js/styles/github-dark.css`.

Contract comments in the source:

> Measure rendered prose without counting paragraph spacing, attachments or code controls.

> `python-static` is highlighted as Python and only marked as code that does not run.

Tests associated by name: [src/components/**tests**/MarkdownRenderer.test.tsx](../../../src/components/__tests__/MarkdownRenderer.test.tsx). Other integration tests may cover this module.

## src/components/MarkdownToolbar.tsx

Source: [src/components/MarkdownToolbar.tsx](../../../src/components/MarkdownToolbar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MarkdownToolbar`, `MarkdownToolbarAction`.

Declared local dependencies: `@/lib/cn`.

External integrations/imports: `lucide-react`.

## src/components/MentionTextarea.tsx

Source: [src/components/MentionTextarea.tsx](../../../src/components/MentionTextarea.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MentionTextarea`, `sync`, `pick`.

Declared local dependencies: `@/lib/mention-text`, `@/components/motion/MentionDropdown`.

External integrations/imports: `react`.

Tests associated by name: [src/components/**tests**/MentionTextarea.test.tsx](../../../src/components/__tests__/MentionTextarea.test.tsx). Other integration tests may cover this module.

## src/components/MobileNavigationDrawer.tsx

Source: [src/components/MobileNavigationDrawer.tsx](../../../src/components/MobileNavigationDrawer.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MobileNavigationDrawer`.

Declared local dependencies: `@/components/auth/AccountSwitcher`, `@/contexts/LanguageContext`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

## src/components/MobilePullToRefresh.module.css

Source: [src/components/MobilePullToRefresh.module.css](../../../src/components/MobilePullToRefresh.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/MobilePullToRefresh.tsx

Source: [src/components/MobilePullToRefresh.tsx](../../../src/components/MobilePullToRefresh.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MobilePullToRefresh`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./MobilePullToRefresh.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> A mobile-only pull gesture attached to the feed, without intercepting normal scrolls.

Tests associated by name: [src/components/**tests**/MobilePullToRefresh.test.tsx](../../../src/components/__tests__/MobilePullToRefresh.test.tsx). Other integration tests may cover this module.

## src/components/MobileRefreshHeader.module.css

Source: [src/components/MobileRefreshHeader.module.css](../../../src/components/MobileRefreshHeader.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/MobileRefreshHeader.tsx

Source: [src/components/MobileRefreshHeader.tsx](../../../src/components/MobileRefreshHeader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MobileRefreshHeader`.

Declared local dependencies: `./MobileRefreshHeader.module.css`.

External integrations/imports: `react`.

## src/components/MyStudies.module.css

Source: [src/components/MyStudies.module.css](../../../src/components/MyStudies.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/MyStudies.tsx

Source: [src/components/MyStudies.tsx](../../../src/components/MyStudies.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MyStudies`.

Declared local dependencies: `@/app/trails/TrailLanguageLogo`, `@/components/LanguageTag`, `@/i18n/useLocalizedText`, `@/lib/learning/continue-studying`, `@/lib/learning/rewards`, `@/lib/cn`, `./RailCard.module.css`, `./MyStudies.module.css`.

External integrations/imports: `react`, `next/link`.

Contract comments in the source:

> Every language already started, how far the next level is, and the way back to it.

Tests associated by name: [src/components/**tests**/MyStudies.test.tsx](../../../src/components/__tests__/MyStudies.test.tsx). Other integration tests may cover this module.

## src/components/Navbar.tsx

Source: [src/components/Navbar.tsx](../../../src/components/Navbar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `UserAvatar`, `Navbar`.

Declared local dependencies: `@/components/BrandLogo`, `./StreakBadge`, `./LanguageToggle`, `@/contexts/LanguageContext`, `@/lib/klipy`.

External integrations/imports: `next/link`, `react`, `next/image`, `next/navigation`.

## src/components/Particles.css

Source: [src/components/Particles.css](../../../src/components/Particles.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/Particles.tsx

Source: [src/components/Particles.tsx](../../../src/components/Particles.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `./Particles.css`.

External integrations/imports: `react`, `ogl`.

## src/components/Pills.module.css

Source: [src/components/Pills.module.css](../../../src/components/Pills.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/Pills.tsx

Source: [src/components/Pills.tsx](../../../src/components/Pills.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Pills`.

Declared local dependencies: `./Pills.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Tabs show one panel at a time; the default is a plain choice.

> One choice out of a few. The dark pill slides to what was picked.

## src/components/PlatformBackLink.tsx

Source: [src/components/PlatformBackLink.tsx](../../../src/components/PlatformBackLink.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PlatformBackLink`.

Declared local dependencies: `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`, `lucide-react`.

## src/components/PlatformPageShell.module.css

Source: [src/components/PlatformPageShell.module.css](../../../src/components/PlatformPageShell.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/PlatformPageShell.tsx

Source: [src/components/PlatformPageShell.tsx](../../../src/components/PlatformPageShell.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PlatformPageShell`, `PlatformPageHeader`.

Declared local dependencies: `@/components/Sidebar`, `@/components/FeedRightSidebar`, `@/components/PlatformBackLink`, `@/lib/cn`, `./PlatformPageShell.module.css`.

External integrations/imports: `react`.

## src/components/PlatformPresence.tsx

Source: [src/components/PlatformPresence.tsx](../../../src/components/PlatformPresence.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PlatformPresence`.

Declared local dependencies: `@/lib/supabase/client`, `@/lib/supabase/env`.

External integrations/imports: `react`.

Contract comments in the source:

> Heartbeats only while an authenticated browser page is visible.

Tests associated by name: [src/components/PlatformPresence.test.tsx](../../../src/components/PlatformPresence.test.tsx). Other integration tests may cover this module.

## src/components/PostActionsBar.module.css

Source: [src/components/PostActionsBar.module.css](../../../src/components/PostActionsBar.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/PostActionsBar.tsx

Source: [src/components/PostActionsBar.tsx](../../../src/components/PostActionsBar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostActionsBar`, `InteractionCount`, `postActionClassName`.

Declared local dependencies: `@/lib/cn`, `@/contexts/LanguageContext`, `./PostActionsBar.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Direct children are evenly spaced action slots; fewer actions need no placeholders.

Tests associated by name: [src/components/**tests**/PostActionsBar.test.tsx](../../../src/components/__tests__/PostActionsBar.test.tsx). Other integration tests may cover this module.

## src/components/PostCard.module.css

Source: [src/components/PostCard.module.css](../../../src/components/PostCard.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/PostCard.tsx

Source: [src/components/PostCard.tsx](../../../src/components/PostCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `createSnippetMarkdown`, `PostCard`.

Declared local dependencies: `./motion/LikeButton`, `./motion/BookmarkButton`, `./composer/ReplyComposerDialog`, `./motion/RepostMenu`, `@/components/PostActionsBar`, `@/components/AuthorAvatar`, `@/components/profile/ProfileIdentity`, `@/components/LevelBadge`, `@/lib/profile-style`, `./MarkdownRenderer`, `./PostPresentation`, `@/lib/cn`, `@/hooks/useHydrationSafeRelativeTime`, `@/lib/post-composer`, `@/components/posts/PostAttachments`, `@/components/posts/PostOptionsMenu`, `@/lib/post-content`, `@/lib/profile-music`, `@/lib/client/post-bookmarks`, `@/lib/client/post-pins`, `@/lib/editor/languages`, `@/i18n/useLocalizedText`, `./PostCard.module.css`.

External integrations/imports: `react`, `next/link`, `next/image`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/components/**tests**/PostCard.test.tsx](../../../src/components/__tests__/PostCard.test.tsx). Other integration tests may cover this module.

## src/components/PostComposerExtras.tsx

Source: [src/components/PostComposerExtras.tsx](../../../src/components/PostComposerExtras.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useClickOutside`, `PostComposerExtras`, `PostComposerExtrasState`.

Declared local dependencies: `@/lib/post-composer`, `@/components/editor/NotionEditor`, `@/components/composer/EmojiPicker`, `@/components/composer/AnchoredPopover`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

## src/components/PostPresentation.tsx

Source: [src/components/PostPresentation.tsx](../../../src/components/PostPresentation.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SensitiveContentGate`, `PostLocation`.

Declared local dependencies: `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

## src/components/ProfileHeader.tsx

Source: [src/components/ProfileHeader.tsx](../../../src/components/ProfileHeader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileHeader`.

Declared local dependencies: `./LanguageTrailBar`, `./motion/FollowButton`, `./MarkdownRenderer`, `@/lib/klipy`.

External integrations/imports: `next/image`, `lucide-react`.

## src/components/ProfileHero.tsx

Source: [src/components/ProfileHero.tsx](../../../src/components/ProfileHero.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `joinedLabel`, `ProfileHero`, `StatCard`.

Declared local dependencies: `@/components/GameIcon`, `@/lib/mentions`, `@/components/motion/FollowButton`, `@/components/LevelBadge`, `@/app/trails/TrailLanguageLogo`, `@/lib/avatar`, `@/components/StreakPopover`, `@/i18n/useLocalizedText`, `@/components/profile/ProfileIdentity`, `@/lib/profile-style`, `@/lib/klipy`, `@/components/profile/ProfilePublic`, `@/components/auth/OAuthProviderIcons`.

External integrations/imports: `next/image`, `next/link`, `lucide-react`.

Tests associated by name: [src/components/**tests**/ProfileHero.test.tsx](../../../src/components/__tests__/ProfileHero.test.tsx). Other integration tests may cover this module.

## src/components/ProfileReplyThread.tsx

Source: [src/components/ProfileReplyThread.tsx](../../../src/components/ProfileReplyThread.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ThreadIdentity`, `readThreadContent`, `ThreadBody`, `ThreadContext`, `ProfileReplyThread`, `toggleLike`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/profile/ProfileIdentity`, `@/components/LevelBadge`, `@/lib/profile-style`, `@/components/MarkdownRenderer`, `@/lib/reply-media`, `@/lib/post-composer`, `@/components/posts/PostAttachments`, `@/components/replies/ReplyOwnerMenu`, `@/components/posts/ThreadItemMenu`, `@/components/posts/ShareLinkButton`, `@/components/replies/ReplyEditForm`, `@/components/PostPresentation`, `@/hooks/useHydrationSafeRelativeTime`, `@/hooks/usePostBookmark`, `@/components/PostActionsBar`, `@/components/motion/LikeButton`, `@/components/motion/BookmarkButton`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Contract comments in the source:

> Posts keep media in their own columns; replies carry it inside the body
> (see reply-media). Both also hide composer markers such as the location.

Tests associated by name: [src/components/**tests**/ProfileReplyThread.test.tsx](../../../src/components/__tests__/ProfileReplyThread.test.tsx). Other integration tests may cover this module.

## src/components/QuizWidget.tsx

Source: [src/components/QuizWidget.tsx](../../../src/components/QuizWidget.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `QuizWidget`.

Declared local dependencies: `@/hooks/useSoundEffects`, `@/lib/cn`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/components/**tests**/QuizWidget.test.tsx](../../../src/components/__tests__/QuizWidget.test.tsx). Other integration tests may cover this module.

## src/components/RailCard.module.css

Source: [src/components/RailCard.module.css](../../../src/components/RailCard.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/RippleDistortion.css

Source: [src/components/RippleDistortion.css](../../../src/components/RippleDistortion.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/RippleDistortion.tsx

Source: [src/components/RippleDistortion.tsx](../../../src/components/RippleDistortion.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `RippleDistortionProps`.

Declared local dependencies: `./RippleDistortion.css`.

External integrations/imports: `react`, `ogl`.

## src/components/ScreenshotCarousel.tsx

Source: [src/components/ScreenshotCarousel.tsx](../../../src/components/ScreenshotCarousel.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ScreenshotCarousel`.

External integrations/imports: `react`, `lucide-react`, `framer-motion`.

## src/components/Sidebar.tsx

Source: [src/components/Sidebar.tsx](../../../src/components/Sidebar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Sidebar`.

Declared local dependencies: `@/components/HeaderRefreshLogo`, `@/components/MobileRefreshHeader`, `@/components/BrandLogo`, `@/components/MobileNavigationDrawer`, `@/components/profile/ProfileIdentity`, `@/components/nav/FilledNavIcons`, `@/components/motion/NotificationBellIcon`, `@/components/AuthorAvatar`, `@/lib/client/current-user`, `@/contexts/LanguageContext`, `@/i18n/useLocalizedText`, `@/hooks/useSavedAccounts`, `@/components/composer/PostComposerDialog`, `@/components/composer/ReplyComposerDialog`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Contract comments in the source:

> Like X, a short window (or a zoomed-in page) folds the less used links into
> "Mais" one at a time instead of squeezing them. Tailwind needs literal classes.
> Each height is where the sidebar would run out of room for that link (44px
> per row at these heights) plus a little breathing space, so links only fold
> when they really do not fit.

> Filled variant with cut-out details, used instead of fill-current when active.

> Folds into "Mais" when the window gets short, lowest number first, like X.

## src/components/StreakBadge.tsx

Source: [src/components/StreakBadge.tsx](../../../src/components/StreakBadge.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `StreakBadge`.

Declared local dependencies: `@/components/GameIcon`, `@/components/StreakPopover`.

## src/components/StreakPopover.tsx

Source: [src/components/StreakPopover.tsx](../../../src/components/StreakPopover.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `safeDate`, `StreakPopover`.

Declared local dependencies: `@/components/StreakSummary`, `@/lib/streak`, `@/i18n/useLocalizedText`, `@/lib/cn`, `./RailCard.module.css`.

External integrations/imports: `react`, `@base-ui/react/popover`.

Tests associated by name: [src/components/**tests**/StreakPopover.test.tsx](../../../src/components/__tests__/StreakPopover.test.tsx). Other integration tests may cover this module.

## src/components/StreakSummary.module.css

Source: [src/components/StreakSummary.module.css](../../../src/components/StreakSummary.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/StreakSummary.tsx

Source: [src/components/StreakSummary.tsx](../../../src/components/StreakSummary.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `StreakSummary`.

Declared local dependencies: `@/components/GameIcon`, `@/i18n/useLocalizedText`, `./StreakSummary.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Streak, flame and the week. The right column and the flame's popover show the same thing.

## src/components/ThemeLogo.tsx

Source: [src/components/ThemeLogo.tsx](../../../src/components/ThemeLogo.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ThemeLogo`.

External integrations/imports: `next/image`.

## src/components/ThemeSync.tsx

Source: [src/components/ThemeSync.tsx](../../../src/components/ThemeSync.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ThemeSync`.

Declared local dependencies: `@/lib/theme`.

External integrations/imports: `react`.

Tests associated by name: [src/components/**tests**/ThemeSync.test.tsx](../../../src/components/__tests__/ThemeSync.test.tsx). Other integration tests may cover this module.

## src/components/WhoToFollow.module.css

Source: [src/components/WhoToFollow.module.css](../../../src/components/WhoToFollow.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/WhoToFollow.tsx

Source: [src/components/WhoToFollow.tsx](../../../src/components/WhoToFollow.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SuggestionBanner`, `WhoToFollow`, `follow`, `reasonLabel`.

Declared local dependencies: `@/components/home/Bot`, `@/components/AuthorAvatar`, `@/components/LevelBadge`, `@/components/profile/ProfileIdentity`, `@/i18n/useLocalizedText`, `@/lib/follow-recommendations`, `@/lib/cn`, `./RailCard.module.css`, `./WhoToFollow.module.css`.

External integrations/imports: `react`, `next/link`.

Contract comments in the source:

> How long a confirmation like "Agora você segue @x" stays before it fades out.

> The profile's cover, drawn like the profile page: image or GIF, color, gradient or default.

Tests associated by name: [src/components/**tests**/WhoToFollow.test.tsx](../../../src/components/__tests__/WhoToFollow.test.tsx). Other integration tests may cover this module.

## src/components/XPToast.tsx

Source: [src/components/XPToast.tsx](../../../src/components/XPToast.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `XPToast`.

Declared local dependencies: `./LanguageTag`.

External integrations/imports: `react`.

## src/components/answer-types.ts

Source: [src/components/answer-types.ts](../../../src/components/answer-types.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AnswerAuthor`, `AnswerVote`, `AnswerNode`, `MAX_ANSWER_DEPTH`.

Contract comments in the source:

> Shared types for the threaded answer/comment system.
>
> An `AnswerNode` is an answer plus its nested replies. The tree is built
> server-side via Prisma's nested `include` (up to a fixed depth that matches
> the UI indent cap). Replies deeper than the fetched depth are rendered flat
> with a "replying to @user" badge, mirroring Twitter/X threading.

> Maximum indentation depth before replies collapse into a flat "replying to" list.

## src/components/auth/AccountSwitcher.tsx

Source: [src/components/auth/AccountSwitcher.tsx](../../../src/components/auth/AccountSwitcher.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AccountSwitcher`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/contexts/LanguageContext`, `@/hooks/useSavedAccounts`.

External integrations/imports: `next/link`, `lucide-react`.

## src/components/auth/Auth.module.css

Source: [src/components/auth/Auth.module.css](../../../src/components/auth/Auth.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `../home/Close.module.css`.

## src/components/auth/AuthEmailFlow.tsx

Source: [src/components/auth/AuthEmailFlow.tsx](../../../src/components/auth/AuthEmailFlow.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AuthEmailFlow`, `submit`.

Declared local dependencies: `@/contexts/LanguageContext`, `./AuthFields`, `./AuthShell`, `./Auth.module.css`, `@/lib/auth-redirect`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/components/auth/AuthEmailFlow.test.tsx](../../../src/components/auth/AuthEmailFlow.test.tsx). Other integration tests may cover this module.

## src/components/auth/AuthFields.tsx

Source: [src/components/auth/AuthFields.tsx](../../../src/components/auth/AuthFields.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Field`, `PasswordField`, `OAuthButtons`.

Declared local dependencies: `@/lib/supabase/oauth`, `./OAuthProviderIcons`, `./Auth.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Shown at the end of the label line; after the field in the tab order.

## src/components/auth/AuthHero.tsx

Source: [src/components/auth/AuthHero.tsx](../../../src/components/auth/AuthHero.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AuthHero`, `AuthHeroProps`.

Declared local dependencies: `@/components/home/Bot`, `@/components/home/scroll`, `./Auth.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The blocks from the landing page: one falls next to the robot per finished field.

> What the robot reacts to in the form. Winking, as in the logo, when nothing happens.

> How much is written in the focused field, from 0 to 1; `null` follows the pointer.

> One entry per field, true when it is filled in.

> Decorative half of the account pages: everything it shows is also written in the form.

## src/components/auth/AuthShell.tsx

Source: [src/components/auth/AuthShell.tsx](../../../src/components/auth/AuthShell.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AuthShell`.

Declared local dependencies: `@/components/home/Chrome`, `@/components/home/Home.module.css`, `./AuthHero`, `./Auth.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Left out while the page only shows its own loading message.

> Frame of every account page: the site header, the form on black and the robot on blue.

## src/components/auth/OAuthProviderIcons.tsx

Source: [src/components/auth/OAuthProviderIcons.tsx](../../../src/components/auth/OAuthProviderIcons.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `GoogleIcon`, `GitHubIcon`, `DiscordIcon`.

## src/components/community/CommunityPage.tsx

Source: [src/components/community/CommunityPage.tsx](../../../src/components/community/CommunityPage.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CommunityPage`.

Declared local dependencies: `@/components/home/Reading`, `@/contexts/LanguageContext`.

## src/components/composer/AnchoredPopover.css

Source: [src/components/composer/AnchoredPopover.css](../../../src/components/composer/AnchoredPopover.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/composer/AnchoredPopover.tsx

Source: [src/components/composer/AnchoredPopover.tsx](../../../src/components/composer/AnchoredPopover.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `computePlacement`, `AnchoredPopover`.

Declared local dependencies: `@/lib/utils`, `./AnchoredPopover.css`.

External integrations/imports: `react`, `react-dom`.

Contract comments in the source:

> Distance from the top of the viewport, when opening below the anchor.

> Distance from the bottom of the viewport, when opening above the anchor.

> Take the full available height instead of sizing to the content.

> A popover rendered in a portal and pinned to its anchor button, so scrolling
> or clipped containers (like the "Mais opções" card) can't cut it off.

## src/components/composer/ComposerAttachmentPicker.tsx

Source: [src/components/composer/ComposerAttachmentPicker.tsx](../../../src/components/composer/ComposerAttachmentPicker.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `uploadPostMedia`, `ComposerAttachmentPicker`, `AttachmentPanel`, `ComposerAttachmentPanel`.

Declared local dependencies: `@/lib/post-content`, `@/lib/profile-music`, `@/components/profile-inline/MusicSelector`, `@/components/gif/KlipyGifSearch`, `@/lib/klipy`, `./ComposerMedia.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `react-dom`, `lucide-react`.

Contract comments in the source:

> Render as a fixed viewport sheet so inline nested composers do not clip or jump.

## src/components/composer/ComposerAttachments.tsx

Source: [src/components/composer/ComposerAttachments.tsx](../../../src/components/composer/ComposerAttachments.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ComposerAttachments`, `ComposerAttachmentsProps`.

Declared local dependencies: `@/lib/post-content`, `@/lib/profile-music`, `./ComposerMedia.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `lucide-react`.

## src/components/composer/ComposerMedia.module.css

Source: [src/components/composer/ComposerMedia.module.css](../../../src/components/composer/ComposerMedia.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/composer/EmojiPicker.css

Source: [src/components/composer/EmojiPicker.css](../../../src/components/composer/EmojiPicker.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/composer/EmojiPicker.tsx

Source: [src/components/composer/EmojiPicker.tsx](../../../src/components/composer/EmojiPicker.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EmojiPicker`.

Declared local dependencies: `@/lib/post-composer`, `@/i18n/useLocalizedText`, `@/lib/utils`, `@/components/composer/AnchoredPopover`, `./EmojiPicker.css`.

External integrations/imports: `react`, `lucide-react`.

## src/components/composer/PostComposer.css

Source: [src/components/composer/PostComposer.css](../../../src/components/composer/PostComposer.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/composer/PostComposerDialog.tsx

Source: [src/components/composer/PostComposerDialog.tsx](../../../src/components/composer/PostComposerDialog.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `openPostComposer`, `Tool`, `PostComposerDialog`, `ComposerUser`, `ComposerQuote`.

Declared local dependencies: `@/components/icons/GifIcon`, `@/components/motion/ComposeModal`, `@/components/motion/PublishButton`, `@/components/AuthorAvatar`, `@/components/PostComposerExtras`, `./ComposerAttachments`, `./ComposerAttachmentPicker`, `@/components/editor/NotionEditor`, `@/lib/editor/text-colors`, `@/lib/post-composer`, `@/lib/post-content`, `@/lib/profile-music`, `@/lib/editor/extract-metadata`, `@/lib/motion`, `@/i18n/useLocalizedText`, `@/lib/cn`, `./PostComposer.css`.

External integrations/imports: `react`, `next/dynamic`, `lucide-react`.

## src/components/composer/ReplyComposerDialog.tsx

Source: [src/components/composer/ReplyComposerDialog.tsx](../../../src/components/composer/ReplyComposerDialog.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `openReplyComposer`, `Tool`, `OriginalPost`, `ReplyComposerDialog`, `ReplyComposerForm`, `ReplyTarget`, `OPEN_REPLY_EVENT`, `REPLY_CREATED_EVENT`, `ReplyCreatedDetail`.

Declared local dependencies: `@/components/icons/GifIcon`, `@/components/motion/ComposeModal`, `@/components/AuthorAvatar`, `@/components/MarkdownRenderer`, `@/components/posts/PostAttachments`, `@/components/PostComposerExtras`, `@/components/profile/ProfileIdentity`, `./ComposerAttachments`, `./ComposerAttachmentPicker`, `@/components/editor/NotionEditor`, `./PostComposerDialog`, `@/components/answer-types`, `@/lib/post-composer`, `@/lib/reply-media`, `@/lib/post-content`, `@/lib/profile-music`, `@/lib/profile-style`, `@/hooks/useHydrationSafeRelativeTime`, `@/lib/motion`, `@/i18n/useLocalizedText`, `@/lib/cn`, `./PostComposer.css`.

External integrations/imports: `react`, `next/dynamic`, `next/link`, `lucide-react`.

Contract comments in the source:

> The post or reply being answered, as the feed or detail thread already has it.

> Asks the app shell to open the reply pop-up. Returns false when nobody can
> handle it (signed out), so the caller can fall back to the post page.

> The reply writer shared by the pop-up and the post page: text, images, GIF,
> music, audio, code and the extra options, posted to the answers API.

## src/components/credentials/BadgeArt.tsx

Source: [src/components/credentials/BadgeArt.tsx](../../../src/components/credentials/BadgeArt.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BadgeArt`, `BadgeArtProps`.

Declared local dependencies: `@/lib/credentials/badge-art`.

External integrations/imports: `react`.

Tests associated by name: [src/components/credentials/BadgeArt.test.tsx](../../../src/components/credentials/BadgeArt.test.tsx). Other integration tests may cover this module.

## src/components/credentials/CertificateView.tsx

Source: [src/components/credentials/CertificateView.tsx](../../../src/components/credentials/CertificateView.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CertificateView`.

Declared local dependencies: `@/lib/credentials/types`, `@/components/BrandLogo`, `@/components/credentials/BadgeArt`, `@/lib/credentials/integrity`, `@/lib/credentials/urls`, `@/app/certificates/[id]/certificate.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

Tests associated by name: [src/components/credentials/CertificateView.test.tsx](../../../src/components/credentials/CertificateView.test.tsx). Other integration tests may cover this module.

## src/components/credentials/CredentialCollection.tsx

Source: [src/components/credentials/CredentialCollection.tsx](../../../src/components/credentials/CredentialCollection.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CredentialCollection`, `CredentialShowcase`.

Declared local dependencies: `./BadgeArt`, `@/lib/credentials/types`, `@/i18n/useLocalizedText`, `./Credentials.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/components/credentials/CredentialCollection.test.tsx](../../../src/components/credentials/CredentialCollection.test.tsx). Other integration tests may cover this module.

## src/components/credentials/Credentials.module.css

Source: [src/components/credentials/Credentials.module.css](../../../src/components/credentials/Credentials.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/credentials/ProfileCertificates.tsx

Source: [src/components/credentials/ProfileCertificates.tsx](../../../src/components/credentials/ProfileCertificates.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `OwnCertificates`, `ProfileCertificates`.

Declared local dependencies: `@/lib/credentials/types`, `./CredentialCollection`, `./Credentials.module.css`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/components/credentials/ProfileCertificates.test.tsx](../../../src/components/credentials/ProfileCertificates.test.tsx). Other integration tests may cover this module.

## src/components/duels/DuelBattleHeader.tsx

Source: [src/components/duels/DuelBattleHeader.tsx](../../../src/components/duels/DuelBattleHeader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DuelBattleHeader`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/LanguageTag`, `@/lib/cn`.

External integrations/imports: `lucide-react`.

## src/components/duels/DuelJudgingRules.module.css

Source: [src/components/duels/DuelJudgingRules.module.css](../../../src/components/duels/DuelJudgingRules.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/duels/DuelJudgingRules.tsx

Source: [src/components/duels/DuelJudgingRules.tsx](../../../src/components/duels/DuelJudgingRules.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DuelJudgingRules`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./DuelJudgingRules.module.css`.

## src/components/duels/DuelTestRunner.tsx

Source: [src/components/duels/DuelTestRunner.tsx](../../../src/components/duels/DuelTestRunner.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DuelTestRunner`, `TestResultItem`.

Declared local dependencies: `@/lib/cn`, `@/lib/duel-problems`.

External integrations/imports: `lucide-react`.

## src/components/duels/DuelVictoryModal.tsx

Source: [src/components/duels/DuelVictoryModal.tsx](../../../src/components/duels/DuelVictoryModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DuelVictoryModal`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`, `next/link`.

## src/components/duels/VersusStage.module.css

Source: [src/components/duels/VersusStage.module.css](../../../src/components/duels/VersusStage.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/duels/VersusStage.tsx

Source: [src/components/duels/VersusStage.tsx](../../../src/components/duels/VersusStage.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `VersusStage`, `DuelPlayer`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/home/Bot`, `@/i18n/useLocalizedText`, `./VersusStage.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Nobody on the other side yet.

> The robot looks for someone, from side to side.

> You on the blue side, your rival on the white one, the robot on the line between them.

## src/components/editor/ExecutableCodeBlockView.tsx

Source: [src/components/editor/ExecutableCodeBlockView.tsx](../../../src/components/editor/ExecutableCodeBlockView.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExecutableCodeBlockView`.

Declared local dependencies: `@/components/CodeBlockFrame`, `@/components/CodeEditor`, `@/lib/editor/languages`, `@/lib/code-runner`, `@/lib/cn`.

External integrations/imports: `@tiptap/react`, `react`, `lucide-react`.

## src/components/editor/NotionEditor.css

Source: [src/components/editor/NotionEditor.css](../../../src/components/editor/NotionEditor.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/editor/NotionEditor.tsx

Source: [src/components/editor/NotionEditor.tsx](../../../src/components/editor/NotionEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `NotionEditor`, `syncMention`, `NotionEditorRef`, `EditorFormattingState`.

Declared local dependencies: `@/lib/mention-text`, `@/components/motion/MentionDropdown`, `@/components/editor/extensions/executable-code-block`, `@/components/editor/extensions/slash-command`, `@/components/editor/extensions/post-color`, `@/lib/editor/markdown`, `@/lib/editor/text-colors`, `@/lib/cn`, `./NotionEditor.css`, `./PostTextFormatting.css`.

External integrations/imports: `react`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-placeholder`, `@tiptap/react/menus`, `lucide-react`.

## src/components/editor/PostTextFormatting.css

Source: [src/components/editor/PostTextFormatting.css](../../../src/components/editor/PostTextFormatting.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/editor/SlashCommandList.tsx

Source: [src/components/editor/SlashCommandList.tsx](../../../src/components/editor/SlashCommandList.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SlashCommandList`, `SlashCommandItem`, `slashCommandItems`.

Declared local dependencies: `@/lib/cn`.

External integrations/imports: `react`, `lucide-react`.

## src/components/editor/extensions/executable-code-block.ts

Source: [src/components/editor/extensions/executable-code-block.ts](../../../src/components/editor/extensions/executable-code-block.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExecutableCodeBlock`, `addAttributes`, `addNodeView`.

Declared local dependencies: `@/components/editor/ExecutableCodeBlockView`.

External integrations/imports: `@tiptap/extension-code-block`, `@tiptap/react`.

## src/components/editor/extensions/post-color.ts

Source: [src/components/editor/extensions/post-color.ts](../../../src/components/editor/extensions/post-color.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostColor`, `addAttributes`, `parseHTML`, `renderHTML`.

Declared local dependencies: `@/lib/editor/text-colors`.

External integrations/imports: `@tiptap/core`.

## src/components/editor/extensions/slash-command.ts

Source: [src/components/editor/extensions/slash-command.ts](../../../src/components/editor/extensions/slash-command.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `buildItems`, `positionMenu`, `SlashCommand`, `addProseMirrorPlugins`.

Declared local dependencies: `@/components/editor/SlashCommandList`.

External integrations/imports: `@tiptap/core`, `@tiptap/react`, `@tiptap/suggestion`.

Tests associated by name: [src/components/editor/extensions/**tests**/slash-command.test.ts](../../../src/components/editor/extensions/__tests__/slash-command.test.ts). Other integration tests may cover this module.

## src/components/evaluators/EvaluatorGuide.tsx

Source: [src/components/evaluators/EvaluatorGuide.tsx](../../../src/components/evaluators/EvaluatorGuide.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EvaluatorGuide`, `EvaluatorGuideProps`.

Declared local dependencies: `./EvaluatorPages.module.css`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/components/evaluators/**tests**/EvaluatorGuide.test.tsx](../../../src/components/evaluators/__tests__/EvaluatorGuide.test.tsx). Other integration tests may cover this module.

## src/components/evaluators/EvaluatorPages.module.css

Source: [src/components/evaluators/EvaluatorPages.module.css](../../../src/components/evaluators/EvaluatorPages.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/events/CreateEventModal.tsx

Source: [src/components/events/CreateEventModal.tsx](../../../src/components/events/CreateEventModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CreateEventModal`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./useEventDialog`, `./event-dialog.module.css`, `@/app/events/EventsContent`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/events/EventChallengesSection.tsx

Source: [src/components/events/EventChallengesSection.tsx](../../../src/components/events/EventChallengesSection.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `emptyExample`, `emptyChallenge`, `toDraft`, `EventChallengesSection`.

Declared local dependencies: `@/components/LanguageTag`, `@/i18n/useLocalizedText`, `@/lib/event-challenges`.

External integrations/imports: `react`, `lucide-react`.

## src/components/events/EventDetailsModal.tsx

Source: [src/components/events/EventDetailsModal.tsx](../../../src/components/events/EventDetailsModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EventDetailsModal`.

Declared local dependencies: `@/i18n/useLocalizedText`, `@/lib/event-display`, `./useEventDialog`, `./event-dialog.module.css`, `@/app/events/EventsContent`, `@/components/events/EventChallengesSection`, `@/lib/klipy`.

External integrations/imports: `react`, `framer-motion`, `next/image`, `next/link`, `lucide-react`.

## src/components/events/event-dialog.module.css

Source: [src/components/events/event-dialog.module.css](../../../src/components/events/event-dialog.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/events/useEventDialog.ts

Source: [src/components/events/useEventDialog.ts](../../../src/components/events/useEventDialog.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useEventDialog`.

External integrations/imports: `react`.

Contract comments in the source:

> Keep long event forms usable with a keyboard and restore the opening control.

## src/components/gif/KlipyGifSearch.module.css

Source: [src/components/gif/KlipyGifSearch.module.css](../../../src/components/gif/KlipyGifSearch.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/gif/KlipyGifSearch.tsx

Source: [src/components/gif/KlipyGifSearch.tsx](../../../src/components/gif/KlipyGifSearch.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `KlipyGifSearch`, `search`, `submitSearch`.

Declared local dependencies: `@/lib/klipy`, `@/i18n/useLocalizedText`, `./KlipyGifSearch.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Message shown when no API key is configured.

> Search only when the user submits a term.

> Highlights the GIF currently in use, e.g. the saved banner.

## src/components/home/Bot.module.css

Source: [src/components/home/Bot.module.css](../../../src/components/home/Bot.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Bot.tsx

Source: [src/components/home/Bot.tsx](../../../src/components/home/Bot.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Bot`, `BotMood`, `BotProps`.

Declared local dependencies: `./scroll`, `./Bot.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The face is a small screen, so the eyes are glyphs: ^ ^, > \_, > <, x x.
> Every eye shares the commands M L L and every mouth M Q Q Z, which lets one
> expression turn into another by moving its points.

> Where the face looks, from -1 to 1 on each axis.

> The Stacklyst mascot. Decorative: what it reacts to is always written nearby.

## src/components/home/Chrome.tsx

Source: [src/components/home/Chrome.tsx](../../../src/components/home/Chrome.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useAwayOnScroll`, `HomeNav`, `HomeFooter`.

Declared local dependencies: `@/components/BrandLogo`, `@/components/LanguageToggle`, `@/i18n/useLocalizedText`, `./Home.module.css`.

External integrations/imports: `react`, `next/link`, `framer-motion`.

Contract comments in the source:

> Out of the way while reading down, back as soon as the page goes up.

> `page` leaves out the link to the page the visitor is already on.

## src/components/home/Close.module.css

Source: [src/components/home/Close.module.css](../../../src/components/home/Close.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Close.tsx

Source: [src/components/home/Close.tsx](../../../src/components/home/Close.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Falling`, `Close`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./Bot`, `./ScrollTitle`, `./scroll`, `./useStill`, `./Home.module.css`, `./Close.module.css`.

External integrations/imports: `next/link`, `react`, `framer-motion`.

Contract comments in the source:

> The blocks from the opening come back and pile up around the mascot.

## src/components/home/Duel.module.css

Source: [src/components/home/Duel.module.css](../../../src/components/home/Duel.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Duel.tsx

Source: [src/components/home/Duel.tsx](../../../src/components/home/Duel.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Code`, `Scene`, `read`, `Duel`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./Bot`, `./scroll`, `./Sheet`, `./useStill`, `./Duel.module.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Two solutions race on scroll and the judge explains who wins and why.

## src/components/home/Feed.module.css

Source: [src/components/home/Feed.module.css](../../../src/components/home/Feed.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Feed.tsx

Source: [src/components/home/Feed.tsx](../../../src/components/home/Feed.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Post`, `Feed`.

Declared local dependencies: `@/hooks/usePlatformPresence`, `@/i18n/useLocalizedText`, `./Bot`, `./ScrollTitle`, `./scroll`, `./useStill`, `./Home.module.css`, `./Feed.module.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Which way the post leans while it arrives.

> A feed in the product's own language, where the code block really has a Run button.

## src/components/home/Home.module.css

Source: [src/components/home/Home.module.css](../../../src/components/home/Home.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Inside.module.css

Source: [src/components/home/Inside.module.css](../../../src/components/home/Inside.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Inside.tsx

Source: [src/components/home/Inside.tsx](../../../src/components/home/Inside.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Inside`.

Declared local dependencies: `@/components/product-demo/ProductDemo`, `@/components/product-demo/timeline`, `@/contexts/LanguageContext`, `@/i18n/useLocalizedText`, `./ScrollTitle`, `./scroll`, `./useStill`, `./Home.module.css`, `./Inside.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The real product screens: they stand up, wait in place and follow the scroll.

## src/components/home/Journey.module.css

Source: [src/components/home/Journey.module.css](../../../src/components/home/Journey.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Journey.tsx

Source: [src/components/home/Journey.tsx](../../../src/components/home/Journey.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `of`, `layoutFor`, `trailPath`, `Block`, `Stage`, `Journey`.

Declared local dependencies: `@/i18n/useLocalizedText`, `@/lib/learning/rewards`, `./Bot`, `./scroll`, `./useStill`, `./Journey.module.css`.

External integrations/imports: `next/link`, `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Scroll marks (0 to 1) at which the mascot leaves for, and lands on, each step.

> `copyEnd` is where the opening text stops, so the stack only uses what is left.

> Smooth path through the middle of every trail block.

> Reduced motion shows the two ends of the scene as separate, still panels.

## src/components/home/Proof.module.css

Source: [src/components/home/Proof.module.css](../../../src/components/home/Proof.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Proof.tsx

Source: [src/components/home/Proof.tsx](../../../src/components/home/Proof.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `layoutFor`, `Coin`, `Scene`, `Proof`.

Declared local dependencies: `@/components/BrandLogo`, `@/components/credentials/BadgeArt`, `@/i18n/useLocalizedText`, `@/lib/credentials/badge-art`, `./awards`, `./ScrollTitle`, `./Sheet`, `./scroll`, `./useStill`, `./Home.module.css`, `./Proof.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> A badge drawing is 240 by 260.

> Badge size in the tray, relative to its size when it rolls in.

> `copyEnd` is where the text stops. Spots are the centres of the badges.

## src/components/home/PublicLayout.tsx

Source: [src/components/home/PublicLayout.tsx](../../../src/components/home/PublicLayout.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PublicLayout`.

Declared local dependencies: `./font`.

External integrations/imports: `react`.

Contract comments in the source:

> Route layout for the public pages that share the landing page's look.

## src/components/home/Quiz.module.css

Source: [src/components/home/Quiz.module.css](../../../src/components/home/Quiz.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Quiz.tsx

Source: [src/components/home/Quiz.tsx](../../../src/components/home/Quiz.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Pop`, `Quiz`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./Bot`, `./ScrollTitle`, `./Sheet`, `./scroll`, `./useStill`, `./Home.module.css`, `./Quiz.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The answers land on the card one after the other.

> One question visitors can really answer, with feedback for every choice.

## src/components/home/Reading.module.css

Source: [src/components/home/Reading.module.css](../../../src/components/home/Reading.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Reading.tsx

Source: [src/components/home/Reading.tsx](../../../src/components/home/Reading.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useCurrentSection`, `Reading`, `ReadingSection`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./Bot`, `./Chrome`, `./ScrollTitle`, `./scroll`, `./useStill`, `./Home.module.css`, `./Reading.module.css`.

External integrations/imports: `react`, `next/link`, `framer-motion`.

Contract comments in the source:

> Index of the section under the reading line, a third of the way down the screen.

> Text pages (about, guidelines, terms, privacy) in the landing page's look.

## src/components/home/ScrollTitle.module.css

Source: [src/components/home/ScrollTitle.module.css](../../../src/components/home/ScrollTitle.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/ScrollTitle.tsx

Source: [src/components/home/ScrollTitle.tsx](../../../src/components/home/ScrollTitle.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Word`, `ScrollTitle`.

Declared local dependencies: `./scroll`, `./useStill`, `./ScrollTitle.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Section title whose words come up from behind a line, one after the other.

## src/components/home/Sheet.module.css

Source: [src/components/home/Sheet.module.css](../../../src/components/home/Sheet.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/home/Sheet.tsx

Source: [src/components/home/Sheet.tsx](../../../src/components/home/Sheet.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Sheet`, `useLeave`.

Declared local dependencies: `./scroll`, `./useStill`, `./Sheet.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Progress (0 to 1) of the next sheet sliding over this one.

> A section that slides over the previous one like a sheet of paper and, with
> `hold`, waits in place while the next one covers it. Scrolling up uncovers it.

## src/components/home/awards.ts

Source: [src/components/home/awards.ts](../../../src/components/home/awards.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SAMPLE_AWARDS`.

Contract comments in the source:

> Real achievements shown as samples on the landing page. The full catalogue is
> server-only, so `awards.test.ts` checks these against it.

Tests associated by name: [src/components/home/awards.test.ts](../../../src/components/home/awards.test.ts). Other integration tests may cover this module.

## src/components/home/font.ts

Source: [src/components/home/font.ts](../../../src/components/home/font.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `onest`.

External integrations/imports: `next/font/google`.

Contract comments in the source:

> Typeface of the public pages. The name in the logo is outlined from the same family.

## src/components/home/scroll.ts

Source: [src/components/home/scroll.ts](../../../src/components/home/scroll.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `of`, `pageTop`, `onPageLayout`, `useSpan`, `useScrollGaze`, `useIsomorphicLayoutEffect`, `clamp`, `between`, `mix`, `easeInOut`, `easeOut`, `viewHeight`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Evens out wheel steps without making the page itself lag behind the finger.

> Does not change when a phone hides its address bar, unlike `innerHeight`.

> Distance from the top of the document as if nothing were pinned or moved:
> offsets ignore transforms, and pinned boxes (`data-hold`) start their parent.

> One observer for the whole page: any change in its height moves every scene.

> Progress (0 to 1) between two meeting points. Each is `[element, view]`: the
> height on the element, and the height on the screen where the two meet, so
> `[0, 1]` is "its top reaches the bottom of the screen".

> From -1 (moving up fast) to 1 (moving down fast), back to 0 at rest.

## src/components/home/useStill.ts

Source: [src/components/home/useStill.ts](../../../src/components/home/useStill.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `subscribe`, `useStill`.

External integrations/imports: `react`.

Contract comments in the source:

> Whether the visitor asked for reduced motion. Scenes change their markup on
> this, so hydration must start from the server's answer (`false`) and only
> then switch, which framer-motion's `useReducedMotion` does not guarantee.

## src/components/icons/GifIcon.tsx

Source: [src/components/icons/GifIcon.tsx](../../../src/components/icons/GifIcon.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `GifIcon`.

External integrations/imports: `react`.

Contract comments in the source:

> "GIF" lettering inside a rounded box, drawn with the same stroke as Lucide icons.

## src/components/icons/SpotifyLogo.tsx

Source: [src/components/icons/SpotifyLogo.tsx](../../../src/components/icons/SpotifyLogo.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SpotifyLogo`.

Contract comments in the source:

> Spotify's icon mark. It takes the current text color, so callers choose the
> brand green (text-[#1ED760]) or a muted tone.

## src/components/jobs/JobStageActivity.tsx

Source: [src/components/jobs/JobStageActivity.tsx](../../../src/components/jobs/JobStageActivity.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `JobStageActivity`, `update`.

Declared local dependencies: `@/app/jobs/jobs.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/link`.

Tests associated by name: [src/components/jobs/JobStageActivity.test.tsx](../../../src/components/jobs/JobStageActivity.test.tsx). Other integration tests may cover this module.

## src/components/jobs/JobStageAssignments.tsx

Source: [src/components/jobs/JobStageAssignments.tsx](../../../src/components/jobs/JobStageAssignments.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `JobStageAssignments`, `save`.

Declared local dependencies: `@/app/recruiter/recruiter.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`.

## src/components/landing/FaultyTerminal.module.css

Source: [src/components/landing/FaultyTerminal.module.css](../../../src/components/landing/FaultyTerminal.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/landing/FaultyTerminal.tsx

Source: [src/components/landing/FaultyTerminal.tsx](../../../src/components/landing/FaultyTerminal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `hexToRgb`, `FaultyTerminal`, `FaultyTerminalProps`.

Declared local dependencies: `./FaultyTerminal.module.css`.

External integrations/imports: `ogl`, `react`.

## src/components/landing/LandingCTA.tsx

Source: [src/components/landing/LandingCTA.tsx](../../../src/components/landing/LandingCTA.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingCTA`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`, `next/link`.

## src/components/landing/LandingDuels.tsx

Source: [src/components/landing/LandingDuels.tsx](../../../src/components/landing/LandingDuels.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingDuels`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/landing/LandingFooter.tsx

Source: [src/components/landing/LandingFooter.tsx](../../../src/components/landing/LandingFooter.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingFooter`.

Declared local dependencies: `@/components/BrandLogo`, `@/contexts/LanguageContext`.

External integrations/imports: `next/link`.

## src/components/landing/LandingGamification.tsx

Source: [src/components/landing/LandingGamification.tsx](../../../src/components/landing/LandingGamification.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingGamification`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/landing/LandingHero.module.css

Source: [src/components/landing/LandingHero.module.css](../../../src/components/landing/LandingHero.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/landing/LandingHero.tsx

Source: [src/components/landing/LandingHero.tsx](../../../src/components/landing/LandingHero.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingHero`.

Declared local dependencies: `@/components/RippleDistortion`, `@/components/smoothui/animated-avatar-group`, `@/hooks/usePlatformPresence`, `@/contexts/LanguageContext`, `./LandingHero.module.css`.

External integrations/imports: `framer-motion`, `next/link`.

## src/components/landing/LandingHowItWorks.tsx

Source: [src/components/landing/LandingHowItWorks.tsx](../../../src/components/landing/LandingHowItWorks.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingHowItWorks`, `TrashIconAndOthers`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/landing/LandingMarquee.tsx

Source: [src/components/landing/LandingMarquee.tsx](../../../src/components/landing/LandingMarquee.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MarqueeSet`, `LandingMarquee`.

## src/components/landing/LandingNav.module.css

Source: [src/components/landing/LandingNav.module.css](../../../src/components/landing/LandingNav.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/landing/LandingNav.tsx

Source: [src/components/landing/LandingNav.tsx](../../../src/components/landing/LandingNav.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingNav`.

Declared local dependencies: `@/components/BrandLogo`, `@/contexts/LanguageContext`, `@/components/LanguageToggle`, `./LandingNav.module.css`.

External integrations/imports: `react`, `next/link`, `framer-motion`.

## src/components/landing/LandingPlatformPreview.tsx

Source: [src/components/landing/LandingPlatformPreview.tsx](../../../src/components/landing/LandingPlatformPreview.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingPlatformPreview`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/landing/LandingProfiles.tsx

Source: [src/components/landing/LandingProfiles.tsx](../../../src/components/landing/LandingProfiles.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingProfiles`.

External integrations/imports: `framer-motion`, `react`, `lucide-react`.

## src/components/landing/LandingShowcase.tsx

Source: [src/components/landing/LandingShowcase.tsx](../../../src/components/landing/LandingShowcase.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SectionHeading`, `FlowPreview`, `QuizPreview`, `MetricsPreview`, `HistoryPreview`, `FeatureCard`, `PlatformMockup`, `TrailCard`, `MetricCard`, `twoSum`, `highlightDuelCodeLine`, `CodeEditorWindow`, `DuelArenaMockup`, `LandingShowcase`.

Declared local dependencies: `@/components/BrandLogo`, `@/components/Aurora`, `@/components/ui/bento-grid`, `@/components/ui/border-beam`, `@/components/ui/MagicBento`, `@/lib/utils`, `@/contexts/LanguageContext`, `@/components/motion/RepostMenu`, `@/components/LevelBadge`, `@/components/LanguageTag`.

External integrations/imports: `react`, `next/link`, `lucide-react`, `animejs`, `next/image`.

## src/components/landing/LandingStatsBand.tsx

Source: [src/components/landing/LandingStatsBand.tsx](../../../src/components/landing/LandingStatsBand.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `formatNumber`, `AnimatedNumber`, `tick`, `LandingStatsBand`.

External integrations/imports: `react`, `framer-motion`.

## src/components/landing/LandingTrails.tsx

Source: [src/components/landing/LandingTrails.tsx](../../../src/components/landing/LandingTrails.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LandingTrails`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`, `next/link`.

## src/components/landing/SiteEntryLoader.module.css

Source: [src/components/landing/SiteEntryLoader.module.css](../../../src/components/landing/SiteEntryLoader.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/landing/SiteEntryLoader.tsx

Source: [src/components/landing/SiteEntryLoader.tsx](../../../src/components/landing/SiteEntryLoader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `prefersReducedMotion`, `SiteEntryLoader`, `SITE_ENTRY_DURATION_MS`, `SITE_ENTRY_EXIT_FALLBACK_MS`.

Declared local dependencies: `@/components/BrandWordmarkTrace`, `@/i18n/useLocalizedText`, `./SiteEntryLoader.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Time the entry sequence stays on screen before the exit transition starts.

> Fallback in case the exit transition is interrupted and never emits `transitionend`.

> Keep the completed logo visible while the destination is still loading.

Tests associated by name: [src/components/landing/SiteEntryLoader.test.tsx](../../../src/components/landing/SiteEntryLoader.test.tsx). Other integration tests may cover this module.

## src/components/legal/LegalPage.tsx

Source: [src/components/legal/LegalPage.tsx](../../../src/components/legal/LegalPage.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LegalPage`.

Declared local dependencies: `@/components/home/Reading`, `@/contexts/LanguageContext`.

## src/components/lesson/AssistanceControls.module.css

Source: [src/components/lesson/AssistanceControls.module.css](../../../src/components/lesson/AssistanceControls.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/lesson/AssistanceControls.tsx

Source: [src/components/lesson/AssistanceControls.tsx](../../../src/components/lesson/AssistanceControls.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AssistanceControls`.

Declared local dependencies: `@/lib/exercises/types`, `./AssistanceControls.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `lucide-react`.

## src/components/lesson/CodeRunner.tsx

Source: [src/components/lesson/CodeRunner.tsx](../../../src/components/lesson/CodeRunner.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeRunner`, `CodeRunnerProps`.

Declared local dependencies: `@/components/CodeEditor`, `@/components/CodeBlockFrame`, `@/i18n/useLocalizedText`, `./StepCode`, `./LessonStep.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> The code block of a post with an editor inside: write, run, read the answer below.

## src/components/lesson/ExitConfirmModal.tsx

Source: [src/components/lesson/ExitConfirmModal.tsx](../../../src/components/lesson/ExitConfirmModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExitConfirmModal`, `Sheet`.

Declared local dependencies: `@/components/home/Bot`, `@/i18n/useLocalizedText`, `./LessonSummary.module.css`.

External integrations/imports: `react`, `framer-motion`.

## src/components/lesson/LessonFooter.module.css

Source: [src/components/lesson/LessonFooter.module.css](../../../src/components/lesson/LessonFooter.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/lesson/LessonFooter.tsx

Source: [src/components/lesson/LessonFooter.tsx](../../../src/components/lesson/LessonFooter.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LessonFooter`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./LessonFooter.module.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> How many hints the learner has already revealed on this step.

> A failed save: shown in the footer, next to the button that retries it.

> Neutral guidance, e.g. after being sent back to an unfinished step.

## src/components/lesson/LessonGameOver.tsx

Source: [src/components/lesson/LessonGameOver.tsx](../../../src/components/lesson/LessonGameOver.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LessonGameOver`.

Declared local dependencies: `@/components/GameIcon`, `@/components/home/Bot`, `@/i18n/useLocalizedText`, `./LessonSummary.module.css`.

Contract comments in the source:

> Shown when the learner runs out of lives. Saved progress is kept.

## src/components/lesson/LessonHeader.tsx

Source: [src/components/lesson/LessonHeader.tsx](../../../src/components/lesson/LessonHeader.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `GameHeartIcon`, `LessonHeader`.

Declared local dependencies: `@/i18n/useLocalizedText`.

External integrations/imports: `lucide-react`, `framer-motion`.

## src/components/lesson/LessonLives.module.css

Source: [src/components/lesson/LessonLives.module.css](../../../src/components/lesson/LessonLives.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/lesson/LessonLives.tsx

Source: [src/components/lesson/LessonLives.tsx](../../../src/components/lesson/LessonLives.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LessonLives`.

Declared local dependencies: `@/components/GameIcon`, `@/i18n/useLocalizedText`, `./LessonLives.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> One heart and how many are left. Losing one shakes it and drops a "-1".

Tests associated by name: [src/components/lesson/**tests**/LessonLives.test.tsx](../../../src/components/lesson/__tests__/LessonLives.test.tsx). Other integration tests may cover this module.

## src/components/lesson/LessonStep.module.css

Source: [src/components/lesson/LessonStep.module.css](../../../src/components/lesson/LessonStep.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/lesson/LessonSummary.module.css

Source: [src/components/lesson/LessonSummary.module.css](../../../src/components/lesson/LessonSummary.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/lesson/LessonSummary.tsx

Source: [src/components/lesson/LessonSummary.tsx](../../../src/components/lesson/LessonSummary.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useCountUp`, `formatDuration`, `LessonSummary`.

Declared local dependencies: `@/components/home/Bot`, `@/components/GameIcon`, `@/lib/lessons/types`, `./LessonSummary.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Contract comments in the source:

> 1 to 3 for game-mode lessons; null keeps the classic summary.

> Counts up to the earned XP so the reward feels earned.

## src/components/lesson/LessonText.tsx

Source: [src/components/lesson/LessonText.tsx](../../../src/components/lesson/LessonText.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `inline`, `LessonText`.

Declared local dependencies: `./LessonStep.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Inline `code`, **bold** and \_\_\_\_ blanks.

> Lesson copy: paragraphs, headings and bullet lists, one per line.

Tests associated by name: [src/components/lesson/**tests**/LessonText.test.tsx](../../../src/components/lesson/__tests__/LessonText.test.tsx). Other integration tests may cover this module.

## src/components/lesson/StepCode.tsx

Source: [src/components/lesson/StepCode.tsx](../../../src/components/lesson/StepCode.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Highlighted`, `StepCode`, `languageName`.

Declared local dependencies: `@/components/CodeBlockFrame`, `./lesson-stage`.

External integrations/imports: `react`, `highlight.js/lib/core`, `highlight.js/lib/languages/go`, `highlight.js/lib/languages/java`, `highlight.js/lib/languages/javascript`, `highlight.js/lib/languages/python`, `highlight.js/lib/languages/rust`, `highlight.js/lib/languages/typescript`.

Contract comments in the source:

> Lesson language id → highlighter name and the name people read.

> Coloured code. Falls back to plain text for a language without a grammar.

> Same block as the code of a post, without the buttons a question does not need.

## src/components/lesson/StepOptions.tsx

Source: [src/components/lesson/StepOptions.tsx](../../../src/components/lesson/StepOptions.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `StepOptions`.

Declared local dependencies: `./LessonStep.module.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Short answers sit side by side.

> Answers as the same chunky keys of the landing page quiz.

## src/components/lesson/StepPrompt.tsx

Source: [src/components/lesson/StepPrompt.tsx](../../../src/components/lesson/StepPrompt.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `StepPrompt`.

Declared local dependencies: `@/components/home/Bot`, `@/hooks/useTextToSpeech`, `@/i18n/useLocalizedText`, `./LessonText`, `./lesson-stage`, `./LessonStep.module.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Reading with the learner, watching the answers, then looking back at them.

> The question: a title, the robot sitting on the card and what it says inside.

> Read aloud instead of the instruction.

## src/components/lesson/lesson-stage.ts

Source: [src/components/lesson/lesson-stage.ts](../../../src/components/lesson/lesson-stage.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LessonStage`, `LessonStageContext`, `useLessonStage`.

Declared local dependencies: `@/components/home/Bot`.

External integrations/imports: `react`.

Contract comments in the source:

> What every question needs to know about the session around it.

> How the robot is taking the answer so far.

## src/components/lesson/renderers/CodeBlockBuilderStep.tsx

Source: [src/components/lesson/renderers/CodeBlockBuilderStep.tsx](../../../src/components/lesson/renderers/CodeBlockBuilderStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeBlockBuilderStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../lesson-stage`, `../StepPrompt`, `../LessonStep.module.css`.

External integrations/imports: `framer-motion`.

Contract comments in the source:

> Pieces fly between the bank and the line being built.

## src/components/lesson/renderers/CodeCompletionStep.tsx

Source: [src/components/lesson/renderers/CodeCompletionStep.tsx](../../../src/components/lesson/renderers/CodeCompletionStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeCompletionStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../lesson-stage`, `../StepCode`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/lesson/renderers/CodeEditorStep.tsx

Source: [src/components/lesson/renderers/CodeEditorStep.tsx](../../../src/components/lesson/renderers/CodeEditorStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeEditorStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../CodeRunner`, `../StepPrompt`, `../LessonStep.module.css`.

Tests associated by name: [src/components/lesson/renderers/**tests**/CodeEditorStep.test.tsx](../../../src/components/lesson/renderers/__tests__/CodeEditorStep.test.tsx). Other integration tests may cover this module.

## src/components/lesson/renderers/ConceptStep.tsx

Source: [src/components/lesson/renderers/ConceptStep.tsx](../../../src/components/lesson/renderers/ConceptStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ConceptStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../LessonText`, `../StepCode`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/lesson/renderers/DebugStep.tsx

Source: [src/components/lesson/renderers/DebugStep.tsx](../../../src/components/lesson/renderers/DebugStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DebugStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../CodeRunner`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/lesson/renderers/MatchingPairsStep.tsx

Source: [src/components/lesson/renderers/MatchingPairsStep.tsx](../../../src/components/lesson/renderers/MatchingPairsStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `hash`, `stableShuffle`, `MatchingPairsStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../StepPrompt`, `../LessonStep.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> After checking: highlight right and wrong pairs.

> One color per link so both ends of a pair are easy to spot.

> Deterministic shuffle keyed by the step id: identical on the server and in
> the browser (no hydration mismatch) and never the same order as the left side.

> Look of one side of a pair: free, picked, linked or checked.

## src/components/lesson/renderers/MultipleChoiceStep.tsx

Source: [src/components/lesson/renderers/MultipleChoiceStep.tsx](../../../src/components/lesson/renderers/MultipleChoiceStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MultipleChoiceStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../StepCode`, `../StepOptions`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/lesson/renderers/OrderingStep.tsx

Source: [src/components/lesson/renderers/OrderingStep.tsx](../../../src/components/lesson/renderers/OrderingStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `OrderingStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../lesson-stage`, `../StepPrompt`, `../LessonStep.module.css`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/lesson/renderers/OutputPredictionStep.tsx

Source: [src/components/lesson/renderers/OutputPredictionStep.tsx](../../../src/components/lesson/renderers/OutputPredictionStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `OutputPredictionStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../StepCode`, `../StepOptions`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/lesson/renderers/TerminalStep.tsx

Source: [src/components/lesson/renderers/TerminalStep.tsx](../../../src/components/lesson/renderers/TerminalStep.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TerminalStep`.

Declared local dependencies: `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `../StepPrompt`, `../LessonStep.module.css`.

## src/components/messages/ChatPrivacyDialog.tsx

Source: [src/components/messages/ChatPrivacyDialog.tsx](../../../src/components/messages/ChatPrivacyDialog.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ChatPrivacyDialog`, `back`, `save`.

Declared local dependencies: `@/i18n/useLocalizedText`, `@/lib/chat-privacy`.

External integrations/imports: `react`, `lucide-react`.

## src/components/messages/ConversationStatus.tsx

Source: [src/components/messages/ConversationStatus.tsx](../../../src/components/messages/ConversationStatus.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useConversationStatus`, `ConversationOnlineIndicator`.

Declared local dependencies: `@/i18n/useLocalizedText`.

External integrations/imports: `react`.

## src/components/messages/DmIdentity.tsx

Source: [src/components/messages/DmIdentity.tsx](../../../src/components/messages/DmIdentity.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DmName`.

Declared local dependencies: `@/components/profile/ProfileIdentity`, `@/lib/profile-style`, `@/lib/cn`.

Contract comments in the source:

> A DM partner's styled name and flags (and title, when there is room), like on posts.

## src/components/motion/AnimatedCounter.tsx

Source: [src/components/motion/AnimatedCounter.tsx](../../../src/components/motion/AnimatedCounter.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AnimatedCounter`.

Declared local dependencies: `@/hooks/useReducedMotion`.

External integrations/imports: `react`, `framer-motion`.

## src/components/motion/BookmarkButton.tsx

Source: [src/components/motion/BookmarkButton.tsx](../../../src/components/motion/BookmarkButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BookmarkButton`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`, `@/hooks/useSoundEffects`, `@/i18n/useLocalizedText`, `@/components/PostActionsBar`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/CharCounter.tsx

Source: [src/components/motion/CharCounter.tsx](../../../src/components/motion/CharCounter.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CharCounter`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useCharCounter`.

## src/components/motion/CommunityCard.tsx

Source: [src/components/motion/CommunityCard.tsx](../../../src/components/motion/CommunityCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CommunityCard`.

Declared local dependencies: `@/lib/cn`.

External integrations/imports: `framer-motion`.

## src/components/motion/ComposeModal.tsx

Source: [src/components/motion/ComposeModal.tsx](../../../src/components/motion/ComposeModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ComposeModal`.

Declared local dependencies: `@/lib/motion`, `@/hooks/useReducedMotion`, `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`, `react-dom`.

Contract comments in the source:

> Accessible name for the dialog.

> On desktop, grow with the content instead of using a fixed height.

## src/components/motion/DMBadge.tsx

Source: [src/components/motion/DMBadge.tsx](../../../src/components/motion/DMBadge.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DMBadge`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`.

External integrations/imports: `lucide-react`.

## src/components/motion/EmptyState.tsx

Source: [src/components/motion/EmptyState.tsx](../../../src/components/motion/EmptyState.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EmptyState`.

Declared local dependencies: `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/motion/ExpandedReactions.tsx

Source: [src/components/motion/ExpandedReactions.tsx](../../../src/components/motion/ExpandedReactions.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExpandedReactionButton`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`, `@/hooks/useLongPress`, `@/lib/motion`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/ExploreGrid.tsx

Source: [src/components/motion/ExploreGrid.tsx](../../../src/components/motion/ExploreGrid.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ExploreGrid`.

Declared local dependencies: `@/lib/cn`, `@/lib/klipy`, `@/hooks/useReducedMotion`.

External integrations/imports: `next/image`, `framer-motion`.

## src/components/motion/FollowButton.tsx

Source: [src/components/motion/FollowButton.tsx](../../../src/components/motion/FollowButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FollowButton`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/FollowersModal.tsx

Source: [src/components/motion/FollowersModal.tsx](../../../src/components/motion/FollowersModal.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FollowersModal`.

Declared local dependencies: `@/lib/motion`, `@/hooks/useReducedMotion`, `./FollowButton`, `@/lib/klipy`.

External integrations/imports: `react`, `framer-motion`, `next/image`, `lucide-react`, `next/link`.

## src/components/motion/LevelUpOverlay.tsx

Source: [src/components/motion/LevelUpOverlay.tsx](../../../src/components/motion/LevelUpOverlay.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `getTitleForLevel`, `LevelUpOverlay`.

Declared local dependencies: `@/lib/motion`, `@/hooks/useReducedMotion`, `@/i18n/useLocalizedText`.

External integrations/imports: `framer-motion`.

## src/components/motion/LikeButton.tsx

Source: [src/components/motion/LikeButton.tsx](../../../src/components/motion/LikeButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LikeButton`.

Declared local dependencies: `@/lib/cn`, `./AnimatedCounter`, `@/hooks/useReducedMotion`, `@/hooks/useSoundEffects`, `@/components/PostActionsBar`, `@/contexts/LanguageContext`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/MentionDropdown.tsx

Source: [src/components/motion/MentionDropdown.tsx](../../../src/components/motion/MentionDropdown.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MentionDropdown`, `position`, `keyDown`, `outside`, `MentionTarget`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/i18n/useLocalizedText`, `@/lib/profile-style`.

External integrations/imports: `react`, `react-dom`.

## src/components/motion/NewPostsPill.tsx

Source: [src/components/motion/NewPostsPill.tsx](../../../src/components/motion/NewPostsPill.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `NewPostsPill`.

Declared local dependencies: `@/lib/motion`, `@/i18n/useLocalizedText`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/motion/NotificationBellIcon.tsx

Source: [src/components/motion/NotificationBellIcon.tsx](../../../src/components/motion/NotificationBellIcon.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `NotificationBellIcon`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`.

External integrations/imports: `framer-motion`, `lucide-react`.

## src/components/motion/PostSkeleton.tsx

Source: [src/components/motion/PostSkeleton.tsx](../../../src/components/motion/PostSkeleton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostSkeleton`, `PostSkeletonList`.

Declared local dependencies: `@/lib/cn`, `@/i18n/useLocalizedText`.

## src/components/motion/PostTypePill.tsx

Source: [src/components/motion/PostTypePill.tsx](../../../src/components/motion/PostTypePill.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostTypePill`.

Declared local dependencies: `@/lib/cn`.

External integrations/imports: `framer-motion`.

## src/components/motion/PublishButton.tsx

Source: [src/components/motion/PublishButton.tsx](../../../src/components/motion/PublishButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PublishButton`.

Declared local dependencies: `@/lib/cn`, `./XPFloatToast`, `@/hooks/useReducedMotion`.

External integrations/imports: `framer-motion`.

## src/components/motion/ReactionButton.tsx

Source: [src/components/motion/ReactionButton.tsx](../../../src/components/motion/ReactionButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ReactionButton`.

Declared local dependencies: `@/lib/cn`, `./AnimatedCounter`, `@/hooks/useReducedMotion`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/RepostMenu.tsx

Source: [src/components/motion/RepostMenu.tsx](../../../src/components/motion/RepostMenu.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `RetweetIcon`, `RepostMenu`.

Declared local dependencies: `@/lib/cn`, `@/lib/motion`, `@/components/PostActionsBar`, `@/contexts/LanguageContext`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

## src/components/motion/TabSwitcher.tsx

Source: [src/components/motion/TabSwitcher.tsx](../../../src/components/motion/TabSwitcher.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TabSwitcher`.

Declared local dependencies: `@/lib/cn`.

External integrations/imports: `react`, `framer-motion`.

## src/components/motion/TrendingTopics.tsx

Source: [src/components/motion/TrendingTopics.tsx](../../../src/components/motion/TrendingTopics.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TrendingTopics`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`.

External integrations/imports: `framer-motion`.

## src/components/motion/TypingIndicator.tsx

Source: [src/components/motion/TypingIndicator.tsx](../../../src/components/motion/TypingIndicator.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TypingIndicator`.

External integrations/imports: `framer-motion`.

## src/components/motion/XPFloatToast.tsx

Source: [src/components/motion/XPFloatToast.tsx](../../../src/components/motion/XPFloatToast.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `XPFloatToast`.

Declared local dependencies: `@/hooks/useReducedMotion`.

External integrations/imports: `framer-motion`.

## src/components/motion/XPProgressBar.tsx

Source: [src/components/motion/XPProgressBar.tsx](../../../src/components/motion/XPProgressBar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `XPProgressBar`.

Declared local dependencies: `@/lib/cn`, `@/hooks/useReducedMotion`.

External integrations/imports: `react`, `framer-motion`.

## src/components/mundinho/AdventureHome.module.css

Source: [src/components/mundinho/AdventureHome.module.css](../../../src/components/mundinho/AdventureHome.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/AdventureHome.tsx

Source: [src/components/mundinho/AdventureHome.tsx](../../../src/components/mundinho/AdventureHome.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Welcome`, `AdventureHome`, `HomeLanguage`, `HomeMission`, `AdventureHomeProps`.

Declared local dependencies: `../../lib/mundinho/types`, `../../i18n/useLocalizedText`, `../home/Bot`, `../home/scroll`, `../GameIcon`, `./PixelArt`, `./assets`, `./AdventureHome.module.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Golden frame bought in the store.

> Shows the World button held down while the walkthrough presses it.

> Opens the ENADE practice exams; without it the card is not shown.

> The robot at the edge of the card. It follows the pointer and cheers up when it is reached.

> First screen of Trails: continue the course, choose another one, then the
> day's rewards and the World. The hub feeds it with the player's data and the
> landing walkthrough with sample data.

Tests associated by name: [src/components/mundinho/AdventureHome.test.tsx](../../../src/components/mundinho/AdventureHome.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/AdventureHub.tsx

Source: [src/components/mundinho/AdventureHub.tsx](../../../src/components/mundinho/AdventureHub.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AdventureHub`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `../../lib/mundinho/types`, `../../lib/mundinho/rules`, `../../lib/mundinho/potions`, `../../lib/mundinho/battleAudio`, `./CodeBattle`, `./BattleEffects`, `./BattleHit`, `./QuizChallenge`, `./skillIcons`, `./PotionBag`, `./AdventureHome`, `./Wardrobe`, `../../lib/mundinho/world`, `../GameIcon`, `./PixelArt`, `./mundinho.css`, `./battle-ui.css`, `./assets`, `./PixelMeter`, `../../lib/mundinho/equipment`, `./RetroTransition`, `./Store`, `./Wallet`, `./EquipmentSprite`, `./MultiplayerArena`, `../../lib/mundinho/arena-types`, `./VeilBoss`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> The three skills, then "Usar poções", which opens the potion picker.

> Shown at zero until the player's data arrives.

> Opens the ENADE practice exams; the card is hidden where they are unavailable.

> The potion picker, opened by the fourth battle action.

> Scene change between the clearing, the arena and the rift: cover the
> screen with a retro tile wipe, swap the view while it is black, then open
> on the new scene. Reduced motion swaps immediately.

> Runs once the new view is in place, e.g. to show a notice it would clear.

Tests associated by name: [src/components/mundinho/AdventureHub.test.tsx](../../../src/components/mundinho/AdventureHub.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/BattleEffects.tsx

Source: [src/components/mundinho/BattleEffects.tsx](../../../src/components/mundinho/BattleEffects.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BattleEffects`, `CREATURE_ELEMENTS`.

Declared local dependencies: `../../lib/mundinho/combat-effects.json`, `./assets`, `./battle-effects.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Six-frame pixel sequences follow the cast/contact/recovery battle timing.

Tests associated by name: [src/components/mundinho/BattleEffects.test.tsx](../../../src/components/mundinho/BattleEffects.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/BattleHit.tsx

Source: [src/components/mundinho/BattleHit.tsx](../../../src/components/mundinho/BattleHit.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `HitSpark`, `useHits`, `HIT_MS`, `Hit`.

External integrations/imports: `react`.

Contract comments in the source:

> How long a hit reads on screen: two white flashes, a shake and the spark.

> Pixel impact star drawn over a combatant the moment a blow lands.

> Turns falling hit points into short-lived hits, one per combatant, so a
> battle that only receives new totals (like the multiplayer duel) can still
> flash, shake and show the damage taken.

Tests associated by name: [src/components/mundinho/BattleHit.test.tsx](../../../src/components/mundinho/BattleHit.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/CodeBattle.tsx

Source: [src/components/mundinho/CodeBattle.tsx](../../../src/components/mundinho/CodeBattle.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CodeBattle`.

Declared local dependencies: `./assets`, `../../lib/mundinho/types`, `../../lib/mundinho/codeChallenges`, `../../lib/mundinho/code-paths`, `../../lib/mundinho/challenge-sprites.json`, `./PixelArt`, `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/components/mundinho/CodeBattle.test.tsx](../../../src/components/mundinho/CodeBattle.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/CoinPackArt.tsx

Source: [src/components/mundinho/CoinPackArt.tsx](../../../src/components/mundinho/CoinPackArt.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FaceCoin`, `FlatCoin`, `Stack`, `Sparkle`, `Shadow`, `Heap`, `Handful`, `Pouch`, `Chest`, `Vault`, `Treasure`, `Mountain`, `CoinPackArt`, `CoinPackId`.

Declared local dependencies: `../../lib/brand-geometry`.

External integrations/imports: `react`.

Tests associated by name: [src/components/mundinho/CoinPackArt.test.tsx](../../../src/components/mundinho/CoinPackArt.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/EquipmentInventory.tsx

Source: [src/components/mundinho/EquipmentInventory.tsx](../../../src/components/mundinho/EquipmentInventory.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EquipmentInventory`.

Declared local dependencies: `../../lib/mundinho/equipment`, `./EquipmentSprite`, `./ItemCard`, `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `./Store.module.css`.

Contract comments in the source:

> Drawn faded while the slot is empty, so it says what goes there.

Tests associated by name: [src/components/mundinho/EquipmentInventory.test.tsx](../../../src/components/mundinho/EquipmentInventory.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/EquipmentSprite.tsx

Source: [src/components/mundinho/EquipmentSprite.tsx](../../../src/components/mundinho/EquipmentSprite.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EquipmentSprite`.

Declared local dependencies: `../../lib/mundinho/equipment`, `../../lib/mundinho/equipment-sprites.json`, `./assets`.

## src/components/mundinho/EquipmentStore.tsx

Source: [src/components/mundinho/EquipmentStore.tsx](../../../src/components/mundinho/EquipmentStore.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `EquipmentStore`.

Declared local dependencies: `../../lib/mundinho/equipment`, `./EquipmentSprite`, `./ItemCard`, `../../i18n/useLocalizedText`, `./Store.module.css`.

Tests associated by name: [src/components/mundinho/EquipmentStore.test.tsx](../../../src/components/mundinho/EquipmentStore.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/ItemCard.tsx

Source: [src/components/mundinho/ItemCard.tsx](../../../src/components/mundinho/ItemCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ItemCard`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `./PixelArt`, `./Store.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Actions of an item nobody owns yet: price first, then the confirmation in the same card.

> Portuguese catalog texts; the card translates them.

> Waiting for a response.

> Equipment cannot be swapped in the middle of a battle.

> One item of the store or of the inventory.

## src/components/mundinho/MultiplayerArena.tsx

Source: [src/components/mundinho/MultiplayerArena.tsx](../../../src/components/mundinho/MultiplayerArena.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MultiplayerArena`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `../../lib/mundinho/arena-types`, `../../lib/mundinho/types`, `../../lib/mundinho/arena-rules`, `../../lib/mundinho/battleAudio`, `../../lib/mundinho/rules`, `../GameIcon`, `./skillIcons`, `./World`, `./PixelArt`, `./PixelMeter`, `./BattleHit`, `./CodeBattle`, `./QuizChallenge`, `./assets`, `./RetroTransition`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> `via` is 'portal' when the player dropped into the exit stairs.

Tests associated by name: [src/components/mundinho/MultiplayerArena.test.tsx](../../../src/components/mundinho/MultiplayerArena.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/PixelArt.tsx

Source: [src/components/mundinho/PixelArt.tsx](../../../src/components/mundinho/PixelArt.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PixelAvatar`, `AdaSprite`, `PixelCreature`, `Coin`, `HAIR`.

Declared local dependencies: `./assets`, `../../lib/brand-geometry`, `../../lib/mundinho/types`, `../../lib/mundinho/avatar-palettes`, `../../lib/mundinho/hairstyles.json`, `../../lib/mundinho/hair-colors`, `../../i18n/useLocalizedText`, `./useAttackSprites`.

External integrations/imports: `react`.

Contract comments in the source:

> Ada, the clearing's guide, has her own artwork (dark hair in a bun and a
> navy Victorian dress, after Ada Lovelace) instead of the player wardrobe.
> See scripts/build-mundinho-ada.mjs.

> Rows of `blue-creatures.png`, in the order the generator draws them.

> What the enemy is doing; each pose has its own frames.

## src/components/mundinho/PixelMeter.tsx

Source: [src/components/mundinho/PixelMeter.tsx](../../../src/components/mundinho/PixelMeter.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PixelMeter`.

Declared local dependencies: `../../i18n/useLocalizedText`, `./pixel-meter.css`.

Contract comments in the source:

> Health bar. The drawn width never changes the authoritative value it announces.

## src/components/mundinho/Portrait.tsx

Source: [src/components/mundinho/Portrait.tsx](../../../src/components/mundinho/Portrait.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AdaPortrait`, `Portrait`.

Declared local dependencies: `../../lib/mundinho/types`, `../../lib/mundinho/hair-colors`, `./assets`, `../../lib/mundinho/avatar-palettes`, `../../i18n/useLocalizedText`, `../../lib/mundinho/hairstyles.json`.

External integrations/imports: `react`.

Contract comments in the source:

> Ada's own portrait, drawn to match her world sprite.

> Independently drawn portrait layers; all indices share the avatar's saved wardrobe.

## src/components/mundinho/PotionBag.tsx

Source: [src/components/mundinho/PotionBag.tsx](../../../src/components/mundinho/PotionBag.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PotionIcon`, `potionTotal`, `PotionMenu`.

Declared local dependencies: `../../lib/mundinho/potions`, `../../i18n/useLocalizedText`.

External integrations/imports: `react`.

Contract comments in the source:

> A small pixel flask, filled with the potion's colour.

> The potion picker opened by the battle's "Usar poções" action. Drinking one
> spends the turn; going back does not.

## src/components/mundinho/QuizChallenge.tsx

Source: [src/components/mundinho/QuizChallenge.tsx](../../../src/components/mundinho/QuizChallenge.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `QuizChallenge`.

Declared local dependencies: `../../lib/mundinho/types`, `../../lib/mundinho/i18n`, `../../i18n/useLocalizedText`.

Contract comments in the source:

> Multiple-choice challenge shared by creature battles and the multiplayer
> duel: a concept quiz, or a snippet with one bug to spot.

## src/components/mundinho/RetroTransition.tsx

Source: [src/components/mundinho/RetroTransition.tsx](../../../src/components/mundinho/RetroTransition.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useRetroTransition`, `measureRetroTransition`, `RetroTransition`, `RetroTransitionKind`, `RetroTransitionState`, `RETRO_COVER_MS`, `RETRO_REVEAL_MS`.

External integrations/imports: `react`, `react-dom`.

Contract comments in the source:

> - `descend`: the tiles close in on the hero as they drop into the hole.
> - `boss`: two hard flashes, then a diagonal sweep, like a classic encounter.
> - `encounter`: two flashes, then blinds closing row by row from alternate
>   sides, when a creature is met in the grass.
> - `victory`: a golden flash, then a curtain of tiles falling from the top,
>   staggered column by column, on the way back after winning a battle.
> - `defeat`: the same curtain after a red flash.
> - `return`: a plain iris back to the clearing.
>   Every reveal opens outward from `origin`, normally where the hero stands.

> Distinct rings or diagonals, so the wipe reads as stepped rather than smooth.

> Measures the transition area and the hero's feet inside `root`.

Tests associated by name: [src/components/mundinho/RetroTransition.test.tsx](../../../src/components/mundinho/RetroTransition.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/ScenerySprites.tsx

Source: [src/components/mundinho/ScenerySprites.tsx](../../../src/components/mundinho/ScenerySprites.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `WorldPropSprite`, `HabitatSprite`.

Declared local dependencies: `./assets`, `../../lib/mundinho/world`.

Contract comments in the source:

> Shakes the grass while its creature ducks in or is about to pop out.

## src/components/mundinho/Store.module.css

Source: [src/components/mundinho/Store.module.css](../../../src/components/mundinho/Store.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/Store.tsx

Source: [src/components/mundinho/Store.tsx](../../../src/components/mundinho/Store.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `CosmeticPreview`, `Store`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/equipment`, `../../lib/mundinho/types`, `./EquipmentInventory`, `./EquipmentStore`, `./ItemCard`, `./PixelArt`, `./Store.module.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The title changes how battles work, so it comes before the looks.

> A battle is in progress.

> Item store and inventory: same stage and same cards, so buying and wearing feel alike.

## src/components/mundinho/TouchStick.tsx

Source: [src/components/mundinho/TouchStick.tsx](../../../src/components/mundinho/TouchStick.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TouchStick`.

Declared local dependencies: `../../i18n/useLocalizedText`.

External integrations/imports: `react`.

## src/components/mundinho/VeilBoss.tsx

Source: [src/components/mundinho/VeilBoss.tsx](../../../src/components/mundinho/VeilBoss.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Heart`, `CommandIcon`, `VeilBoss`, `BOSS_HIT_MS`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/veil-boss`, `../../lib/mundinho/battleAudio`, `./assets`, `./veil-boss.css`.

External integrations/imports: `react`, `: `${(hitFrom / VEIL_BOSS_HP) \* 100}%`,
                `.

Contract comments in the source:

> How long a landed strike plays (flash, slash, damage, draining HP) before the guardian answers.

> Touch drags move the heart a little further than the finger, so short swipes are enough.

> The direction a key steers, ignoring case so WASD still works with Caps Lock
> or Shift held (the browser then reports "W", "A", "S", "D").

> Touch steers like a trackpad: the heart follows the finger's movement from
> wherever it lands, so the finger never has to sit on (and hide) the heart.

Tests associated by name: [src/components/mundinho/VeilBoss.test.tsx](../../../src/components/mundinho/VeilBoss.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/Wallet.tsx

Source: [src/components/mundinho/Wallet.tsx](../../../src/components/mundinho/Wallet.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `formatDate`, `Wallet`, `TopUp`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `../../lib/mundinho/types`, `./CoinPackArt`, `./PixelArt`, `./Store.module.css`.

Contract comments in the source:

> Coin balance and every coin that came in or went out.

> Coin packs. Demonstration only: nothing here charges anyone.

## src/components/mundinho/Wardrobe.module.css

Source: [src/components/mundinho/Wardrobe.module.css](../../../src/components/mundinho/Wardrobe.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/Wardrobe.tsx

Source: [src/components/mundinho/Wardrobe.tsx](../../../src/components/mundinho/Wardrobe.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Wardrobe`, `WardrobeCategory`, `WardrobeProps`.

Declared local dependencies: `../../lib/mundinho/types`, `../../lib/mundinho/hairstyles.json`, `../../lib/mundinho/hair-colors`, `../../lib/mundinho/i18n`, `../../i18n/useLocalizedText`, `../ColorPalette`, `./PixelArt`, `./Portrait`, `./Wardrobe.module.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> How far a finger or the mouse travels to turn the character by one side.

> Becomes true once the look was saved: the character celebrates with a full turn.

> A piece the player does not own yet was chosen.

> The character on stage, then one kind of piece at a time to dress them with.

## src/components/mundinho/World.tsx

Source: [src/components/mundinho/World.tsx](../../../src/components/mundinho/World.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `World`.

Declared local dependencies: `../../i18n/useLocalizedText`, `../../lib/mundinho/i18n`, `../../lib/mundinho/types`, `../../lib/mundinho/world`, `./PixelArt`, `./ScenerySprites`, `./PixelMeter`, `./WorldDialogue`, `./assets`, `./TouchStick`, `../../lib/mundinho/rules`, `../../lib/mundinho/arena-rules`, `../../lib/mundinho/arena-types`, `./world-ui.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Fireflies bought in the store.

> Golden frame bought in the store.

Tests associated by name: [src/components/mundinho/World.test.tsx](../../../src/components/mundinho/World.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/WorldDialogue.tsx

Source: [src/components/mundinho/WorldDialogue.tsx](../../../src/components/mundinho/WorldDialogue.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `prefersInstantText`, `useTypewriter`, `WorldDialogue`.

Declared local dependencies: `../../lib/mundinho/types`, `./Portrait`, `../../i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Ada's answers come in short pages, like an old RPG text box.

> Characters revealed per tick of the typewriter.

> Reveals `line` a few letters at a time; `finish` shows the rest at once.

> Golden frame bought in the store.

Tests associated by name: [src/components/mundinho/WorldDialogue.test.tsx](../../../src/components/mundinho/WorldDialogue.test.tsx). Other integration tests may cover this module.

## src/components/mundinho/assets.ts

Source: [src/components/mundinho/assets.ts](../../../src/components/mundinho/assets.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `adventureAsset`.

## src/components/mundinho/battle-effects.css

Source: [src/components/mundinho/battle-effects.css](../../../src/components/mundinho/battle-effects.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/battle-ui.css

Source: [src/components/mundinho/battle-ui.css](../../../src/components/mundinho/battle-ui.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/mundinho.css

Source: [src/components/mundinho/mundinho.css](../../../src/components/mundinho/mundinho.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/pixel-meter.css

Source: [src/components/mundinho/pixel-meter.css](../../../src/components/mundinho/pixel-meter.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/skillIcons.ts

Source: [src/components/mundinho/skillIcons.ts](../../../src/components/mundinho/skillIcons.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SKILL_ICONS`.

Declared local dependencies: `../../lib/game-icons`, `../../lib/mundinho/rules`.

Contract comments in the source:

> The drawing on each battle action: aim, repair and raw power.

## src/components/mundinho/useAttackSprites.ts

Source: [src/components/mundinho/useAttackSprites.ts](../../../src/components/mundinho/useAttackSprites.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `prepareImage`, `usePreparedSprites`, `useAttackSprites`, `useWalkingSprites`.

Declared local dependencies: `./assets`.

External integrations/imports: `react`.

Contract comments in the source:

> Switch the entire pose together after every image has decoded.

## src/components/mundinho/veil-boss.css

Source: [src/components/mundinho/veil-boss.css](../../../src/components/mundinho/veil-boss.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/mundinho/world-ui.css

Source: [src/components/mundinho/world-ui.css](../../../src/components/mundinho/world-ui.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/music/FloatingMiniPlayer.module.css

Source: [src/components/music/FloatingMiniPlayer.module.css](../../../src/components/music/FloatingMiniPlayer.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/music/FloatingMiniPlayer.tsx

Source: [src/components/music/FloatingMiniPlayer.tsx](../../../src/components/music/FloatingMiniPlayer.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `useIsMobile`, `PreviewBadge`, `FloatingMiniPlayer`.

Declared local dependencies: `@/contexts/MusicPlayerContext`, `@/i18n/useLocalizedText`, `@/components/icons/SpotifyLogo`, `./MusicLevelBars`, `./MusicSeekBar`, `./FloatingMiniPlayer.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Phones get a docked now-playing bar; wider screens keep the floating card.

> Marks Spotify's 30-second preview, played when no Premium account is connected.

Tests associated by name: [src/components/music/**tests**/FloatingMiniPlayer.test.tsx](../../../src/components/music/__tests__/FloatingMiniPlayer.test.tsx). Other integration tests may cover this module.

## src/components/music/MusicLevelBars.tsx

Source: [src/components/music/MusicLevelBars.tsx](../../../src/components/music/MusicLevelBars.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MusicLevelBars`.

Declared local dependencies: `./FloatingMiniPlayer.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Middle bars run a little taller, like the low-mid band of a real spectrum.

> Equalizer bars for the now-playing artwork.
>
> Spotify plays through its embed or Web Playback SDK, and both keep the audio
> out of reach of the page (the SDK is DRM-protected), while Spotify's audio
> analysis API is closed to new apps. The bars therefore can't read the real
> volume: they follow the playback state and move with a music-like envelope
> (fast rise, slow fall, louder and quieter stretches), and rest when paused.

Tests associated by name: [src/components/music/**tests**/MusicLevelBars.test.tsx](../../../src/components/music/__tests__/MusicLevelBars.test.tsx). Other integration tests may cover this module.

## src/components/music/MusicSeekBar.module.css

Source: [src/components/music/MusicSeekBar.module.css](../../../src/components/music/MusicSeekBar.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/music/MusicSeekBar.tsx

Source: [src/components/music/MusicSeekBar.tsx](../../../src/components/music/MusicSeekBar.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `formatTrackTime`, `useLivePosition`, `MusicSeekBar`.

Declared local dependencies: `@/contexts/MusicPlayerContext`, `@/i18n/useLocalizedText`, `./MusicSeekBar.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> The SDK reports the position about once per second; between reports the bar
> advances on its own so it moves smoothly instead of jumping.

> Elapsed time, a draggable bar and the track length. Seeking needs the
> listener's connected Premium account; otherwise the bar only shows progress.

## src/components/music/SpotifyTrackCard.module.css

Source: [src/components/music/SpotifyTrackCard.module.css](../../../src/components/music/SpotifyTrackCard.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/music/SpotifyTrackCard.tsx

Source: [src/components/music/SpotifyTrackCard.tsx](../../../src/components/music/SpotifyTrackCard.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SpotifyTrackCard`.

Declared local dependencies: `@/lib/profile-music`, `@/contexts/MusicPlayerContext`, `@/components/icons/SpotifyLogo`, `@/i18n/useLocalizedText`, `./SpotifyTrackCard.module.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> Shared Spotify track card used by feed posts and the profile music section.

## src/components/nav/FilledNavIcons.tsx

Source: [src/components/nav/FilledNavIcons.tsx](../../../src/components/nav/FilledNavIcons.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FilledIcon`, `HouseFilledIcon`, `CompassFilledIcon`, `GamepadFilledIcon`.

External integrations/imports: `react`.

Contract comments in the source:

> Active-state navigation icons. Filling a Lucide outline paints every part of
> it, so details like the house door or the compass needle disappear. These keep
> Lucide's geometry, fill the main shape, and cut the detail out with a mask so it
> stays transparent on any background (including hover states).

## src/components/posts/PostActionDialog.tsx

Source: [src/components/posts/PostActionDialog.tsx](../../../src/components/posts/PostActionDialog.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostActionDialog`.

External integrations/imports: `react`, `react-dom`.

Contract comments in the source:

> X-style choice sheet, on the same surface as the sidebar's "Mais" menu.

## src/components/posts/PostAttachments.module.css

Source: [src/components/posts/PostAttachments.module.css](../../../src/components/posts/PostAttachments.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/posts/PostAttachments.tsx

Source: [src/components/posts/PostAttachments.tsx](../../../src/components/posts/PostAttachments.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `PostAttachments`, `PostImage`, `PostPollWidget`.

Declared local dependencies: `@/lib/post-content`, `@/lib/profile-music`, `@/components/music/SpotifyTrackCard`, `./PostAttachments.module.css`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Keeps a quiet placeholder in the image's slot until it has loaded; the fade-in
> itself comes from the platform-wide image reveal (src/lib/image-reveal.ts).

## src/components/posts/PostOptionsMenu.tsx

Source: [src/components/posts/PostOptionsMenu.tsx](../../../src/components/posts/PostOptionsMenu.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MenuItem`, `readError`, `PostOptionsMenu`, `saveBody`, `handleDelete`, `handleEditSubmit`, `handleAudienceSelect`, `PostOptionsTarget`, `PostBodyUpdate`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/BlockUserButton`, `@/components/MarkdownEditor`, `@/components/motion/CharCounter`, `@/components/motion/ComposeModal`, `@/components/posts/PostActionDialog`, `@/components/posts/ReportPostDialog`, `@/components/posts/menu-styles`, `@/lib/motion`, `@/lib/post-composer`, `@/lib/cn`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Owner only: shows "Fixar no seu perfil" / "Desafixar do perfil" when provided.

> The "..." menu in a post's top-right corner. Owners get delete, pin, edit and
> who-can-reply; everyone else gets report and block.

> Like X: choosing an option saves it right away and closes the sheet.

## src/components/posts/ReportPostDialog.module.css

Source: [src/components/posts/ReportPostDialog.module.css](../../../src/components/posts/ReportPostDialog.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/posts/ReportPostDialog.tsx

Source: [src/components/posts/ReportPostDialog.tsx](../../../src/components/posts/ReportPostDialog.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ReportPostDialog`, `submit`.

Declared local dependencies: `@/i18n/useLocalizedText`, `./PostActionDialog`, `./ReportPostDialog.module.css`.

External integrations/imports: `react`, `lucide-react`.

## src/components/posts/ShareLinkButton.tsx

Source: [src/components/posts/ShareLinkButton.tsx](../../../src/components/posts/ShareLinkButton.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ShareLinkButton`, `share`.

Declared local dependencies: `@/components/PostActionsBar`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Share action that behaves like the one on posts: the native share sheet on
> phones, otherwise the link is copied, the icon turns into a check and a
> "Link copiado!" bubble shows above it for two seconds.

> Path on this site, e.g. `/post/1#answer-2`.

Tests associated by name: [src/components/posts/**tests**/ShareLinkButton.test.tsx](../../../src/components/posts/__tests__/ShareLinkButton.test.tsx). Other integration tests may cover this module.

## src/components/posts/ThreadAncestors.tsx

Source: [src/components/posts/ThreadAncestors.tsx](../../../src/components/posts/ThreadAncestors.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `createSnippetMarkdown`, `AncestorItem`, `ThreadAncestors`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/LevelBadge`, `@/components/MarkdownRenderer`, `@/components/PostPresentation`, `@/components/posts/PostAttachments`, `@/components/posts/PostOptionsMenu`, `@/components/posts/ThreadItemMenu`, `@/components/replies/ReplyEditForm`, `@/components/profile/ProfileIdentity`, `@/components/answer-types`, `@/hooks/useHydrationSafeRelativeTime`, `@/lib/editor/languages`, `@/lib/post-composer`, `@/lib/profile-style`, `@/lib/reply-media`.

External integrations/imports: `react`, `next/link`, `next/navigation`.

Contract comments in the source:

> The item's "..." menu, top right.

> Replaces the body while the item is being edited.

## src/components/posts/ThreadItemMenu.tsx

Source: [src/components/posts/ThreadItemMenu.tsx](../../../src/components/posts/ThreadItemMenu.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ThreadPostMenu`, `ThreadItemMenu`.

Declared local dependencies: `@/components/posts/PostOptionsMenu`, `@/components/replies/ReplyOwnerMenu`, `@/hooks/usePostPin`.

Contract comments in the source:

> The top-right "..." of a post or reply shown as thread context, so every item
> above a reply can be pinned, edited or deleted from where it is.

## src/components/posts/menu-styles.ts

Source: [src/components/posts/menu-styles.ts](../../../src/components/posts/menu-styles.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `POST_MENU_PANEL`, `POST_MENU_ITEM`, `POST_MENU_ITEM_DANGER`, `POST_MENU_ICON`, `POST_MENU_TRIGGER`.

Contract comments in the source:

> Shared look of the post and reply "..." menus: the same surface, border,
> shadow and rows as the sidebar's "Mais" menu, with X's red for destructive rows.

> The round "..." trigger in a post or reply header.

## src/components/product-demo/DemoPost.tsx

Source: [src/components/product-demo/DemoPost.tsx](../../../src/components/product-demo/DemoPost.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DemoPost`, `DemoPostProps`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/CodeBlockFrame`, `@/components/LevelBadge`, `@/components/MarkdownRenderer`, `@/components/PostActionsBar`, `@/components/profile/ProfileIdentity`, `@/components/motion/LikeButton`, `@/components/posts/menu-styles`, `@/components/motion/RepostMenu`, `@/components/motion/BookmarkButton`, `@/lib/cn`, `@/i18n/useLocalizedText`, `@/components/PostCard.module.css`.

External integrations/imports: `react`, `lucide-react`, `highlight.js/lib/core`, `highlight.js/lib/languages/python`.

Contract comments in the source:

> Already-localized "Postado …" label.

> Mirrors the pulsing border the feed shows while a post is being saved.

> Projection of `PostCard` in its `flat` feed variant: same header, markdown
> body, executable code block and action bar, fed with fictional data and
> no network handlers.

## src/components/product-demo/DemoPrewarm.tsx

Source: [src/components/product-demo/DemoPrewarm.tsx](../../../src/components/product-demo/DemoPrewarm.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `nextFrame`, `wait`, `DemoPrewarm`, `DemoStillContext`, `useDemoStill`.

Declared local dependencies: `./timeline`.

External integrations/imports: `react`, `react-dom`, `framer-motion`.

Contract comments in the source:

> The first time the GPU draws each kind of sprite, filter and layer of the
> walkthrough it compiles pipelines and uploads textures, which froze the
> first pass through every view for 100-500 ms. While the visitor is still
> on the hero, every view is painted once in a nearly transparent copy of
> the frame, so the walkthrough itself only reuses warm GPU state.

> Clock marks that land on each distinct view of every scene.

> Wait for the entry loader and the hero reveal before touching the GPU.

> Time each view stays painted so its raster work completes.

> Hold off while the visitor scrolls, types or moves the pointer, so input never competes with it.

> Cascades render settled in the warm-up copy and when the scroll goes back up.

## src/components/product-demo/DemoRightRail.tsx

Source: [src/components/product-demo/DemoRightRail.tsx](../../../src/components/product-demo/DemoRightRail.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DemoRightRail`.

Declared local dependencies: `@/app/feed/FeedEngagementCard`, `@/components/AuthorAvatar`, `@/components/ExploreSearchField`, `@/components/LevelBadge`, `@/components/MyStudies`, `@/i18n/useLocalizedText`, `@/components/RailCard.module.css`, `@/components/WhoToFollow.module.css`, `./demo-data`.

Contract comments in the source:

> Projection of `FeedRightSidebar` (search, streak card, follow suggestions,
> study progress and footer links) with fixed data: the real rail fetches the
> weekly activity and the suggestions. It stays put between scenes, so nothing in it
> plays an entrance.

## src/components/product-demo/DemoShell.tsx

Source: [src/components/product-demo/DemoShell.tsx](../../../src/components/product-demo/DemoShell.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DemoShell`, `DemoRoute`.

Declared local dependencies: `@/components/BrandLogo`, `@/components/AuthorAvatar`, `@/components/HeaderRefreshLogo`, `@/components/MobileRefreshHeader`, `@/components/nav/FilledNavIcons`, `@/components/motion/NotificationBellIcon`, `@/components/profile/ProfileIdentity`, `@/contexts/LanguageContext`, `@/lib/cn`, `./demo-data`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Drawn while the page is open; without it, the outline icon is filled.

> The real app only shows the mobile header on /feed and /ranking.

> Read-only projection of the platform shell (`Sidebar` + `dd-platform-*`
> columns). The real `Sidebar` depends on the router, session storage and
> notification polling, so the walkthrough mirrors its desktop and mobile
> markup with the same classes, icons and `t.nav` labels.

## src/components/product-demo/DemoViewport.tsx

Source: [src/components/product-demo/DemoViewport.tsx](../../../src/components/product-demo/DemoViewport.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `DemoViewport`, `DESKTOP_FRAME`, `MOBILE_FRAME`.

Declared local dependencies: `./timeline`, `./demo-motion`, `./DemoPrewarm`, `./scenes/FeedScene`, `./scenes/TrailsScene`, `./scenes/RankingScene`, `./scenes/ProfileScene`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The frame renders the real screens at a fixed canvas and scales it to the
> available width. Real components answer to viewport breakpoints, so the
> canvas follows the same `767px` split: desktop layout above it, the
> phone layout below it.

> Clock of the active scene; an exiting scene keeps its own, frozen clock.

> Whether the visitor is scrolling down; up, screens return without entrances.

> Paint every view once ahead of time while the walkthrough has not started.

## src/components/product-demo/ProductDemo.tsx

Source: [src/components/product-demo/ProductDemo.tsx](../../../src/components/product-demo/ProductDemo.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `subscribeMobile`, `ProductDemo`.

Declared local dependencies: `@/contexts/LanguageContext`, `./DemoViewport`, `./timeline`, `./product-demo.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> The real product screens, played by the scroll: `progress` (0 to 1) picks the
> scene and turns its clock, forwards going down and backwards going up. There
> is nothing to press, and nothing moves on its own.

Tests associated by name: [src/components/product-demo/ProductDemo.test.tsx](../../../src/components/product-demo/ProductDemo.test.tsx). Other integration tests may cover this module.

## src/components/product-demo/demo-data.ts

Source: [src/components/product-demo/demo-data.ts](../../../src/components/product-demo/demo-data.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `demoRanking`, `demoCopy`, `demoCredentials`, `Text`, `DEMO_NOW`, `DEMO_USER`, `DEMO_PEOPLE`, `DEMO_AVATAR`, `DEMO_WEEKLY_ACTIVITY`, `DEMO_TRAILS`, `DEMO_COURSES`.

Declared local dependencies: `@/lib/learning/rewards`, `@/lib/mundinho/types`, `@/lib/credentials/types`, `@/app/leaderboard/LeaderboardClient`.

Contract comments in the source:

> A frozen "today", a Thursday, keeps every date-derived render identical on server and client.

> XP before the lesson in the Trails scene.

> XP the lesson step awards (a recall step in the real curriculum).

> The avatar the fictional player starts the Mundinho scene with.

> Monday to Thursday; with last Sunday, the five days of the streak.

> Every string shown by the walkthrough, resolved for the active language.

## src/components/product-demo/demo-motion.tsx

Source: [src/components/product-demo/demo-motion.tsx](../../../src/components/product-demo/demo-motion.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Cascade`, `CascadeItem`, `TypedText`, `useCounter`, `useWalk`, `cubicPoint`, `polylinePoint`, `sceneTransitionVariants`, `staticSceneVariants`, `Heading`, `Point`.

Declared local dependencies: `@/lib/cn`, `./timeline`, `./DemoPrewarm`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Elements inside a scene settle one after another. They only move, already visible: fading each
> one in left a fast scroll looking at an empty column.

> Scene-level crossfade: the next screen comes up from below, as the page does.

> Something being typed between two clock marks, character by character.

> Integer that counts from `from` to `to` between two clock marks. Rendered
> as React state so real components receive a plain number; updates are
> limited to whole-number changes.

> How long a character keeps stepping after the scroll stops moving it.

> Which way a character faces and whether it is stepping. It walks only while
> `progress` moves, and turns around when the scroll goes back.

> Cubic bezier through four points.

> Point along a polyline at progress `p` in [0, 1], by arc length.

## src/components/product-demo/product-demo.css

Source: [src/components/product-demo/product-demo.css](../../../src/components/product-demo/product-demo.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/product-demo/scenes/FeedScene.tsx

Source: [src/components/product-demo/scenes/FeedScene.tsx](../../../src/components/product-demo/scenes/FeedScene.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FeedScene`, `FEED_MARKS`.

Declared local dependencies: `@/components/AuthorAvatar`, `@/components/FeedRankingSwitcher`, `@/app/feed/FeedContinueStudying`, `@/lib/cn`, `@/i18n/useLocalizedText`, `../DemoShell`, `../DemoRightRail`, `../DemoPost`, `../demo-motion`, `../demo-data`, `../timeline`.

External integrations/imports: `framer-motion`, `lucide-react`.

Contract comments in the source:

> Beats of the feed scene, in seconds: typing, publish, optimistic, settled, run, output, like.

## src/components/product-demo/scenes/ProfileScene.tsx

Source: [src/components/product-demo/scenes/ProfileScene.tsx](../../../src/components/product-demo/scenes/ProfileScene.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileScene`, `PROFILE_MARKS`.

Declared local dependencies: `@/app/profile/[username]/ProfileStatistics`, `@/components/credentials/CredentialCollection`, `@/components/profile-inline/SocialProfileOverview`, `@/lib/profile-customization`, `@/i18n/useLocalizedText`, `@/components/profile-inline/InlineProfile.module.css`, `@/components/profile/ProfilePublic.module.css`, `@/app/profile/[username]/ProfileHeader.module.css`, `../DemoShell`, `../DemoRightRail`, `../DemoPost`, `../demo-motion`, `../demo-data`, `@/components/home/scroll`, `../timeline`, `./RankingScene`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Beats: posts tab, statistics tab, certificates tab.

> The column scrolls until the tabs reach the header.

## src/components/product-demo/scenes/RankingScene.tsx

Source: [src/components/product-demo/scenes/RankingScene.tsx](../../../src/components/product-demo/scenes/RankingScene.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `RankingScene`, `RANKING_MARKS`, `RANKING_START_XP`, `RANKING_END_XP`.

Declared local dependencies: `@/app/leaderboard/MobileRankingBoard`, `@/components/FeedRankingSwitcher`, `@/i18n/useLocalizedText`, `@/app/leaderboard/MobileRankingBoard.module.css`, `../DemoShell`, `../DemoRightRail`, `../demo-motion`, `../demo-data`, `../timeline`.

External integrations/imports: `framer-motion`.

Contract comments in the source:

> Beats: XP counter reaches the next level, then the rows reorder.

## src/components/product-demo/scenes/TrailsScene.tsx

Source: [src/components/product-demo/scenes/TrailsScene.tsx](../../../src/components/product-demo/scenes/TrailsScene.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TrailsScene`, `TRAILS_MARKS`, `WORLD_PATH`.

Declared local dependencies: `@/app/trails/TrailsProgressSidebar`, `@/lib/mundinho/world`, `../DemoShell`, `../demo-motion`, `../demo-data`, `../timeline`, `./trails/MundinhoHome`, `./trails/MundinhoWorld`, `./trails/MundinhoAvatarEditor`, `./trails/TrailJourney`, `./trails/LessonBeat`.

External integrations/imports: `framer-motion`.

Contract comments in the source:

> Beats of the Trails & Mundinho scene, in seconds.

> The player crosses the clearing from the spawn point to Ada's cabin.

## src/components/product-demo/scenes/trails/LessonBeat.tsx

Source: [src/components/product-demo/scenes/trails/LessonBeat.tsx](../../../src/components/product-demo/scenes/trails/LessonBeat.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `LessonBeat`, `LessonStage`.

Declared local dependencies: `@/components/home/scroll`, `@/app/lesson/[lessonId]/LessonSessionHeader`, `@/components/lesson/LessonFooter`, `@/components/lesson/renderers/OutputPredictionStep`, `@/components/lesson/lesson-stage`, `@/lib/lessons/types`, `@/i18n/useLocalizedText`, `@/app/lesson/[lessonId]/LessonClient.module.css`, `../../demo-motion`, `../../demo-data`.

External integrations/imports: `react`.

Contract comments in the source:

> The real lesson surface (`LessonClient`) for the second step of a
> foundations lesson: toolbar, output-prediction exercise and footer.

## src/components/product-demo/scenes/trails/MundinhoAvatarEditor.tsx

Source: [src/components/product-demo/scenes/trails/MundinhoAvatarEditor.tsx](../../../src/components/product-demo/scenes/trails/MundinhoAvatarEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MundinhoAvatarEditor`, `MundinhoAvatarEditorProps`.

Declared local dependencies: `@/components/mundinho/Wardrobe`, `@/lib/mundinho/types`, `@/i18n/useLocalizedText`, `../../demo-motion`, `@/components/mundinho/mundinho.css`.

External integrations/imports: `lucide-react`.

Contract comments in the source:

> The wardrobe of /trails, drawn by the same component as the real page.

## src/components/product-demo/scenes/trails/MundinhoHome.tsx

Source: [src/components/product-demo/scenes/trails/MundinhoHome.tsx](../../../src/components/product-demo/scenes/trails/MundinhoHome.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MundinhoHome`, `MundinhoHomeProps`.

Declared local dependencies: `@/components/home/scroll`, `@/components/mundinho/AdventureHome`, `@/lib/mundinho/types`, `@/i18n/useLocalizedText`, `../../DemoPrewarm`, `@/components/mundinho/mundinho.css`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Scrolls down to the World card.

> Highlights "Entrar no Mundinho" while the walkthrough presses it.

> First screen of /trails, drawn by the same component as the real page.

## src/components/product-demo/scenes/trails/MundinhoWorld.tsx

Source: [src/components/product-demo/scenes/trails/MundinhoWorld.tsx](../../../src/components/product-demo/scenes/trails/MundinhoWorld.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MundinhoWorld`, `MundinhoWorldProps`.

Declared local dependencies: `@/components/mundinho/PixelArt`, `@/components/mundinho/ScenerySprites`, `@/components/mundinho/PixelMeter`, `@/components/mundinho/Portrait`, `@/components/mundinho/TouchStick`, `@/components/mundinho/assets`, `@/lib/mundinho/types`, `@/lib/mundinho/world`, `@/lib/mundinho/rules`, `@/i18n/useLocalizedText`, `@/components/mundinho/mundinho.css`, `@/components/mundinho/world-ui.css`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Player position in map pixels, driven by the scene clock.

> Player is close enough to Ada for the action button to offer "Interagir".

> Shows Ada's dialogue panel over the clearing.

> Projection of `World` (the Mundinho clearing): the same HUD, tilemap,
> sprites, entities and controls, driven by a pose supplied by the
> walkthrough instead of keyboard/touch input and a simulation loop.
> Camera and player move with transforms only.

## src/components/product-demo/scenes/trails/TrailJourney.tsx

Source: [src/components/product-demo/scenes/trails/TrailJourney.tsx](../../../src/components/product-demo/scenes/trails/TrailJourney.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TrailJourney`, `TrailJourneyProps`.

Declared local dependencies: `@/app/trails/JourneyOverview`, `@/app/trails/JourneyPath`, `@/app/trails/TrailResourceBar`, `@/i18n/useLocalizedText`, `@/components/home/scroll`, `../../DemoPrewarm`, `../../demo-motion`, `../../demo-data`.

External integrations/imports: `react`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Whether the third lesson of unit 1 is already completed.

> Brings the current lesson into view (the real page scrolls to it).

> The robot's way from the completed lesson to the next one.

> `TrailsContent` with demo data: the header, the title and the very same path.

## src/components/product-demo/timeline.ts

Source: [src/components/product-demo/timeline.ts](../../../src/components/product-demo/timeline.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `tourAt`, `smooth`, `ramp`, `phaseAt`, `usePhase`, `useBeats`, `SCENES`, `SceneId`, `CASCADE_STAGGER`, `TOUR_SCREENS`.

External integrations/imports: `react`, `framer-motion`.

Contract comments in the source:

> Scenes of the walkthrough, in story order. Each scene has its own clock, in
> seconds; beats inside a scene are marks on that clock. The visitor's scroll
> turns the clocks: `screens` is how many screen heights a scene lasts.

> Stagger between cascading elements inside a scene, in seconds.

> Height of the whole walkthrough, in screens.

> Share of each scene's scroll in which its last state stands still.

> Where a scroll position (0 to 1) falls in the walkthrough: the scene on
> screen and the clock of every scene. Scenes behind are finished and scenes
> ahead have not started, so going back up plays the same story in reverse.

> Smoothstep between two clock marks, clamped to [0, 1].

> Linear progress between two clock marks, clamped to [0, 1].

> Number of marks already reached by the clock.

> Discrete beat index derived from a scene clock. Only re-renders when the
> beat changes, so continuous values stay on MotionValues.

> Named beats: `reached('lesson')` is true once the clock passed that mark.
> `marks` must be a module-level constant so the sorted order is stable.

## src/components/profile-customization/AchievementsPanel.tsx

Source: [src/components/profile-customization/AchievementsPanel.tsx](../../../src/components/profile-customization/AchievementsPanel.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AchievementsPanel`.

Declared local dependencies: `@/lib/profile-customization`, `@/lib/profile-style`, `@/i18n/useLocalizedText`, `./Personalization.module.css`.

External integrations/imports: `react`, `lucide-react`.

## src/components/profile-customization/AvatarPhotoEditor.tsx

Source: [src/components/profile-customization/AvatarPhotoEditor.tsx](../../../src/components/profile-customization/AvatarPhotoEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AvatarPhotoEditor`, `choose`, `applyCrop`.

Declared local dependencies: `@/components/icons/GifIcon`, `@/components/gif/KlipyGifSearch`, `@/i18n/useLocalizedText`, `@/lib/klipy`, `./avatar-photo`, `./Personalization.module.css`.

External integrations/imports: `react`, `lucide-react`.

## src/components/profile-customization/Personalization.module.css

Source: [src/components/profile-customization/Personalization.module.css](../../../src/components/profile-customization/Personalization.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile-customization/ProfileCatalogEditor.tsx

Source: [src/components/profile-customization/ProfileCatalogEditor.tsx](../../../src/components/profile-customization/ProfileCatalogEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileCatalogEditor`, `switchTab`, `applyJson`, `save`.

Declared local dependencies: `@/components/ColorPalette`, `@/lib/profile-customization`, `./Personalization.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/components/profile-customization/ProfileCatalogEditor.test.tsx](../../../src/components/profile-customization/ProfileCatalogEditor.test.tsx). Other integration tests may cover this module.

## src/components/profile-customization/ProfilePersonalizationEditor.tsx

Source: [src/components/profile-customization/ProfilePersonalizationEditor.tsx](../../../src/components/profile-customization/ProfilePersonalizationEditor.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `contrast`, `ColorField`, `Preview`, `ProfilePersonalizationEditor`, `save`, `addItem`, `moveTag`, `uploadBanner`, `resolveMusic`, `searchMusic`, `PersonalizationUser`.

Declared local dependencies: `@/components/ColorPalette`, `@/lib/profile-customization`, `@/i18n/useLocalizedText`, `@/lib/client/current-user`, `@/components/profile/ProfileIdentity`, `./AchievementsPanel`, `./AvatarPhotoEditor`, `@/lib/profile-style`, `./Personalization.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

Tests associated by name: [src/components/profile-customization/ProfilePersonalizationEditor.test.tsx](../../../src/components/profile-customization/ProfilePersonalizationEditor.test.tsx). Other integration tests may cover this module.

## src/components/profile-customization/avatar-photo.ts

Source: [src/components/profile-customization/avatar-photo.ts](../../../src/components/profile-customization/avatar-photo.ts)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `avatarCropRect`, `cropAvatarPhoto`.

Tests associated by name: [src/components/profile-customization/avatar-photo.test.ts](../../../src/components/profile-customization/avatar-photo.test.ts). Other integration tests may cover this module.

## src/components/profile-inline/BannerColorPicker.tsx

Source: [src/components/profile-inline/BannerColorPicker.tsx](../../../src/components/profile-inline/BannerColorPicker.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BannerColorPicker`.

Declared local dependencies: `@/components/ColorPalette`, `@/lib/profile-customization`, `./InlineProfile.module.css`.

External integrations/imports: `react`.

## src/components/profile-inline/ContextPopover.tsx

Source: [src/components/profile-inline/ContextPopover.tsx](../../../src/components/profile-inline/ContextPopover.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ContextPopover`.

Declared local dependencies: `./ContextSelectors.module.css`.

External integrations/imports: `react`, `react-dom`, `lucide-react`.

## src/components/profile-inline/ContextSelectors.module.css

Source: [src/components/profile-inline/ContextSelectors.module.css](../../../src/components/profile-inline/ContextSelectors.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile-inline/FlagSelector.tsx

Source: [src/components/profile-inline/FlagSelector.tsx](../../../src/components/profile-inline/FlagSelector.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FlagSelector`.

Declared local dependencies: `@/lib/profile-flags`, `./ContextSelectors.module.css`.

External integrations/imports: `react`, `next/image`, `lucide-react`.

## src/components/profile-inline/InlineProfile.module.css

Source: [src/components/profile-inline/InlineProfile.module.css](../../../src/components/profile-inline/InlineProfile.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile-inline/MusicSelector.tsx

Source: [src/components/profile-inline/MusicSelector.tsx](../../../src/components/profile-inline/MusicSelector.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `MusicSelector`.

Declared local dependencies: `@/lib/profile-customization`, `./ContextSelectors.module.css`.

External integrations/imports: `react`, `lucide-react`.

Tests associated by name: [src/components/profile-inline/MusicSelector.test.tsx](../../../src/components/profile-inline/MusicSelector.test.tsx). Other integration tests may cover this module.

## src/components/profile-inline/NameColorPicker.module.css

Source: [src/components/profile-inline/NameColorPicker.module.css](../../../src/components/profile-inline/NameColorPicker.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile-inline/NameColorPicker.tsx

Source: [src/components/profile-inline/NameColorPicker.tsx](../../../src/components/profile-inline/NameColorPicker.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `fromHex`, `toHex`, `NameColorPicker`.

Declared local dependencies: `./NameColorPicker.module.css`.

External integrations/imports: `react`.

## src/components/profile-inline/ProfileActions.module.css

Source: [src/components/profile-inline/ProfileActions.module.css](../../../src/components/profile-inline/ProfileActions.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile-inline/ProfileActions.tsx

Source: [src/components/profile-inline/ProfileActions.tsx](../../../src/components/profile-inline/ProfileActions.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileActions`.

Declared local dependencies: `@/components/BlockUserButton`, `@/components/motion/FollowButton`, `@/i18n/useLocalizedText`, `./ProfileActions.module.css`.

External integrations/imports: `react`, `next/link`, `@base-ui/react/menu`, `@base-ui/react/dialog`, `lucide-react`.

Tests associated by name: [src/components/profile-inline/ProfileActions.test.tsx](../../../src/components/profile-inline/ProfileActions.test.tsx). Other integration tests may cover this module.

## src/components/profile-inline/SocialProfileOverview.tsx

Source: [src/components/profile-inline/SocialProfileOverview.tsx](../../../src/components/profile-inline/SocialProfileOverview.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `initialBasics`, `studiesOf`, `flagsOf`, `useUnsavedProfile`, `uploadImage`, `SocialProfileOverview`, `TagEditor`, `SocialProfile`, `FollowedByUser`.

Declared local dependencies: `@/components/MentionTextarea`, `@/lib/mentions`, `@/components/ColorPalette`, `./ProfileActions`, `./BannerColorPicker`, `./NameColorPicker`, `@/components/profile/ProfileIdentity`, `@/components/profile-customization/AvatarPhotoEditor`, `@/lib/client/current-user`, `@/lib/profile-customization`, `@/lib/profile-style`, `@/components/profile/ProfilePublic`, `./ContextPopover`, `./FlagSelector`, `./MusicSelector`, `@/components/gif/KlipyGifSearch`, `@/components/icons/GifIcon`, `@/lib/klipy`, `@/components/music/SpotifyTrackCard`, `@/components/auth/OAuthProviderIcons`, `@/i18n/useLocalizedText`, `./InlineProfile.module.css`.

External integrations/imports: `next/link`, `react`, `lucide-react`.

Tests associated by name: [src/components/profile-inline/SocialProfileOverview.test.tsx](../../../src/components/profile-inline/SocialProfileOverview.test.tsx). Other integration tests may cover this module.

## src/components/profile/AchievementNotifications.module.css

Source: [src/components/profile/AchievementNotifications.module.css](../../../src/components/profile/AchievementNotifications.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile/AchievementNotifications.tsx

Source: [src/components/profile/AchievementNotifications.tsx](../../../src/components/profile/AchievementNotifications.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AchievementNotifications`.

Declared local dependencies: `@/lib/supabase/client`, `@/lib/supabase/env`, `./AchievementNotifications.module.css`.

External integrations/imports: `react`, `next/link`, `lucide-react`.

## src/components/profile/BlockedProfile.tsx

Source: [src/components/profile/BlockedProfile.tsx](../../../src/components/profile/BlockedProfile.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BlockedProfile`.

Declared local dependencies: `@/components/BrandLogo`, `@/components/BlockUserButton`, `@/i18n/useLocalizedText`.

External integrations/imports: `next/link`, `lucide-react`.

## src/components/profile/FrameDetails.tsx

Source: [src/components/profile/FrameDetails.tsx](../../../src/components/profile/FrameDetails.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `FrameDetails`.

Declared local dependencies: `@/lib/profile-frame-art/blood`.

Contract comments in the source:

> Small vector ornaments stay legible from comment avatars to full profiles.

## src/components/profile/ProfileIdentity.module.css

Source: [src/components/profile/ProfileIdentity.module.css](../../../src/components/profile/ProfileIdentity.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile/ProfileIdentity.tsx

Source: [src/components/profile/ProfileIdentity.tsx](../../../src/components/profile/ProfileIdentity.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileName`, `JesterHat`, `AvatarFrame`, `ProfileFlag`, `shouldShowTitleIcon`, `renderTitleIcon`, `ProfileTitle`.

Declared local dependencies: `./FrameDetails`, `@/lib/profile-frames`, `@/lib/profile-customization`, `@/contexts/LanguageContext`, `@/i18n/useLocalizedText`, `@/lib/profile-style`, `@/lib/profile-frame-art/jester`, `./ProfileIdentity.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Red-and-blue jester hat with a bell swinging on each tip.

Tests associated by name: [src/components/profile/ProfileIdentity.test.tsx](../../../src/components/profile/ProfileIdentity.test.tsx). Other integration tests may cover this module.

## src/components/profile/ProfilePublic.module.css

Source: [src/components/profile/ProfilePublic.module.css](../../../src/components/profile/ProfilePublic.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/profile/ProfilePublic.tsx

Source: [src/components/profile/ProfilePublic.tsx](../../../src/components/profile/ProfilePublic.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfilePublic`, `PublicProfileCustomization`.

Declared local dependencies: `@/lib/profile-customization`, `@/contexts/MusicPlayerContext`, `./ProfilePublic.module.css`.

External integrations/imports: `next/link`, `lucide-react`.

## src/components/profile/ProfileRightRail.tsx

Source: [src/components/profile/ProfileRightRail.tsx](../../../src/components/profile/ProfileRightRail.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileRightRail`, `ProfileRailUser`.

Declared local dependencies: `@/components/FeedRightSidebar`, `@/components/AchievementShowcase`.

Contract comments in the source:

> The same personal progress and community rail used on the feed.

Tests associated by name: [src/components/profile/ProfileRightRail.test.tsx](../../../src/components/profile/ProfileRightRail.test.tsx). Other integration tests may cover this module.

## src/components/replies/ReplyEditForm.tsx

Source: [src/components/replies/ReplyEditForm.tsx](../../../src/components/replies/ReplyEditForm.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `editableReplyText`, `ReplyEditForm`, `save`.

Declared local dependencies: `@/components/MarkdownEditor`, `@/lib/post-composer`, `@/lib/reply-media`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`.

Contract comments in the source:

> Only the visible text is editable; the server keeps the reply's media and markers.

## src/components/replies/ReplyOwnerMenu.tsx

Source: [src/components/replies/ReplyOwnerMenu.tsx](../../../src/components/replies/ReplyOwnerMenu.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ReplyOwnerMenu`, `remove`.

Declared local dependencies: `@/components/PostActionsBar`, `@/components/posts/PostActionDialog`, `@/components/posts/menu-styles`, `@/i18n/useLocalizedText`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> The "..." menu on the signed-in author's replies, matching the one on posts:
> Edit opens the caller's editor, Delete confirms and calls the API.

> 'down' when the trigger sits in a header, 'up' in a bottom action bar.

## src/components/settings/AccountSettings.tsx

Source: [src/components/settings/AccountSettings.tsx](../../../src/components/settings/AccountSettings.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AccountSettings`, `SaveBar`.

Declared local dependencies: `@/components/BotSheet`, `@/components/MentionTextarea`, `@/contexts/LanguageContext`, `@/i18n/useLocalizedText`, `@/lib/avatar`, `@/lib/client/current-user`, `@/lib/username`, `./Settings.module.css`.

External integrations/imports: `react`, `next/image`, `framer-motion`, `lucide-react`.

Contract comments in the source:

> Settings → Your account: what other people see on the public profile.

> Stays at hand while there is something to save, with the answer right beside the button.

## src/components/settings/ProfileIdentitySettings.tsx

Source: [src/components/settings/ProfileIdentitySettings.tsx](../../../src/components/settings/ProfileIdentitySettings.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `ProfileIdentitySettings`.

Declared local dependencies: `@/components/profile/ProfileIdentity`, `@/components/home/Bot`, `@/components/Pills`, `@/components/profile-inline/FlagSelector`, `@/components/profile-inline/NameColorPicker`, `@/lib/client/current-user`, `@/lib/profile-customization`, `./AccountSettings`, `./Settings.module.css`.

External integrations/imports: `react`, `lucide-react`.

Contract comments in the source:

> Settings → Perfil: the identity bits shown next to a user's name everywhere
> (display name and its style, title, avatar frame and flags). Saves through
> the same validated endpoint as the inline profile editor.

## src/components/settings/Settings.module.css

Source: [src/components/settings/Settings.module.css](../../../src/components/settings/Settings.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/settings/SpotifyConnectionSettings.tsx

Source: [src/components/settings/SpotifyConnectionSettings.tsx](../../../src/components/settings/SpotifyConnectionSettings.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SpotifyConnectionSettings`.

Declared local dependencies: `@/components/icons/SpotifyLogo`, `@/lib/client/spotify-connection`, `./Settings.module.css`.

External integrations/imports: `react`.

Contract comments in the source:

> Settings → Spotify: each person links their own Spotify account.

## src/components/smoothui/animated-avatar-group/index.tsx

Source: [src/components/smoothui/animated-avatar-group/index.tsx](../../../src/components/smoothui/animated-avatar-group/index.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `AvatarData`, `AnimatedAvatarGroupProps`.

Declared local dependencies: `@/lib/utils`, `@/hooks/useReducedMotion`.

External integrations/imports: `motion/react`, `react`.

## src/components/titles/TitlesShowcaseView.module.css

Source: [src/components/titles/TitlesShowcaseView.module.css](../../../src/components/titles/TitlesShowcaseView.module.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/titles/TitlesShowcaseView.tsx

Source: [src/components/titles/TitlesShowcaseView.tsx](../../../src/components/titles/TitlesShowcaseView.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `TitlesShowcaseView`.

Declared local dependencies: `@/components/profile/ProfileIdentity`, `@/lib/client/current-user`, `@/lib/profile-customization`, `@/i18n/useLocalizedText`, `./TitlesShowcaseView.module.css`.

External integrations/imports: `react`, `next/link`, `next/navigation`, `lucide-react`.

Tests associated by name: [src/components/titles/**tests**/TitlesShowcaseView.test.tsx](../../../src/components/titles/__tests__/TitlesShowcaseView.test.tsx). Other integration tests may cover this module.

## src/components/ui/MagicBento.css

Source: [src/components/ui/MagicBento.css](../../../src/components/ui/MagicBento.css)

Presentation rules, visual states and responsive adaptation; it is not a data authority.

Symbols found: no recognized named declaration; read the composition of the file.

## src/components/ui/MagicBento.tsx

Source: [src/components/ui/MagicBento.tsx](../../../src/components/ui/MagicBento.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BentoCardProps`, `BentoProps`, `ParticleCard`, `GlobalSpotlight`, `BentoCardGrid`, `useMobileDetection`.

Declared local dependencies: `./MagicBento.css`.

External integrations/imports: `react`, `gsap`.

## src/components/ui/bento-grid.tsx

Source: [src/components/ui/bento-grid.tsx](../../../src/components/ui/bento-grid.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/lib/utils`, `@/components/ui/button`.

External integrations/imports: `react`, `@radix-ui/react-icons`.

## src/components/ui/border-beam.tsx

Source: [src/components/ui/border-beam.tsx](../../../src/components/ui/border-beam.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `BorderBeam`.

Declared local dependencies: `@/lib/utils`.

External integrations/imports: `motion/react`, `: colorFrom,
            `.

Contract comments in the source:

> The size of the border beam.

> The duration of the border beam.

> The delay of the border beam.

> The color of the border beam from.

> The color of the border beam to.

> The motion transition of the border beam.

> The class name of the border beam.

> The style of the border beam.

> Whether to reverse the animation direction.

> The initial offset position (0-100).

> The border width of the beam.

## src/components/ui/button.tsx

Source: [src/components/ui/button.tsx](../../../src/components/ui/button.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `Button`.

Declared local dependencies: `@/lib/utils`.

External integrations/imports: `@base-ui/react/button`, `class-variance-authority`.

## src/components/ui/compare.tsx

Source: [src/components/ui/compare.tsx](../../../src/components/ui/compare.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `mouseEnterHandler`, `mouseLeaveHandler`, `Compare`.

Declared local dependencies: `@/components/ui/sparkles`, `@/lib/utils`.

External integrations/imports: `react`, `motion/react`, `@tabler/icons-react`.

## src/components/ui/select.tsx

Source: [src/components/ui/select.tsx](../../../src/components/ui/select.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SelectGroup`, `SelectValue`, `SelectTrigger`, `SelectContent`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton`.

Declared local dependencies: `@/lib/utils`.

External integrations/imports: `react`, `@base-ui/react/select`, `lucide-react`.

## src/components/ui/sparkles.tsx

Source: [src/components/ui/sparkles.tsx](../../../src/components/ui/sparkles.tsx)

Interface component; the symbols and dependencies below show its composition.

Symbols found: `SparklesCore`.

Declared local dependencies: `@/lib/utils`.

External integrations/imports: `react`, `@tsparticles/react`, `@tsparticles/engine`, `@tsparticles/slim`, `motion/react`.

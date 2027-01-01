# Social profile with in-page editing

The profile at `/profile/[username]` follows this order: cover, overlapping avatar, name/username/flags/title, bio and links, tags, studies, music, navigation and content. The composition uses the Stacklyst theme, without decorative effects enabled by default. Followers, following, posts, comments and other metrics stay exclusively in the Estatísticas (Statistics) tab.

## Interface and persistence

`src/components/profile-inline/SocialProfileOverview.tsx` replaces the old modal on the real profile page. Editar (Edit) loads the current version and keeps name, bio, personal information, links, images and preferences in a local draft. Salvar (Save) sends a single transactional update after the uploads; Cancelar (Cancel) restores the persisted presentation. Failures keep the draft and the URLs already sent to allow a new attempt without duplicating the upload. There is an immediate lock against double submission and a confirmation when leaving changes through links or the browser.

The contextual pickers reuse `ContextPopover`: positioning inside the window, initial focus, Escape, outside click and focus restoration. The avatar uses the existing crop editor; the cover allows horizontal and vertical positioning. Type, size, signature and dimensions are validated by the existing upload. The original images stay separate from the SVG frames, which do not distort the avatar. There are categories for free, unlocked, seasonal and locked frames.

`ProfileContent.tsx` presents six tabs with keyboard navigation: Postagens (Posts), Fotos (Photos), Vídeos (Videos), Curtidas (Likes), Respostas (Replies) and Estatísticas (Statistics). Posts, likes, replies and followers keep their existing routes. The new route `/api/profile/[username]/media` paginates the photos actually published by date and ID. The current storage has no video records: that tab reports that there are no videos, without generating content or a fictitious play button. This does not add a new video hosting service.

## Data and compatibility

There is no new migration in this redesign. It reuses the three additive tables delivered earlier in `20261027183000_profile_customization`, the `User` fields and the existing bucket. The earlier record of the migration remains in `artifacts/profile-personalization/migration.json`; the historical chain of migrations was not run.

The JSON receives the optional fields `flags`, `tagColors`, `studyDetails` and `socialLinks`. The old aliases `flag` and `studies` stay synchronized for existing clients. Changing or removing subjects in an old client preserves the description, progress and status of the subjects that are kept. Colors of removed tags are discarded. Flags accept up to three items; tags up to ten items of 2 to 24 characters; studies up to three subjects with optional progress; links are HTTPS, limited and without embedded credentials.

The backend gets the owner exclusively from the session, validates achievements/frames and accepts only uploads that belong to the user. The atomic update includes personal information, avatar, banner, preferences and public identity. Writes from the legacy editors also use the per-user lock and increment the version; an old edit does not silently overwrite another session. Conflicts return HTTP 409. The public projection excludes private chat preferences and the birthday.

Titles are granted on the server, from real, qualified activity. Completing a trail requires all mandatory assessments passed in `QuizAttempt`, according to the server's learning catalog; progress reported in the profile or in the mobile state does not grant titles. Achievements granted earlier remain in the history. Events and catalogs are still extensible through the existing administration.

## Catalogs and Spotify

`src/lib/profile-flags.ts` has 249 countries/territories, the 27 Brazilian federative units, 14 LGBTQIA+ flags, the development community and the optional communist flag. That is 292 options searchable by name and description. The state flags are real SVGs with the source version, license and hashes recorded in `public/flags/profile/`; they are not substitute emojis. No choice infers identity or changes permissions.

The Spotify search uses only the official Web API, with the secret and token on the server, a cache, renewal after a 401, pagination and handling of 403/429/connection errors. The picker applies a 350 ms debounce, cancels superseded queries and only persists the choice on saving. Playback is the official 80 px embed, without autoplay; the official link remains accessible.

The delivered environment has no credentials/approval for public search. Public use depends on Spotify's rules and approval in force in 2026; no variable grants that approval. The alternative by official link and oEmbed works without simulating results. Details and official sources: [Spotify integration](spotify-profile-integration.md).

## Evidence

The captures and reports of this redesign are in `artifacts/profile-inline/`. The browser tests use temporary accounts identified as QA, with real authentication and database; only the presence heartbeat of those accounts is suppressed so the online users are not inflated. Accounts, sessions and uploads are removed at the end of the validation.

The first round checked local editing, cancellation, the exit warning, cropping/uploading a photo, tags/reordering, real music through oEmbed, a network failure with recovery, persistence after reloading, isolation between users, a version conflict and six tabs. The final round confirms the contrast adjustments and the compact player at 320, 375, 430, 768, 1024 and 1440 px. Axe evaluates the main content and open pickers; this is not equivalent to a test with a screen reader and does not validate the inside of third-party iframes.

The performance trial in `artifacts/profile/achievement-metrics-performance.json` uses a small deterministic sample on local PostgreSQL, with 25 queries. It does not represent production load or latency. Results of the build, web suite, coverage and visual confirmation are recorded in the final report of that folder. The responsive check is of the browser; it does not represent approval of the installed Android/iOS app.

Result: **810 web tests passed**, with 26 conditional scenarios skipped, and **15 scenarios with a real PostgreSQL passed** separately. The production build, TypeScript and the executor's smoke test passed. Lint showed no errors; there are six `next/no-img-element` warnings for user images and previews. The V8 coverage of ten central files of this feature is **76.93% of lines and 67.37% of branches**, measured by 64 targeted tests; it is not coverage of the whole project. The browser confirmed 27 functional checks, three flags at all widths, no page overflow and zero axe violations in the evaluated scope after the contrast fix. Report: `artifacts/profile-inline/verification.json`.

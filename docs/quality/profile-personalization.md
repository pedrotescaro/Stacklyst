# Profile personalization

The main profile now offers editing directly at `/profile/[username]`, without opening the old modal. The redesign, its additional fields and the current evidence are in [Social profile with in-page editing](profile-inline-redesign.md). The quantitative results below record the earlier delivery of the personalization center; they do not replace the results of the redesign.

The `/personalize` center brings together photo with cropping, frames, appearance, name, flag, title, banner, interests, studies, music and private chat preferences. `/achievements` shows the requirements, progress and unlocked achievements. There is no books section.

## Persistence and authorization

- Photo, preferences, public identity and chat are saved in one transaction. The version sent prevents another tab from overwriting a more recent edit; conflicts return HTTP 409 and preserve the draft.
- The photo can be chosen from the gallery, cropped, repositioned, removed and checked in the preview. The app also offers the camera; the new permission requires rebuilding the app.
- Uploads accept JPEG, PNG, WebP or GIF up to 5 MB, validate signature and decoding and limit dimensions and pixels. New profile/banner images must belong to the upload folder of the authenticated account.
- The server resolves the user from the session; it does not accept another owner's identifier. Titles, highlights and frames that depend on achievements are validated on the server.
- The identity reserved in `avatar_config.profileStyle` contains only public styles and is protected in the old editors. The same transactional locks preserve that identity in simultaneous edits.
- Chat colors belong to the observer. Public profile responses do not include those preferences. Profile colors apply only to the page of that profile.

## Achievements and events

The initial requirements include posts, comments, different people helped, likes received, followers and approved learning activities. Grants are unique per person and achievement, even under concurrency. An achievement already obtained remains in the history after content is deleted or the event ends.

Counters use qualified activity: posts with a title of at least four characters and a body of at least 40; normalized duplicates do not count and there is a limit of five per day. Comments have at least 12 characters, exclude replies to oneself and one's own content, and copied texts count once. Likes and followers exclude one's own interactions and accounts less than 24 hours old at the interaction; likes have a limit of 20 per author/day. Executor failures and exercises that did not pass give no credit.

The catalog includes Halloween and Christmas events with an inclusive start and an exclusive end in UTC, full hashtag verification and related challenges. The anniversary template stays disabled until administration sets the real date. `/admin/profile-catalog` makes it possible to manage events, requirements, rarities and frames; it requires an administrator and the catalog version.

Each grant creates a durable notification. Only `/api/profile/achievements?notify=1` consumes the temporary notice, so that opening the editor or chat does not discard a pending notification.

## Spotify

A track can be selected by official link and shown in the official player, without automatic playback. Metadata comes from the official API or from Spotify's oEmbed. Transient failures keep a generic label and the valid link, preserving the other preferences; client metadata does not replace the data resolved by the server.

Searching by name depends on `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET`, only on the server. Without those credentials, the interface explains that search is unavailable and still allows track links. The playback available is determined by Spotify's player.

## Database

`20261027183000_profile_customization` adds three tables: `profile_customizations`, `profile_achievement_catalogs` and `user_profile_achievements`. All have RLS enabled, without direct access for `anon` or `authenticated`. The data is accessed through the server's authenticated routes.

The additive migration was applied in isolation and recorded with its checksum in the configured project, without running or modifying historical migrations. Evidence: `artifacts/profile-personalization/migration.json`.

## Reproducible verification

- `npm test`: domain, service, route and interface tests.
- `npm run build`: web production and the executor verifier included in the postbuild.
- `node scripts/verify-profile-personalization-postgres.mjs`: requires `STACKLYST_TEST_DATABASE_URL` pointing to `127.0.0.1:55437/stacklyst_quality_services`; it checks the additive migration and ten real scenarios, including concurrency and RLS. It never resets the database.
- `artifacts/profile/achievement-metrics-performance.json`: 25 queries on a small local sample. It does not represent production load or performance.
- `artifacts/profile-personalization/browser-verification.json`: check of real photo editing, persistence, visitor, isolation and layout at six widths; associated captures in the same directory.

Final result: **763 tests passed** in the web suite (21 conditional scenarios skipped), plus **ten tests with a real PostgreSQL** run separately. The web build, TypeScript and lint passed, with warnings about images used in local previews. The V8 coverage of the slice of five central files for domain, service, music, styles and upload ownership is **79.75% of lines and 70.77% of branches**; it is not a percentage of the whole project. The reproducible summary is in `artifacts/profile-personalization/coverage/coverage-summary.json`.

The automated axe check on the editor's main content found no violations at the six widths. It does not replace an evaluation with a screen reader. The independent visual review approved the web interface after the color fields on the phone were fixed. `browser-confirmation.json` records the full codes legible and the Spotify player loaded; `profile-music-375.png` captures the player inside the visible area, since full-page captures can omit the painting of offscreen iframes. Accounts, sessions and temporary images used in this validation were removed.

Android/iOS exports and TypeScript checks do not prove installation or behavior on a device. The native changes require a new build to reach the installed app.

The flags are local SVG files from the `flag-icons` catalog, with license and origin in `public/flags/profile/`. Frames are composed with code, preserving the original photo.

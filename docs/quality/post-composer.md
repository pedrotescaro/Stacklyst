# Post editor

The site uses a single editor in `PostComposerDialog`, opened from the navigation or the feed. On the phone it takes up the visual viewport, follows its reduction when the keyboard opens and reserves the safe areas. On desktop it opens in a centered modal. At 320 px, Texto (Text) and GIF go under Mais opções (More options) to preserve the touch targets of the main tools.

Text is still Markdown, compatible with old posts. Underline and colors use exact markers recognized by a restricted transformer; arbitrary HTML is not enabled. Colors have variants for light and dark. Code blocks reuse CodeMirror and `/api/run`, without running in the editor's process. Insertion preserves the selected text.

Publishing uses one idempotency key per draft. The draft belongs to the account and can be saved or discarded on closing. Polls have two to four alternatives, a deadline of one hour to seven days and a unique constraint per voter. Posts with media, music or a poll can have empty text.

The `followers` audience is applied to queries and interactions on the server. Attachments are sent to the private `post-media` bucket and delivered by a route that checks the permission on each request; reusable signed URLs are not given to the browser. Audio supports range requests for playback and seeking in mobile browsers. The server validates types and sizes, converts static images to WebP and preserves animated GIFs.

The additive migration is `20261101021134_rich_post_composer`. It keeps the audience of old posts as `everyone`, creates the media/poll/vote records and restricts direct access by the browser roles to the content tables. The application uses the server's authenticated connection.

## Integrations

- Spotify reuses the existing catalog and track resolution routes. Search requires `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` on the server; permissions and quotas are determined by Spotify's responses. The old `SPOTIFY_SEARCH_MODE` flag no longer blocks queries in production. Without search configured, a track can be linked by its official address.
- GIF search uses the public key `NEXT_PUBLIC_GIPHY_API_KEY`. Without it, uploading a GIF from the device remains available. GIFs chosen in the catalog are copied to the post's private storage.
- Recording uses MediaRecorder and asks for microphone access when it starts. There is a preview, a new recording, removal and a two-minute limit; the file is also validated by the server.
- The new menu does not offer automatic scheduling or reply restrictions that depended only on the old text markers. They can still be read in old posts.

## Check

`node scripts/verify-post-composer-postgres.mjs` runs ten checks in a transaction that is always rolled back. When the migration does not exist in the database yet, it also runs it inside the transaction to check its SQL. It does not keep test users, posts or votes.

The Vitest tests cover persistence of marks, protection against arbitrary HTML, post validation, valid/duplicate/expired/inaccessible voting and delivery of attachments with ranges. The existing JavaScript sandbox was also checked.

The browser check included 320, 375, 390, 430, 768 and 1440 px, light and dark themes, no horizontal scrolling, publishing with formatted text/poll/code and a reduction of the viewport to 460 px. This simulation does not replace checking the keyboard and the microphone on a physical device.

### Music and deletion fixes: November 1, 2026

Valid Spotify tracks can have an empty artist when resolved by oEmbed; this is now accepted in post validation too. A post with music can have an empty body, and a post without text or attachments is still refused. Searching by title or artist shows a list of selectable tracks, with an official link for each result. Enter in the search and link fields does not submit the post form.

Deletion confirmations use a portal in the body to leave the animated ancestors of the feed. The dialog stays inside the viewport after scrolling, starts the focus on Cancelar (Cancel) and allows a new attempt if the DELETE fails. The API's readable message has priority over its error code.

The revision passed 60 validation, API and component tests, in addition to the typecheck. A temporary fixture with real components was checked in Chrome at 320 and 390 px in the dark theme and 1440 px in the light theme, without horizontal scrolling or JavaScript errors. Publishing without text/artist, searching with Enter, deletion confirmation after scrolling, cancellation and a failure followed by a successful deletion were checked. The API responses in that fixture were controlled; this does not prove a real catalog query, an authenticated production session or a physical device. The fixture was removed after the check.

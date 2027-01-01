# Music search on the profile

The pickers of the profile and of the post composer query only the official Spotify catalog. The search accepts a song title or artist name; the backend queries `/v1/search` with `type=track`, `market=BR`, `limit=10` and `offset` between 0 and 1000. The component selects real tracks returned in `tracks.items`, with cover and credits when available.

The authenticated endpoint `/api/profile/music/search?q=...&offset=...` returns `configured`, `tracks`, `offset`, `nextOffset` and `total`. Each track can include album and duration when the API makes those fields available. Search responses have a one-minute in-memory cache, limited to 100 pages. The editor must use a debounce of approximately 350 ms, cancel superseded searches and apply the results only to the current query. The selection stays in the profile draft until it is saved.

## Authentication and configuration

The Client Credentials flow is used only on the server and only for public catalog information. The token is shared between simultaneous requests, stays in memory until close to expiry and is renewed once after an HTTP 401. `SPOTIFY_CLIENT_SECRET` never leaves the backend. The parameters used in the search are not used as destination URLs; the request hosts are fixed to Spotify.

Server variables:

- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`

Without credentials, the interface receives `configured:false`, `reason:not_configured`. With both configured, the API also queries Spotify in production. The old variable `SPOTIFY_SEARCH_MODE` is no longer necessary: local availability identifies the presence of the credentials, and Spotify's responses determine the real permissions, restrictions and quotas. `configured:true` does not represent external approval or unlimited access.

To configure it, create or use an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard), get its Client ID and Client Secret and fill in the two variables on the server. In local development, use `.env.local`; on Vercel, use the project's variables in the target environment and apply a new deployment. Do not use the `NEXT_PUBLIC_` prefix for these credentials. The Client Credentials flow does not require connecting each user's Spotify account or adding an OAuth callback.

## Provider restrictions checked on November 1, 2026

Development mode requires Premium for the owner; the flows with authenticated Spotify users have an access list and a published limit of five users. The search here uses an application token through Client Credentials, without user authorization. Extended mode requires an evaluation by Spotify; the published criteria include a legal entity, a launched service, presence in served markets and at least 250 thousand monthly active users. The code does not assume Stacklyst's eligibility or approval and preserves the provider's real errors.

Since July 2026, the development mode quota is shared by the Client IDs of the developer's account. The limit of Client IDs was raised to 25; do not use the old rule of a single Client ID or create additional IDs to get around the quota. HTTP 429 can identify `QUOTA_EXCEEDED`; the backend preserves that sanitized reason and the `Retry-After` when provided. HTTP 401, 403, 429 and connection failures produce explicit states and never a false music list.

Official sources consulted:

- [Search for Item](https://developer.spotify.com/documentation/web-api/reference/search)
- [Client Credentials Flow](https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow)
- [Quota modes and extended mode requirements](https://developer.spotify.com/documentation/web-api/concepts/quota-modes)
- [February 2026 development changes](https://developer.spotify.com/documentation/web-api/tutorials/february-2026-migration-guide)
- [July 2026 quota update](https://developer.spotify.com/blog/2026-07-23-web-api-quota-updates)

## Working alternative without search approval

The user can paste an official track link. `/api/profile/music/resolve` extracts only the ID of a track from `open.spotify.com` or `spotify:track:`, queries the official oEmbed and uses only real metadata. Transient failures make it possible to keep the ID/link with a generic label, without inventing an artist or album. Persistence projects only the fields defined in the contract; transient error flags are not written inside the preferences.

Playback is offered by the official Spotify Embed, without autoplay. The audio available depends on Spotify's permissions; the “Ouvir no Spotify” (Listen on Spotify) link still leads to the official track. There is no fictitious play button or promise of full audio outside the authorized player.

The local environment of this delivery has no search credentials configured. Automated tests check the query in production without the old flag, provider authentication, cache, pagination, renewal, errors, an invalid provider response and the return without configuration, with controlled responses. An invalid response is treated as unavailability, without being stored as a valid empty search. The configuration of the published environment was not confirmed in this revision.

## Connecting each user's Spotify account (November 2026)

Configurações → Spotify (Settings → Spotify) lets each person connect their own account. The flow is Authorization Code with PKCE: `/api/spotify/connect` generates a random `state` and `code_verifier`, stores both in an encrypted single-use cookie (10 minutes, bound to the user's id) and redirects to Spotify; `/api/spotify/callback` checks the `state` in constant time, exchanges the code on the server and writes the refresh token to an `httpOnly`, `SameSite=Lax`, encrypted (JWE A256GCM) cookie restricted to the path `/api/spotify`. The browser receives only short access tokens through `/api/spotify/token`, which accepts only same-origin requests. Logging out or disconnecting deletes the cookie; another user's cookie is ignored.

Scopes: `streaming`, `user-read-email`, `user-read-private`, `user-read-playback-state`, `user-modify-playback-state`. With a Premium account connected, the player waits for the browser's device to be ready in the Web Playback SDK. If Spotify answers 404, the app checks that same device in Spotify Connect, transfers playback to it if necessary and tries to play the track again after confirming the activation. Free accounts, disconnected accounts and SDK failures play Spotify's 30-second preview in Stacklyst's own player (without the Spotify embed): `/api/spotify/preview/[trackId]` reads the MP3 URL from the public page of the track's embed, accepts only `https://p.scdn.co/mp3-preview/…` and keeps the result in cache for 6 hours. Tracks without a preview show "Prévia indisponível" (Preview unavailable) with the link to open them on Spotify. In all modes the track plays once and stops at the end (on Premium, Spotify's autoplay is interrupted). The player shows elapsed time, duration and the progress bar; dragging to move forward or back requires a connected Premium account.

Configuration: register `<app>/api/spotify/callback` as a Redirect URI in the app of the Spotify Dashboard (locally, `http://127.0.0.1:3000/api/spotify/callback`, and open Stacklyst at that address). `SPOTIFY_TOKEN_SECRET` (32+ characters) encrypts the cookies; without it, it is derived from `JWT_SECRET`. In Spotify's development mode, only accounts added to the app's user list can connect; the others receive the message `not_allowed`.

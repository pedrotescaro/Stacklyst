# Adapting Stacklyst to mobile

Analysis carried out on October 16, 2026. The public inspection of `https://stacklyst.vercel.app/` was complemented by reading the pages, components, services, API routes and the mobile client already in the repository. The signed-in areas below were mapped from the code; this does not prove a production session or real operations on a user's account.

## Current site

In the narrow viewport inspected, about 321 × 660, the landing page shows the Stacklyst brand, account creation, the main title and the **Começar agora** (Start now) and **Ver demonstração** (See the demo) actions. The main title exceeds the width at that size. The public demo is a miniature of the desktop interface, with Feed, Trails, Duels, Profile and Ranking scenes and a label saying the activity is illustrative; its scale makes it hard to read on a phone.

In the signed-in area, the analysis of `src/components/Sidebar.tsx` shows a sidebar from 768 px and, below that, a header with brand and avatar, a dropdown account menu and four destinations at the bottom: Feed, Trails, Notifications and Profile. The feed applies bottom padding and safe areas for that navigation and organizes the list with the composer at the top. These implementation notes are not equivalent to signed-in tests in the browser.

The product brings together social interaction and learning to program. The feed supports posts, code snippets, images, votes, replies, bookmarks and filters by community or followed people. Trails and exercises use progress, prerequisites and grading on the backend. Messages and notifications connect these activities. Ranking, duels, jobs, events and role-based areas complement the main flow. Communities have pages and an API in the current code, although the link is commented out in the web side menu.

## Organization in the app

| Need                               | Mobile organization                           | Reason                                            |
| ---------------------------------- | --------------------------------------------- | ------------------------------------------------- |
| Read and follow posts              | Home tab, continuous list and thin separators | Keeps the focus on content and reduces containers |
| Find content and people            | Explore tab with search                       | Frequent access without opening the side menu     |
| Resume studying                    | Learn tab                                     | Preserves what sets Stacklyst apart: programming  |
| Follow activity                    | Notifications tab                             | Makes replies and updates easy to find            |
| Talk                               | Messages tab                                  | Keeps the social flow available in the bottom bar |
| Post                               | FAB that opens the composer                   | Main action within reach of the thumb             |
| Profile and complementary features | Drawer opened from the avatar in the header   | Avoids turning every feature into a tab           |
| Management and moderation          | Entries that depend on the account's role     | Preserves existing contracts and permissions      |

The navigation reference is the pattern of social apps such as X: icons at the bottom, compact header, avatar with a drawer and a light content list. Brand, images and content remain Stacklyst's. The dark theme is the initial one; the user can choose the light theme or follow the system. The shared components concentrate 48-unit touch areas, safe areas, keyboard handling, press feedback and loading, empty and error states. Animations respect the device's reduced motion preference.

## Existing flows and contracts

| Flow                      | Reused contract                                                               | Notes                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Entry                     | Supabase Auth; `POST /api/auth/register` for sign-up                          | Native session in SecureStore; Bearer token on the Next.js API                          |
| Feed and details          | `GET /api/posts`, `GET /api/posts/:id`                                        | Cursor pagination, filters and a counter of new posts                                   |
| Create/edit and take part | Routes for posts, replies, votes, bookmarks, reports and upload               | Requires a real session and server validation                                           |
| Profile                   | `/api/users/me`, `/api/profile/:username`, update and follow                  | The account identity comes from the backend                                             |
| Search                    | `GET /api/search?type=posts\|users&q=...`                                     | Debounced search; minimum of two characters on the server                               |
| Learn                     | `/api/mobile/learning`, `/api/mobile/lessons/:id`, `/api/lessons/:id/attempt` | The server controls access and progress; the public lesson contract removes the answers |
| Practice                  | `/api/mobile/exercises/:id`, running and submitting an exercise               | Embedded CodeMirror editor; results depend on the backend's executor                    |
| Duels                     | `/api/duels/*` routes and Supabase Realtime channel                           | Inviting, joining and submitting remain real operations                                 |
| Messages                  | `/api/messages/chats`, `/api/mobile/messages`, editing and deleting           | Sending has a `client_id` for idempotency; listing and updates use periodic queries     |
| Notifications             | `/api/notifications`, unread count and `/api/mobile/devices`                  | Push requires an Expo project and matching Android credentials                          |
| Drafts and preferences    | AsyncStorage and `/api/mobile/state/:key`                                     | Scoped per user, with version control on the server                                     |
| Complementary features    | Existing jobs, applications, events, communities and ranking                  | No new business rule was invented for the client                                        |
| Role-based areas          | Administration, recruiting, company and evaluation                            | `RoleGate` organizes the client; the API still requires authorization and ownership     |

The server resolves the Bearer token in `src/lib/supabase/bearer.ts` using `supabase.auth.getUser(token)`. The presence of `Authorization` does not allow a fallback to another identity's cookies. The client tries to renew the session once when it receives a 401 and cancels the retry if the user has changed. Signed-in navigation requires configuration and a valid session, except when the user explicitly chooses the demo.

The app needs no administrative credential or direct database connection. The availability of the routes' code does not confirm that every migration, push setting, OAuth provider or the executor is active in the public deployment.

## Explicit demo

`src/lib/preview.ts` contains labeled local examples: four technical posts, fictional people, profiles, search, a notification and a conversation. The user enters through **Explorar demonstração** (Explore the demo) and sees a permanent label of illustrative data. The same shell and the same screens of the real integration are used.

This mode does not fabricate a Supabase session or tokens. The state stays in memory; any existing real session is preserved internally and is unavailable to the editing flows during the demo. The API intercepts the mode before calling Supabase or `fetch`, accepts only GETs that are expressly defined and returns a clear error for routes without an example. Every mutating method is refused. There is no automatic fallback from a real failure to fictional data.

Content mastery, grades, XP, applications, registrations and posting are not simulated. The lists of those domains stay empty or show the demo's explicit limit. This sample is for reviewing navigation and interface; it does not validate authentication, synchronization or authorization in production.

## Login and visual identity fix

The test on a device revealed that OAuth returned to the web landing page. The public Supabase check confirmed that the Google/GitHub/Discord providers are enabled, but the app's direct scheme is not accepted by the current allowlist. The platform's HTTPS callback with `client=mobile` is accepted. The route now delivers only the temporary PKCE code to the fixed native address, with cache and referrer turned off, without rendering the site's interface, consuming the code on the server or carrying session tokens. The proxy also avoids web cookies on that path.

The app exchanges the code once even when the Router and the browser receive the return together. The profile is prepared in `POST /api/mobile/auth/bootstrap`, with a verified Bearer token and transactional, idempotent creation of the user/trails, without granting permissions from metadata or changing existing accounts. This step also runs after a password login. The new API and the callback have to be published before distributing the APK.

The icon was generated again from the original brand with an opaque black background. The adaptive foreground and the monochrome icon have their own transparency and safe zone; the splash uses an explicit black background. The entry screen uses Stacklyst's themed SVG and the Google, GitHub and Discord logos. Expo Go controls its own loading and does not register the app's scheme; social login is labeled as available in the installed app, while email/password and the demo remain accessible.

Client tests cover providers, cancellation, safe return, duplicated callback, bootstrap failure/retry and password recovery without a real network. Backend tests cover delivery of the code, absence of cookies, Bearer token, name collisions, concurrency, rollback and preservation of accounts. No real user login was automated.

## What stays out of this delivery

- Rebuilding the institutional landing page inside the app; the native entry prioritizes access to the community.
- New AI content generation or a new backend.
- Full editorial parity with the web's rich editor; the mobile composer uses the existing formats and fields.
- A guarantee of full offline operation or of running exercises locally.
- Real validation of OAuth, recovery emails, upload, remote execution, persisted progress, push and management flows without a test account and the matching settings.
- Signing and building on the Expo account, installing on a physical device and publishing to stores.

## Verification of this revision

The script `node scripts/check-preview.mjs` ran successfully. It exercises the boundary used by the screens (`api()`), checks the main example contracts, the isolation of fixtures and the search, refuses POST/PUT/PATCH/DELETE/HEAD/OPTIONS, refuses an unknown GET and fails if there is any call to Supabase or `fetch` in the preview.

`npm run test:logout` runs the real sign-out action from Settings with isolated dependencies. It checks failures and timeouts of push/reminders, cancellation of queries, cache clearing and preservation of authentication errors. The attempt to revoke push before signing out is limited to 1.5 seconds; without a connection it is not possible to confirm the revocation on the server.

| Check performed                            | Result                                                                                                                                                            |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript and ESLint of the app           | Passed, with no errors or lint warnings                                                                                                                           |
| Demo boundary                              | Passed, with no calls to Supabase or the network and no writes                                                                                                    |
| `expo install --check`                     | Dependencies compatible with Expo SDK 57                                                                                                                          |
| `npm run export -- --max-workers 2`        | Android, iOS and web bundles generated                                                                                                                            |
| Expo Doctor                                | 20 of 21 checks passed; a warning about an unmaintained library (`react-native-render-html`), kept to render existing posts                                       |
| `npm audit` of the mobile app              | 29 findings: 18 high and 11 moderate; none critical. The CI audit check still blocks. The suggestions that downgrade Expo/React Native were not applied           |
| Independent code review                    | Main contracts and preview blocking reviewed; fixed message contrast in the light theme and local sign-out when revoking push fails                               |
| Visual inspection of the running app       | Pending: the available emulator had System UI failures; an isolated instance did not finish booting. Local browser control was also disabled in the Work settings |
| APK and signed-in operations in production | ARM64 APK compiled; v2 signature and stacklyst scheme verified. Session on a device pending                                                                       |

These results belong to this revision. Visual approval on a device was not inferred from reading code or from generated bundles.

### Fix for startup in Expo Go

The device test sent by the user revealed `Cannot find native module 'ExpoTopicSubscriptionModule'` when evaluating the import of `expo-notifications` in the layout and in Settings. The warnings about a route without a default export and the `ErrorBoundary` error came after that import failure; both routes have their default components.

Loading became optional and on demand, with specific detection of Expo Go through `isRunningInExpoGo()`. In that client and on the web, the package is not evaluated. In the project's own builds, the module remains available for push, reminders and opening notifications; if the binary is incompatible, its absence does not bring the app down. The Notifications tab uses the API and does not depend on that module. Push and local reminders are reserved for the project's own versions, also to avoid the indirect import of the missing module in Expo Go reminders.

`npm run test:notifications` exercises the environments with the native module absent and present, including importing the routes. This regression test is different from exporting the bundle: it reproduces the failure during JavaScript evaluation, without claiming a new visual run on a device.

Bundle builds and static checks have a different scope from an APK running on Android. Live operation of authentication, backend, notifications or external services was not claimed based only on these checks.

Official references consulted: [Expo Router SDK 57](https://docs.expo.dev/versions/v57.0.0/sdk/router/), [EAS APK](https://docs.expo.dev/build-reference/apk/), [EAS environments](https://docs.expo.dev/eas/environment-variables/), [Supabase Auth React Native](https://supabase.com/docs/guides/auth/quickstarts/react-native) and [Supabase changelog](https://supabase.com/changelog).

### Fix for the API address in the APK (2026-10-16)

The device capture identified `CLEARTEXT communication to 10.0.2.2 not permitted`. The first APK was compiled with the development `.env`. That address belongs to the Android emulator; it is not the published API. Sign-up never even reached the server. Unencrypted HTTP was not enabled to work around the failure.

Release 0.1.1, versionCode 2, fixes `https://stacklyst.vercel.app` in the code and in the EAS profiles. The local override is restricted to `__DEV__`, and the OAuth callback always uses the public address allowed by Supabase. The `test:config` regression test compiles the release configuration with an emulator `.env` and confirms that the address is removed from the generated code. The Windows script also checks the bundle inside the APK and blocks its distribution when the published routes do not yet meet the native contract.

A real query to Supabase with the server credential confirmed that sign-up is enabled and that the email, Google, GitHub and Discord providers are active. The administrative connector refused access; it made no change to the Supabase settings. The HTTPS test in production created a temporary QA account on a `.invalid` domain, authenticated by password, read the profile with a Bearer token and confirmed nine trails. The test's credentials and tokens were not included in the logs or in the app.

The initial check of production found the mobile callback redirecting to `/feed` and the bootstrap returning 404. The corresponding routes are in PR #58; publishing that backend is required for the social return to work. Authorizing Google/GitHub may open the provider's secure screen in the system browser; the resulting session belongs to the app and does not require logging in on the site's interface.

### Social adjustments and guided activities (0.1.2)

The home header now uses only the brand; the public filter is called Para você (For you). Reactions are presented with a heart, like and unlike, keeping the `vote` contract already shared with the site. Notifications without a link use the actor's profile as the destination, and the avatar opens that profile regardless of the row's destination. Changing the appearance stays in Settings, with no shortcut in the drawer. The communities route family does not mount its screens; events and jobs remain accessible.

Lessons preserve the existing activity and grading types, with larger options, animated progress that respects reduced motion, optional hints and a fixed main action. The next activity is unlocked only after the server confirms a correct answer; network errors or wrong answers do not grant progress. The XP displayed comes from the API response. Pending activities can be resumed and completed lessons reviewed. Exercises keep the statement, editor, assistance modes, public runs and graded submission.

The DM investigation found the existing migration `20260916000000_mobile_state` missing from the published project: `Message.client_id`, the unique index and the client's auxiliary tables were absent. The versioned SQL was applied in a transaction with wait limits, keeping the isolation policies (RLS on the auxiliary tables). The Prisma CLI returned an empty schema engine error in two attempts to record the hotfix; the history was reconciled through the database with the file's exact checksum and verified afterwards.

A real test in production, limited to two temporary `.invalid` accounts, passed sending, receiving, replying, listing conversations, idempotent resending, editing, deleting and refusing an edit by the recipient (403). It also confirmed that a follower notification contains the actor needed to open the profile. Test accounts, profiles and data were removed and the cleanup confirmed. No message was sent to real users.

`test:interactions` runs the real session and list components in a controlled DOM boundary: follower destination, option with index zero, wrong answer, error/retry, confirmed progress/XP, resuming, review, empty state and demo blocking. The independent review found the empty state of a search that contains only the person's own account; the filter now runs before the empty state is calculated and there is a regression test for that case. This validates behavior, not the Android layout. There was no native capture in this revision, because `adb devices` showed no devices and the available emulator already had System UI failures. The visual verdict is still pending a new capture.

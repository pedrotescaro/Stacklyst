# Stacklyst Mobile

Native client in React Native, Expo SDK 57, TypeScript and Expo Router. The interface uses familiar social navigation: a continuous feed, an avatar that opens the side menu, five icon tabs and a floating button to post. The initial theme is dark; Settings lets people choose light, dark or the device's theme.

The [analysis of the site and its contracts](ANALISE.md) records what guided the adaptation and the limits of its validation.

## Run it

Requires Node.js 22.13 or newer. The EAS profiles use Node.js 24.14.0.

In PowerShell:

```powershell
Set-Location apps/mobile
npm ci
npm run build:editor
npx expo start
```

Open the QR code in an Expo Go version compatible with SDK 57. With an Android emulator running, press `a`; to open the web development version, press `w`. `Ctrl+C` stops Metro. The project does not require a development client.

Push and local reminders use the notifications module only in the project's own APK. In Expo Go, the app does not import that module: the SDK 57 package entry tries to load `ExpoTopicSubscriptionModule`, which that client does not have. The Notifications tab keeps using the platform API. After updating this code, stop Metro with `Ctrl+C` and run `npx expo start --clear` to discard the old bundle.

Without environment variables, use **Explorar demonstração** (Explore the demo) on the first screen. This mode uses labeled, read-only local examples on the same screens of the app. It does not create an account, authentication, XP or posts. There is no automatic switch to mocks if the real API fails.

For development with native code, `npm run android` requires Android Studio/JDK/SDK to be set up; `npm run ios` requires macOS and Xcode. The exercise editor uses CodeMirror in an isolated WebView. Navigation and screens are React Native.

## Connect to the platform

Copy the example and fill in the public values of the same Supabase project used by the backend:

```powershell
Copy-Item .env.example .env
notepad .env
```

```dotenv
EXPO_PUBLIC_API_URL=https://stacklyst.vercel.app
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICA
# Optional: your Expo project ID, required to register push.
EXPO_PUBLIC_EAS_PROJECT_ID=
```

The `EXPO_PUBLIC_*` variables are included in the app. Use only Supabase's public publishable key, or the public anon key already used by the project. `service_role` keys, database secrets and administrative tokens stay on the server. `.env` remains ignored by Git.

The release APK always uses `https://stacklyst.vercel.app`, even if the machine's `.env` contains a local address. The `preview` and `production` EAS profiles also fix that URL. There is no need to allow unencrypted HTTP on Android.

Only in development (`__DEV__`), `EXPO_PUBLIC_API_URL` can point to `http://10.0.2.2:3000` on the Android emulator. On a physical device, use the machine's IP on the same network and run the backend so it is reachable over the LAN. `localhost` on the device points to the device itself.

The app authenticates with Supabase and sends `Authorization: Bearer <access_token>` to the existing APIs. The native session is persisted in SecureStore; in the web preview, it stays only in memory. The session is renewed and the cache is cleared when the user changes. Drafts use local storage per user and versioned synchronization when an account is connected.

Social login uses PKCE and the HTTPS callback `https://stacklyst.vercel.app/api/auth/callback?client=mobile`, already accepted by the platform's Supabase project. That route responds directly to `stacklyst://auth/callback` with the temporary code; it does not load the site's interface, create web cookies or forward access/refresh tokens. The app exchanges the code once and calls `POST /api/mobile/auth/bootstrap`, authenticated with a Bearer token, to prepare the profile and the trails without requiring a login on the site. Google/GitHub's secure authorization screen may open in the system browser; when it is done, the destination is the app.

Publish both backend routes from this revision before distributing the APK, and keep the HTTPS callback in Supabase → Auth → URL Configuration. Google, GitHub and Discord have to be enabled. The navigation destination is stored locally, separate from the OAuth redirect. The return also covers recovery and resending the confirmation. In Expo Go, social login is disabled with explicit guidance: use email/password or the project's own APK, because that client does not register the Stacklyst scheme.

The icon is opaque and dark; the adaptive icon uses a separate transparent foreground. The native splash has a black background set by the `expo-splash-screen` plugin. These settings require a new APK; Expo Go keeps its own loading screen.

## Generate the APK with EAS Build

The commands below run inside `apps/mobile`. They use the Expo account of the person responsible for the app. The code does not create any project, login or cloud build automatically.

1. Sign in to your account and link the app to your Expo project. `init` lets you create a project or choose an existing one and saves its `projectId` in the configuration.

   ```powershell
   npx eas-cli@latest login
   npx eas-cli@latest whoami
   npx eas-cli@latest init
   ```

2. Set the public variables of the `preview` environment in EAS. The local `.env` ignored by Git is not sent to the remote build. Enter the same values used above:

   ```powershell
   $stacklystSupabaseUrl = Read-Host 'Public URL of the Supabase project'
   $stacklystSupabaseKey = Read-Host 'Supabase publishable key'

   npx eas-cli@latest env:set --name EXPO_PUBLIC_API_URL --value 'https://stacklyst.vercel.app' --environment preview --visibility plaintext
   npx eas-cli@latest env:set --name EXPO_PUBLIC_SUPABASE_URL --value "$stacklystSupabaseUrl" --environment preview --visibility plaintext
   npx eas-cli@latest env:set --name EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY --value "$stacklystSupabaseKey" --environment preview --visibility plaintext
   ```

   For a read-only demo APK, the three variables can be absent. For push, also set `EXPO_PUBLIC_EAS_PROJECT_ID` with the ID returned by `eas init` and the Android/FCM credentials of your project.

3. Check the code before sending the build:

   ```powershell
   npm run typecheck
   npm run lint
   npx expo install --check
   npm run test:preview
   npm run test:logout
   npm run test:notifications
   npm run test:auth
   npm run test:config
   npm run test:interactions
   npm run check:release
   ```

4. Generate the APK. When EAS asks for Android credentials, select the app's existing keystore or generate a new one for the first distribution:

   ```powershell
   npx eas-cli@latest build --platform android --profile preview
   ```

   [eas.json](eas.json) contains `preview.android.buildType: "apk"`, internal distribution and the `preview` environment. The `eas-build-post-install` hook compiles the editor again before the build.

5. Open the build link given by EAS, download the `.apk` and install it on Android. With Android Platform Tools and USB debugging enabled, another option is:

   ```powershell
   adb devices
   adb install -r 'C:\path\Stacklyst.apk'
   ```

The APK from the `preview` profile works without Metro. This flow produces an internal installation; publishing to the stores and a production AAB are separate steps. The Android cloud build depends on the Expo account, the queue and the credentials provided in this procedure.

## Local test APK on Windows

The current APK is `artifacts/Stacklyst-0.1.2-arm64.apk` (versionCode 3, ARM64, local test signature, without Metro). The old file `Stacklyst-preview-arm64.apk` was generated with an emulator URL and must not be distributed. To reproduce it with Android Studio/SDK installed:

```powershell
npm run build:apk:windows
```

The script validates the published callback, the account preparation route and Supabase's public settings before the build. It sets the HTTPS API explicitly, updates the native project without clearing changes, forces the bundle to be generated and examines the JavaScript inside the APK before copying it to `artifacts/`. If it finds the emulator URL or a callback that still leads to the site, it stops the distribution. The local binary uses the Android test key and does not replace the EAS distribution signature. The native session has to be validated on the device.

`test:interactions` uses React/DOM to check behavior, without claiming visual validation on Android. This test also needs the development dependencies from the repository root (`npm ci` at the root).

## Organization

```text
apps/mobile/
  app/
    _layout.tsx              Providers, theme and main navigation
    auth/                    Login, sign-up, recovery and callback
    (app)/
      (tabs)/                Home, Explore, Learn, Notifications, Messages
      compose.tsx            Creating and editing a post
      post/, profile/        Detalhes e perfis
      lesson/, exercise/     Study and practice with a code editor
      duel/, jobs/, events/  Existing complementary features
  src/
    components/              Screen, controles, estados, listas e drawer
    features/                Feed, profile, learning and exploration types
    lib/                     API, session, preview, drafts, links and notifications
    theme.tsx                Palettes, spacing, typography and theme preference
    editor/                  CodeMirror runtime
  scripts/
    build-editor.mjs         Generates the editor HTML
    check-preview.mjs        Checks fixtures and that the demo blocks network/writes
    check-logout.mjs         Checks local sign-out when push fails or times out
    check-notifications.mjs  Checks startup without the native module in Expo Go
  app.json                   Identity and native configuration
  eas.json                   Android APK and production profiles
```

Keep this folder inside the repository: public learning and exercise types are shared with the platform's `src/lib`.

## Scope and limits

- The platform API is reused; no other backend was invented. Feed, posting, replies, profiles, search, bookmarks, notifications, conversations, trails, exercises and duels have existing integrations.
- Profile, practice, duels, ranking, events, jobs and settings are in the drawer. Recruiting, evaluation and administration areas depend on the account's role and remain subject to server authorization.
- The home header shows only the logo. Likes use a heart and the existing positive reaction contract. Notifications without a link open the author's profile; the avatar also has its own action.
- The light/dark/system choice is only in Settings. Communities are disabled in the app: their shortcut was removed and their layout blocks access to the list, details and creation. Events and jobs remain active.
- Lessons have larger options, hints on demand, progress and a fixed check/continue action. Grading and XP stay on the server. Exercises keep the editor, public tests and submission with hidden tests.
- Messages have recipient search, periodic conversation updates and resending with a unique identifier. The backend requires the existing migration `20260916000000_mobile_state`; without it, querying `Message.client_id` fails. That migration has already been applied to the published project and its checksum recorded in the Prisma history.
- The demo offers examples of the feed, post details, profiles, search and conversations. Learning, jobs, events and ranking do not simulate real progress or results. Writes are refused before reaching the network.
- Uploads, code execution, social login, remote progress, push notifications and recruiting integrations need to be checked with a real account and a configured backend. Push also requires a physical device, an APK and push service credentials.
- There is no promise of full offline operation. Local drafts and data already loaded are preserved; posting and synchronizing require a connection.
- No AI features were added. The app reuses the learning contracts available on the platform.
- EAS builds, tests on a physical device, distribution and publishing to the stores are not proven by a JavaScript export. See the verification section in [ANALISE.md](ANALISE.md).

References: [Expo SDK 57](https://docs.expo.dev/versions/v57.0.0/), [APK with EAS Build](https://docs.expo.dev/build-reference/apk/), [variables in EAS](https://docs.expo.dev/eas/environment-variables/) and [Supabase Auth for React Native](https://supabase.com/docs/guides/auth/quickstarts/react-native).

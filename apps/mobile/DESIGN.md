---
name: Stacklyst mobile
description: Native interface for reading, participation and focused practice.
colors:
  dark-background: '#000000'
  dark-surface: '#111316'
  dark-elevated: '#1a1e23'
  dark-own-message: '#0b2b48'
  dark-incoming-message: '#202327'
  dark-composer: '#202327'
  dark-social-border: '#2f3336'
  dark-text: '#f4f6f8'
  dark-muted: '#9da7b3'
  dark-primary: '#0078d4'
  dark-on-primary: '#ffffff'
  dark-border: '#292d33'
  dark-success: '#63d99b'
  dark-success-surface: '#153c2b'
  dark-on-success: '#002616'
  dark-danger-surface: '#34191e'
  dark-like: '#ff678b'
  dark-danger: '#ff8c95'
  dark-warning: '#f2cb6d'
  light-background: '#ffffff'
  light-surface: '#f7f9f9'
  light-elevated: '#eff3f4'
  light-own-message: '#e2f1ff'
  light-incoming-message: '#eff3f4'
  light-composer: '#eff3f4'
  light-social-border: '#cfd9de'
  light-text: '#0f1419'
  light-muted: '#536471'
  light-primary: '#0074c8'
  light-on-primary: '#ffffff'
  light-border: '#cfd9de'
  light-success: '#087d48'
  light-success-surface: '#e4f5eb'
  light-on-success: '#ffffff'
  light-danger-surface: '#ffebee'
  light-like: '#c72250'
  light-danger: '#c32240'
  light-warning: '#826000'
  snippet-background: '#282c34'
  snippet-header: '#21252b'
  snippet-text: '#abb2bf'
  snippet-gutter: '#9da7b8'
  snippet-border: '#353a42'
  snippet-accent: '#61afef'
typography:
  title: { fontSize: '28px', lineHeight: '34px', fontWeight: 800 }
  heading: { fontSize: '20px', lineHeight: '27px', fontWeight: 700 }
  body: { fontSize: '16px', lineHeight: '24px' }
  secondary: { fontSize: '14px', lineHeight: '21px' }
  caption: { fontSize: '12px', lineHeight: '17px' }
  lesson-title: { fontSize: '26px', lineHeight: '33px', fontWeight: 800 }
rounded:
  control: '12px'
  panel: '16px'
  pill: '999px'
  button: '28px'
spacing:
  xs: '4px'
  sm: '8px'
  md: '12px'
  lg: '16px'
  xl: '24px'
  xxl: '32px'
components:
  button-primary:
    backgroundColor: '{colors.dark-primary}'
    textColor: '{colors.dark-on-primary}'
    rounded: '{rounded.button}'
    padding: '12px 20px'
  button-secondary:
    textColor: '{colors.dark-text}'
    rounded: '{rounded.button}'
    padding: '12px 20px'
  lesson-button:
    backgroundColor: '{colors.dark-success}'
    textColor: '{colors.dark-on-success}'
    rounded: '{rounded.panel}'
    padding: '14px 24px'
  lesson-option:
    backgroundColor: '{colors.dark-background}'
    textColor: '{colors.dark-text}'
    rounded: '{rounded.panel}'
    padding: '16px'
  input:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-text}'
    rounded: '{rounded.control}'
    padding: '14px'
  panel:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-text}'
    rounded: '{rounded.control}'
    padding: '16px'
---

# Design System: Stacklyst mobile

## Overview

**Creative North Star: "Stacklyst social native"**

Native interface for reading, taking part and studying, with a social structure inspired by X and Stacklyst's own identity. The reference guides navigation and density; brand, logo and content belong to the project.

Practice focuses on one activity and one next action at a time: read, answer, check on the server, understand the result and continue. The direction contract is in the opening comment of `src/features/learning/LessonSession.tsx`. Preserve the original logo and the existing mascot in `assets/robot.png`; this surface reuses those assets.

**Key Characteristics:**

- Continuous background, discreet dividers and legible hierarchy.
- Blue for social actions; green for learning actions and feedback.
- One activity at a time, large options and a persistent next action.
- Accessible states and server confirmation for real results.

This record describes the native code in `apps/mobile`. Visual evaluation on a device is still pending a new capture; the sidecar examples are HTML representations of the components, not verified native captures.

Chat, post details and code blocks follow the requested dark X direction: black background, discreet grays and Stacklyst blue. The record of these changes relies on the code and on the interaction tests; the visual check on an emulator and on a device is still pending.

## Colors

The dark and light palettes in the frontmatter reproduce `src/theme.tsx`. The initial theme is dark; Settings offers dark, light and system, as a local preference. Components get their colors through `useTheme`.

### Primary

Action blue identifies main actions, answer selection and navigation indicators. The original logo drawing keeps its own color and adapts its contrast to the theme.

### Secondary

Learning green distinguishes the lesson's next action, progress and correct confirmation. The success and error surfaces group feedback without competing with the question. Likes use the `like` token; errors and warnings use their semantic tokens.

**The Server Confirmation Rule.** Grading, persisted progress and XP come from the server; a local selection or an animation does not prove completion.

### Neutral

Background, surface, raised surface, text, secondary text and dividers keep the same functions in both themes. `composer` sets the background of the typing bar; `incomingMessage` identifies received bubbles and `socialBorder` separates social surfaces. All three have their own values in each palette. Sent bubbles use `primary` with `onPrimary` text; `ownMessage` stays on the selection of lesson options and does not set the color of sent messages.

The `snippet-*` tokens reproduce the One Dark palette of the exercise editor. This code environment keeps its palette in both appearances of the app; text, gutter and selection come from the editor's tokens.

## Typography

Native system font, following the device's scale. The shared hierarchy is title, heading, body, secondary and caption. The activity title uses the `lesson-title` role; options use large text (17/25) and show selection through weight, border and icon. Code keeps a monospaced font and horizontal scrolling, without shrinking the font to fit.

The signature uses the S provided by the owner, larger than the text `tacklyst`, in Sora SemiBold 600 with -0.02em spacing. The font equals 0.76 of the symbol's height, with the name aligned lower according to the approved reference; the outlines keep that proportion without depending on the device's fonts. Symbol and text are #0083FE. The launcher, the adaptive and monochrome icons, the splash and the favicon of the app's web version derive from the same monogram, with appropriate transparent margins. The files can be generated again with `node scripts/build-native-brand-icons.mjs` without redrawing the S. Launcher and splash changes appear only in a new native binary; Expo Go does not prove their final appearance.

## Layout

Content takes the available width up to the centered limit (760 units). The shared screen uses padding and a content gap (20 units); the feed keeps edge-to-edge rows, with the avatar on the left and content on the right. The named spacing scale is in the frontmatter; CSS values represent React Native layout units.

Buttons and icon targets have a minimum area (48 units); inputs have a minimum height (52). Lesson options have a minimum height (60), padding (16) and a gap between options (12). The screen footer stays outside the scroll, inside the area that adjusts to the keyboard, and adds bottom space to the system insets. The main lesson button has a minimum height (56). Its position above the keyboard and the safe area still needs a native visual check.

Conversation and post details use a body with its own scroll and `CompactComposer` as a fixed sibling in the footer, inside the keyboard-adjusting area of `Screen`. The bar respects the bottom inset; its field grows between (48) and (120 units), with integrated actions. Threaded replies keep the avatars on the same axis, with no accumulated indentation; the vertical line and the recipient context indicate the thread. The report form opened from the menu adjusts to the keyboard and has its own scrollable content.

## Elevation & Depth

Depth comes from tonal surfaces, borders and hairline dividers; the shared components here do not depend on shadows. The drawer uses a dark overlay whose opacity reaches (0.55), with a short entrance (240 ms) and exit (180 ms). The progress bar interpolates its width over (220 ms). Both respect reduced motion by using zero duration.

## Shapes

Avatars are circular. Shared fields and panels use control corners; options, feedback and the main lesson button use panel corners. Shared buttons use rounder corners. The progress bar has a height (12) and a radius (6); options use a border (2) and also show selection through an icon and text weight.

Conversation bubbles adjust their width to the text up to (82%) and use rounded corners (24 units), with one smaller corner for grouped messages from the same sender. The social composer uses a capsule silhouette (28 units), a discreet border and a circular send button. Code blocks have control corners and keep the gutter and the content as separate columns.

## Components

### Navigation and brand

Five frequent destinations in the bottom bar: Home, Explore, Learn, Notifications and Messages. Tabler icons (26), active weight (2.5) and inactive weight (1.7), accessible labels and a minimum target (48). The avatar in the header opens the drawer with the profile and complementary features. On Home, the center of the header shows only the original `BrandMark`, with an accessible name. Creating a post uses a single blue FAB (56).

The theme is controlled in Settings. The drawer keeps Events and Jobs. Communities does not appear in the shortcuts; the communities route layout redirects to Explore without mounting the child queries.

### Buttons, inputs and choices

The shared button uses blue, `onPrimary` text and a press opacity (0.7). The secondary one has a transparent background and a border. Busy or disabled blocks the action and reduces opacity (0.5). Inputs have a discreet surface, a border and a blue selection color. `Choice` uses horizontal tabs, a blue underline and a heavier weight for the active option.

### Feed, notifications and messages

Likes are toggled with a heart, using the existing votes API. The filled heart and the count use `like` when active; the operation preserves server confirmation and recovery from failure. Bookmarks keep their existing interaction.

Notifications show an avatar when there is an actor and a type icon when there is none. Without a link, the row can use the validated actor's profile as its destination. The avatar opens the profile separately from the row's action; without an actor, the message does not invent a person. The unread state uses a discreet surface and a blue indicator.

Recipient search excludes the person's own account before calculating the empty list, including searches that return only the current user. Conversations use a chronological list and an active query every (5 s). A pending message preserves its content and `client_id` for the next attempt; the interface does not turn a retry into a second message.

### Direct conversation

Sent messages align to the right; received ones align to the left. Grouped dates and times sit in central separators, and only the last message sent gets a subtle state below it. The bubble has no edit or delete buttons and no full date. Tap, long press or the ellipsis open the menu: copy for every message, edit and delete only for the person's own. Deleting keeps an explicit confirmation.

The field has the placeholder “Mensagem” (Message), a paste action on the left and an icon to send on the right. Editing reuses the bar with a label and a cancel option; failures and pending messages offer recovery without erasing the text. The demo remains read-only.

### Publication thread

Each comment brings together a circular avatar on the left, a bold name, `@username` and time on the same line; the reply takes the body right below. Aligned avatars, discreet connectors and “Respondendo a” (Replying to) keep deep levels readable without narrowing the mobile content. Discreet actions offer replying to the comment, liking, saving and sharing. Votes use the API with an optimistic update and rollback on failure; the post's author can accept an answer from the menu, and the accepted answer shows an icon and a label.

The main post's menu brings together reporting and, for its author, editing and deleting. The reason for a report appears only after choosing that action. The bottom bar has the user's avatar, “Postar sua resposta” (Post your reply), a code editor on demand and a compact send button. Replies to comments send `parent_answer_id`; drafts for the post and for each recipient stay separate.

Saving comments is a local preference per account, persisted on this device and confirmed only after it is written. The labels and notices declare that scope. These comments are not bookmarks on the server or items in the global list of saved posts; read and write failures have visible recovery.

### Social code snippets

`CodeBlock` and `SnippetComposer` use the One Dark environment of the exercise editor, a monospaced font, line numbers on the left and horizontal scrolling of the code, keeping the gutter visible. Rendering uses a font of (13/22); editing uses (14/22). The numbers are not part of the copied content or of the accessible reading. The header shows the language and a compact copy action with confirmation or error.

The same renderer serves Markdown fences and indented blocks, HTML `<pre><code>` and the legacy `code_snippet` field. Content already present in the body does not reappear from the legacy metadata. Creating a post or a reply offers code insertion; editing a post makes every existing block in the body available, in order, preserves the text between them and lets the language or content be changed or the block removed. Persistence still goes through the existing APIs and drafts.

### Profile

The native profile follows the site's current composition: banner with rounded corners, centered square portrait, name, level, `@username`, join date, bio and public metadata. The banner's default background uses the same palette and the same calculation as the web; existing avatars and banners come from the account. The logos of the six languages are the same Devicon SVGs as the site's and are included in the app.

Statistics present the streak, XP, global level, accuracy, and answers submitted and accepted. Trails show the XP and level returned by the server; the bar indicates progress between the limits of the current level, using the same level function as the API. This per-language level is different from the global level shown on the profile, which follows the site's calculation. Posts, Replies, Likes, Statistics, Trails and Achievements have their own tabs and loading, empty and failure states. Followers and following open a list of people. The account menu preserves settings and other entries without dominating the profile's public content.

Editing the profile, following, sending a message and challenging remain connected to the real flows. The demo labels the data as illustrative, disables following and blocks writes and invitations. The composition was adapted from the site's current code. Without a set of native captures, the appearance on an emulator or device has no visual validation; code and interaction tests do not prove that parity.

### Activity sounds

Correct answers, errors, XP, level changes and completion use the same sound files available on the site, included in the APK for local playback. The sounds are short and sequential, at a moderate volume, and follow answers confirmed by the server. Running public cases, network failures and opening a screen do not announce rewards. Reviews preserve the feedback for right and wrong answers without repeating rewards.

The “Sons das atividades” (Activity sounds) preference is in Settings, starts enabled and is persisted on this device. Disabling the option, leaving the activity or putting the app in the background stops playback. Changing screens invalidates the sounds of pending answers from that visit; returning to the foreground does not resume interrupted sequences. The integration does not request recording or background playback. Audible playback on hardware has not been validated; event and packaging tests do not prove it.

### Lesson session

`LessonSession` and `LessonControls` organize real progress, the question, large options and a persistent footer. `LessonOption` uses a blue selection with a check mark; `LessonButton` uses green with `onSuccess`. Feedback combines text, an icon and a success or error surface, with an accessible announcement. The hint appears on demand.

Selection, fill-in, ordering, matching, blocks, terminal and code activities remain available according to the activity type. Testing public cases and submitting for grading remain separate actions. The completion screen uses the existing robot, confirmed progress and the XP returned by the server; it offers going back to the path and reviewing the lesson. Reviewing restarts the presentation session, preserving the progress persisted by the server.

### Exercise workspace and async states

The exercise keeps Statement, Code and Result. The footer's main action follows the stage: start the challenge, submit the solution, review the code or continue after acceptance. Testing public cases remains a secondary action in the code area.

Lists offer a skeleton, pull to refresh, pagination, a contextual empty state and a recoverable error. The demo is an explicit choice, has a permanent label of illustrative data, uses the same screens and refuses writes. A failure of the real API does not activate the demo automatically.

## Do's and Don'ts

### Do:

- **Do** use `useTheme` and the semantic tokens in both palettes.
- **Do** preserve the original logo, the existing robot and the accessible labels.
- **Do** keep a clear next action, legible feedback and grading on the server.
- **Do** respect the safe area, keyboard, font scale and reduced motion.
- **Do** check the native states on a device before marking the appearance as verified.
- **Do** keep the social bar compact, destructive actions in the menu and code numbered with horizontal scrolling.
- **Do** identify saved comments as local to the account and the device.

### Don't:

- **Don't** create fictional progress, XP, notification actors or confirmations.
- **Don't** swap vector icons for emojis or replace the existing assets.
- **Don't** shrink the font to fit code or hide the error state.
- **Don't** activate the demo automatically when the API fails.
- **Don't** reuse `ownMessage` as the color of sent bubbles or accumulate indentation in threaded replies.
- **Don't** present code or interaction tests as native visual proof.

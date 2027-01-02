# Stacklyst identity

The symbol is the Stacklyst robot winking (`> _`): only the face, with no square behind it. White helmet, visor in ink #07142E, headphones and outline in Electric Blue #0083FE, so it looks the same on black and on white. The blue block stays only on the icons the system crops (favicon and home screen). The full name sits beside it, **robot + Stacklyst**. It is the same drawing as the `Bot` mascot.

"Stacklyst" starts from **Onest ExtraBold, weight 800**, with softened corners and **-0.026em** spacing. The letters are outlines and do not depend on a loaded font. Every file (components, SVG, PNG, favicon and the certificate logo) comes out of `scripts/build-brand-logo.mjs`: to change the brand, edit the script and generate again. The license is in `public/brand/OFL-Onest.txt`.

The study icons (languages, streak flame, XP bolt and target) follow the robot: solid shapes, round corners and one darker tone, with no glow or outline. They come out of `scripts/build-game-icons.mjs` and are used by `TrailLanguageLogo` and `GameIcon`.

The name uses Electric Blue #0083FE in both appearances, with `currentColor` and `--brand-color`; the robot's colors do not change. The symbol alone serves the icons and the collapsed navigation. Coins and stamps use the one-color version (`brandGeometry.path`, `public/brand/stamp.svg`). In the interface, the robot opens its eyes for a moment every 7 s and goes back to winking; with reduced motion, it stays still, winking.

The app in `apps/mobile` still uses the previous signature, in Sora SemiBold (`public/brand/OFL-Sora.txt`).

The requested size is a ceiling, not a fixed dimension: `BrandLogo` limits the symbol's height to the screen width and to the context. Internal navigation: 18–24px; public page header: 30px; regular signatures: up to 22px on small screens and 32px on desktop; opening: 28–44px. The text scales in proportion to the symbol. The opening must not take up the full width of the screen.

The opening keeps the robot and the name in their final positions from the start. The robot appears awake, each letter is outlined and filled from bottom to top, left to right, and it winks when the name is complete. It ends in about 1.45 s, with no decorated background, bar or change of scale. With reduced motion, the brand appears complete right away.

## Landing page and public pages

The `/landing` page tells one idea per section, in fields of flat color that reach the edge: black, blue #0083FE, white and light blue #8FD3FF. Titles in Onest 800, one supporting sentence and nothing else. No gradients, glow, labels above the title or card trios.

The motion follows the scroll and comes back with it. Each section covers the previous one like a sheet (`Sheet`) and uncovers it on the way up; titles rise from behind a line (`ScrollTitle`), the badges roll like coins to the tray, and the opening blocks fall around the mascot at the end. With reduced motion, each scene appears still, at its result (`useStill`). The components live in `src/components/home/`.

The landing page mascot is `Bot`: white helmet, dark visor, headphones and eyes drawn as code (`^ ^`, `> _`, `> <`). It reacts to what the person does and appears once per scene. On a white background, `--bot-shell` and `--bot-shade` get darker so the helmet does not disappear. Trails and lessons keep the previous robot.

The header (`HomeNav`) is the same on every public page: logo, language, Log in and Sign up, all 44 px high and in the same typeface. The language is a globe and the code, with no flags. It leaves when scrolling down and comes back when scrolling up.

Log in, sign up and the email and password screens use `AuthShell`: form on black, robot on blue. The robot follows what is typed in the email, closes its eyes while the password is hidden, and a block falls for each completed field. About, Terms, Privacy and Guidelines use `Reading`.

Small text on blue #0083FE uses ink #07142E; white on that blue only at large sizes.

## ENADE

The ENADE hub follows the landing page inside the app. Each section opens with `EnadeStage`: one flat color (blue, light blue or ink), a short title that rises from behind a line (`RiseTitle`) and one robot, which follows the pointer and reacts to the buttons. On the mock exams page, blocks with the letters A to E fall beside it. The rest of the page stays plain: soft cards, no borders, no labels above titles.

Anything that can be picked is a key with a darker side that sinks when pressed: editions, options, exam setup. Right is green #22D48A, wrong is pink #FF8A97 and always comes with an icon, never with color alone. Inside the app, selected items use #0062C4 with white text.

Starting an exam covers the screen in blue (`EnadeOpening`) and uncovers it on the first question (`EnadeCurtain`). Questions enter from the side the person is moving to. While the exam runs, the robot only watches: it does not hint at the answer. It sleeps during a pause, and shows up again in the correction and in the result. With reduced motion, every scene appears still, at its result.

## Titles

The titles page opens with `EnadeStage` on blue. The robot holds a flat ink sign with the title shown on the profile, in its own color; the sign turns over when the title changes. The robot is glad when a title is saved and worried when saving fails.

Titles are grouped by what they ask for. Each card puts the original badge on a plate: ink for the ones the person has, neutral for the rest, always with an icon and text. One line states the goal (`getTitleGoal`) and "How to obtain" opens the complete rule. Keep the limits and dates in that rule, never only in the short line.

## Events and jobs

The stage, the sign, the search field, the filter keys and the notice are shared pieces in `src/components/stage/`: `PageStage`, `SignFact`, `SearchField`, `ChoiceKeys` and `PageToast`. Titles, events and jobs use them. The stage already has the robot, so loading, empty and error states below it are text only, and the robot changes its mood instead.

Events open on light blue, and the sign shows the day of the next event. Events are grouped as happening now, upcoming and ended. Each card starts with its day. A refresh that fails keeps the list on screen.

Jobs open on ink, and the sign shows how many are open. A card leads with the role and the salary. On the page of one job, the sign holds the salary, the stages form a numbered path and the application sits on light blue, because the company's answer is the reason to come back.

Event dialogs use one plain surface over a dark scrim and fill the screen on a phone. Deleting an event asks for confirmation in the footer of the dialog, with the focus on keeping it.

## Page layout on desktop

From 768 px, the navigation and the content form a single centered group with equal outer margins. The sidebar touches the main column and shares a single divider with it; the right column keeps the inner spacing of its panels. The width of the group is limited on large screens and when zoomed out, which keeps posts readable instead of spreading the columns across the viewport.

The classes `dd-platform-shell`, `dd-platform-sidebar`, `dd-platform-body` and `dd-platform-main` share their dimensions in `globals.css`. The navigation keeps 76, 250 and 265 px at its existing breakpoints. Standard content is up to 720 px wide before the right column appears; from 1280 px, content and right column share 1100 px. Conversations, settings, avatar and the duel arena use the `dd-platform-shell--workspace` variant to preserve usable space between panels at intermediate widths. The rules of this group do not change the layout below 768 px.

## Shared controls for signed-in pages

Bookmarks is the first complete example. Keep Inter, the `dd-*` theme tokens and a flat background. `PlatformPageShell` owns the columns and page inset. `PlatformPageHeader` pairs a weight 800 title at -0.03em with an optional count and aligned actions. Use at most one supporting sentence. Allow actions to wrap and release the sticky header on short screens.

- Use one `PlatformButton` per primary task. Its fill is `--color-dd-text` and its label uses `--color-dd-bg`. Choose `neutral` for supporting actions and `danger` only for deletion. Navigation keeps a real link with `platformButtonClass()`.
- Use `Pills` for two to four choices. Filters remain pressed buttons. Pass `tabs` when showing one panel at a time. Use `UnderlineTabs` for a longer strip. Both tab lists have one tab stop, automatic selection with Left, Right, Home and End, and a sliding indicator. Set each option's `panelId` and label its panel with the corresponding `{panelId}-tab`.
- `EmptyState` pairs one expressive Bot with a heading, a sentence and an optional action. Use `ErrorState` with a localized explanation and a retry callback. Keep the mascot out of lists and use the plain brand for short waits.
- `PlatformDialog` presents one surface over a dark scrim. Use `data-dialog-initial-focus` for the first focus target. Tab stays inside, Escape dismisses an idle dialog and focus returns to the trigger. Pass `returnFocusRef` for a trigger behind a menu and `longForm` for a full-screen mobile form. `BotSheet` keeps its question layout on this foundation.
- `LevelBadge` uses neutral colors and 13px figures at every level. The person's name takes precedence. Use at least 15px for reading, 13px for secondary information and 44px touch targets.

Press feedback scales to 0.97 over 140ms. Selection moves in 200ms and dialog panels settle in 240ms. Use interruptible transform and opacity transitions with a strong ease-out. Skip spatial motion with reduced motion. Keep list entries visible immediately, moving remaining items together when a gap closes.

## Social surfaces

Keep the Feed and Ranking links, feed selection, contextual sorting and customization on one line. Use Pills for up to four feeds and UnderlineTabs for longer lists. Scroll the selected tab into view inside its strip. On narrow screens, the study shortcut uses a compact neutral surface and a thin XP ring around an outline book. The ring uses the same XP and next level threshold as MyStudies. Keep the author's name and the post at 16px. Let long names wrap. Use the same MarkdownRenderer and CodeBlockFrame for posts, replies and their ancestors. Standalone snippets use createSnippetMarkdown. Show line numbers starting at six lines.

Give the writer most of the dialog. Keep images, GIFs and code in the toolbar and put secondary tools under More. Keep the audience visible on new posts. The full-screen mobile layout uses an opaque surface. Escape closes the active panel first. A draft decision gets its own focus. Use a 180ms popover and a 240ms dialog with a strong ease-out. Like, save and repost give immediate press feedback. Animate the icon on a state change only, cancel it on reversal and respect reduced motion.

Use text and a check or cross for quiz feedback. Poll results pair the selected choice with a check, a percentage and a fill that grows from the left. Keep duel progress in the language color. Use RecoveryScreen for a short heading, one sentence and two ways forward. Give the connection banner a polite live region. Level celebrations use the happy robot, a short lift and a localized title. Keep the controls beneath the announcement usable.

## People and conversations

- Give the profile name and biography room to wrap. Keep actions close to the avatar and group following and follower counts. Preserve the person's cover, frame, colors, music, flags and titles. Use text labels in the scrolling tab strip, including the media selector. Show total XP first in Statistics and use the original badge art as the focal point of each credential.
- Keep the conversation list and history readable at 15px or larger with 13px timestamps. Use one action to start an empty inbox. Keep the settings control neutral and honor private chat colors. When a message arrives, move just that bubble up 8px from its side over 200ms. Open history, older pages and existing reactions in place.
- Pair each notification with a small type icon. Add an explicit unread label and a dot alongside the timestamp. Use `UnderlineTabs` with `filters` for navigation with pressed buttons. Let the remaining rows close a deletion gap in 220ms. Put bulk deletion behind a quiet icon and a confirmation with initial focus on Cancel.
- Lead Explore with a search field. Rank the first four hashtags by their position in the response, then show the rest as compact topics. Keep counts localized. Use `Pills` to switch between posts and people. Use the feed post layout and let names and handles wrap next to the follow action.
- Use `StateMessage` for a localized empty state that needs its own copy. Reserve one mascot for the whole scene. Skip spatial transitions when reduced motion is active.

## Mundinho: sprite and scale refinement

The RPG uses animated PNG atlases exported by LibreSprite, with independent layers for appearance. Map sprites share a scale: player and guide at 40 px, creatures at 28 px. Encounter names stay hidden until hover, which reduces noise. The HUD uses dark 40 px controls; on touch, a proportional analog stick replaces the arrow pad. The arena places the opponent at the top right and the player at the bottom left, with narration and skills below the scene. Health and rewards stay authoritative on the server. Reduced motion turns off animations and transitions. Fonts and main navigation follow the existing identity.

The dialogues, the portrait editor and the combat selection indicators use white details on black. Gold stays on the reward elements. The battle background follows the handheld RPG reference provided: a light field with discreet horizontal bands and two oval bases, drawn in layers and exported by LibreSprite to `battle-background.png`. Stacklyst's own characters remain on the bases; HUD and console preserve the real battle data.

The code board marks a short path with one stone and a long path with two. The count gives the stretch between the start and the goals; each command still walks exactly one tile. The creature's level sets the progression: sequence at level 1, `if`/`else` with a sensor at level 2, and conditionals plus repetition at level 3. The instructions and the draft respect the language; HTML/CSS state that they use JavaScript. Validation happens on the server and requires control flow that actually runs, without counting comments or strings as structures.

Each move has a base chance of 50% for a direct attack and 50% for an exercise. The chance appears next to the skills; once an exercise is assigned, reopening the screen or repeating the request keeps the same challenge. Direct attacks use the same effects and counterattacks, but do not count as learning answers. Compilation failures or an unavailable executor appear in the console without spending the turn.

Equipment drops from wins and stays in the inventory. One luck amulet, one protection and one life relic can be equipped at a time; swapping is locked during combat. Luck raises the chances of a direct attack and of a drop, protection reduces the counterattack, and the relic raises maximum health. The inventory uses rows with sprite, name, rarity, bonus and an explicit action, keeping the product's dark identity. The nine original 32 px sprites are exported by LibreSprite; the battle result shows the item received before returning to the world. Repeated equipment becomes five coins.

Clothes and faces use thin selective outlines and local shadow colors. The small character is drawn in 32 × 32 px cells, with a rounded head, short neck, compact torso and visible hands. The appearance is composed in layers: nine skins, twelve outfits, nine hairstyles, five eye colors, six accessory options and two silhouettes. The indexes of old choices remain compatible. Map hair has its own crowns, fringes, strands and highlights in each direction, bringing the silhouette closer to the portrait and reserving the eye area; the base face has no fixed hair. Voluminous curls, double buns and layered waves take the new indexes 6–8. The shared catalog is in `src/lib/mundinho/hairstyles.json`; the six earlier hair portraits keep their art.

The portraits are original 96 × 112 px busts, inspired by the anime reference: curved jaw, smaller eyes with highlights, discreet nose/mouth, hair in organic strands and a short neck. The editor shows the bust 192 px wide on desktop, 144 px up to a 600 px viewport and 96 px up to 380 px. Beside it, a rotating preview uses the same small character as the map; on phones, rotation and silhouette selection take the width of the panel. Both scales share the appearance choices, without enlarging the walking sprite to form the portrait.

Attacks, impacts and healing use pixel art sequences in transparent PNG atlases: six 64 px frames per sequence, with nine families and three stages. Preparation lasts 350 ms; impact and healing last 450 ms. The hero performs eight discrete poses of body, clothes, arm and sword in 350 ms. During the attack, hand and sword are composed again on the last layer (`hero-weapon-attack.png`), keeping the blow visible over long or voluminous hair. Creatures use frames 0–3 at rest and 4–7 when attacking. Reduced motion keeps a static frame of the effects. The creature and scenery art follows the current version preserved by the project; regenerating the hero must not replace it with old exports.

The geometric sources are in `scripts/lib/mundinho-portrait-art.mjs`, `scripts/lib/mundinho-world-body-art.mjs` and `scripts/lib/mundinho-world-hero-art.mjs`; the effects are drawn in `scripts/build-mundinho-combat-effects.mjs`. The editable `.ase` sources are in `artifacts/mundinho/libresprite/portraits/`, `refined/` and `combat-effects/`, with production PNGs exported by LibreSprite. The regeneration routing and the origin of each family are in `scripts/mundinho-sprites/README.md` and `artifacts/mundinho/sprite-build-manifest.json`.

## Duels and code evaluation

The arena keeps the product's centered shell, black/white and operational blue. The right edge of the editor has a continuous divider for its full height. The titles of the listing and of the challenge are text; swords stay on actions and in the quick queue. The editor fills its panel with no rounded inner corners, with legible syntax, focus and an accessible name on the real editing field. On phones, Problem/Code preserve the task order and the console is reachable in the same panel.

The result states the criterion that decided the duel. Correctness comes before estimated Big-O complexity and useful lines. Different code that ties ends automatically; only identical normalized syntax from two accepted solutions goes to the human queue, with no automatic accusation of copying. Ties use a neutral state, wins use success and the human queue has an explicit notice. The description presents the rules and their limits. Judge errors appear immediately, clear the previous result and preserve the draft. The full policy and its examples are in `docs/quality/duel-judging-policy.md`.

## Verifiable badges and certificates

The credential collection preserves Inter/Sora, black and white, Electric Blue #0083FE and the shared shell. Badges use the original vector logos of Python, JavaScript, TypeScript, Rust, Go and Java, from Devicon, on a flat piece with a visible side, in the language's color. The shape tells the type: circle for the first step, hexagon for a section, rounded square for practice, a seal with ribbon tips for a course and a star for a trail. There is no text, no laurels and no invented levels. Without a language, the piece uses the Stacklyst robot. Verified achievements use the language's colors; pending requirements use a dimmed drawing and a padlock. The padlock stays outside the logo, next to an explicit text state. The same art is shared by the web and by the PDF seal.

The list is operational: title, description, state, requirements that expand under “Como conquistar” (How to earn it), progress and the matching action. Search and filters help find achievements. The Certificates tab of the person's own profile holds the full collection; when visiting another profile, it shows only that holder's verified credentials. It is reached from the profile tabs, after Statistics. On small screens, filters, data and actions rearrange without hiding criteria.

The public certificate presents the holder, achievement, required activities, date and estimated workload of the content. The previous PDF layout was preserved: white, horizontal, centered composition, small badge in the top right corner, and brand, visual signature provided by the owner and QR code in their previous positions. The update changes the badge art. The ID and the SHA-256 hash identify the record and let anyone check its integrity; the visual signature identifies the issuer and is not a cryptographic signature. A revoked state or an integrity failure must be explicit, with no option to download it as a valid certificate.

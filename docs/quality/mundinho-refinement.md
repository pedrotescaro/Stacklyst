# Mundinho refinement

## Front and back hair

The down/up views of the six hairstyles were finished, matching the side views refined by the owner. A bob with a rounded outline, textured curls, a tapered short cut, anime tips, long hair with locks and a side ponytail with a curve and a clip. The eyes are still reserved to avoid uneven overlap. The side views were compared pixel by pixel with the earlier atlas: 36 variants × two directions × eight frames stayed identical. The sprite test also checks six distinct rear silhouettes. The `.ase` source and the PNG were re-exported by LibreSprite; preview in `artifacts/mundinho/hair-directions/four-directions.png`.

## Compact challenges and pixel art objects

The battle window uses the same available width and height as Mundinho, with shared viewport rules and without the earlier 820 px limit. The arena and characters recover a larger scale; the challenge area scrolls inside the window when necessary. The editor keeps six initial lines and can be resized. The board uses squares of 76 px, or 64 px in a narrow container, with its own horizontal scroll that follows the character.

The objects use fifteen original 24 × 24 px sprites: path, crystal, flower, lantern, lever, rock, chest, flower bed, critter, machine, cage, fruit, seedling, altar and completion. They are exported by LibreSprite from `scripts/build-mundinho-challenge-sprites.mjs`, with an editable source and a manifest in `artifacts/mundinho/libresprite/challenges/`. The mobile HTML embeds the atlas `challenge-objects.png`.

Local validation: 18 CodeBattle/AdventureHub tests, TypeScript and ESLint passed. Fixture with real components in Chrome at widths 1440/820/390/320 px, without horizontal page overflow or JavaScript errors; the test run and the replay were checked. Captures in `artifacts/mundinho/challenge-responsive/`. Synthetic data, without an authenticated session or physical device.

The revision preserves the earlier commits, the original creature atlas and the reward rules. Duelos (Duels) returns to the main navigation, right after Trilhas (Trails); it leaves the Mais (More) menu. The item in the mobile bottom navigation remains available.

## Clothes, faces and bangs: October 30, 2026

Correction after the visual review: the hair in the side profiles (left and right) was refined and finished individually, exported by LibreSprite. The scalp coverage continuously fills the sides of the head; long hair gained fluid locks falling down the back along the torso, with a front lock framing the shoulder; the side ponytail has a dynamic arc with a golden clip; the bob gains a rounded outline at the jaw; short and layered cuts received dedicated locks, sideburns and top locks. The front bangs preserve full visibility of the eyes and lashes, without overlap in all views (front, right and left). Enlarged previews: `artifacts/mundinho/avatar-corrections/four-directions.png` and `side-profiles.png`. The front hair reserves the full area of both eyes and lashes, eliminating the uneven overlap of the long locks. The front/back sleeves now connect shoulder, upper arm and wrist during the walk. The PNG check verifies all eye pixels against the 36 hair styles/colors and the sleeves of the 12 outfits in the eight frames; the two visible parts of each hand stay uncovered in the walk. The hand transparency check allows the extended position of the weapon arm during the attack. PNGs and `.ase` sources were re-exported by LibreSprite and the mobile HTML was updated.

The wardrobe goes from six to twelve pieces: adventure jacket, hoodie, tech jacket, forest coat, sweater, golden outfit, bomber, denim, cardigan, overcoat, sailor uniform and tunic. Each piece has its own details in the walk/attack sprite and in the portrait. The old indexes and the acquisition rules of the store pieces were preserved; the validation accepts the new options by the size of the shared catalog.

The six bangs were redrawn individually. The small body no longer contains hair or fixed eyebrows under the chosen layer. The faces have smaller noses and mouths, eyes with shine and selective colored outlines. The female/male option now also chooses the character's features on the map, in addition to the portrait. The original anatomy below the head, the nine skin palettes, the exposed hands and the hair colors are still compatible.

Editable `.ase` sources and PNGs were exported by LibreSprite 1.3. The portrait generator uses `scripts/lib/mundinho-portrait-art.mjs`; the character generator accepts `--characters-only` to keep scenery and creatures. Regeneration:

```sh
node scripts/refine-mundinho-sprites.mjs --characters-only
node scripts/build-mundinho-portraits.mjs
npm run test:mundinho-sprites
npm run mobile:build-mundinho
```

The sprite test checks atlas dimensions, six distinct bangs, features of both genders and the composition of 18 bodies × 12 outfits × 4 directions × 8 frames. The interface checks cover choosing and saving the last outfit, index validation and atlas addressing. Catalogs and captures of the editor at 1440 and 390 px are in `artifacts/mundinho/avatar-refinement/`; the comparison of the portraits is in `artifacts/mundinho/portrait-refinement/`. The previews are local with synthetic data and do not represent an authenticated test or a physical device.

Validation: 37 related tests passed, as did the sprite check, web/mobile TypeScript, ESLint and the production build with the executor's smoke test. The real React/Chrome fixture showed 24 combinations (twelve outfits × two genders) and the editor on desktop/phone, without horizontal overflow or JavaScript errors. The offline mobile bundle was regenerated with the same PNGs.

## Dialogues and portraits: October 30, 2026

The conversation with Ada uses a black bar at the bottom, with a name, its own portrait and three topics: combat, appearance and exploration. Each choice shows the player's line and portrait before Ada's answer. WASD/arrows select answers, Enter/Space confirm and Escape closes. Movement pauses during the dialogue; closing returns focus to the map. On the phone, the answers are touch buttons of at least 44 px.

The original 96 × 112 px portraits are drawings independent from the small avatar, exported by LibreSprite. The 58 layers cover two silhouettes, nine skins, five eyes, six outfits, six hairstyles (front and back) and six accessories, including a hat. Hair coloring follows the existing palette. Editable sources and catalog: `artifacts/mundinho/libresprite/portraits/`; regeneration: `node scripts/build-mundinho-portraits.mjs`. Ada has a fixed appearance, independent from the player.

The editor shows the updated portrait and lets people select Masculino/Feminino (Male/Female). The optional `gender` field is validated and saved in the avatar JSON, preserving old avatars without a migration. The choice defines the portrait's silhouette; the original walking body stays preserved. All existing pieces are still compatible with both silhouettes and keep their acquisition rules.

Verification: 25 tests in the four files for dialogue, world, AdventureHub and repository; four hair color tests also passed. The production build and mobile types passed. Chromium checked 1280/390/320 px, three options, alternating lines, keyboard/touch, focus restoration, saving the silhouette and the assets embedded in the offline mobile HTML. Captures and report in `artifacts/mundinho/dialogue/`. They are synthetic fixtures, without claiming an authenticated test or a physical device. The independent review was unavailable because of a usage limit; a local visual review replaced that step.

## Pixel art interface and command selection: October 30, 2026

The level indicators on the map and the life panels in battle use frames with stepped corners, segmented filling and light/shadow tones. `PixelMeter` keeps the numeric value and the progress semantics accessible. High life uses green; up to 50 HP uses amber, and up to 25 HP uses red. The level lock is still explicit in text, separate from the creature's life. The rules and the values received from the server stay the same.

Exploration and battle texts use Pixelify Sans, including the accents in Portuguese. The original font and its SIL OFL license are in `public/assets/mundinho/pixelify-sans.ttf` and `LICENSE-Pixelify-Sans.txt`. Origin: [official repository on Google Fonts](https://github.com/google/fonts/tree/main/ofl/pixelifysans). The mobile bundle embeds the font in a data URL and includes the license, without depending on an external service. Code content is still monospaced.

In the action selector, WASD and the four arrows move the cursor between Aplicar conceito (Apply concept), Depurar (Debug) and Refatorar (Refactor), wrapping around at the ends; Home/End choose the first/last option. Enter or Space confirm. Just moving the cursor does not send an action. Focus returns to the selected command when the question ends. The game does not intercept shortcuts in the other controls, questions or editors. Actions are disabled while being sent.

On the phone, the commands appear in rows with large touch targets and full descriptions; tapping runs them directly. The keyboard hint is hidden on touch devices. The exit button is now called **Fugir** (Flee), preserving the server validation, the animation and the return to the earlier position in the clearing.

Local validation: 20 tests passed, including circular navigation, single confirmation, touch/click, focus after the question, accessible values and fleeing. Mobile types and the web build passed. A synthetic preview in Chromium checked desktop, 390 px, 320 px and the offline mobile HTML: font loaded, no overflow/JS errors, navigation without premature sending and return to the map. Captures and report in `artifacts/mundinho/rpg-ui/`. It does not represent an authenticated session or a test on a physical device.

## House, trees, lake and flowers: October 30, 2026

The four groups were redone as original pixel art, saved in native layered documents and exported by LibreSprite 1.3. The sources are in `artifacts/mundinho/libresprite/environment/`, with a manifest and metadata of the PNGs. Enlarged board: `artifacts/mundinho/environment-review.png`.

- `trees.ase` / `trees.png`: three asymmetric canopies, branches, trunk with grain, roots and leaves with light/shadow. Each variant takes up 176 × 160 pixels, with the feet in the same position as in the earlier atlas.
- `cabin.ase` / `cabin.png`: a 176 × 160 pixel house with individual tiles, chimney, roof window, side facade, beams, stone foundation, door, windows and flower boxes.
- `pond.ase` / `pond.png`: a 208 × 200 pixel lake, with an irregular edge, shallow water, rocks, reeds, reflections and water lilies.
- `flowers.ase` / `flowers.png`: six variations in 32 × 32 cells, distributed on the grass in small groups, avoiding paths and obstacles.

The house and trees are still independent objects in `forest-scenery.png`, ordered by the position of the feet. `geometry.json` stays the same: trunks and walls block the way; canopies and roof let the character pass behind. The house keeps depth 204 and the same origin. Lake and flowers are composed into the terrain, and the battle illustration receives the same updated art.

Full regeneration of the scenery:

```sh
node scripts/build-mundinho-props.mjs
node scripts/build-mundinho-environment.mjs
node scripts/refine-mundinho-sprites.mjs --scenery-only
node apps/mobile/scripts/build-mundinho.mjs
```

Validation: seven exploration tests, ESLint, mobile types and the web build with a production smoke test passed. A synthetic preview in Chromium checked desktop, phone and landscape without overflow or JS errors. A pixel comparison with the avatar visible/hidden confirmed the occlusion behind the tree/house and the character's presence in front. These are local checks; they do not include an authenticated session or a physical device.

## Chest, signpost and vegetation: October 30, 2026

The map now uses transparent PNG sprites exported by LibreSprite 1.3. The chest has a rounded lid, grained boards, a side in perspective, straps and a metal lock. The signpost has a post, carved wood, nails and moss; the drawing of a book indicates the tips. Both have a 48 × 48 pixel canvas. The old SVG chest and the signpost's conversation icon are no longer used in the scenery.

The six bushes use three vegetation variations in 72 × 48 pixel cells. The atlases `habitats-back.png` and `habitats-front.png` separate the back part from the foliage that covers the creatures' feet. The two parts follow the depth on the map and remain visible when the creature withdraws. The terrain no longer contains the old vegetation blocks. The composed battle image also receives the new bushes.

Editable sources in `artifacts/mundinho/libresprite/props/`: `chest.ase` (shadow, wood, hardware), `signpost.ase` (shadow, wood, carvings/moss) and `habitats.ase` (back/front, three frames of variations). They are native documents opened and saved by LibreSprite, which also exports the PNGs and the JSON metadata. The manifest records dimensions, layers and files used. Enlarged board: `artifacts/mundinho/props-review.png`.

To regenerate, in this order:

```sh
node scripts/build-mundinho-props.mjs
node scripts/refine-mundinho-sprites.mjs --scenery-only
node apps/mobile/scripts/build-mundinho.mjs
```

The first command accepts `LIBRESPRITE_BIN` to point to another executable. The `--scenery-only` option of the second command keeps the character and creature atlases. The four new PNGs are embedded in the offline bundle shared by the mobile WebView.

Validation of this replacement: seven exploration tests passed, as did web/mobile types, ESLint and the production build with the executor's smoke test. The anatomy check confirmed the original bodies. An isolated preview with synthetic data in Chromium (1280 × 900, 390 × 844 and 980 × 640) checked loading of the PNGs, depth of the two layers, the chest interaction and no overflow/JS errors. The generated bundle contains the four PNGs in data URLs. The check does not include an authenticated session or a physical device.

## Sprites and LibreSprite

Run `node scripts/refine-mundinho-sprites.mjs` at the root. The script creates real animated `.ase` documents in `artifacts/mundinho/libresprite/refined/` and calls the LibreSprite installed in `C:/Program Files/LibreSprite/libresprite.exe` to export the PNGs and metadata. They are not PNG files merely renamed to ASE.

- `hero-body`, `hero-eyes`, `hero-outfit`, `hero-hair`, `hero-accessory`: eight frames per direction, in down/right/up/left order, with variants grouped vertically. Layers synchronized by CSS, with idle and walk.
- `hero-body-attack` and `hero-outfit-attack`: attack frames, including the extension of the arm and the blade.
- `creatures-animated`: derives from the pixels of the **atlas supplied by the user**, preserved in `public/assets/mundinho/creatures-atlas.png`. The component now consumes the exported PNG frames; the old SVG was removed.
- `forest-v2`: a new 1024 × 768 map; connected clearings, lake, cabin and six habitats. The same generator emits `geometry.json` to keep obstacles and scenery aligned.

The avatar has six cuts and six accessories, keeping nine skin tones and six hair colors. Side profiles have a narrow face, one eye and a side nose; left and right have their own rows in the atlas. The clothes cover the torso and remove the band of skin shadow under the head. The guide uses 40 × 40, the same as the player; creatures use 28 × 28 on the map.

## Interaction and combat

Analog control through Pointer Events, with a dead zone, proportional movement, pointer capture and interruption on cancellation/loss of focus. The keyboard is still available. The creatures stay in their habitats, emerge from the bushes and withdraw in cycles; withdrawn creatures do not start encounters. There is direct access to the battles through the conventional interface.

After a response validated by the server, the combat presents attack, impact/damage and counterattack in sequence, in addition to victory and defeat. The animation does not determine damage, coins or XP. It respects reduced motion. There was no change to the economy or the learning rules.

## Validation and limits

- Seven tests of rules and exploration: they include connectivity of all encounters and objects, blocking of the lake/cabin and a valid spawn.
- An isolated preview with synthetic data in Chromium: 1280 × 900 desktop and 390 × 844 phone, without horizontal overflow or JavaScript errors. The captures in `.impeccable/review/` do not represent an authenticated session or a test on a physical device.
- The mobile bundle uses the same PNG assets, embedded locally, without access to credentials inside the WebView. Regenerate it with `node apps/mobile/scripts/build-mundinho.mjs`.
- The APK and validation on a physical device are not part of this check. Capture files and the synthetic preview are not product routes.

Local visual review: the excessively tall dialogue and the avatar's proportion were fixed; the camera, HUD, common scale of guide/player and mobile arena were checked. The documentation describes the assets consumed by the runtime, not only reference exports.

Final validation of this revision: `npm run build` passed, including the executor's production smoke test; web/mobile TypeScript passed; ESLint found no errors (the `<img>` warning shared by the WebView remains); seven tests passed. A pointer simulation confirmed a displacement of approximately 40 units on the analog control at both viewport sizes. The visual tests use synthetic data and do not prove the authenticated flow in production.

## Anatomy correction after the user's review

The elongated body of the first revision was discarded. `hero-body` now copies the original PNGs of `skins/` directly into the base front frame, including palette, outline, head, torso and legs. Side profiles are derived from the same pixel rows, without elongating the body. The clothes take up only the original torso (rows 16–22), with legs in rows 23–25. The body preview shows the skin without clothes or hair again.

`node scripts/check-mundinho-body.mjs` compares the nine original bodies with the base frames of idle and attack, pixel by pixel, and checks the mirroring of the sides. Enlarged review: `artifacts/mundinho/restored-body-review.png`. The desktop/mobile captures were updated with the corrected body; they are still a preview with synthetic data. Profile adjustment according to a later reference from the user: the head keeps the original width, without a protruding nose; only one eye, a central arm with the skin's hand visible through the clothes, a narrow torso and the shirt opening at the front edge. Directions of the board: front, left, back, right.

Correction of the composition flaws pointed out in the next review: sleeves no longer cover the front/back hands; arms of the skin layer follow the displacement of the walk; torso and hip of the profiles stay filled during all frames. The hair fills the corners and the crown of the head, without loose fragments. `check-mundinho-body.mjs` now checks the transparency of the clothes and the presence of the hands in nine skins × six outfits × four directions × eight frames, in addition to the horizontal continuity of the side torso. The check detected and eliminated an opening at the hip during the third frame of the walk.

Release on main: the correction is shared by all instances of `PixelAvatar`, including guide, editor, store and arena. The generated mobile bundle is now versioned so that a clean installation receives the same sprites; regenerate it with `npm run mobile:build-mundinho`. The anatomy validation is also available in `npm run test:mundinho-sprites` and included in the CI. The production build with the executor's smoke test and mobile types passed; 17 Mundinho and navigation tests passed. The general run revealed two failures in `src/services/__tests__/post-personalization.test.ts` (expectations of the feed filters, in files not changed by this revision); the full suite was not completed. No remote CI or validated deployment is claimed.

## Encounter flow and retreat

The preparation keeps only the choice of language. Creatures are found in the clearing; the list of levels cannot be selected. On the map, each encounter shows its level and a life bar, with a lock indication when the level is above the player's. The server validates the level from the persisted XP, keeping the traditional lessons free of that lock.

Retreating confirms the exit on the server, animates the character running out of the arena and returns directly to Meu Mundinho at the earlier position. A network failure keeps the arena and allows another attempt; repeating a request already completed is idempotent and grants no rewards. The battle's back arrow follows the same flow. Victory/defeat present only the result, without repeating the preparation panel. Reduced motion skips the animation.

Validation: 14 interface/rules/repository tests, including the preserved position, a duplicate retreat, a network error and the level lock; mobile types and bundle updated. A synthetic preview of 1280×900 desktop and 390×844 phone confirmed the animation, the return, a single language selector and no overflow/JS errors. Local captures in `.impeccable/review/*-retreat-*.png` and `*-battle-preparation.png`. The production build of this correction passed, including the code executor's smoke test. The visual validation uses synthetic data; it does not represent an authenticated test in production or a physical device.

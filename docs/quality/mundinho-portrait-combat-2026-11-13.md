# Mundinho: portraits, body and combat (November 13, 2026)

Record of the implementation and of the local checks on the base synchronized at `a58a244`. The production deployment was not validated.

## Appearance and interface

The 96 × 112 px bust was redrawn according to the anime reference: curved face, smaller eyes with shine, organic hair and a short neck. The editor uses widths of 192 px on desktop, 144 px up to a 600 px viewport and 96 px up to 380 px. The rotating preview still uses the small character component; the rotation and silhouette controls take the full width on the phone.

The 32 × 32 px body has a rounded head and a compact torso. The composition keeps nine skins, twelve outfits, six hairstyles, five eye colors, six accessory options and two silhouettes, with the existing indexes. Body and clothes have eight attack poses, including arm and sword. The current atlases of creatures, `forest-ground`, `forest-scenery` and habitats were preserved the same as the remote base; they are not part of this task's diff.

The later correction of the sleeves removed the skin shoulders that went past the outline of the clothes, especially in the female sailor uniform. The base of the portrait keeps face and neck; each outfit provides its own shoulders. The PNG contract checks the 216 combinations of skin, clothes and silhouette to prevent skin outside the sleeves, preserving the connection of the neck. The comparison is in `artifacts/mundinho/portrait-refinement/shoulders-before-after.png` (before on the left, after on the right); the atlases and the mobile bundle were regenerated.

## Sources and regeneration

| Family                                  | Drawing and generator                                                                                                                         | Editable source and output                                                                                       |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Portraits                               | `scripts/lib/mundinho-portrait-art.mjs`; accessories in `scripts/build-mundinho-portraits.mjs`                                                | `artifacts/mundinho/libresprite/portraits/portrait-*.ase`; `public/assets/mundinho/portrait-*.png`               |
| Body, clothes, eyes and hair on the map | `scripts/lib/mundinho-world-body-art.mjs`, `scripts/lib/mundinho-world-hero-art.mjs`; `scripts/refine-mundinho-sprites.mjs --characters-only` | `artifacts/mundinho/libresprite/refined/hero-*.ase`; corresponding layers in `public/assets/mundinho/hero-*.png` |
| Combat effects                          | Original art in `scripts/build-mundinho-combat-effects.mjs`, with the sword arc informed by the six-pose reference supplied by the owner      | `artifacts/mundinho/libresprite/combat-effects/combat-effects.ase`; `public/assets/mundinho/combat-effects.png`  |

The effects atlas has six frames of 64 × 64 px in each of 27 rows: nine families × preparation, impact and healing. The contract is in `src/lib/mundinho/combat-effects.json`: 350 ms for the preparation, 450 ms for the impact/healing and a static frame with reduced motion. `BattleEffects.tsx` selects the sequence; `battle-effects.css` changes the frames discretely. The hero uses eight frames in 350 ms; the creatures keep resting in frames 0–3 and attack in frames 4–7.

The central builder `scripts/mundinho-sprites/build.mjs` forwards hero and portraits to their own generators; scenery, creatures and hero accessories keep the current pipeline in `artifacts/mundinho/libresprite-v2/`. It exports through LibreSprite with a temporary `APPDATA` profile and records the origin in `artifacts/mundinho/sprite-build-manifest.json`. Instructions: `scripts/mundinho-sprites/README.md`.

```powershell
node scripts/mundinho-sprites/build.mjs --dry-run
node scripts/refine-mundinho-sprites.mjs --characters-only
node scripts/build-mundinho-portraits.mjs
node scripts/build-mundinho-combat-effects.mjs
npm run test:mundinho-sprites
npm run mobile:build-mundinho
```

## Loading failure

The investigation reproduced Prisma `P2028` after approximately 20.6 s. `src/lib/mundinho/repository.ts` now reads the learning counts before locking the player and keeps the check/credit under the lock. The transaction uses a `maxWait` of 10 s and a timeout of 30 s within the route's 60 s budget. `src/app/api/mundinho/route.ts` translates `P2028` and transient connection failures into a 503 response `MUNDINHO_UNAVAILABLE`, with a message in Portuguese or English. That response communicates unavailability; it does not guarantee that the database will answer in time.

Three reads with a real player finished in approximately 22.6/5.3/5.0 s during the investigation; all transactions of that check were rolled back. There was no schema migration or persisted change to the player's data.

## Verification and limits

- The local run related to Mundinho ended with 205 tests passed and one skipped; the sprite contract passed.
- The TypeScript check of the affected routes/components passed with a temporary configuration. The global `npm run typecheck` still has errors in ignored temporary Enade files and old generated development types; that result is not equivalent to global approval of the project.
- ESLint found no errors in the changed scope and kept an existing image warning. The mobile bundle of approximately 2 MiB was regenerated; it was not validated on a device.
- Captures: `artifacts/mundinho/portrait-reference/editor-desktop.jpg`, `editor-mobile.jpg`, `battle-desktop.jpg` and `world-desktop.jpg`. They are real components mounted in a fixture with synthetic player data. The valid mobile capture is the viewport one; the full-page capture was cut off on the right. The integrated browser redirected the authenticated page to the login; the captures do not prove a complete authenticated flow.
- The DOM inspection confirmed the 350 ms `hero-swing` and the PNG sequence. Support for reduced motion was checked in the code, without emulating that preference in the browser.
- The independent review approved the result in the components/fixture scope, with the three earlier findings resolved and no new material finding in the body/combat. This does not prove a full web build, an authenticated flow, a physical device or production.

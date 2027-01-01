# Code: tools

[Index](README.md) · [Manual](../README.md)

## scripts/audit-check.mjs

Source: [scripts/audit-check.mjs](../../../scripts/audit-check.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:child_process`, `node:fs`, `node:path`, `node:url`.

## scripts/audit-learning-db.cjs

Source: [scripts/audit-learning-db.cjs](../../../scripts/audit-learning-db.cjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/build-brand-assets.mjs

Source: [scripts/build-brand-assets.mjs](../../../scripts/build-brand-assets.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `simplify`, `brandGeometry`.

External integrations/imports: `node:fs/promises`, `node:path`, `sharp`.

## scripts/build-brand-logo.mjs

Source: [scripts/build-brand-logo.mjs](../../../scripts/build-brand-logo.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `soften`, `drawFace`, `drawIcon`, `drawStamp`, `lettersAt`, `drawLetters`, `BrandMarkPart`, `brandMark`, `brandGeometry`, `brandWordmarkPaths`.

External integrations/imports: `node:fs/promises`, `node:module`, `sharp`.

Contract comments in the source:

> Draws the Stacklyst logo and writes every web asset that carries it.
>
> node scripts/build-brand-logo.mjs <Onest-variable.woff2> [--preview file.png]
>
> The mark is the mascot's face, winking, with nothing behind it. Only the icons
> a system frames by itself (favicon, home screen) put it on a blue tile.
> "Stacklyst" is Onest 800 with its corners rounded (license:
> public/brand/OFL-Onest.txt). `--preview` only renders a proof sheet.

> The capitals are centred on the face and the "y" ends level with its box.

> Replaces every hard corner of a contour with a fillet of up to `radius`.

> Moves absolute path data (every number belongs to an x y pair).

> Where a drawing sits in the box: scale, and the offset of its origin.

> The logo: the whole head. Blue headphones and edge keep it visible on black and on white.

> The app icon: the robot rising from the bottom edge of a blue tile.

> One colour, one path: the head with the face cut out. For the coin and small stamps.

> fontkit cannot set the weight of a WOFF2, so its variation data is applied here.

> Without the tile's round corners, for systems that cut the icon themselves.

> The mark: the mascot's face, winking. Parts are drawn in order.

> Both eyes open, drawn like the "wink" part.

> Box shared by the mark and by \`path\`, its one-colour version.

> The full logo is the mark, in the square box on the left, plus these letters.

## scripts/build-game-icons.mjs

Source: [scripts/build-game-icons.mjs](../../../scripts/build-game-icons.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `glyph`, `letters`, `languageIcons`, `GameIconPart`, `gameIcons`.

External integrations/imports: `node:fs/promises`, `node:module`, `sharp`.

Contract comments in the source:

> Draws the icons of the learning trails in the robot's style: solid shapes,
> round corners and one darker tone, no gloss or outline.
>
> node scripts/build-game-icons.mjs <Onest-variable.woff2> [--preview file.png]
>
> Letters are Onest 800, as in the logo (license: public/brand/OFL-Onest.txt).
> The Python, Java and Rust symbols are simplified from their public logos.

> Same workaround as build-brand-logo.mjs: fontkit cannot set the weight of a WOFF2.

> Text centred on (32, cy) with capitals of the given height.

> The tile, with the soft shadow that also runs under the robot's face.

> Width of the same-colour stroke that rounds the corners.

## scripts/build-mundinho-ada.mjs

Source: [scripts/build-mundinho-ada.mjs](../../../scripts/build-mundinho-ada.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `load`, `worldSprite`, `bunPixels`, `portrait`, `mendCorners`, `dropSpecks`, `write`, `constructor`, `inside`, `get`, `alpha`, `set`, `clear`, `over`, `map`.

External integrations/imports: `node:path`, `sharp`.

Contract comments in the source:

> Dark brown-black, close to the reference portrait.

> Same transfer the app applies to tinted hair: shading and ink survive.

> Pixels of one bun: everything reachable from its centre without crossing
> the ink line, plus the ink ring that belongs only to it.

> The side buns hid the top corners of the back hair. Rebuild each corner by
> mirroring the hair's rows inwards from the opposite edge of the same row.

> Removes stray ink left where the side buns met the rest of the hair.

## scripts/build-mundinho-arena.mjs

Source: [scripts/build-mundinho-arena.mjs](../../../scripts/build-mundinho-arena.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `pillar`, `portal`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-battle-background.mjs

Source: [scripts/build-mundinho-battle-background.mjs](../../../scripts/build-mundinho-battle-background.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `platform`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-challenge-sprites.mjs

Source: [scripts/build-mundinho-challenge-sprites.mjs](../../../scripts/build-mundinho-challenge-sprites.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-combat-effects.mjs

Source: [scripts/build-mundinho-combat-effects.mjs](../../../scripts/build-mundinho-combat-effects.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `arc`, `shards`, `sparkle`, `heal`, `draw`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:os`, `node:path`, `node:child_process`, `sharp`.

## scripts/build-mundinho-creatures.mjs

Source: [scripts/build-mundinho-creatures.mjs](../../../scripts/build-mundinho-creatures.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `exported`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`, `./lib/mundinho-creatures.mjs`.

External integrations/imports: `node:fs/promises`, `node:path`, `node:child_process`, `node:util`, `sharp`.

Contract comments in the source:

> Enemies, daily chest and signpost of the Mundinho. Each one becomes an editable
> LibreSprite project; LibreSprite then exports the strips that make up the sheets.
> Run: node scripts/build-mundinho-creatures.mjs (LIBRESPRITE_BIN overrides the path).

> Saves the frames as a project and returns the strip LibreSprite exports from it.

> Two map pixels per art pixel, like the rest of the clearing.

## scripts/build-mundinho-environment.mjs

Source: [scripts/build-mundinho-environment.mjs](../../../scripts/build-mundinho-environment.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `crown`, `trees`, `cabin`, `pond`, `flowers`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-equipment.mjs

Source: [scripts/build-mundinho-equipment.mjs](../../../scripts/build-mundinho-equipment.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-libresprite.mjs

Source: [scripts/build-mundinho-libresprite.mjs](../../../scripts/build-mundinho-libresprite.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `toPngFile`, `hexToRgba`, `rand`, `drawDirtCircle`, `drawWindow`, `function`, `drawTreeStump`, `drawSignpost`, `drawChest`, `drawFlower`, `drawChibiToCanvas`, `p`, `r`, `SKIN_PALETTES`, `constructor`, `setPixel`, `fillRect`, `drawCircle`, `drawOutlineRect`.

External integrations/imports: `node:fs`, `node:path`, `node:child_process`, `sharp`.

## scripts/build-mundinho-portraits.mjs

Source: [scripts/build-mundinho-portraits.mjs](../../../scripts/build-mundinho-portraits.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `accessory`, `reviewHair`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`, `./lib/mundinho-portrait-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:os`, `node:path`, `node:child_process`, `typescript`, `sharp`.

Contract comments in the source:

> Original 96 × 112 pixel portraits, authored in layers and exported by LibreSprite.
> Palette indices match the existing world avatar. No generated approximations of
> a 32px walking sprite: these are separately drawn faces, clothes and accessories.

## scripts/build-mundinho-props.mjs

Source: [scripts/build-mundinho-props.mjs](../../../scripts/build-mundinho-props.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `signpost`, `leaf`, `habitats`.

Declared local dependencies: `./lib/mundinho-pixel-art.mjs`, `./lib/mundinho-chest-art.mjs`.

External integrations/imports: `node:fs/promises`, `node:path`, `node:child_process`, `sharp`.

## scripts/build-mundinho-world.mjs

Source: [scripts/build-mundinho-world.mjs](../../../scripts/build-mundinho-world.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `trunk`, `blades`, `roundTree`, `pine`, `cottage`, `rock`, `pond`, `mask`, `inset`, `grass`, `tufts`, `flower`, `meadow`, `treeArt`, `fringe`, `habitat`, `hole`, `battlefield`, `arena`.

Declared local dependencies: `./lib/pixel-world.mjs`.

External integrations/imports: `node:fs`.

Contract comments in the source:

> Draws the Mundinho clearing: ground, trees, cottage, rocks, sign and the
> forest around it. Everything is painted on one grid (1 art pixel = 2 map
> pixels, the same grain as the player sprite). Positions, frames and
> collisions come from src/lib/mundinho/geometry.json. After moving the pond, run
> it with --pond to print the collision strips that match the painted water.
> It also draws the battlefield, the arena, the ways down and the tall grass.
>
> node scripts/build-mundinho-world.mjs

> An uneven oval that stays inside the pond's collision box.

> Steps from each filled pixel to the nearest empty one.

## scripts/build-native-brand-icons.mjs

Source: [scripts/build-native-brand-icons.mjs](../../../scripts/build-native-brand-icons.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `node:path`, `sharp`.

## scripts/build-platform-reference.mjs

Source: [scripts/build-platform-reference.mjs](../../../scripts/build-platform-reference.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `walk`, `responsibility`, `symbols`.

External integrations/imports: `node:fs/promises`, `node:path`.

## scripts/build-system-handbook.mjs

Source: [scripts/build-system-handbook.mjs](../../../scripts/build-system-handbook.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `contains`, `visit`, `walk`.

External integrations/imports: `node:fs/promises`, `node:path`, `node:crypto`, `node:child_process`, `typescript`.

Contract comments in the source:

> Builds documentation only. Never connects to a database or executes application actions.

## scripts/build-web-icons.mjs

Source: [scripts/build-web-icons.mjs](../../../scripts/build-web-icons.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `sharp`.

## scripts/check-code-execution-build.mjs

Source: [scripts/check-code-execution-build.mjs](../../../scripts/check-code-execution-build.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `builtExport`, `through`, `parseRetryAfter`, `reverseString`.

External integrations/imports: `node:assert/strict`, `node:fs`, `node:module`, `node:path`, `@jridgewell/trace-mapping`.

## scripts/check-mundinho-body.mjs

Source: [scripts/check-mundinho-body.mjs](../../../scripts/check-mundinho-body.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `load`, `crop`, `assertRootedHair`.

Declared local dependencies: `./lib/tutorial-player.mjs`, `./lib/pixel-world.mjs`, `./mundinho-sprites/assets.mjs`.

External integrations/imports: `node:assert/strict`, `node:fs`, `sharp`.

## scripts/check-platform-docs.mjs

Source: [scripts/check-platform-docs.mjs](../../../scripts/check-platform-docs.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `scan`.

External integrations/imports: `node:fs/promises`, `node:path`.

## scripts/check-system-handbook.mjs

Source: [scripts/check-system-handbook.mjs](../../../scripts/check-system-handbook.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `node:path`, `node:assert/strict`, `node:crypto`.

Contract comments in the source:

> Checks documentation consistency without executing product flows.

## scripts/generate-mundinho-atlas.mjs

Source: [scripts/generate-mundinho-atlas.mjs](../../../scripts/generate-mundinho-atlas.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:module`, `node:fs/promises`, `node:url`, `node:path`, `react`, `react-dom/server`, `sharp`.

## scripts/graph-backfill.ts

Source: [scripts/graph-backfill.ts](../../../scripts/graph-backfill.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/lib/graph/backfill`, `./lib/graph-cli`.

## scripts/graph-sync-benchmark.ts

Source: [scripts/graph-sync-benchmark.ts](../../../scripts/graph-sync-benchmark.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/lib/graph/outbox-worker`, `./lib/graph-cli`.

## scripts/graph-sync.ts

Source: [scripts/graph-sync.ts](../../../scripts/graph-sync.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/lib/graph/outbox-worker`, `./lib/graph-cli`.

External integrations/imports: `node:timers/promises`.

## scripts/graph-verify.ts

Source: [scripts/graph-verify.ts](../../../scripts/graph-verify.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

Declared local dependencies: `@/lib/graph/verify`, `./lib/graph-cli`.

## scripts/graph-write-benchmark.ts

Source: [scripts/graph-write-benchmark.ts](../../../scripts/graph-write-benchmark.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `main`.

External integrations/imports: `pg`.

## scripts/lib/graph-cli.ts

Source: [scripts/lib/graph-cli.ts](../../../scripts/lib/graph-cli.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `requireLocalGraphUrl`, `withGraphCli`, `reportGraphCliError`.

Declared local dependencies: `@/lib/config`, `@/lib/graph/client`, `@/lib/graph/database`.

## scripts/lib/mundinho-chest-art.mjs

Source: [scripts/lib/mundinho-chest-art.mjs](../../../scripts/lib/mundinho-chest-art.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `chestArtwork`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

## scripts/lib/mundinho-creatures.mjs

Source: [scripts/lib/mundinho-creatures.mjs](../../../scripts/lib/mundinho-creatures.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `face`, `slime`, `flame`, `beetle`, `sprout`, `ghost`, `titan`, `creatureFrames`, `chestFrame`, `signFrame`, `CELL`, `FRAMES`, `CREATURE_ART`, `constructor`, `set`, `alpha`, `part`, `ball`, `plate`, `outline`, `moved`.

Declared local dependencies: `./pixel-world.mjs`.

Contract comments in the source:

> The nine enemies of the clearing, 48×48 cells with the soles on row 42. They
> face left, where the player stands. One sheet row each:
> 0–3 idle · 4–7 attack (wind up, leap, strike, land) · 8–10 hurt · 11 defeated.

> Bodies are drawn on a 32×32 grid; the margin around it leaves room for leaps and lunges.

> squash: + flatter, − taller · lean: top moves right (+) or left (−) · dx/dy: whole body.

> Draws a limb with its own outline, so it reads apart from what is behind it.

> A round volume lit from the upper left. Palette runs from deep shade to light.

> Flat shape with a lit left edge and a shaded right one.

> Rows slide sideways around the soles, then the whole body moves.

> Two eyes and a mouth. `ink` is the dark tone, `glint` the light in it.

> Sheet order.

> 0 closed · 1 the lock gives · 2–4 the lid rises · 5–6 coins jump out · 7 open.

## scripts/lib/mundinho-pixel-art.mjs

Source: [scripts/lib/mundinho-pixel-art.mjs](../../../scripts/lib/mundinho-pixel-art.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `canvas`, `aseDocument`.

External integrations/imports: `node:zlib`.

## scripts/lib/mundinho-portrait-art.mjs

Source: [scripts/lib/mundinho-portrait-art.mjs](../../../scripts/lib/mundinho-portrait-art.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `createPortraitArt`, `body`, `eyes`, `clothes`, `extraHair`, `hair`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

Contract comments in the source:

> Original 96 × 112 anime pixel busts, sharing a single wardrobe drawing grid.

## scripts/lib/mundinho-tutorial-hair.mjs

Source: [scripts/lib/mundinho-tutorial-hair.mjs](../../../scripts/lib/mundinho-tutorial-hair.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `styleTutorialHair`, `stamp`, `stroke`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

## scripts/lib/mundinho-wardrobe.mjs

Source: [scripts/lib/mundinho-wardrobe.mjs](../../../scripts/lib/mundinho-wardrobe.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `detailClothing`, `drawGlasses`, `drawGear`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

## scripts/lib/mundinho-world-body-art.mjs

Source: [scripts/lib/mundinho-world-body-art.mjs](../../../scripts/lib/mundinho-world-body-art.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `drawCompactHero`, `WALK_BOB`, `ARM_SWING`, `FRONT_FEET`, `SIDE_FEET`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

Contract comments in the source:

> Compact 32px chibi body, independently authored from the old skin thumbnails.

## scripts/lib/mundinho-world-hero-art.mjs

Source: [scripts/lib/mundinho-world-hero-art.mjs](../../../scripts/lib/mundinho-world-hero-art.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `drawWorldHair`.

Declared local dependencies: `./mundinho-pixel-art.mjs`.

Contract comments in the source:

> Nine portrait-matched 32px hairstyles, with hand-placed locks in every view.

## scripts/lib/pixel-world.mjs

Source: [scripts/lib/pixel-world.mjs](../../../scripts/lib/pixel-world.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `noise`, `canopy`, `LEAF`, `GRASS`, `PETALS`, `rng`, `Art`, `constructor`, `alpha`, `set`, `blend`, `rect`, `h`, `v`, `line`, `ellipse`, `polygon`, `stamp`, `paste`, `save`.

External integrations/imports: `sharp`.

Contract comments in the source:

> Colours shared with the plants that are drawn apart from the map.

> Small pixel-art toolkit: flat palettes, hard edges, seeded randomness.

> Smooth value noise, 0–1.

> Inclusive horizontal and vertical runs.

> Rows of characters looked up in a palette; "." and unknown stay clear.

> Every art pixel becomes `scale` screen pixels, so all sprites share one grain.

> Foliage: overlapping round masses lit from the upper left, then covered in
> small leaf strokes that follow that light. `palette` runs from outline to sun.

## scripts/lib/tutorial-player.mjs

Source: [scripts/lib/tutorial-player.mjs](../../../scripts/lib/tutorial-player.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `readPose`, `paintLayer`, `directions`, `poses`.

Declared local dependencies: `./mundinho-wardrobe.mjs`, `./mundinho-pixel-art.mjs`, `./mundinho-tutorial-hair.mjs`.

External integrations/imports: `sharp`.

## scripts/migrate-local-uploads.ts

Source: [scripts/migrate-local-uploads.ts](../../../scripts/migrate-local-uploads.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `run`.

External integrations/imports: `fs`, `path`, `dotenv`, `@supabase/supabase-js`, `@prisma/client`, `@prisma/adapter-pg`, `pg`.

## scripts/mundinho-sprites/assets.mjs

Source: [scripts/mundinho-sprites/assets.mjs](../../../scripts/mundinho-sprites/assets.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `ASSETS`.

External integrations/imports: `node:fs`.

## scripts/mundinho-sprites/assets/creatures.js

Source: [scripts/mundinho-sprites/assets/creatures.js](../../../scripts/mundinho-sprites/assets/creatures.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `eyes`, `flatBottom`, `slime`, `syntaxSlime`, `waterDrop`, `ember`, `byteBug`, `mushroom`, `ghost`.

## scripts/mundinho-sprites/assets/forest-ground.js

Source: [scripts/mundinho-sprites/assets/forest-ground.js](../../../scripts/mundinho-sprites/assets/forest-ground.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `tileAt`.

## scripts/mundinho-sprites/assets/forest-scenery.js

Source: [scripts/mundinho-sprites/assets/forest-scenery.js](../../../scripts/mundinho-sprites/assets/forest-scenery.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `trunk`, `foliageTexture`, `oak`, `pine`, `cabin`.

Contract comments in the source:

> Leaf texture: light leaves on the lit side, dark notches in the shade.

## scripts/mundinho-sprites/assets/forest-tileset.js

Source: [scripts/mundinho-sprites/assets/forest-tileset.js](../../../scripts/mundinho-sprites/assets/forest-tileset.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `blob`.

## scripts/mundinho-sprites/assets/habitats-back.js

Source: [scripts/mundinho-sprites/assets/habitats-back.js](../../../scripts/mundinho-sprites/assets/habitats-back.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/mundinho-sprites/assets/habitats-front.js

Source: [scripts/mundinho-sprites/assets/habitats-front.js](../../../scripts/mundinho-sprites/assets/habitats-front.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/mundinho-sprites/assets/hero-accessory.js

Source: [scripts/mundinho-sprites/assets/hero-accessory.js](../../../scripts/mundinho-sprites/assets/hero-accessory.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-body-attack.js

Source: [scripts/mundinho-sprites/assets/hero-body-attack.js](../../../scripts/mundinho-sprites/assets/hero-body-attack.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-body.js

Source: [scripts/mundinho-sprites/assets/hero-body.js](../../../scripts/mundinho-sprites/assets/hero-body.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-eyes.js

Source: [scripts/mundinho-sprites/assets/hero-eyes.js](../../../scripts/mundinho-sprites/assets/hero-eyes.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-hair.js

Source: [scripts/mundinho-sprites/assets/hero-hair.js](../../../scripts/mundinho-sprites/assets/hero-hair.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-outfit-attack.js

Source: [scripts/mundinho-sprites/assets/hero-outfit-attack.js](../../../scripts/mundinho-sprites/assets/hero-outfit-attack.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/hero-outfit.js

Source: [scripts/mundinho-sprites/assets/hero-outfit.js](../../../scripts/mundinho-sprites/assets/hero-outfit.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/portrait-accessory.js

Source: [scripts/mundinho-sprites/assets/portrait-accessory.js](../../../scripts/mundinho-sprites/assets/portrait-accessory.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/mundinho-sprites/assets/portrait-body.js

Source: [scripts/mundinho-sprites/assets/portrait-body.js](../../../scripts/mundinho-sprites/assets/portrait-body.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/portrait-eyes.js

Source: [scripts/mundinho-sprites/assets/portrait-eyes.js](../../../scripts/mundinho-sprites/assets/portrait-eyes.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/assets/portrait-hair-back.js

Source: [scripts/mundinho-sprites/assets/portrait-hair-back.js](../../../scripts/mundinho-sprites/assets/portrait-hair-back.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/mundinho-sprites/assets/portrait-hair.js

Source: [scripts/mundinho-sprites/assets/portrait-hair.js](../../../scripts/mundinho-sprites/assets/portrait-hair.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

## scripts/mundinho-sprites/assets/portrait-outfit.js

Source: [scripts/mundinho-sprites/assets/portrait-outfit.js](../../../scripts/mundinho-sprites/assets/portrait-outfit.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `function`.

## scripts/mundinho-sprites/build.mjs

Source: [scripts/mundinho-sprites/build.mjs](../../../scripts/mundinho-sprites/build.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `createBuildPlan`, `assetSource`, `readPalette`, `run`, `verify`, `build`, `main`.

Declared local dependencies: `./assets.mjs`, `./prepare-avatar.mjs`.

External integrations/imports: `node:fs`, `node:path`, `node:os`, `node:child_process`, `node:url`, `sharp`.

Contract comments in the source:

> Selecting one authored layer rebuilds its aligned family; hero accessories stay v2.

## scripts/mundinho-sprites/lib/habitat.js

Source: [scripts/mundinho-sprites/lib/habitat.js](../../../scripts/mundinho-sprites/lib/habitat.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `blade`, `habitatBack`, `habitatFront`.

Contract comments in the source:

> One leaf blade from (x, y) at the base, curving toward `lean`, lit on its left edge.

## scripts/mundinho-sprites/lib/hero.js

Source: [scripts/mundinho-sprites/lib/hero.js](../../../scripts/mundinho-sprites/lib/hero.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `pose`, `litRect`, `bodyShape`, `drawBody`, `drawOutfit`, `drawEyes`, `drawHair`, `drawAccessory`, `mirrorCell`, `uncoverHands`, `of`, `heroSheet`.

Contract comments in the source:

> Rectangle with a left-lit 3-tone ramp [shadow, base, light].

> Copies a cell mirrored horizontally (right-facing → left-facing).

> Uncovers the near hand after the outfit's outline pass, so the skin shows through.

> Draws one layer sheet: `draw(variant, dir, frame)` per cell, left mirrored.
> `withOutline` is a boolean or a function of the variant (thin props like glasses
> must not be outlined: the outline would fill the whole face). `after` runs once the
> cell is drawn and outlined.

## scripts/mundinho-sprites/lib/portrait.js

Source: [scripts/mundinho-sprites/lib/portrait.js](../../../scripts/mundinho-sprites/lib/portrait.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `faceHalf`, `inFace`, `mx`, `portraitBody`, `portraitEyes`, `lock`, `crown`, `sideLocks`, `fringe`, `portraitHairBack`, `portraitHair`, `lockUp`, `shifted`, `portraitOutfit`, `drawOutfit`, `portraitAccessory`, `portraitSheet`, `shadedEllipse`.

Contract comments in the source:

> Half width of the face at row y (cranium ellipse, then a tapering anime jaw).

> Mirrors a left-side x coordinate to the right side of the face.

> A pointed lock of hair from a top span [x0, x1] down to a tip.

> Crown volume with the anime shine band, lit from the top-left.

> A lock pointing upward (spikes).

> Runs `draw` with every y shifted by `dy` (clipping stays on the cell).

> Draws `count` portrait frames side by side.

## scripts/mundinho-sprites/lib/terrain.js

Source: [scripts/mundinho-sprites/lib/terrain.js](../../../scripts/mundinho-sprites/lib/terrain.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `hash2`, `smoothNoise`, `terrainField`, `mask`, `level`, `fieldAt`, `distanceTo`, `distanceToOther`, `paintTerrain`, `isOpenGrass`, `tuft`, `flower`, `rock`, `decorateGrass`.

Contract comments in the source:

> Stable hash noise in [0, 1).

> Smooth value noise in [0, 1): bilinear between hashed lattice points.

> Pixel terrain field from a tile lookup. `tileAt(tx, ty)` returns T\_\* (or -1 outside).
> Each terrain mask is interpolated between tile centers and perturbed by noise, so
> banks and road edges come out rounded and organic instead of stair-stepped.

> Chebyshev distance (1..max) to the nearest pixel of another terrain kind, or 0.

> Paints the terrain field (offset ox, oy) and returns nothing.

> Grass tufts lit from the top-left: a light "v" with a dark root.

## scripts/mundinho-sprites/prepare-avatar.mjs

Source: [scripts/mundinho-sprites/prepare-avatar.mjs](../../../scripts/mundinho-sprites/prepare-avatar.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `hexToRgb`, `toLab`, `distance`, `nearest`, `ramp`, `lighten`, `prepareAvatar`.

External integrations/imports: `node:fs`, `node:path`, `typescript`.

Contract comments in the source:

> sRGB → CIE Lab (D65).

> Perceptual distance (CIE76 ΔE in Lab).

> Maps a dark→light ramp to the palette. `baseIndex` is matched first; every other
> level is the nearest palette color that is really darker (or lighter) than its
> neighbour, so shading always reads in the right direction.

## scripts/mundinho-sprites/runtime.js

Source: [scripts/mundinho-sprites/runtime.js](../../../scripts/mundinho-sprites/runtime.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `hexToRgb`, `c`, `cell`, `px`, `opaqueAbs`, `opaque`, `rect`, `line`, `insideEllipse`, `ellipse`, `shadedEllipse`, `shadeVertical`, `outline`, `rng`, `commit`.

Contract comments in the source:

> Shared outline color for every sprite.

> Light direction (top-left, slightly toward the viewer).

> Draw inside one sheet cell: coordinates become cell-relative and are clipped.

> Ellipsoid lit from the top-left. `ramp` goes dark → light (palette hex).
> `mask(x, y)` can restrict the area (e.g. a flat bottom).

> Shades an arbitrary filled area by height inside it: lit on top, darker below.

> 1px outline around everything opaque inside the current cell (4-neighbourhood).

> Deterministic PRNG so every rebuild draws the same pixels.

## scripts/next-webpack-hmr-loader.cjs

Source: [scripts/next-webpack-hmr-loader.cjs](../../../scripts/next-webpack-hmr-loader.cjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `deferEarlyHmrRefresh`, `dispatchAppRouterAction`.

## scripts/publish-demo-community.ts

Source: [scripts/publish-demo-community.ts](../../../scripts/publish-demo-community.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `main`.

Declared local dependencies: `../prisma/demo-profile-assets.json`, `../prisma/demo-community/content`, `../prisma/demo-community/publish`.

External integrations/imports: `dotenv`, `node:crypto`, `@supabase/supabase-js`.

## scripts/refine-mundinho-sprites.mjs

Source: [scripts/refine-mundinho-sprites.mjs](../../../scripts/refine-mundinho-sprites.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `exportAnimation`.

Declared local dependencies: `./lib/tutorial-player.mjs`.

External integrations/imports: `node:fs/promises`, `node:child_process`, `node:zlib`, `typescript`.

## scripts/render-system-handbook.mjs

Source: [scripts/render-system-handbook.mjs](../../../scripts/render-system-handbook.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `node:crypto`, `node:path`, `puppeteer`.

## scripts/update-demo-profile-assets.mjs

Source: [scripts/update-demo-profile-assets.mjs](../../../scripts/update-demo-profile-assets.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `dotenv`, `pg`, `node:crypto`, `node:fs/promises`.

Contract comments in the source:

> Updates only the exact seed identities, preserving every other profile field.

## scripts/update-demo-profile-gifs.ts

Source: [scripts/update-demo-profile-gifs.ts](../../../scripts/update-demo-profile-gifs.ts)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `main`.

Declared local dependencies: `@/lib/klipy`, `@/lib/profile-customization`.

External integrations/imports: `dotenv`, `node:crypto`, `node:fs/promises`, `node:path`, `pg`.

Contract comments in the source:

> Gives the demo and test accounts animated KLIPY avatars and banners
> (anime characters, cats and memes) from prisma/demo-profile-gifs.json.
>
> Preview (default, rolls back): npx ts-node --project prisma/tsconfig.seed.json -r tsconfig-paths/register scripts/update-demo-profile-gifs.ts
> Apply: ...same command... --apply
>
> Only the listed usernames are touched, and only their avatar, banner and a
> missing frame. Every other preference is parsed and kept as it was.

> Same frames the demo seed hands out; only used when a profile has none yet.

## scripts/update-test-profile-photos.mjs

Source: [scripts/update-test-profile-photos.mjs](../../../scripts/update-test-profile-photos.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `dotenv`, `pg`, `node:fs/promises`, `sharp`.

Contract comments in the source:

> Replace only the default photos of the explicitly listed test accounts.

## scripts/verify-administration-postgres.mjs

Source: [scripts/verify-administration-postgres.mjs](../../../scripts/verify-administration-postgres.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: `run`.

External integrations/imports: `node:fs/promises`, `node:os`, `node:path`, `node:child_process`, `pg`.

## scripts/verify-post-composer-postgres.mjs

Source: [scripts/verify-post-composer-postgres.mjs](../../../scripts/verify-post-composer-postgres.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `dotenv/config`, `dotenv`, `node:fs/promises`, `node:crypto`, `node:assert/strict`, `pg`.

## scripts/verify-profile-personalization-postgres.mjs

Source: [scripts/verify-profile-personalization-postgres.mjs](../../../scripts/verify-profile-personalization-postgres.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `node:child_process`, `pg`.

## scripts/verify-web-quality.mjs

Source: [scripts/verify-web-quality.mjs](../../../scripts/verify-web-quality.mjs)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

External integrations/imports: `node:fs/promises`, `node:path`, `node:module`, `puppeteer`.

## scripts/wait-for-db.js

Source: [scripts/wait-for-db.js](../../../scripts/wait-for-db.js)

Executable development/generation/verification tool; read its effects and inputs before running it.

Symbols found: no recognized named declaration; read the composition of the file.

# Meu Mundinho: whole rocks and collision

> Update of December 31, 2026: the rocks now come from `scripts/build-mundinho-world.mjs`. See [Mundinho's new art](mundinho-art-2026-12-31.md).

The original strip `artifacts/mundinho/bluestar-source/spr_tile_pedra.png` is 80 × 16 px. The two rocks cross the limits of the 16 px tiles; the earlier generator drew isolated halves in the background.

## Correctness

- `scripts/build-bluestar-world.py` extracts the whole cells `(16, 0, 48, 16)` and `(48, 0, 80, 16)` and produces `blue-rocks.png`, with two frames of 64 × 32 px at the scale of the world.
- The eight visible rocks keep their positions on the map. They left the `blue-meadow.png` background and are now entities drawn by `World.tsx`, with positions, frames, anchor and solid bases described in `geometry.json`.
- `world.ts` derives the collisions and the depth from those same positions. The base prevents crossing; the upper part can hide the character when it passes behind. The recovery of saved positions also considers the rocks.
- The random draw of the terrain was preserved. The atlases of trees, house, battle, arena, signpost, creatures and portals did not change.
- The mobile bundle embeds the new atlas along with the updated background.

## Check

The tests cover all bases, passing at the edges and behind, long movement, recovery of a saved position, alignment between rendering and collision, depth and the absence of rocks in the arena. The existing path search still checks that all encounters and interactive objects are reachable.

Final validation: 242 tests passed and one skipped in `src/lib/mundinho`, `src/components/mundinho` and `src/app/api/mundinho`, excluding the independent copies in `.claude`. The mobile builder ended with 5941 KiB, including the atlas and the original audio. ESLint found no errors in the changed TypeScript files; the earlier `<img>` warning in `AdventureHub` remains.

An isolated local page loaded the real `World` and `VeilBoss` components in Chromium. The character at `(310, 648)` stayed in that position when walking against the rock and managed to go around it, reaching approximately `(366, 592)`. The desktop and phone captures are in `artifacts/mundinho/rock-audio-repair/`; `browser-check.json` records the movement and the playback of the original MP3s, including the change between map and boss, mute, return from the background and disposal of the audio. No JavaScript error was observed.

This check uses the local components and files; it does not validate authentication, the production deployment or a physical device.

The general `npm run typecheck` found old references in `.next/dev/types/validator.ts` to missing guild routes and an error in `scratch/enade/qa/main.tsx`. The check of all of `src`, excluding drafts and generated `.next` files, passed.

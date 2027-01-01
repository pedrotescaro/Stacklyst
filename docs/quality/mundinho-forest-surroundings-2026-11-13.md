# Meu Mundinho: forest around the map

> Update of December 31, 2026: the surrounding forest now comes from `scripts/build-mundinho-world.mjs`. See [Mundinho's new art](mundinho-art-2026-12-31.md).

Full map mode preserves the proportion of the clearing, leaving space above/below or at the sides depending on the window. That space now uses a decorative continuation of the forest, with the same grass and the same trees as the scenery.

`scripts/build-bluestar-world.py` generates `blue-forest-fringe.png`, an opaque 512 × 384 px texture with trees extracted from the existing atlas and copies at the edges for continuous repetition. A separate seed preserves the earlier resources: the SHA-256 comparison of the `blue-*` PNGs before/after confirmed that none of them changed.

The viewport background follows the scale and the offsets of the `World.tsx` camera, including when toggling the full view. Since it is a CSS background, it does not intercept touches or enter the visual order of the entities. The size of the world and its collisions stay the same. The arena keeps its own presentation. The mobile builder embeds the new PNG for offline use.

## Validation

- 23 existing world and collision tests passed.
- ESLint of `World.tsx` without errors and formatting of the changed files passed.
- Mobile build passed, with 5977 KiB.
- Chromium: narrow desktop, wide desktop and phone were checked. The background follows the scale/origin of the map, the controls open the guide and toggling the map keeps the player's position. No JavaScript error was observed; the arena background remains without the forest texture.
- Captures and measurements: `artifacts/mundinho/forest-surroundings/`.

The review uses real local components on an isolated verification page; it does not validate the deployment or a physical device.

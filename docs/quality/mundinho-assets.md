# Meu Mundinho assets

Composition reference: the last image sent by the user (`codex-clipboard-b24b8d45-cd87-4478-949c-959eb60a2ea4.png`). The reference was not cropped or distributed as a product asset. The scenery, character and creatures are original; the language logos are third-party brands distributed by Devicon.

## Produced

| ID             | Origin / strategy                                                                                                                                                | File                                                       | Dimensions / format / transparency                                    | QA and deviations                                                                                                                                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| forest         | Original generation by `image_gen`; clean scenery, without interface. Literal prompt in `mundinho-forest-prompt.txt` and in the PNG's `impeccable:prompt` chunk. | `public/assets/mundinho/forest.png`                        | 1536 × 1024, PNG, opaque; 3.53 MB                                     | `accepted`: opened and inspected. House, clearing, path, trees, water and chest preserve the visual role of the reference; original composition. It contains no text or interface chrome. The file deserves a loading budget because of its size.                                                                                                              |
| avatar-atlas   | Export of the original geometry of `src/components/mundinho/PixelArt.tsx` by `scripts/generate-mundinho-atlas.mjs`; it does not use sprites from existing games. | `artifacts/mundinho/sprites/avatar-atlas.png` + `.json`    | 168 × 128, PNG RGBA; 24 × 32 per cell; four directions × seven states | `needs_parent_review`: transparency and positions checked visually. States: idle, two steps, interaction, attack, damage and victory. The atlas is an exported deliverable; the interface keeps the layered SVG composition. The exported combat frames still have to be linked to the runtime animation to be considered animations delivered in the product. |
| creature-atlas | Export of the original geometry of `PixelCreature`, same script as above.                                                                                        | `artifacts/mundinho/sprites/creatures-atlas.png` + `.json` | 144 × 24, PNG RGBA; six cells of 24 × 24                              | `accepted` for static export: six visible creatures and correct alpha. It does not represent an animated creature spritesheet.                                                                                                                                                                                                                                 |

The script can be run at the root with `node scripts/generate-mundinho-atlas.mjs`; it uses `esbuild` installed in the mobile app and the project's `sharp`/React. After regenerating, run the provenance embedding again, since rasterization recreates the files.

## Direct

| ID         | Verified source                                                 | Destination                         | Format                           | QA                                                                               |
| ---------- | --------------------------------------------------------------- | ----------------------------------- | -------------------------------- | -------------------------------------------------------------------------------- |
| Python     | `node_modules/devicon/icons/python/python-original.svg`         | `public/assets/mundinho/python.svg` | SVG, native viewBox, transparent | `accepted`: full copy                                                            |
| JavaScript | `node_modules/devicon/icons/javascript/javascript-original.svg` | `public/assets/mundinho/js.svg`     | SVG, native viewBox              | `accepted`: full copy                                                            |
| TypeScript | `node_modules/devicon/icons/typescript/typescript-original.svg` | `public/assets/mundinho/ts.svg`     | SVG, native viewBox              | `accepted`: full copy                                                            |
| Rust       | `node_modules/devicon/icons/rust/rust-original.svg`             | `public/assets/mundinho/rust.svg`   | SVG, native viewBox, transparent | `accepted`: full copy; the black brand needs a light background on the dark card |
| Go         | `node_modules/devicon/icons/go/go-original.svg`                 | `public/assets/mundinho/go.svg`     | SVG, native viewBox, transparent | `accepted`: full copy                                                            |
| Java       | `node_modules/devicon/icons/java/java-original.svg`             | `public/assets/mundinho/java.svg`   | SVG, native viewBox, transparent | `accepted`: full copy                                                            |

Devicon license copied to `public/assets/mundinho/LICENSE-devicon.txt`. There are no HTML/CSS logos in this delivery because the parent's current trail cards list Python, JavaScript, TypeScript, Rust, Go and Java. The presence of those languages in battles does not imply a new course.

## Semantic

| ID                      | Implementation / responsibility                                                                                                                                                                                                                                                                     | QA                                                                                                                               |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| layered avatar          | `PixelAvatar`: an SVG of rectangles on a 24 × 32 grid, with parameterized skin/eye/hair/clothing colors and accessories. CSS controls scale and animation. Position it over the forest in the banner, map, battle and editor preview. Use `image-rendering: pixelated` if the atlases are consumed. | `needs_parent_review`: the reference has more character detail; the current side views change mainly the face and the mirroring. |
| creatures               | `PixelCreature`: six original variations on a 24 × 24 grid. Color, leaves, antennae and flame differentiate the enemies; the SVG must stay sharp at all scales.                                                                                                                                     | `accepted` for geometry; creature movement is still a runtime responsibility.                                                    |
| coin                    | `Coin`: a golden SVG with two concentric faces and its own angular mark, reused in balance, price and check-in. The quantity is still semantic text.                                                                                                                                                | `accepted` as a vector; it does not replace validation of the balance.                                                           |
| navigation and controls | Buttons, titles, labels, progress bars, cards, borders and rounded corners are still HTML/CSS. Action icons come from the Lucide system. No interface text should be burned into the forest.                                                                                                        | `needs_parent_review` in the final render of the interface.                                                                      |
| collisions and tilemap  | The forest is a single painted scenery. Layers of collisions and entities are separate game data.                                                                                                                                                                                                   | `needs_parent_review`: this PNG is not an atlas of terrain tiles. Do not describe it as a tilemap with individual assets.        |

## Execution order

1. Generate clean original scenery (completed by the main agent).
2. Embed the literal prompt in the scenery, copy the logos and the license (completed).
3. Export the character and creature atlases from the shared geometry and embed their origin (completed).
4. Integrate animations, evaluate collisions over the scenery and compare web/mobile screenshots with the requested composition (responsibility of the main agent).

## Blockers and limits

No blocker for access to assets. No individual scenery tiles or creature animations were generated. Exported atlases do not prove playback of all animations at runtime. The forest background is 3.53 MB and should be loaded only on the relevant surface. The Rust SVG requires contrast handled in the component.

## Assumptions and verification

- The reference images guide the composition; they are not final assets and were not copied to `public`.
- Original scenery: its own visual identity, not a copy of Meow or another game.
- Interface and controls are still semantic; no emoji replaces sprites.
- `embed-prompt.mjs --scan public/assets/mundinho artifacts/mundinho/sprites`: **3 rasters, 0 without provenance**.
- The forest and both atlases were opened locally for visual inspection. The manifest does not certify the final layout or the behavior of the game.

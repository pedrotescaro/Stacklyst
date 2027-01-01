# Mundinho: map hair and three new hairstyles (November 13, 2026)

The six hairstyles of the small character were redrawn to bring their silhouettes closer to the portraits, with their own crowns, bangs, locks and shine in the four directions. The catalog gained **Cachos volumosos (Voluminous curls, 6)**, **Coques duplos (Double buns, 7)** and **Ondulado em camadas (Layered waves, 8)**, with corresponding art in the portrait. Indexes 0–5 and the six existing colors remain compatible; there is no data migration.

The portrait's six earlier hairstyles were preserved: the comparison of the pixels of the first 576 px of each hair atlas, front and back, confirmed equality with the base before the expansion. Body, clothes, eyes, creatures and scenery kept their atlases. The new attack layer recomposes the hand and sword above the hair to keep the blow readable with the larger hairstyles.

## Sources and contract

| Part                             | Source and result                                                                                                                                                                                  |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog and saved choices        | `src/lib/mundinho/hairstyles.json`: nine names in Portuguese/English and stable indexes; the editor, renderers and server validation use the same count.                                           |
| Map hair                         | `scripts/lib/mundinho-world-hero-art.mjs`; `hero-hair.png` of 256 × 6912 px, with 54 variants: nine cuts × six colors, four directions and eight frames per direction.                             |
| Portrait hair                    | `scripts/lib/mundinho-portrait-art.mjs`; `portrait-hair.png` and `portrait-hair-back.png` of 864 × 112 px, with nine cells of 96 × 112 px each.                                                    |
| Hand and sword in the foreground | `scripts/lib/mundinho-world-body-art.mjs`; `hero-weapon-attack.png` with nine skins, four directions and eight poses of 32 × 32 px. `PixelAvatar` composes that layer last only during the attack. |

The central builder `scripts/mundinho-sprites/build.mjs` records the expanded catalog and the weapon layer. The editable sources are in the `refined/` and `portraits/` families in `artifacts/mundinho/libresprite/`; the provenance is recorded in `artifacts/mundinho/sprite-build-manifest.json`. The mobile bundle was regenerated with approximately 2124 KiB.

## Visual evidence

The files in `artifacts/mundinho/hair-expansion/` are static compositions made with the real production PNGs:

- `before-after.png`: six map cuts, before on top and after below.
- `world-portrait-catalog.png`: nine portraits and their characters in the four directions.
- `nine-hairstyles.png`: catalog of the nine map hairstyles.
- `new-hair-combat.png`: the three new cuts in the eight attack poses.

These images make it possible to inspect the art and the layer composition; they are not browser captures.

## Verification and limits

- The local run related to Mundinho ended with 209 tests passed and one skipped. The component tests cover the nine named options, selecting and saving the three new cuts and recovering the choice after remounting the editor; repository tests cover persistence of the new indexes in both silhouettes.
- `npm run test:mundinho-sprites` passed: dimensions and hard transparency of the atlases, free eyes in the 54 variants, distinction of the nine cuts in the four directions, sword in the eight poses of all skins and the shoulder regression in the 216 combinations of skin/clothes/silhouette.
- The TypeScript check of the scope of affected components and routes passed. ESLint found no errors in that scope and kept an existing image warning. The provenance check identified four changed raster atlases, without missing entries. `npm run mobile:build-mundinho` passed.
- The independent review approved the scope of art and components without material findings. It confirmed again the pixels of the portrait's six earlier hairstyles and inspected the nine cuts in the four directions and the three new cuts in the eight attack poses.
- Access to the local browser through the control tool was not available at this stage. The authenticated flow, visual interaction in the browser, a mobile device and production were not validated. The tests and compositions above do not prove those environments or a full web build.

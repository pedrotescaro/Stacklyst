# Meu Mundinho: new art, collisions and screens

## Scenario

`node scripts/build-mundinho-world.mjs` draws the whole map with 2 screen px per pixel of art. Trees, flower bed, rocks and lake have new positions in `src/lib/mundinho/geometry.json`; the collisions come from the same file, with bands that follow the edge of the lake and a limit for the whole map.

## Enemies, chest and signpost

`node scripts/build-mundinho-creatures.mjs` needs LibreSprite 1.3 (`LIBRESPRITE_BIN` changes the path). The editable projects are in `artifacts/mundinho/libresprite-v2/enemies/`.

`blue-creatures.png` has 12 columns by 9 rows, in 48 px cells with the feet on row 42:

| Columns | Pose                                      |
| ------- | ----------------------------------------- |
| 0 a 3   | standing still                            |
| 4 a 7   | attack: prepares, jumps, strikes, returns |
| 8 a 10  | damage                                    |
| 11      | defeated                                  |

`PixelCreature` receives `pose` (`idle`, `attack`, `hurt` or `out`). The order of the rows is in `CREATURE_ROWS`. The enemy's blow lasts 460 ms, and the battle waits for that time. With reduced motion, the pose changes without animation.

The chest has 8 frames, from closed to open.

## Interface over the map

`world-ui.css` has bars, touch control, dialogue and guide. The dialogue takes up only the bottom of the screen. Map notices close with the X, a tap or Enter; only the conversation with Ada has answers. On the phone, the game ends above the fixed navigation bar.

## Battle panel

`battle-ui.css` draws the life boxes, the message, the skills, the potions, the quiz, the code exercise and the result. The duel between players uses the same file. The life bar is in `pixel-meter.css` and also appears on the enemies on the map. Everything follows the site's light or dark theme. The Fugir (Flee) button sits next to the message. The rules of the game did not change.

## Limits of the verification

The check used real components with sample data, in Chromium, at computer and phone sizes. It does not cover a real account, a physical device or the mobile app, which needs `npm run mobile:build-mundinho` to receive the new art.

# Mundinho: dialogue, path and code progression

The details of dialogue, portrait and combat selection use white and neutrals. Coins, rewards and life colors keep their meanings.

The battle scenery is an original 480 × 200 pixel PNG with three layers editable in LibreSprite: light field, horizontal bands and platforms. The composition follows the portable RPG battle reference supplied by the owner: opponent at the top right and player at the bottom left. The generator is `scripts/build-mundinho-battle-background.mjs`; the source is in `artifacts/mundinho/libresprite/battle/battle-background.ase`.

## Paths

Two frames were added to the object atlas: a short path with one stone and a long one with two. The 15 earlier frames were compared and preserved pixel by pixel. The shared manifest `src/lib/mundinho/challenge-sprites.json` keeps the indexes of the export and of the component synchronized.

`codePathInfo` measures the distance between objectives and the start. A stretch with one empty square between two objectives requires two moves; two empty squares require three. The visual and accessible information describes the whole stretch, without assigning a hidden cost to the square. The replay and the evaluation still use one index per move.

## Progression

| Creature level | Requirements of the new challenges                                            |
| -------------- | ----------------------------------------------------------------------------- |
| 1              | Sequence of moves and actions                                                 |
| 2              | `if` with a world sensor and a final `else`                                   |
| 3              | Conditional and loop with actions in at least two iterations of the same loop |

The sensors query the real board of the run: `tem_objeto` (has object), `precisa_<ação>` (needs action) and `pode_andar_direita`/`pode_andar_esquerda` (can walk right/left). The six languages use their own syntax; Go uses `for`, and Rust accepts `for`, `while` or `loop`. HTML/CSS still use JavaScript with an explicit notice.

The server analyzes the code before the isolated run. Existing parsers serve JavaScript, TypeScript, Python, Rust and Java; the Go analysis excludes comments, regular strings, raw strings and runes before identifying structures. The instrumentation records conditions reached and iterations per loop. Internal markers are removed from the animation and invoking them explicitly is refused. This checks the learning activity; isolating the code is still the responsibility of the existing executor.

The level comes from the creature of the persisted battle, not from the client. New IDs `code-l2-*` and `code-l3-*` keep the requirement when the turn is resumed. Earlier IDs and the legacy crystals challenge can still be answered with their original rules. Testing still does not consume a turn or cause damage; confirming uses the result calculated on the server.

## Check

### Luck, equipment and turn recovery

Choosing a skill draws on the server a uniform integer from 0 to 99. Without equipment, 0–49 applies the blow immediately and 50–99 assigns an exercise. The assigned exercise and the skill are persisted; repeating the selection does not redo the draw. Direct blows use normal damage, healing, wear and counterattack, without incrementing the counter of correct answers of the quests. The existing limit of three daily victory rewards, of 15 coins and 30 XP each, remains.

The inventory and the equipped slots use the JSON that already exists in `RpgPlayer`, without a migration. Only items that belong to the player, are in the catalog and in the correct slot contribute to the attributes. Each slot accepts one item: amulets give +5/+10/+15 percentage points of luck, protections reduce the counterattack by 2/4/6 points, and relics add 10/20/30 HP. Healing respects the maximum life, and protection does not eliminate all damage. Changing defensive equipment is still blocked during an active battle; the title Caça-bugs (Bug Hunter) can be equipped even inside an already open code exercise. The skip action (`battle-skip`) is validated on the server, skips the exercise by applying the direct blow, does not count as a correct answer in quests and does not repeat the turn if the request arrives twice.

Each victory has a base drop chance of 50%, increased by the equipped luck. Level 1 creatures provide common items; level 2 adds rare ones; level 3 adds epic ones. Each item has weight 6/3/1, respectively. A new item is stored automatically, and a repeated one becomes five additional coins. The draw and the delivery are recorded in the same transaction as the victory, with a lock on the player's row and unique keys, including when no equipment drops. Repeating requests does not change the result or duplicate rewards.

Requests for old turns or ended battles return the current state with a notice. Compilation errors and executor failures return `codeRun.retryable`, with feedback in the console and without consuming the turn; they are not HTTP 400 gameplay errors. The code runs outside the transaction and the turn is checked again under the lock before the result is applied. Invalid requests are still subject to the API's validation.

The equipment atlas (`equipment.png`) contains nine frames of 32 × 32 px, with names and order shared in `equipment-sprites.json`. `scripts/build-mundinho-equipment.mjs` produces the editable `.ase` source and calls LibreSprite to export the PNG used on the web and in the app's offline package.

The luck/equipment revision passed 141 Mundinho tests, including the real HTTP route with simulated authentication, executor and database, repeated requests, a race during the run, item ownership and bonuses. The production build, lint without errors and web/mobile typechecks passed. The local captures cover the full/empty/locked inventory, base chances and drop at 1280/820/390/320 px in both themes, with the equip/unequip interaction. The review found and fixed the contrast of the result in the light theme; the final console check and axe recorded no failures in the cases exercised. This does not represent an authenticated test in production or on a physical device.

- Domain and component tests cover the 22 scenarios, levels, sensors, resuming, code without structures, words in comments/strings, inactive code and distinct loops run only once.
- Solutions were run with isolated JavaScript/TypeScript and local Python and Rust. Portable Go 1.27.3 and Android Studio's OpenJDK 21 compiled and ran four representative routes at the two advanced levels: 16 cases. The external service was unavailable in this check; it was not used as proof of execution.
- The atlas preserves the original anatomy and the earlier clothes/characters. The Mundinho content for the mobile WebView is regenerated by the existing builder with the new offline assets.
- The local captures in `.tmp/mundinho-learning-qa` use real components with synthetic data, at 1280/820/390/320 pixels, light/dark themes. The visual replay uses a simulated transport; the run and the requirements are checked separately by the domain tests. This does not prove an authenticated production session or use on a physical device.

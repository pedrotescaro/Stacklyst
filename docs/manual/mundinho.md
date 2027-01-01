# Mundinho: exploration, appearance, economy and combat

## Responsibilities

`AdventureHub.tsx` coordinates screens and actions; `World.tsx` simulates movement/camera/interactions; `PixelArt.tsx` assembles sprites; `Portrait.tsx` presents portraits; `WorldDialogue.tsx` handles conversations. CSS and assets draw; `src/lib/mundinho/repository.ts` decides coins, inventory and combat against creatures.

`types.ts` contains contracts and catalogs. `world.ts` uses `geometry.json` for dimensions, obstacles, scenery and depth. `worldDepth` orders objects by the position of their feet. Treetop and trunk have different roles: do not turn the whole tree image into a solid area.

## Exploration

WASD/arrows or the touch control move the character. E/Space and the action button interact with a nearby target. Dialogues pause movement and return focus when closed. The camera follows the same simulation as the character.

The clearing contains Ada, a sign, a chest and the arena hole. Original creatures appear periodically; encounters 4, 5 and 10 stay visible. The level requirement is also checked on the server. When returning from the arena, the position is outside the hole to avoid going back in by accident.

## Avatar and items

`RpgPlayer.avatar` keeps skin, eyes, hair, clothes, accessories and options such as gender and custom color. Each layer points to a row of the atlas. Portrait, profile image and small character are not a single interchangeable file.

Buying and equipping check the catalog/inventory on the server. Changing an index in the client does not grant ownership. `equipment.ts` calculates health, protection and luck; cosmetics have a visual role. Equipment changes during combat follow their own restrictions.

## Coins and chest

The balance is in `RpgPlayer`; `RpgTransaction` records entries with a unique key per user/operation. Activities, check-in, missions and wins have their own criteria. The statement explains where the balance came from.

The chest pays 10 coins a day according to the database clock and the Brasília day. It is closed beforehand, animates after confirmation and stays open for that day. Repeated requests do not pay again. A network failure must not confirm a credit. See [daily chest](../quality/mundinho-daily-chest.md).

## Creatures and evaluation

Starting a battle saves the creature, language, level and maximum health. The catalog covers levels 1 to 5 and the level 10 Titã do Vazio (Void Titan) with 240 HP. The player's level comes from the official XP; it does not replace the enemy's level.

`rules.ts` resolves attacks/counterattacks. `codeChallenges.ts` defines scenarios by language and learning stage; `codeChallengeStructures.ts` checks the structures that ran. Words in comments do not satisfy a conditional/repetition requirement. `CodeBattle.tsx` edits, runs and plays back the trace.

Learning stage and creature level are different: the stages up to 3 represent sequence, conditionals and repetition. A level 10 creature does not imply ten syntactic stages. Luck, direct attacks and exercises have their own handling on the server; the interface does not decide the damage.

## Multiplayer

The hole leads to the private arena for two. Friends have to follow each other and not be blocked. The host invites, the other person accepts in the interface, and both confirm the start. Each participant keeps the language chosen when entering Mundinho.

`arena.ts` checks identity, participation, friendship, movement, turn and execution; `arena-rules.ts` gathers pure rules; `arena-types.ts` defines contracts; `MultiplayerArena.tsx` presents lobby/presence/combat. The `arena` action goes through the `/api/mundinho` API, using the session's user.

Presence uses HTTP snapshots, not a WebSocket connection. Position and direction are validated; names and clothes come from the database. Monotonic versions prevent old responses from overwriting new state. Acceptances use locks in a consistent order to prevent concurrent entry into different rooms.

The arena uses the same game window as the forest. The “Convidar amigo” (Invite a friend) / “Adversário e batalha” (Opponent and battle) button opens a pop-up with avatar, name, language, level and the bonuses captured in the match, as well as the invitation and the confirmation/rematch. Escape or Close returns focus to the map; movement pauses while the pop-up is open.

Each player has 100 HP plus the relic bonuses. The same three attacks used against bugs are available: Aplicar conceito (Apply concept, 30 damage), Depurar (Debug, 18 damage and healing of up to 20 HP) and Refatorar (Refactor, 45 damage and 8 HP of wear). The target's protection reduces damage (minimum 1). Healing respects maximum health, failing the exercise does not apply the effects, and wear can defeat the attacker. The base chance of an exercise is 25%; amulets reduce it, and an equipped Caça-bugs (Bug Hunter) brings it to zero. Both players' bonuses are fixed by the server at the start of the match. The server keeps the chosen attack until the exercise is resolved, without allowing the skill to be swapped or the draw to be repeated; running is a preview, submitting ends the turn. There are two minutes per turn. Each round adapts the same scenario to the languages. Equipment works in PvP; this mode gives no XP/coins. Win, tie, forfeit, disconnection and rematch have persisted rules.

The battle uses `battle-background.png`, shared with creatures: you at the bottom left facing right; the opponent at the top right facing down, showing their face. The position is relative to the observer, not to the host role. The underground scenery stays in the lobby.

See the [multiplayer and persistence protocol](../quality/mundinho-multiplayer.md) for limits, timings, migration and test evidence.

## Art, sound and mobile

The `build-mundinho-*` and `refine-mundinho-sprites.mjs` scripts generate/export assets. `artifacts/mundinho` keeps editable sources; `public/assets/mundinho` contains production files. Arena and hole are exported by LibreSprite. Regenerating an atlas requires checking cells, transparency and the metadata consumed by the interface.

`battleAudio.ts` manages sounds/preferences. Reduced motion keeps confirmation without requiring long animations. In the app, `build-mundinho.mjs` packages components/assets and `AdventureScreen.tsx` forwards calls through the authenticated bridge. Embedded art does not make multiplayer available offline.

## Common changes

- Creature: catalog, reachable position, sprite, requirement, health, damage and map/server consistency.
- Reward: catalog, stable key, statement, transaction and concurrent replay.
- Challenge: versions by language, instrumentation, correct/incorrect trace and executor failure.
- Multiplayer: two identities, someone else's invitation, expiry, block, reconnection, duplicated attack and simultaneous acceptances.

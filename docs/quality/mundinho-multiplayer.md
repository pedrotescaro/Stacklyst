# Mundinho: multiplayer arena and creature levels

## Delivered flow

The hole with a staircase is at `(600, 430)` in the clearing. Approaching and interacting, or walking over it, opens the underground arena. The exit returns to a position outside the hole, avoiding an unintended teleport back.

The arena is private for two players. The host sees up to 100 mutual friends, excluding blocks in both directions. The guest receives an invitation in Mundinho, accepts it and enters the same room. Invitations expire in five minutes; the entry list updates every eight seconds while the screen is visible. No email or push is sent.

Names come from the profile's saved display name, with a fallback to the username. The full avatar comes from `rpg_players.avatar`: clothes, skin, hair, custom color, eyes, gender and accessories. Identity and appearance are not accepted in the movement packets.

Presence uses authenticated snapshots over HTTP, with a new request 600 ms after the previous one ends. The friends list is queried again every 12 snapshots. The server validates scenery limits and displacement; the other avatars interpolate the movement. A hidden tab stops the polling. Offline is indicated after 30 seconds; a battle resolves a prolonged disconnection after 90 seconds.

The arena window has the same dimensions as the clearing, without a side panel. The invitation, the opponent's data and the result/rematch are in a native `dialog`, opened by the button over the map or by the swords action without a target. The modal traps focus, pauses walking and can be closed by button, Escape or a click on the background. The battle controls use the same names, effects and styles as the three attacks used against the bugs.

## Combat

Each participant keeps the language chosen on entering Mundinho. Both confirm the start. One's own equipment in the correct slot works for both: base life of 100 HP plus relics; the three attacks of `rules.ts` are shared with the creatures. Aplicar conceito (Apply concept) deals 30, Depurar (Debug) deals 18 and heals up to 20 HP, Refatorar (Refactor) deals 45 and wears 8 HP. Protection reduces the damage received, down to a minimum of 1. Healing respects the maximum; an error or expiry does not apply the effects. Wear can also end the match with the attacker's defeat. The base chance is 75% of a direct blow and 25% of an exercise, reduced in percentage points by amulets; Caça-bugs (Bug Hunter) equipped skips exercises. The bonuses are captured by the server when the start is confirmed and renewed in the rematch. The chosen attack and the draw of an exercise are tied to the turn, without rerolling by repeating the request. Running is only a preview. Each turn has two minutes; when it expires it passes to the opponent. After 20 turns whoever has more life wins, with a tie when the lives are equal.

Both receive the same scenario per round, translated to their own language. The learning stage uses the lower level of the participants, up to the existing stage 3 of conditionals and repetitions. The compiler and the trace validation are the same as in the combat against creatures. An infrastructure failure preserves the turn. The solution and the opponent's code are not handed over.

A submission states room, match, turn and challenge. The server checks everything before running and again under a row lock before applying the damage. The compiler runs outside the transaction. Repeated or late requests do not repeat the blow. Giving up resolves the other player's victory; both can confirm a rematch. PvP does not grant coins/XP to avoid repeated rewards between the same accounts.

## Creatures

The forest catalog now covers levels 1, 2, 3, 4, 5 and 10. Sentinela de Ferro (Iron Sentinel) is level 4, Chama Indomável (Untamed Flame) is level 5 and Titã do Vazio (Void Titan) is level 10. These three encounters remain visible. The boss has 240 HP, a counterattack based on level 10 and a higher turn limit; the level requirement is also validated on the server.

`enemyLevel` and `enemyMaxHp` are saved when the battle starts. Entry, combat, exercise selection, drops and the interface use the level of the encounter. The labels explicitly distinguish “Inimigo” (Enemy) from “Seu nível” (Your level). Battles inserted by old clients, which omit the snapshot and receive the database default, keep the correct level of the catalog.

## Persistence and art

Migration: `20261102180000_mundinho_multiplayer_arena`. It creates `rpg_arena_rooms`, host/guest/invitation indexes, references to users, constraints on languages/distinct participants and the creature snapshots. RLS is enabled, without direct access for `anon`, `authenticated` or `PUBLIC`; the API checks session, origin, participation, mutual friendship and blocks. Removing the friendship or blocking prevents continued use of the room.

The migration was rehearsed with a rollback and applied by the PostgreSQL client in a single transaction, with the file's SHA-256 checksum recorded in the Prisma history. The native migration mechanism did not connect in this environment. The old pending migration `20260914233000_add_event_challenges` was excluded from this application.

`node scripts/build-mundinho-arena.mjs` generates the original art and exports it through LibreSprite:

- `public/assets/mundinho/arena.png`: 768 × 512 px scenery.
- `public/assets/mundinho/portal-hole.png`: six frames of 64 × 48 px.
- `artifacts/mundinho/libresprite/arena/`: layered ASE sources, metadata and the origin manifest.

The mobile bundle includes both assets and uses the existing authenticated bridge. The arena does not depend on a direct connection from the WebView to the database.

## Validation and limits of the evidence

Unit tests check movement, teleport, creature level/life, drawing of the remote avatar and the authenticated dispatch of the API. The PostgreSQL integration uses temporary users and a real JS/TS run to check a full match, concurrent submissions, preview, victory, rematch, giving up, blocks and expired invitations.

The interface check uses two isolated Chromium contexts, at 1280 px and 390 px, the real interface and the real services on PostgreSQL. The identities are injected by a test server restricted to localhost; this test does not replace Supabase login or prove a production deployment. The test accounts are removed at the end. Remote compilers of the other languages and physical devices were not exercised in this flow.

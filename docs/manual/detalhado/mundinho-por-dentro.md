# Inside Mundinho: world, economy and combat

## Structure

[AdventureHub](../../../src/components/mundinho/AdventureHub.tsx) coordinates views such as the entrance, clearing, inventory, battle and arena. [World](../../../src/components/mundinho/World.tsx) presents the scenery, movement, interaction and characters. The domain is in `src/lib/mundinho`; the authenticated API is at `/api/mundinho`.

The actions form discriminated unions: each object has a `type` and the fields compatible with that action. The repository's Zod schema validates limits and alternatives. So buying, equipping, answering and moving do not share a free payload without a contract.

## Economy: three different records

| Data              | Responsibility                                                   |
| ----------------- | ---------------------------------------------------------------- |
| `RpgPlayer.coins` | The player's current balance                                     |
| `RpgTransaction`  | History of credits/debits with a key per user                    |
| `sourceCoins`     | Milestone of the reconciliation of coins that come from learning |

The `credit` function uses the user/key uniqueness so the same event is not credited twice. Updating only the balance without recording the source would break the ability to verify repetition and the statement.

The repository reconciles eligible completions of exercises and curriculum attempts. The base value observed in this flow is five coins per counted activity; it compares the accumulated source with `sourceCoins` and credits only the positive difference. It does not grant five coins for any click or repeated run.

## Chest and check-in

The day is calculated by `dayKey` in the `America/Sao_Paulo` time zone. The clearing's chest grants 10 coins with the key `chest:forest:<dia>`. Simultaneous/repeated requests for the same day find the same key. There is compatibility with the legacy receipt of the first chest when it was claimed on that day.

The check-in has its own `lastCheckin`, streak and reward cycle. It is not another name for the chest. Skipping days can change the calculated streak; reopening the screen does not create another day.

In the interface, confirmation, opening and claimed state are different phases. If the server did not confirm the credit, the animation cannot claim that the coins were received. The sprite source and its export are separate from the RPG's financial statement.

## Inventory and equipment

A purchase looks up the item in the cosmetics or equipment catalogs and calculates the price on the server. Ownership is represented in the inventory; equipping requires slot compatibility. An ID freely sent by the client does not grant the item.

`equipmentStats` considers only IDs present in the inventory and in the right slot. It calculates maximum health, protection, luck, direct attack and drop. The current limits include base health 100 with the vitality bonus limited to 50 and protection limited to 8.

| Calculation                           | Current rule                        |
| ------------------------------------- | ----------------------------------- |
| Regular direct attack                 | `min(100, 75 + sorte)`              |
| Exercise                              | `100 - chanceDireta`                |
| Caça-bugs (Bug Hunter) owned/equipped | 100% direct attack                  |
| Drop                                  | Base 50% plus luck, in its own flow |

Luck is expressed in percentage points. A bonus of 10 takes the direct chance from 75% to 85%, not to 82.5%. The exercise chance drops to 15%. The equipment draw still depends on pool/rarity/level; it is not the same operation as the exercise draw.

## Creatures and levels

The map declares creatures and positions. The battle saves the identity of the encounter and its numbers, including the enemy's level and maximum health. The player's level, derived from the official XP, is used for access and presentation; it must not replace the level of the encounter.

The catalog includes levels 1, 2, 3, 4, 5 and 10. `creatureStats` calculates maximum health as `100 + max(0, level - 3) * 20`. So level 10 has 240 HP. The creature turn limit also scales: `max(12, nível * 2 + 4)`. In both formulas, “nível” is the creature's level.

The `canChallengeCreature` function compares the player's and the creature's levels. The interface message helps explain the lock; the relevant protection also has to exist in the server action. The catalog and the snapshot make the level shown in the world consistent with the one used in combat.

## Attacks against creatures

Attacks are defined in `SKILLS`:

| ID       | Name                             | Damage to the target on a hit | Effect on the attacker |
| -------- | -------------------------------- | ----------------------------- | ---------------------- |
| `strike` | Aplicar conceito (Apply concept) | 30                            | No bonus of its own    |
| `focus`  | Depurar (Debug)                  | 18                            | Heals up to 20 HP      |
| `burst`  | Refatorar (Refactor)             | 45                            | Wear of 8 HP           |

In combat against a creature, `resolveTurn` also calculates the enemy's counterattack when it survives: damage according to hit/miss, level and protection. This same counterattack routine must not be automatically applied to PvP, where players explicitly alternate.

Code scenarios evaluate movement/trace and the required structures. Writing the name of a structure in a comment does not prove it was used. Instrumentation and trace playback help students see what their solution actually ran.

## Arena: entry and invitation

The portal leads to a private room for two participants. The host consults mutual friends and invites an eligible account; the invited person accepts through the interface. Blocking and losing the required relation are checked on the server. The invitation is valid for five minutes.

`RpgArenaRoom` persists participants, invitation, presence, positions, version and match. The API derives name, full avatar, language and level from the authorized sources. The movement packet contains position/direction/walking state, not a new identity or inventory.

The pop-up brings together the opponent and the invitation/ready/rematch actions, letting the map use the same window as the clearing. Opening the dialog pauses walking; closing it returns focus through the browser's dialog interaction.

## Presence and movement

The implementation uses HTTP snapshots. The next request is scheduled after the previous one, instead of starting requests without a limit. The client's periodic synchronization uses approximately 600 ms between request completions; the social list updates less often. A hidden tab suspends the corresponding polling.

The server checks the walkable area and that the movement is compatible with the elapsed time. The client interpolates other avatars. Responses with an old version of the same room are ignored so the world does not “go back in time”. HTTP polling and visual interpolation are not a real-time game connection without latency.

## Start of the match and equipment

Both players have to confirm they are ready. At the start, the server queries both players' inventory/equipment, calculates the bonuses, saves `stats` and initializes HP according to maximum health. Changing equipment outside that snapshot does not change the match retroactively. The rematch gets a new snapshot.

The draw of the first player and of the attacks is done on the server. The attack action states room, match, turn and skill. Requests from an old turn do not repeat damage.

## PvP turn

1. Check whether the match is active and the requester is the actor of the turn.
2. Choose `strike`, `focus` or `burst`.
3. Draw a direct attack or an exercise with the captured bonuses.
4. If direct, apply the effect and alternate the turn.
5. If an exercise, store `exerciseTurn` and the chosen skill.
6. Running is a preview; submitting a valid solution resolves the turn.
7. Repeating the attack after the draw does not change the skill or redo the chance.

External compilation happens outside the room transaction. When it returns, the server checks the match, the actor and the turn again. This protects against a solution that finished after an expiry, an exit or another closing.

## Damage, healing and end of PvP

The attack's damage is reduced by the opponent's protection, with a minimum of 1. Depurar (Debug) heals only on a hit, respecting the maximum; Refatorar (Refactor) applies its own wear. A failure/expiry does not apply the effects of a hit. Wear can reduce the attacker's own health to zero.

Each turn lasts 120 seconds. Zero HP ends the match; on reaching the limit of 20 turns, comparing HP defines the winner or a tie. Leaving and disconnecting have their own resolution in the service. A player offline for longer than the tolerance cannot hold the match indefinitely.

PvP does not hand out coins or XP. These are practice and social matches; rewards from the economy, from creatures and from competitive duels must be documented separately.

## Presentation and appearance

The battlefield uses `battle-background.png`, also used with creatures. For each observer, their character is at the bottom left looking right, and the opponent at the top right looking down. The frame of reference is the observer, not the host.

The avatar preserves clothes, skin, hair, custom color, eyes, gender and accessories according to the contract. The name above the character uses the authorized display name. The appearance of the social profile is not necessarily the same object as the RPG character.

## Art and mobile

LibreSprite is used to produce/export pixel art assets; editable sources are in `artifacts/mundinho`, and production files in `public/assets/mundinho`. Atlas, cells, directions and transparency must stay compatible with the components that use them.

On mobile, the Mundinho build generates the embedded document and includes the art. The native bridge forwards authenticated operations. Changing a component/asset requires regenerating the document, but that does not replace generating an installable app or testing a physical device.

## Maintenance points

When changing probabilities, test the limits of the draw and not just one example. When changing an attack, check damage, healing, wear, protection, self-defeat, logs and both modes. When changing presence, test old requests, a hidden tab, reconnection and exit. When changing the economy, check uniqueness, balance, statement and legacy events.

Sources: [RPG repository](../../../src/lib/mundinho/repository.ts), [equipment](../../../src/lib/mundinho/equipment.ts), [rules](../../../src/lib/mundinho/rules.ts), [arena](../../../src/lib/mundinho/arena.ts), [arena rules](../../../src/lib/mundinho/arena-rules.ts), [documented protocol](../../quality/mundinho-multiplayer.md).

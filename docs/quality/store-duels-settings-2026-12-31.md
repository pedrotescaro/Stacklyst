# Store, duels and settings

## New pieces

- `Pills`: a choice among a few options, with a sliding marker. `tabs` changes the button role to tab.
- `BotSheet`: a question asked by the robot. It traps focus, closes with Esc and returns focus on exit.
- `VersusStage`: the two sides of a duel, with the robot in the middle.
- `ItemCard`, `Store` and `Wallet`: Mundinho's store, inventory, balance and statement.
- `AccountSettings` and `Settings.module.css`: the account form and the style of all settings panels.

## Fixed defects

- Cancelling the deletion of a duel still deleted the duel.
- "Vagalumes" (Fireflies) and "Moldura dourada" (Golden frame) were sold without changing anything on the screen.
- Three outfits had the name of one color and the drawing of another.
- A failure when uploading the profile cover showed no error.
- If the account did not load, settings showed an empty form that could erase the profile. Now a warning appears with "Tentar de novo" (Try again).
- A failure when logging out showed no error.

## Access

`src/lib/supabase/reachable.ts` checks whether Supabase answers before the GitHub or Google login leaves the site. This way people see a warning on the page itself, not a browser error. It does not fix a paused project: that can only be done in the Supabase dashboard.

## Limits of the verification

The check used real components with sample responses, in Chromium, at 360, 390, 800, 1024, 1280 and 1440 px. It does not cover a real account or a physical device.

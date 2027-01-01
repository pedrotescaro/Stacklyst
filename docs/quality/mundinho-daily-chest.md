# Daily chest of the clearing

> Update of December 31, 2026: the chest and the signpost now come from `scripts/build-mundinho-creatures.mjs`. See [Mundinho's new art](mundinho-art-2026-12-31.md).

The chest grants 10 coins once a day per player. The date comes from the database clock, in the `America/Sao_Paulo` time zone. The claim uses `chest:forest:AAAA-MM-DD`, the existing balance/statement transaction and the lock on the player's row. Repeating the request returns `awarded: false`, without repeating the credit. An old claim in `chest:forest:first` made on the same day is also respected.

The API's `chest` state reports day, availability and reward; claim requests also report whether there was a new credit. The interface only confirms coins after that response. The chest is closed before the claim, runs the opening once and stays open that day, including when returning to the map or reloading. Mundinho's existing refresh looks for the new day every minute and when returning to the window.

## Art

- `scripts/lib/mundinho-chest-art.mjs`: original pixel art of wood and brass, with eight frames of 48 × 48 px and a transient coin and shine.
- `node scripts/build-mundinho-props.mjs`: creates the editable document and uses LibreSprite to save/export the assets.
- `artifacts/mundinho/libresprite/props/chest.ase`: editable source with shadow, chest and effects in layers.
- `public/assets/mundinho/chest.png`: 384 × 48 px RGBA atlas used by the map.
- `chest-closed.png` and `chest-open.png`, in the same folder: static states extracted without resizing from the atlas exported by LibreSprite.

The opening uses CSS `steps(7)` for 700 ms, followed by the balance confirmation. Reduced motion shows the final state and the confirmation without waiting for the animation. The animation is not repeated when the claim already happened in another session.

## Local verification

Tests cover the credit, repetition, reload, limited history, transition from the old claim, midnight in Brasília, independence from the check-in, a transport failure and a new attempt. The Chromium check with the real map component and a simulated transport covers 1280 px desktop, 390 px phone, the animation's progress, the open state, repetition, reduced motion and no overflow/JavaScript errors. This check does not prove an authenticated claim in production.

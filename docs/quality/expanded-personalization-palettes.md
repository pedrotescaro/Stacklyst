# Expanded personalization palettes

The palette shared by profile and chat offers 48 colors, keeping the 21 earlier options. Mundinho's hair picker combines the six existing tones, six new natural tones and the shared palette, for a total of 59 distinct options. Selection still uses ready-made swatches, with a name or hexadecimal value, a selection indicator and keyboard navigation.

The indexes of the six original tones and the existing sprites were preserved. New tones are saved in the optional `hairTint` field of the avatar JSON, validated as a six-digit hexadecimal on the server. Going back to an old tone removes that field and restores its original index. Hairstyle, skin, eyes, clothes and accessories remain independent of the color choice.

The renderer applies the new color only to the hair layer, using the pixels and shadows of the silver variant. The channel transfer preserves the outline and transparency, and follows the four directions and the existing animations. The appearance of the world's guide stays fixed even when the player uses a new color.

## Verification on October 29, 2026

- Tests cover compatibility of the six indexes, changing the tone without changing the hairstyle, removing the tint, shadows and outlines, server validation, persistence and reloading the avatar.
- The profile editor tests also check the compatibility of the expanded shared palette.
- The production build, the code execution smoke test and the type check passed. ESLint of the changed code files passed without errors.
- The visual fixture uses the real editor and sprites, with local demonstration state. The pixel check compares silver and blue in the four directions, with a tolerance of one RGB unit for the rounding of the browser's filter, and confirms that the lower part of the character does not change.

The local logs are in `.tmp/hair-palette-*.log` and the captures in `.impeccable/review/hair-palettes/`. The change does not require a schema migration. The persistence test uses the repository with a simulated transaction and the editor's local transport; it does not represent authenticated validation in production or of a new native app.

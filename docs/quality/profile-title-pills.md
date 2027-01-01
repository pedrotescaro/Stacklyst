# Rounded, filled titles

Update of October 30, 2026. The shared web component `ProfileTitle` uses a pill shape and an opaque background in the title's original color. The text and the icon receive a color with a minimum contrast of 4.5:1. “Iniciante” (Beginner) still has no icon.

The presentation is shared by profile, personalization preview, posts, replies, notifications and ranking. Titles no longer depend on the page's background color to define their appearance.

Validation: 53 existing tests passed in the nine areas/components checked, in addition to ESLint (no errors, only existing warnings about images), TypeScript of the build, the production build and the executor's smoke test. The local fixture rendered 35 badges, covering the default catalog, additional colors and a long name, at 320, 390 and 1440 px in the light and dark themes. All had an opaque background and a 999 px radius; Axe found no WCAG A/AA violations and there was no horizontal overflow. Captures and metrics: `.impeccable/review/title-pills/`.

The visual check uses the real components in a local fixture, without authenticated E2E in production. There was no change to the schema or to persisted data.

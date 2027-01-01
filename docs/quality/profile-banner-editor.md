# Profile banner editor

Update of November 20, 2026. The editor gained the GIF type, which searches KLIPY (`NEXT_PUBLIC_KLIPY_API_KEY`). The chosen GIF is saved as `mode: 'image'` with the KLIPY CDN URL (`static*.klipy.com`), without a migration and compatible with the mobile app. Under KLIPY's rules, the search and the media load directly from the browser and the GIF is not rehosted; the server accepts only URLs from that CDN in addition to the account's own uploads. The same applies to GIFs in posts and replies, which used to be downloaded from GIPHY and re-uploaded to our storage.

Update of October 30, 2026. The avatar area overlapping the banner intercepted the camera click. The cover control now sits above that area, with a circular 44 px button.

The editor offers Padrão (Default), Cor sólida (Solid color), Degradê (Gradient, two colors) and Imagem (Image). The solid color uses the shared palette of 48 colors. In the gradient, the Primeira cor (First color) and Segunda cor (Second color) controls select which color the palette will change. The preview changes immediately and the changes are published by the profile's Salvar alterações (Save changes) button. Cancelar (Cancel) discards the draft. Upload, image positioning and restoring the default remain available.

## Validation

- 38 focused tests passed: independent color selection, sending the preferences, reopening the saved profile, cancellation and regressions of the contextual editor and the shared palette.
- 17 tests with local PostgreSQL passed, including two new cases that persist the solid/gradient modes, remove the old image and check the reads of the owner and of the public profile. Synthetic data was removed at the end.
- TypeScript, ESLint (no errors; existing warnings about images), the production build and the executor's smoke test passed.
- Local fixture with the real component at 320, 390 and 1440 px: the hit testing test confirmed the interception with the old layer and the correct click after the fix. The camera and color swatches measure 44 px; there was no horizontal page overflow. The solid and gradient modes remained after reloading the fixture.
- Axe found no WCAG A/AA violations in the editor in the light and dark themes. Captures and report: `.impeccable/review/banner/`.

The fixture simulates the API and the reload; real persistence was checked separately on local PostgreSQL. No authenticated E2E in production or test on a physical device was done. The implementation reuses the existing schema and service, without a migration.

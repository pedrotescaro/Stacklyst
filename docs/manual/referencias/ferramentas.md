# Código: ferramentas

[Índice](README.md) · [Manual](../README.md)

## scripts/audit-learning-db.cjs

Fonte: [scripts/audit-learning-db.cjs](../../../scripts/audit-learning-db.cjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

## scripts/build-brand-assets.mjs

Fonte: [scripts/build-brand-assets.mjs](../../../scripts/build-brand-assets.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `simplify`, `brandGeometry`.

Integrações/imports externos: `node:fs/promises`, `node:path`, `sharp`.

## scripts/build-mundinho-arena.mjs

Fonte: [scripts/build-mundinho-arena.mjs](../../../scripts/build-mundinho-arena.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `pillar`, `portal`.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-battle-background.mjs

Fonte: [scripts/build-mundinho-battle-background.mjs](../../../scripts/build-mundinho-battle-background.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `platform`.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-challenge-sprites.mjs

Fonte: [scripts/build-mundinho-challenge-sprites.mjs](../../../scripts/build-mundinho-challenge-sprites.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-creatures.mjs

Fonte: [scripts/build-mundinho-creatures.mjs](../../../scripts/build-mundinho-creatures.mjs)

Desenha os nove inimigos (parado, ataque, dano e derrota), o baú e a placa. Cada um vira um projeto `.ase` em `artifacts/mundinho/libresprite-v2/enemies/`, e o LibreSprite exporta as folhas usadas no site.

## scripts/build-mundinho-environment.mjs

Fonte: [scripts/build-mundinho-environment.mjs](../../../scripts/build-mundinho-environment.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `crown`, `trees`, `cabin`, `pond`, `flowers`.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-equipment.mjs

Fonte: [scripts/build-mundinho-equipment.mjs](../../../scripts/build-mundinho-equipment.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `sharp`.

## scripts/build-mundinho-libresprite.mjs

Fonte: [scripts/build-mundinho-libresprite.mjs](../../../scripts/build-mundinho-libresprite.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `toPngFile`, `hexToRgba`, `rand`, `drawDirtCircle`, `drawWindow`, `function`, `drawTreeStump`, `drawSignpost`, `drawChest`, `drawFlower`, `drawChibiToCanvas`, `p`, `r`, `SKIN_PALETTES`, `constructor`, `setPixel`, `fillRect`, `drawCircle`, `drawOutlineRect`.

Integrações/imports externos: `node:fs`, `node:path`, `node:child_process`, `sharp`.

## scripts/build-mundinho-portraits.mjs

Fonte: [scripts/build-mundinho-portraits.mjs](../../../scripts/build-mundinho-portraits.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `accessory`.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`, `./lib/mundinho-portrait-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `typescript`, `sharp`.

Comentários de contrato presentes na fonte:

> Original 96 × 112 pixel portraits, authored in layers and exported by LibreSprite.
> Palette indices match the existing world avatar. No generated approximations of
> a 32px walking sprite: these are separately drawn faces, clothes and accessories.

## scripts/build-mundinho-props.mjs

Fonte: [scripts/build-mundinho-props.mjs](../../../scripts/build-mundinho-props.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `signpost`, `leaf`, `habitats`.

Dependências locais declaradas: `./lib/mundinho-pixel-art.mjs`, `./lib/mundinho-chest-art.mjs`.

Integrações/imports externos: `node:fs/promises`, `node:path`, `node:child_process`, `sharp`.

Substituído por `build-mundinho-creatures.mjs` e `build-mundinho-world.mjs`; só roda com `--force`.

## scripts/build-mundinho-world.mjs

Fonte: [scripts/build-mundinho-world.mjs](../../../scripts/build-mundinho-world.mjs)

Desenha o cenário do Mundinho: clareira, árvores, casa, pedras, capim, escadaria, fenda e os fundos de batalha e arena. Com `--pond`, imprime as faixas de colisão do lago.

## scripts/build-native-brand-icons.mjs

Fonte: [scripts/build-native-brand-icons.mjs](../../../scripts/build-native-brand-icons.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `node:path`, `sharp`.

## scripts/build-platform-reference.mjs

Fonte: [scripts/build-platform-reference.mjs](../../../scripts/build-platform-reference.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `walk`, `responsibility`, `symbols`.

Integrações/imports externos: `node:fs/promises`, `node:path`.

## scripts/build-system-handbook.mjs

Fonte: [scripts/build-system-handbook.mjs](../../../scripts/build-system-handbook.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `visit`, `walk`.

Integrações/imports externos: `node:fs/promises`, `node:path`, `node:crypto`, `node:child_process`, `typescript`.

Comentários de contrato presentes na fonte:

> Builds documentation only. Never connects to a database or executes application actions.

## scripts/build-web-icons.mjs

Fonte: [scripts/build-web-icons.mjs](../../../scripts/build-web-icons.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `sharp`.

## scripts/check-code-execution-build.mjs

Fonte: [scripts/check-code-execution-build.mjs](../../../scripts/check-code-execution-build.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `builtExport`, `through`, `parseRetryAfter`, `reverseString`.

Integrações/imports externos: `node:assert/strict`, `node:fs`, `node:module`, `node:path`, `@jridgewell/trace-mapping`.

## scripts/check-mundinho-body.mjs

Fonte: [scripts/check-mundinho-body.mjs](../../../scripts/check-mundinho-body.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:assert/strict`, `node:fs/promises`, `sharp`.

## scripts/check-platform-docs.mjs

Fonte: [scripts/check-platform-docs.mjs](../../../scripts/check-platform-docs.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `scan`.

Integrações/imports externos: `node:fs/promises`, `node:path`.

## scripts/check-system-handbook.mjs

Fonte: [scripts/check-system-handbook.mjs](../../../scripts/check-system-handbook.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `node:path`, `node:assert/strict`, `node:crypto`.

Comentários de contrato presentes na fonte:

> Checks documentation consistency without executing product flows.

## scripts/generate-mundinho-atlas.mjs

Fonte: [scripts/generate-mundinho-atlas.mjs](../../../scripts/generate-mundinho-atlas.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:module`, `node:fs/promises`, `node:url`, `node:path`, `react`, `react-dom/server`, `sharp`.

## scripts/lib/mundinho-chest-art.mjs

Fonte: [scripts/lib/mundinho-chest-art.mjs](../../../scripts/lib/mundinho-chest-art.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `chestArtwork`.

Dependências locais declaradas: `./mundinho-pixel-art.mjs`.

## scripts/lib/mundinho-pixel-art.mjs

Fonte: [scripts/lib/mundinho-pixel-art.mjs](../../../scripts/lib/mundinho-pixel-art.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `canvas`, `aseDocument`.

Integrações/imports externos: `node:zlib`.

## scripts/lib/mundinho-portrait-art.mjs

Fonte: [scripts/lib/mundinho-portrait-art.mjs](../../../scripts/lib/mundinho-portrait-art.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `createPortraitArt`, `body`, `clothes`, `eyes`, `hair`.

Dependências locais declaradas: `./mundinho-pixel-art.mjs`.

Comentários de contrato presentes na fonte:

> Hand-authored, single-pixel contours for the LibreSprite portrait documents.

## scripts/migrate-local-uploads.ts

Fonte: [scripts/migrate-local-uploads.ts](../../../scripts/migrate-local-uploads.ts)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `run`.

Integrações/imports externos: `fs`, `path`, `dotenv`, `@supabase/supabase-js`, `@prisma/client`, `@prisma/adapter-pg`, `pg`.

## scripts/publish-demo-community.ts

Fonte: [scripts/publish-demo-community.ts](../../../scripts/publish-demo-community.ts)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `main`.

Dependências locais declaradas: `../prisma/demo-profile-assets.json`, `../prisma/demo-community/content`, `../prisma/demo-community/publish`.

Integrações/imports externos: `dotenv`, `node:crypto`, `@supabase/supabase-js`.

## scripts/refine-mundinho-sprites.mjs

Fonte: [scripts/refine-mundinho-sprites.mjs](../../../scripts/refine-mundinho-sprites.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `canvas`, `exportAnimation`, `draw`, `sceneryObject`, `stamp`, `tree`.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `node:zlib`, `sharp`, `typescript`.

## scripts/render-system-handbook.mjs

Fonte: [scripts/render-system-handbook.mjs](../../../scripts/render-system-handbook.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `node:crypto`, `node:path`, `puppeteer`.

## scripts/update-demo-profile-assets.mjs

Fonte: [scripts/update-demo-profile-assets.mjs](../../../scripts/update-demo-profile-assets.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `dotenv`, `pg`, `node:crypto`, `node:fs/promises`.

Comentários de contrato presentes na fonte:

> Updates only the exact seed identities, preserving every other profile field.

## scripts/update-test-profile-photos.mjs

Fonte: [scripts/update-test-profile-photos.mjs](../../../scripts/update-test-profile-photos.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `dotenv`, `pg`, `node:fs/promises`, `sharp`.

Comentários de contrato presentes na fonte:

> Replace only the default photos of the explicitly listed test accounts.

## scripts/verify-administration-postgres.mjs

Fonte: [scripts/verify-administration-postgres.mjs](../../../scripts/verify-administration-postgres.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: `run`.

Integrações/imports externos: `node:fs/promises`, `node:os`, `node:path`, `node:child_process`, `pg`.

## scripts/verify-post-composer-postgres.mjs

Fonte: [scripts/verify-post-composer-postgres.mjs](../../../scripts/verify-post-composer-postgres.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `dotenv/config`, `dotenv`, `node:fs/promises`, `node:crypto`, `node:assert/strict`, `pg`.

## scripts/verify-profile-personalization-postgres.mjs

Fonte: [scripts/verify-profile-personalization-postgres.mjs](../../../scripts/verify-profile-personalization-postgres.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `node:child_process`, `pg`.

## scripts/verify-web-quality.mjs

Fonte: [scripts/verify-web-quality.mjs](../../../scripts/verify-web-quality.mjs)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

Integrações/imports externos: `node:fs/promises`, `node:path`, `node:module`, `puppeteer`.

## scripts/wait-for-db.js

Fonte: [scripts/wait-for-db.js](../../../scripts/wait-for-db.js)

Ferramenta executável de desenvolvimento/geração/verificação; leia efeitos e entradas antes de rodar.

Símbolos localizados: sem declaração nomeada reconhecida; ler a composição do arquivo.

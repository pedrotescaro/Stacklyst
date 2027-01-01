# Stacklyst technical and functional manual

Reference for the local code on November 3, 2026. It describes the implementation; it does not prove publication or production configuration. The chapters explain behavior; the inventories extract structure from the repository, without deducing rules from a function's name alone.

## In-depth documentation

The [detailed November edition](detalhado/README.md) brings together requirements, business rules, use cases, an explanation of the programming, real code excerpts, ERDs by domain and full sequences. It includes a presentation script based on the academic material provided.

## Reading guide

1. [Architecture and reading the code](arquitetura.md).
2. [Trails, curriculum, exercises and progress](trilhas.md), the site's learning core.
3. [Mundinho, economy, creatures and multiplayer](mundinho.md).
4. [Duels and automatic/human evaluation](avaliacao.md).
5. [Home page, community and personal features](comunidade.md).
6. [Jobs and recruiting](recrutamento.md).
7. [Events and hackathons](eventos.md).
8. [Development, security and operations](operacao.md).

## Searchable references

- [Files, symbols and local dependencies](referencias/README.md).
- [APIs and pages](referencias/apis.md).
- [Database: models, fields, relations and enums](referencias/banco.md).
- [Technologies, dependencies, commands and environment](referencias/tecnologias.md).

The scope covers the web, learning, community, administration and the mobile integration. It does not aim to explain third-party dependencies, generated files or every lesson text line by line. The catalog makes it possible to find most of the implementation code; the chapters go deeper into processes and decisions. Old tests and reports are dated evidence, not automatically current results.

Update the functional chapter when a rule changes. Run `node scripts/build-platform-reference.mjs` to refresh the inventories. Do not replace the review of the rules with automatically generated lists.

Run `node scripts/check-platform-docs.mjs` to check the destinations of the local links. The inventories are structural: the transcribed comments belong to the authors of the code and must be checked against the implementation when they diverge.

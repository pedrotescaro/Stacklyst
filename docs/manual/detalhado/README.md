# Complete documentation of how the system works and how it is programmed

Reading base: local Stacklyst code on **November 3, 2026**, after the editorial collection and the PvP changes. This edition complements the [manual by modules](../README.md) and preserves the earlier academic deliveries. It is not a statement that every environment was approved.

## How to use it

| Goal                                                          | Document                                               |
| ------------------------------------------------------------- | ------------------------------------------------------ |
| Understand the product, the actors and the journey            | [System overview](visao-do-sistema.md)                 |
| Learn the features, conditions and restrictions               | [Requirements and rules](requisitos-e-regras.md)       |
| Understand the learning core in depth                         | [How trails are programmed](trilhas-por-dentro.md)     |
| Understand economy, battles and multiplayer                   | [How Mundinho is programmed](mundinho-por-dentro.md)   |
| Understand posts, identity, ranking and personal features     | [Community and settings](comunidade-por-dentro.md)     |
| Understand companies, applications, events and current limits | [Jobs and events](vagas-e-eventos.md)                  |
| Understand execution, judging and human review                | [Evaluation and duels](avaliacao-e-duelos.md)          |
| Understand session, permissions, failures and operations      | [Contracts and operations](contratos-e-operacao.md)    |
| Learn to read and change the implementation                   | [Programming guide](guia-de-programacao.md)            |
| Consult the 24 goals and the reused behaviors                 | [Consolidated academic catalog](catalogo-academico.md) |
| Follow the technical excerpts of the implementation           | [Implementation scenarios](casos-de-uso.md)            |
| Relate FR, NFR, BR, cases and code                            | [Traceability matrix](matriz-de-rastreabilidade.md)    |
| Understand the modeling criteria                              | [Guedes reference](referencia-uml-guedes.md)           |
| Consult quality factors and how they are verified             | [System quality](qualidade-do-sistema.md)              |
| See responsibilities and persistence                          | [Modeling](modelagem.md)                               |
| Follow the communication between layers                       | [Sequences and code](sequencias.md)                    |
| Read excerpts from the implementation, with context           | [Commented code](codigo-comentado.md)                  |
| Prepare the course presentation                               | [Seminar script](seminario.md)                         |

The explanatory chapters are reviewed by hand. Use cases, code excerpts and ERDs are materialized by [build-system-handbook.mjs](../../../scripts/build-system-handbook.mjs), from the editorial catalog and the schema. Generation does not replace interpreting the rules.

## Coverage and limits

It includes the home page, authentication, trails, exercises, credentials, Mundinho, multiplayer, duels, evaluators, titles, notifications, ranking, chat, bookmarks, profiles, social relations, jobs, recruiting, events, hackathons, administration, the mobile app and editorial data.

The [implementation inventory](../referencias/README.md) locates files and symbols; the [database dictionary](../referencias/banco.md) presents models, fields and enums; the [technology inventory](../referencias/tecnologias.md) records dependencies and the actual commands. These inventories prevent a narrative summary from hiding parts of the code.

There are four levels of statement:

1. **Implemented:** behavior that can be identified in the source indicated.
2. **Conditional:** depends on a provider, credential, configuration, network or migration in the environment.
3. **Historical:** record of an earlier check or delivery, with a date.
4. **Limitation:** a capability that the model suggests, but whose full flow was not identified.

Names of screens, fields or enums must not be turned into supposedly finished features. An “interview” stage, for example, does not implement a video call by itself; a “hackathon” type does not implement repository submissions and judging on its own.

## Academic origin

The photograph of the board and the text provided by the user guide the organization: business activity → use cases → interface and requirements → classes/ERD → sequence → code → demonstration. The text also contains interface fragments and a previous tool response; those fragments are not Stacklyst requirements.

The [November academic review](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/README.md) brings together the Word documents, the presentation and the native Astah project. The 24 consolidated cases appear in the overview; technical steps remain in the flows and in the implementation scenarios. The approved business activities were preserved.

## Reproduction and maintenance

```sh
node scripts/build-platform-reference.mjs
node scripts/build-system-handbook.mjs
npx prettier --write docs/manual
node scripts/render-system-handbook.mjs
node scripts/check-system-handbook.mjs
node scripts/check-platform-docs.mjs
```

Rendering uses Puppeteer and a pinned version of Mermaid obtained over HTTPS; that step requires a network. The SVGs and sources already delivered can be read without running that command.

After changing a rule, review the chapter, the use case, the sequence, the excerpts and the implementation tests. Do not run seeds, migrations or external actions again just to update documentation.

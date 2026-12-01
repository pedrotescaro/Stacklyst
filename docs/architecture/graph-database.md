# Projeção de leitura em grafo

## Arquitetura

PostgreSQL é a fonte da verdade. Neo4j é a opção prevista para uma projeção de IDs e atributos necessários a filtros e ordenação. O ganho precisa ser demonstrado por consulta, incluindo ida ao Neo4j, hidratação e checagem de acesso no PostgreSQL. O critério de ativação é redução de pelo menos 30% no p95 em relação ao PostgreSQL otimizado.

## Mapeamento do schema

| Fonte no PostgreSQL                                  | Representação candidata e observações                                                                                                                                                                                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `User`, `Follow`, `UserBlock`                        | Nó de usuário por ID, `FOLLOWS` direcional com data e `BLOCKS` direcional. A regra de visibilidade verifica bloqueios nos dois sentidos. Seguir usa chave composta e bloquear remove os follows entre as duas contas.                                    |
| `Post`, `Answer`                                     | IDs em nós ligados por `AUTHORED` e `REPLIES_TO`. `Answer.post_id` aponta sempre para o post e `parent_id` identifica a resposta pai quando existe. Data, linguagem e audiência do post servem à seleção. Conteúdo e mídia são hidratados no PostgreSQL. |
| `PostVote`, `AnswerVote`, `Reaction`                 | `UPVOTED` só para valor `1`. `Reaction` registra tipo e data e existe para posts. Mudanças de valor em votos podem remover a relação positiva.                                                                                                           |
| `Bookmark`, `AnswerBookmark`                         | Relações salvas pelo usuário. O uso em ranking precisa justificar a projeção, pois são sinais privados.                                                                                                                                                  |
| `LanguageTrail`, enum `Language`                     | `STUDIES` por par usuário/linguagem. XP positivo ou atividade registrada é a regra atual de afinidade de estudo.                                                                                                                                         |
| Hashtags e menções                                   | Hashtags são extraídas de título e corpo por regex no PostgreSQL. Menções são extraídas do Markdown, resolvidas para IDs e usadas em notificações de acordo com a visibilidade. O schema não tem tabelas de hashtag ou menção.                           |
| `KnowledgeNode`, `KnowledgeEdge`, `UserNodeProgress` | Nós de conhecimento com estado de publicação. A direção da aresta vai do pré-requisito ao tópico dependente. `KnowledgeRelation` tem `REQUIRED`, `RECOMMENDED`, `RELATED`, `BUILDS_ON` e `COMBINES`. O progresso liga o usuário ao tópico pelo status.   |
| `LearningPath`, `LearningPathNode`                   | Pertencimento ordenado por `position`. Publicação e destaque influenciam a recomendação de aprendizagem. A descrição e o conteúdo de exercícios ficam no PostgreSQL.                                                                                     |
| `Message`, `Notification`                            | Dados privados e consultas diretas de caixa de entrada. Permanecem no PostgreSQL. Vagas, duelos, auditoria, ENADE e submissões de exercícios seguem o mesmo modelo transacional.                                                                         |

`User`, `Post` e `Answer` não têm marcador de soft delete no schema atual. Exclusões físicas e cascatas precisam se refletir na projeção. Se um marcador de remoção lógica for introduzido, ele precisa invalidar o nó e suas relações da mesma forma.

## Contratos a preservar

- **Quem seguir** combina rede de segundo grau, afinidades, interações e descoberta. `getFollowRecommendations` reaplica bloqueio, self, exclude e follows na hidratação.
- **Feed Para você** pagina por `created_at DESC, id DESC` antes de chamar `rankRecentFeedPage`. Todos os posts visíveis continuam alcançáveis, e o cursor vem do bloco cronológico. Um experimento de candidatos fora do bloco precisa preservar alcance, contagem de novos posts e compatibilidade de cursor durante fallback.
- **Sugestões em comum no perfil** ainda não têm um caminho de leitura existente. As contagens atuais vêm de consultas diretas em `Follow`. Um experimento para “seguido por” precisa de uma consulta PostgreSQL equivalente como referência.
- **Aprendizado** monta mapa, exercícios e trilhas inteiros em `getKnowledgeMapForUser`. O próximo tópico atualmente deriva de posição e progresso entre nós retornados. Uma consulta isolada de pré-requisitos só pode ser avaliada contra a mesma operação em PostgreSQL.
- **Acesso e privacidade** dependem de `visibleUserWhere` e `visiblePostWhere`. Os filtros continuam valendo no PostgreSQL, inclusive se a projeção estiver atrasada.

## Fase 0 · Benchmark PostgreSQL

Rodadas em 29/11/2026 no PostgreSQL 15.20 (`postgres:15-alpine` em Docker Desktop), Windows, Ryzen 7 5825U e Node 24.14.0. O baseline usa a aplicação em `4f3b4be2`. Cada operação teve nove aquecimentos e 45 amostras sequenciais, alternando contas com 254, 73 e 20 follows, com o pool Prisma limitado a uma conexão. A medição inclui consultas, ida ao banco, hidratação e ranking do serviço. Autenticação, rede HTTP do cliente e renderização ficam fora do relógio. A coluna de consultas conta os statements emitidos por Prisma por chamada.

A mesma base sintética foi usada nas duas rodadas. Ela tem 4.000 usuários, 80.287 follows, 2.000 bloqueios, 30.000 posts, 90.000 respostas, 240.000 votos, 30.000 reações, 7.500 quizzes, 6.000 enquetes e 100 tópicos de conhecimento. O feed e a busca de posts usam páginas de 20 itens. A busca usa “PostgreSQL”, presente em 2.000 posts. Esses dados medem os caminhos locais com a distribuição do fixture. A latência em produção continua sem medição.

| Operação                                      | p50 antes → depois (ms) | p95 antes → depois (ms) | Consultas antes → depois |
| --------------------------------------------- | ----------------------: | ----------------------: | -----------------------: |
| Quem seguir, com exclusões                    |          194,00 → 67,43 |          208,48 → 73,05 |                  11 → 11 |
| Para você, primeira página                    |           87,35 → 13,34 |          104,86 → 15,58 |                  11 → 12 |
| Para você, página com cursor                  |           86,04 → 14,20 |           92,55 → 15,42 |                  11 → 12 |
| Seguindo, recente                             |           52,69 → 21,47 |           61,25 → 24,24 |                  10 → 11 |
| Seguindo, popular                             |           54,21 → 21,95 |           67,64 → 30,24 |                  10 → 11 |
| Contagem de novos posts                       |             6,35 → 6,07 |             7,10 → 6,86 |                    2 → 2 |
| Seguir, solicitação idempotente já satisfeita |           31,90 → 24,48 |           42,71 → 27,73 |                  11 → 11 |
| Verificar bloqueio                            |             0,99 → 0,85 |             1,37 → 1,00 |                0–1 → 0–1 |
| Listar bloqueios                              |             1,94 → 1,66 |             2,38 → 1,98 |                    2 → 2 |
| Autorizar acesso a um post                    |             2,85 → 2,86 |             3,42 → 3,47 |                    1 → 1 |
| Explorar posts, primeira página               |        1.351,32 → 48,24 |        1.449,26 → 50,61 |                    1 → 1 |
| Explorar posts, página com cursor             |        1.507,38 → 47,96 |        1.691,32 → 82,53 |                    1 → 1 |
| Explorar pessoas                              |           10,88 → 11,17 |           12,50 → 11,89 |                    2 → 2 |
| Hashtags populares                            |       1.539,91 → 375,80 |       1.746,87 → 394,92 |                    1 → 1 |
| Mapa de conhecimento                          |           13,54 → 12,38 |           17,82 → 15,24 |                    9 → 9 |

### Diagnóstico com `EXPLAIN (ANALYZE, BUFFERS)`

- **Quem seguir.** A consulta de interações fazia scans em `PostVote`, `Reaction` e `Answer`. Índices começando pelo usuário trocaram esses scans por leituras indexadas e baixaram a execução de 78,84 para 11,00 ms. Restringir afinidade aos posts públicos de autores já filtrados eliminou junções redundantes de visibilidade e reduziu a consulta de 60,36 para 16,16 ms. Contar seguidores apenas dos IDs do lote limitou a agregação e baixou a hidratação principal de 19,37 para 2,12 ms. A travessia de segundo grau custou 6,18 ms na conta mais conectada.
- **Feed.** O `_count` embutido agrupava 90 mil respostas antes de paginar. A consulta principal passou de 86,08 para 0,65 ms e usa a ordenação existente de `Post`. Uma consulta adicional agrega respostas apenas dos posts retornados e aproveita `Answer_post_id_idx`. As consultas de quizzes também ganharam índice por post. As relações são carregadas em lote. A definição do feed vem de `MobileState` quando há `feedId`.
- **Busca de posts.** O `COALESCE` impedia o uso do índice existente `Post_fts_idx`, pois mudava a expressão de busca. `Post.body` é obrigatório. O plano otimizado usa o GIN, calcula o ranking uma vez e monta resumo, autor e contagem de respostas após limitar a página. A execução no banco caiu de 1.332,87 para 45,91 ms na primeira página e de 1.590,86 para 46,45 ms com cursor.
- **Hashtags.** A agregação percorre os posts públicos e aplica regex a cada texto elegível. A checagem do caractere anterior ao literal `#` preservou o resultado e reduziu a execução representativa de 1.471,21 para 426,40 ms. Ainda é a operação mais lenta do lote. O custo vem de extrair e agrupar texto, uma operação direta no PostgreSQL. Uma relação normalizada de hashtags é uma opção PostgreSQL caso o volume real justifique.
- **Seguir, bloqueio, acesso e busca de pessoas.** As chaves compostas já atendem as verificações diretas. A solicitação idempotente de follow também sincroniza conquistas do usuário de destino. O índice por autor acelera a leitura de respostas nessa etapa, e a checagem de existência do destino passou a selecionar somente o ID. A busca de pessoas usa texto e JSON de perfil, sem travessia.
- **Mapa de conhecimento.** As leituras do catálogo, trilhas, progresso e conclusões podem ser iniciadas juntas. Os selects passaram a trazer os campos consumidos. As nove consultas já carregam relações em lote e não crescem uma a uma por tópico. O custo SQL de cada uma ficou abaixo de 1 ms no plano representativo.

### Seleção para Neo4j

| Operação                                              | Decisão da Fase 0                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quem seguir                                           | Único caminho existente selecionado para experimento de grafo. O p95 PostgreSQL otimizado é 73,05 ms, e o da conta mais conectada é 79,71 ms. O alvo geral para substituir a leitura é p95 ≤ 51,14 ms incluindo hidratação e checagem de acesso. Migrar só a travessia de segundo grau dificilmente basta, dado seu custo de 6,18 ms no plano local. O experimento precisa incluir os sinais sociais e de afinidade que justificam várias pernas. |
| Feed Para você                                        | A leitura atual permanece em PostgreSQL. Com o p95 de 15,58 ms, a seleção cronológica está barata. Candidatos de curtidas de seguidos, estudos e hashtags são outra operação. Qualquer comparação futura deve usar uma implementação PostgreSQL da mesma seleção e demonstrar a cobertura de posts e cursores do contrato atual.                                                                                                                  |
| Seguidores em comum                                   | Falta uma operação de referência no produto. Medir a interseção em PostgreSQL antes de decidir pela projeção.                                                                                                                                                                                                                                                                                                                                     |
| Próximo tópico e pré-requisitos                       | O mapa atual permanece em PostgreSQL. Uma leitura isolada de próximos tópicos e pré-requisitos precisa de referência PostgreSQL e da mesma semântica de progresso e publicação.                                                                                                                                                                                                                                                                   |
| Busca, hashtags, acesso, bloqueio e escrita de follow | Permanecem em PostgreSQL.                                                                                                                                                                                                                                                                                                                                                                                                                         |

A comparação Neo4j ainda está pendente. O ganho acima mede apenas otimizações no PostgreSQL.

Os testes de integração locais cobriram recomendações, bloqueio, hashtags e paginação do feed. Uma comparação direta das respostas completas do feed com a revisão base passou em 18 páginas, incluindo contagens, ordenação, cursores, enquetes e quizzes.

### Reprodução local

O histórico de migrations falha em um banco vazio na migration `20260901011818_duel_automatic_judge` (`P3018`, coluna `winner_id` ausente). O replay local também encontrou outros pré-requisitos ausentes em migrations de duelos. Para isolar o benchmark, o schema relacional foi criado com `prisma db push` no Docker descartável. O fixture recria o índice de expressão de texto e carrega um catálogo sintético. O histórico antigo permanece registrado como dependência para testar uma instalação completa por migrations.

No PowerShell, inicie o PostgreSQL descartável com `docker run --name stacklyst-graph-bench -d -e POSTGRES_PASSWORD=stacklyst_graph_bench -e POSTGRES_DB=stacklyst_graph_bench --publish 127.0.0.1::5432 postgres:15-alpine`. Use `docker port stacklyst-graph-bench 5432/tcp` para resolver a porta. Em uma cópia da revisão base com os scripts de benchmark disponíveis, rode:

```powershell
$env:GRAPH_BENCH_DATABASE_URL = 'postgresql://postgres:stacklyst_graph_bench@127.0.0.1:PORTA/stacklyst_graph_bench?sslmode=disable'
$env:DATABASE_URL = $env:GRAPH_BENCH_DATABASE_URL
$env:DIRECT_URL = $env:GRAPH_BENCH_DATABASE_URL
npx.cmd prisma db push
Get-Content -Raw -Encoding UTF8 scripts/graph-benchmark-fixture.sql |
  docker exec -i stacklyst-graph-bench psql -v ON_ERROR_STOP=1 -U postgres -d stacklyst_graph_bench -f -
$env:GRAPH_BENCH_OUTPUT = '.tmp/graph-benchmark/before'
npx.cmd vitest run scripts/graph-benchmark.test.ts
```

Na revisão otimizada, use o mesmo banco com a migration de índices:

```powershell
Get-Content -Raw -Encoding UTF8 prisma/migrations/20261129210000_social_query_indexes/migration.sql |
  docker exec -i stacklyst-graph-bench psql -v ON_ERROR_STOP=1 -U postgres -d stacklyst_graph_bench -1 -f -
docker exec stacklyst-graph-bench psql -U postgres -d stacklyst_graph_bench -c 'ANALYZE;'
$env:GRAPH_BENCH_OUTPUT = '.tmp/graph-benchmark/after'
npx.cmd vitest run scripts/graph-benchmark.test.ts
```

`results.json` contém amostras e percentis. Os outros arquivos JSON têm os planos das consultas Prisma capturadas. [Referência do PostgreSQL para EXPLAIN](https://www.postgresql.org/docs/15/using-explain.html).

### Cache compartilhado

`src/lib/cache.ts` usa o SDK Upstash existente para TTL, exclusão por chave e invalidação por prefixo com `SCAN`. As operações diretas agora retornam promessas por dependerem da rede. O consumidor atual continua chamando `withCache(key, ttl, fn)` e mantém a validação de acesso ao post do quiz após a leitura. Credenciais ausentes ou erros de Redis levam à fonte original. O benchmark mede os serviços sociais e de aprendizagem, e o cache compartilhado foi verificado com testes do cliente simulado. [Referência do SDK Redis para SCAN](https://upstash.com/docs/redis/sdks/ts/commands/generic/scan).

## Fase 1 · Modelo Neo4j

A migration `graph/migrations/001_read_projection.cypher` define oito constraints de unicidade para sete labels e dois índices de faixa. Ela usa sintaxe Neo4j 5 compatível com o Community local e pode ser reaplicada. As constraints também criam índices para as chaves de identidade. Os índices adicionais cobrem descoberta por atividade recente e a chave cronológica do post. O desempenho dessas leituras será medido com a projeção preenchida. [Constraints do Neo4j 5](https://neo4j.com/docs/cypher-manual/5/constraints/create-constraints/). [Índices de faixa](https://neo4j.com/docs/cypher-manual/5/indexes/performance-indexes/create-indexes/).

| Nó              | Chave                  | Propriedades adicionais                                                                                     |
| --------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| `User`          | `id`                   | `createdAt` e `lastActiveAt` opcional, para ordenar a descoberta. Contas sem atividade continuam elegíveis. |
| `Post`          | `id`                   | `createdAt` e `audience`. A linguagem vem de `IN_LANGUAGE`.                                                 |
| `Answer`        | `id`                   | —                                                                                                           |
| `Hashtag`       | `name`                 | —                                                                                                           |
| `Language`      | `code`                 | —                                                                                                           |
| `KnowledgeNode` | `id`, com `slug` único | `type` e `published`.                                                                                       |
| `LearningPath`  | `id`                   | `published` e `featured`.                                                                                   |

IDs conservam o valor original do PostgreSQL. Datas de criação e atividade usam milissegundos desde o Unix epoch, a mesma precisão dos cursores do aplicativo. Hashtags usam o nome normalizado pela extração atual. Linguagem, tipo de tópico e status de progresso usam os valores do schema Prisma. Texto, perfil, avatar, mensagens e notificações são lidos do PostgreSQL.

| Relação                                                       | Origem → destino                                        | Propriedades e regra                                                                                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `FOLLOWS`, `BLOCKS`                                           | `User` → `User`                                         | `FOLLOWS.createdAt` preserva o recorte de seguidos recentes. Qualquer direção de `BLOCKS` impede a exposição no contexto do viewer.   |
| `AUTHORED`                                                    | `User` → `Post` ou `Answer`                             | A autoria segue a chave estrangeira.                                                                                                  |
| `REPLIES_TO`, `ON_POST`                                       | `Answer` → `Post` ou `Answer`                           | `REPLIES_TO` aponta para o pai direto. Respostas aninhadas têm também `ON_POST` para o post raiz.                                     |
| `UPVOTED`                                                     | `User` → `Post` ou `Answer`                             | Existe enquanto o voto vale `1`.                                                                                                      |
| `REACTED`                                                     | `User` → `Post`                                         | `type` guarda a reação atual.                                                                                                         |
| `BOOKMARKED`                                                  | `User` → `Post` ou `Answer`                             | Sinal privado. A projeção só precisa populá-lo se uma leitura aprovada o usar.                                                        |
| `TAGGED`, `MENTIONS`, `IN_LANGUAGE`                           | `Post` → `Hashtag`, `User`, `Language`, respectivamente | Menções carregam somente o ID resolvido. Posts sem linguagem ficam sem `IN_LANGUAGE`.                                                 |
| `STUDIES`, `PROGRESS`                                         | `User` → `Language` e `KnowledgeNode`, respectivamente  | `STUDIES.xp` representa trilhas com XP positivo ou atividade registrada. `PROGRESS.status` usa o progresso persistido.                |
| `REQUIRED`, `RECOMMENDED`, `RELATED`, `BUILDS_ON`, `COMBINES` | `KnowledgeNode` → `KnowledgeNode`                       | Direção e tipo vêm de `KnowledgeEdge`. O estado de publicação permite distinguir pré-requisitos de tópicos disponíveis para exibição. |
| `HAS_NODE`                                                    | `LearningPath` → `KnowledgeNode`                        | `position` reproduz a ordem de `LearningPathNode`.                                                                                    |

O vínculo `ON_POST` reproduz `Answer.post_id` para respostas aninhadas. Ele permite contar a interação com o autor do post em até três saltos, mesmo em threads profundas. O experimento de recomendações usa também rede a dois saltos, afinidade de linguagem e atividade recente. A hidratação em lote no PostgreSQL reaplica audiência, exclusões e bloqueios atuais antes de expor os dados.

As constraints verificam unicidade das propriedades presentes. O sincronizador deve exigir chaves, tipos e endpoints válidos e aplicar `MERGE` pela identidade da entidade ou pelo par de endpoints e tipo da relação. A remoção de uma conta ou post precisa refletir também a exclusão dos nós dependentes do PostgreSQL, além das arestas ligadas ao nó removido.

### Validação local do modelo

Em 30/11/2026, a migration rodou duas vezes no mesmo banco Neo4j Community 5.26.34 em Docker. A inspeção confirmou oito constraints e dez índices `ONLINE`, incluindo os oito índices criados pelas constraints. Oito tentativas de inserir chaves duplicadas foram rejeitadas. Em uma transação revertida, uma travessia de segundo grau retornou apenas o candidato elegível com bloqueios nos dois sentidos presentes, e a travessia de uma resposta aninhada até o autor do post levou três saltos. O banco ficou com zero nós após o teste.

No contêiner local `stacklyst-graph-schema`, iniciado com `NEO4J_AUTH`, a migration pode ser reaplicada assim. [Referência do Cypher Shell](https://neo4j.com/docs/operations-manual/current/cypher-shell/).

```powershell
$localShell = 'exec cypher-shell -a bolt://127.0.0.1:7687 -u neo4j -p "${NEO4J_AUTH#*/}" -d neo4j --non-interactive --fail-fast'
Get-Content -Raw -Encoding UTF8 graph/migrations/001_read_projection.cypher |
  docker exec -i stacklyst-graph-schema sh -c $localShell
```

A próxima fase conecta a projeção à fonte por outbox, sincroniza exclusões e mede a consistência do backfill com o PostgreSQL.

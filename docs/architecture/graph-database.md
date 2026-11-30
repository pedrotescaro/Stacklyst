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

## Fase 2 · Sincronização

A projeção de “Quem seguir” recebe `User`, `Post`, `Answer`, `Language` e as nove relações sociais desta leitura. A migration PostgreSQL instala nove triggers `AFTER`, com `UPDATE OF` restrito aos campos projetados. Cada evento registra chaves e metadados da fila. A comparação de atividades ocorre em janelas de 15 minutos UTC e captura a primeira atividade ou uma mudança de janela. Alterações de perfil e texto ficam fora da fila. A tabela tem RLS sem policies e privilégios revogados dos papéis da API. O teste local confirmou a captura de uma atualização por `service_role` sem conceder leitura da fila. [Proteção da Data API do Supabase](https://supabase.com/docs/guides/api/securing-your-api).

O worker reclama lotes com `FOR UPDATE SKIP LOCKED`. Um lock transacional PostgreSQL coordena o worker e o backfill. Antes da escrita em lote no Neo4j, o worker reúne as chaves pelo maior ID do lote e lê o estado vigente no PostgreSQL. Assim, reentregar um evento antigo reavalia o estado atual da chave, inclusive quando a relação já foi apagada. Uma revisão monotônica no Neo4j rejeita uma transação antiga que sobreviva à perda do lock PostgreSQL. As cascatas geram seus próprios eventos, então um `DETACH DELETE` do nó raiz e os eventos dos dependentes removem o conjunto exato apagado na fonte. Uma alteração de bloqueio reconcilia os dois sentidos de follow. [Transações do driver Neo4j](https://neo4j.com/docs/javascript-manual/current/transactions/).

A fila confirma os eventos após o commit do Neo4j. Erros de dados usam backoff exponencial, isolamento em sublotes e dead letter após cinco tentativas. Falhas de conexão adiam os eventos mantendo o orçamento de tentativas intacto. A limpeza apaga lotes de eventos processados há mais de sete dias. O cron mantém um orçamento de 42 segundos dentro da duração máxima de 60 segundos. Ele roda diariamente para ser compatível com o plano Hobby do Vercel. Uma leitura ativada na Fase 3 precisaria de um worker contínuo ou um cron mais frequente com um plano compatível. [Frequência de cron por plano](https://vercel.com/i/event-driven-architecture).

O backfill grava a marca d'água e o cursor no PostgreSQL, pagina por chave e conclui os nós antes das relações. Se for interrompido, o próximo comando retoma o cursor. Ao terminar, o worker consome os eventos pendentes de ambos os lados da marca d'água. Isso inclui transações que alocaram um ID menor antes da marca, mas só fizeram commit durante a cópia. O teste parou e retomou o backfill com escritas no intervalo e durante a cópia. Dois backfills consecutivos convergiram para o mesmo grafo.

### Medições Docker locais

O backfill do fixture da Fase 0 levou **47,6 s**, com lotes de até 1.000 linhas. A projeção tinha **124.009 nós de domínio e 564.287 relações**. O diretório do banco ocupou **41 MiB** após parada ordenada, mais **258 MiB** no diretório de logs transacionais. Durante a parada real do Neo4j, uma inserção no PostgreSQL confirmou normalmente e deixou seu evento pendente. Os testes no Docker também verificaram que a fila volta a aplicar eventos depois da recuperação.

A comparação de latência usa transações SQL confirmadas no mesmo fixture, sem HTTP. Foram quatro rodadas em ordem desligado, ligado, ligado, desligado, com 30 aquecimentos e 230 amostras por operação em cada rodada. A tabela usa a mediana dos dois p95 de cada configuração. O comando é `npm run graph:write-benchmark`.

| Operação                                          | p95 sem triggers | p95 com triggers | Variação |
| ------------------------------------------------- | ---------------: | ---------------: | -------: |
| Inserir follow após verificar bloqueio            |          5,43 ms |          6,05 ms |   +11,5% |
| Inserir voto e atualizar total                    |          5,70 ms |          5,87 ms |    +3,0% |
| Inserir reação e atualizar XP de usuário e trilha |          6,73 ms |          6,74 ms |    +0,3% |

Seguir adiciona uma inserção na outbox, incluindo serial, índice e WAL, a uma transação curta. A diferença observada foi de 0,62 ms no p95, com variação entre rodadas. Se o custo se sustentar em uma carga representativa, uma alternativa a medir é captura por decodificação lógica do PostgreSQL para follow, preservando ordem de commit e replay. Na primeira rodada, reagir subiu 13,3% no p95. A versão final usa `UPDATE OF` para pular a trigger quando a operação atualiza somente o XP de `User` ou o total de votos de `Post`. Mudanças de XP da trilha continuam gerando evento.

| Lote                                                        | Eventos |           Vazão | Atraso p50 | Atraso p95 |
| ----------------------------------------------------------- | ------: | --------------: | ---------: | ---------: |
| Criação de usuários, posts, respostas, follows e interações |   2.400 |   673 eventos/s |   2.901 ms |   3.558 ms |
| Edições, bloqueios, votos revertidos e exclusões            |   1.534 | 1.488 eventos/s |     812 ms |   1.005 ms |

O atraso vai de `created_at` na outbox até a confirmação no PostgreSQL depois do commit Neo4j. A drenagem começou logo após cada rodada de escritas. A espera pelo agendamento do cron fica fora desses números.

`graph-verify` retornou zero divergências, órfãos, eventos pendentes e dead letters após o backfill e após a rodada mista. Os conjuntos de follows, bloqueios e linguagens coincidiram para `u1`, `u2` e `u3`, com 254, 73 e 20 follows. A rodada mista terminou com 80.987 follows, 2.050 bloqueios e 100 vínculos `ON_POST` nos dois bancos. O verificador compara chaves e propriedades em lotes e detecta votos não positivos, follows bloqueados, respostas sem raiz e identidades órfãs.

### Reprodução local

Use o PostgreSQL 15 Docker e o Neo4j 5 Docker. Para o Neo4j do Compose, execute `docker compose --profile graph up -d neo4j` e aplique os arquivos em `graph/migrations/` em ordem com o Cypher Shell. Configure `DATABASE_URL`, `NEO4J_URI`, `NEO4J_USERNAME` e `NEO4J_PASSWORD` no processo dos scripts. URLs remotas exigem `--allow-remote`.

O histórico Prisma em branco continua falhando em `20260901011818_duel_automatic_judge`. A validação aplicou `prisma db push` num schema descartável local e, em seguida, executou `prisma/migrations/20261130210000_graph_outbox/migration.sql` com `psql -1 -v ON_ERROR_STOP=1`. A migration instala também as triggers e os índices parciais que o `db push` não configura.

```powershell
npm run graph:backfill
npm run graph:sync -- --once
npm run graph:verify
npm run graph:sync-benchmark
npm run graph:verify
```

O benchmark de sincronização grava apenas no fixture local `stacklyst_graph_bench`. Os testes de integração rodam com `GRAPH_TEST_DATABASE_URL`, `GRAPH_TEST_NEO4J_URI` e `GRAPH_TEST_NEO4J_PASSWORD`, em dois bancos Docker dedicados. Para monitoramento local contínuo, use `npm run graph:sync`.

Antes da Fase 3, a ativação precisa considerar idade da fila, dead letters, cadência do worker e custo de follow. O backfill usa MERGE e conserva o checkpoint. Uma reconstrução após `TRUNCATE`, perda de eventos ou restauração isolada de um banco exige reprojetar em um Neo4j limpo e conferir os dois lados com `graph-verify`. As leituras da aplicação seguem no PostgreSQL.

## Fase 3 · Recomendações e comparação

“Quem seguir” foi o único fluxo comparado. O serviço experimental seleciona candidatos por conexões em comum, linguagens estudadas, interações dos últimos 90 dias e atividade recente. A consulta Cypher usa parâmetros validados com Zod, percursos de até três saltos e limites por grupo. Aplica audiência, exclusões, follows existentes e bloqueio nas duas direções. Quando um conjunto de follows ou bloqueios do viewer excede 5.000 entradas, o serviço volta ao PostgreSQL. Um único `User.findMany` hidrata os IDs no PostgreSQL e reaplica as regras de acesso vigentes. O cálculo da pontuação é compartilhado pelos dois caminhos. Para o recorte de até 500 seguidos recentes, empates na data são resolvidos pelo ID da conta seguida. [Subconsultas no Neo4j 5](https://neo4j.com/docs/cypher-manual/5/subqueries/call-subquery/).

O PostgreSQL publica o número da revisão na mesma transação que confirma a outbox ou avança o cursor do backfill. Após reiniciar o Docker, a sequência havia avançado sem uma escrita correspondente no Neo4j. A leitura usa a revisão publicada em `graph_backfill.applied_revision`, que permanece válida mesmo com lacunas na sequência. O serviço verifica antes da consulta e depois da hidratação se o backfill terminou, se a outbox está sem pendências e dead letters, e se a revisão publicada continua a mesma. A consulta Cypher também compara a sua revisão com a do Neo4j. O serviço experimental usa o PostgreSQL em caso de atraso, ausência de configuração, erro, resposta inválida ou limite de 300 ms no Neo4j, incluindo a espera do cliente por conexão. [Transações e timeout no driver Neo4j](https://neo4j.com/docs/javascript-manual/current/transactions/).

### Medições Docker locais

O benchmark executou 90 pares, com 30 pares por conta e ordem PostgreSQL/Neo4j alternada, após aquecimento. Usou PostgreSQL 15 e Neo4j Community 5.26.34 com o fixture de 4.000 usuários e 80.287 follows. A medição inclui seleção, checagem da revisão, hidratação, acesso e ranking quando aplicável. O tempo de HTTP e autenticação fica fora da medição, como na Fase 0.

| Conta (follows) | PostgreSQL p50 / p95 | Neo4j com hidratação p50 / p95 |
| --------------- | -------------------: | -----------------------------: |
| Todas           |     64,00 / 70,20 ms |               54,54 / 70,16 ms |
| u1 (254)        |     65,67 / 72,76 ms |               52,89 / 58,70 ms |
| u2 (73)         |     62,96 / 69,99 ms |               65,94 / 70,92 ms |
| u3 (20)         |     62,51 / 69,51 ms |               52,48 / 57,25 ms |

Após o backfill, `graph-verify` confirmou zero divergências, órfãos, pendências ou dead letters. Foram 11 consultas SQL por execução no PostgreSQL e 6 SQL mais 1 Cypher no caminho híbrido. As 90 respostas coincidiram em conteúdo e ordem, com zero fallbacks no benchmark. Os testes de integração cobriram bloqueios recebidos e enviados, interações privadas, respostas aninhadas e fallback após uma escrita ainda pendente. Os testes unitários cobriram estouro do tempo, indisponibilidade e projeção inválida.

A primeira versão atingiu p95 de 234,72 ms. O `PROFILE` da conta com 254 follows caiu de 535.920 para 75.889 acessos ao pré-carregar os follows e bloqueios do viewer e expandir afinidades a partir dos candidatos. Após o ajuste, o ganho agregado foi de cerca de 0,06% no p95. Para atingir os 30% exigidos nesta rodada, o híbrido teria de ficar em até 49,14 ms no p95. O p95 também ficou acima dos 51,14 ms calculados na Fase 0.

A rota pública de “Quem seguir” continua usando PostgreSQL. Feed, seguidores em comum e aprendizado continuam no PostgreSQL. O experimento fica disponível para novas medições locais. Uma eventual ativação depende de atingir o limite de p95 e medir paridade com uma carga que inclua mais variedade de atividade e interações. A projeção de `lastActiveAt` avança em janelas de 15 minutos, e o cron atual pode deixar a fila pendente até a execução diária.

### Reprodução local

Aplique `prisma/migrations/20261130220000_graph_read_checkpoint/migration.sql` com `psql -1 -v ON_ERROR_STOP=1` após a migration da outbox. A migration foi validada no fixture e no banco de integração Docker. Em um fixture já sincronizado, execute um novo backfill bem-sucedido para publicar a revisão inicial antes do benchmark. Use `GRAPH_BENCH_DATABASE_URL`, `GRAPH_BENCH_NEO4J_URI` e `GRAPH_BENCH_NEO4J_PASSWORD` apontando para os contêineres locais. O benchmark executa somente leituras. Os pares brutos e percentis ficam em `results.json` no diretório indicado por `GRAPH_BENCH_OUTPUT`, cujo padrão é `.tmp/graph-follow-benchmark`.

```powershell
npm run graph:verify
npx.cmd vitest run scripts/graph-follow-benchmark.test.ts
```

## Fase 4 · Modo sombra e Vercel

A API de “Quem seguir” retorna os resultados do PostgreSQL. Com `GRAPH_FOLLOW_RECS=true`, uma amostra das requisições autenticadas executa a comparação no `after()` do Next.js. O percentual inteiro vem de `GRAPH_FOLLOW_RECS_SAMPLE_RATE` e começa em 1%. O valor `0` desliga a coleta. A execução usa os mesmos filtros e mede o tempo desde a checagem de revisão até a hidratação. Quando o grafo está indisponível ou atrasado, o resultado PostgreSQL da requisição já está pronto e o serviço registra o motivo. Os logs contêm tempos, contagens e indicadores de igualdade, sem IDs, perfis, filtros ou conteúdo de posts. [Next.js after](https://nextjs.org/docs/app/api-reference/functions/after).

### Estado do projeto

Em 30/11/2026, a consulta de metadados confirmou o projeto `stacklyst` no Vercel Hobby, com branch de produção `main`. O deploy ativo estava em `4f3b4be2`, com apenas o cron existente de duelos. Os nomes `DATABASE_URL` e `DIRECT_URL` estavam presentes em produção. As credenciais do grafo, as flags e `CRON_SECRET` ainda estavam ausentes. A conferência foi somente de leitura. No Hobby, o cron nativo roda no máximo uma vez ao dia, dentro da hora agendada. O cron do grafo em `vercel.json` mantém a frequência diária. [Vercel Cron · limites por plano](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing).

### Preparar ambiente e projeção

1. Valide primeiro um Preview com PostgreSQL e AuraDB dedicados à homologação. Configure o Aura com o URI TLS `neo4j+s://` fornecido pelo console. A aplicação está configurada para `gru1`. Escolha São Paulo no Aura se o plano escolhido oferecer a região e compare a latência com o Supabase existente. [Regiões do Aura](https://neo4j.com/docs/aura/managing-instances/regions/). [Conexão ao Aura](https://neo4j.com/docs/aura/getting-started/connect-instance/).
2. Confirme o histórico com `npx prisma migrate status` num ambiente administrativo com `DIRECT_URL` direto ou Supavisor em modo sessão. Se houver migration anterior quebrada ou divergência, resolva o histórico antes de aplicar as migrations pendentes com `npx prisma migrate deploy` da versão 7 travada no repositório. A ordem esperada inclui índices sociais, outbox e revisão da projeção. Execute as migrations numa janela acompanhada, pois a criação dos índices e das triggers pode aguardar locks de escritas. Preserve `DATABASE_URL` de runtime no pooler de transações. A role SQL que verifica a fila e executa o worker precisa das permissões de acesso às tabelas e sequência internas com RLS. Confirme isso usando a própria credencial de runtime, mantendo a fila restrita aos papéis SQL autorizados. [Supabase e Prisma](https://supabase.com/docs/guides/database/prisma). [Prisma ORM 7 · migrate deploy](https://www.prisma.io/docs/orm/coming-from-prisma-orm-7#commands).
3. Aplique os arquivos de `graph/migrations/` em ordem no AuraDB usando o Cypher Shell. Com as credenciais injetadas no ambiente administrativo e os destinos conferidos, rode `npm run graph:backfill -- --allow-remote`, `npm run graph:sync -- --once --allow-remote` até esvaziar a fila e `npm run graph:verify -- --allow-remote`. Registre o resultado em uma janela de baixa atividade, pois o verificador detecta escritas concorrentes durante a comparação. Faça o backfill fora da Vercel para poder retomar o cursor se ultrapassar o tempo de uma função.
4. Para a publicação aprovada, integre a branch da arquitetura pelo fluxo de revisão para `main`. Em **Settings → Environment Variables**, adicione `NEO4J_URI`, `NEO4J_USERNAME` e `NEO4J_PASSWORD` no ambiente correto. Mantenha `GRAPH_FOLLOW_RECS=false` no primeiro deploy. Para testar o worker HTTP, use `GRAPH_SYNC_ENABLED=true` e configure `GRAPH_SYNC_SECRET` somente para o grafo. `CRON_SECRET` também autentica a rota e permite o cron nativo do Vercel. Se for cadastrado pela primeira vez, confira também a execução do cron de duelos, que usa a mesma variável. As alterações nas variáveis entram no próximo deploy. [Variáveis por ambiente no Vercel](https://vercel.com/docs/environment-variables).

### Sincronizar no Hobby

Faça um GET autenticado em `/api/internal/graph-sync` no deployment homologado. Sem bearer, a rota responde `401`. Com bearer válido, `disabled` indica a flag desligada, `unconfigured` indica credenciais ausentes e `503` indica configuração incompleta ou falha de backend. Uma execução saudável retorna `200` com o estado e as contagens. No Preview, use chamada manual autorizada, pois o cron nativo dispara somente no deploy de produção. [Operação do Vercel Cron](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs).

Para experimentar sem mudar de plano Vercel, o QStash pode chamar o worker a cada dois minutos. Isso representa 720 entregas agendadas por dia, dentro de 1.000 mensagens/dia do plano gratuito se a conta tiver essa capacidade disponível. O Redis e o QStash têm limites próprios. O comando abaixo usa a URL regional e o token do QStash, o domínio estável do Vercel e o segredo exclusivo do grafo, todos já carregados no ambiente administrativo. O ID torna a configuração repetível e a redação oculta o header nos logs do QStash. [Preços do QStash](https://upstash.com/pricing/qstash). [API de agendamentos e redação](https://upstash.com/docs/qstash/api-reference/schedules/create-a-schedule).

```powershell
$destination = "$env:STACKLYST_DEPLOY_URL/api/internal/graph-sync"
$headers = @{
  Authorization = "Bearer $env:QSTASH_TOKEN"
  'Upstash-Cron' = '*/2 * * * *'
  'Upstash-Schedule-Id' = 'stacklyst-production-graph-sync'
  'Upstash-Method' = 'GET'
  'Upstash-Timeout' = '65s'
  'Upstash-Retries' = '0'
  'Upstash-Forward-Authorization' = "Bearer $env:GRAPH_SYNC_SECRET"
  'Upstash-Redact-Fields' = 'header[Authorization]'
}
Invoke-RestMethod -Method Post -Uri "$env:QSTASH_URL/v2/schedules/$destination" -Headers $headers
```

Use HTTPS e um domínio que entregue a rota sem redirecionar. O worker tem orçamento de 42 segundos e duração máxima de 60 segundos. Se a cadência de dois minutos deixar muitas leituras em `stale`, a alternativa é rodar `npm run graph:sync -- --allow-remote` em um processo contínuo e supervisionado. Em Vercel Pro, um cron nativo a cada minuto também é possível após ajustar o agendamento do grafo no `vercel.json`.

### Medir, decidir e reverter

- Após confirmar o backfill e a drenagem, publique com `GRAPH_FOLLOW_RECS=true` e `GRAPH_FOLLOW_RECS_SAMPLE_RATE=1`. Use janelas representativas com perfis e volumes diferentes. A execução em segundo plano consome recursos mesmo depois da resposta, então acompanhe também latência e erros da rota e conexões do Supabase.
- Filtre `graph_follow_shadow` em **Runtime Logs** para obter os pares com `outcome=compared`. Calcule p50 e p95 das colunas `postgresMs` e `graphMs` sobre os mesmos pares. Conte separadamente `sameOrder=false`, `samePayload=false`, estados de fallback e falhas da tarefa. Registre o total de tentativas e a taxa de comparações válidas, incluindo as ocorrências de `stale`. Exporte janelas em UTC antes que expirem. O Hobby conserva uma hora de logs. [Retenção de logs](https://vercel.com/docs/logs/runtime). [Vercel CLI · logs JSON](https://vercel.com/docs/cli/logs).

  ```powershell
  vercel logs --environment production --since 30m --query graph_follow_shadow --limit 1000 --json
  vercel logs --environment production --since 30m --query graph_sync_run --limit 1000 --json
  ```

- `graph_sync_run` informa estado, contagens, dead letters novas e atraso p50/p95 dos eventos confirmados naquela execução. No PostgreSQL, confira o estoque de eventos com a consulta abaixo. A revisão só serve para a comparação com o backfill completo e a fila sem pendências e dead letters.

  ```sql
  SELECT count(*) FILTER (WHERE dead_letter_at IS NULL) AS pending,
         count(*) FILTER (WHERE dead_letter_at IS NOT NULL) AS dead_letters,
         clock_timestamp() - min(created_at) FILTER (WHERE dead_letter_at IS NULL) AS oldest_pending
  FROM public.graph_outbox
  WHERE processed_at IS NULL;
  ```

- O critério para considerar uma mudança de leitura continua sendo redução de pelo menos 30% no p95, com paridade de conteúdo e ordem e fallbacks medidos. As diferenças podem incluir escritas ocorridas entre o PostgreSQL e o `after()`, além do recorte de atividade de 15 minutos. A amostra local da Fase 3 ficou em 0,06% de redução no p95. A flag desta fase só coleta métricas e qualquer promoção da leitura exige outra mudança.
- Para interromper a comparação, publique com `GRAPH_FOLLOW_RECS=false`. Se precisar interromper o consumo, pause o agendamento externo e publique com `GRAPH_SYNC_ENABLED=false`. As triggers continuam preenchendo a outbox. Monitore idade e tamanho da fila enquanto estiver pausada e confira a projeção com `graph:verify` quando voltar a consumir. Um rollback de deployment restaura as variáveis da revisão anterior, inclusive segredos do cron. [Rollback e cron](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs#rollbacks-and-promotions-with-cron-jobs).

### Validação local

Um teste HTTP usou o build de produção com PostgreSQL e Neo4j do Docker e uma resposta local simulada do Supabase Auth. A rota de sincronização exigiu bearer e retornou as métricas agregadas. Na primeira chamada autenticada, a recuperação de atividade gerou uma entrada na outbox e o modo sombra registrou `stale`. Depois de drenar a fila, o `after()` registrou igualdade de conteúdo e ordem. Ao apontar o driver para uma porta local indisponível, o cliente recebeu o mesmo JSON com status 200 e o log registrou `timeout`. A latência do Aura e a taxa de amostras válidas ficam para um ambiente homologado ou uma coleta autorizada em produção.

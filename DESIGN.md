# Identidade Stacklyst

O símbolo é o robô do Stacklyst piscando (`> _`): só o rosto, sem quadrado atrás. Capacete branco, visor em tinta #07142E, fones e contorno em Electric Blue #0083FE, para aparecer igual no preto e no branco. O bloco azul fica apenas nos ícones que o sistema recorta (favicon e tela inicial). O nome vem inteiro ao lado, **robô + Stacklyst**. É o mesmo desenho do mascote `Bot`.

"Stacklyst" parte de **Onest ExtraBold, peso 800**, com cantos suavizados e espaçamento de **-0,026em**. As letras são contornos, sem depender de fonte carregada. Todos os arquivos (componentes, SVG, PNG, favicon e logo do certificado) saem de `scripts/build-brand-logo.mjs`: para mudar a marca, altere o script e gere de novo. A licença está em `public/brand/OFL-Onest.txt`.

Os ícones de estudo (linguagens, chama da ofensiva, raio de XP e alvo) seguem o robô: formas cheias, cantos redondos e um tom mais escuro, sem brilho nem contorno. Saem de `scripts/build-game-icons.mjs` e são usados por `TrailLanguageLogo` e `GameIcon`.

O nome usa Electric Blue #0083FE nas duas aparências, com `currentColor` e `--brand-color`; as cores do robô não mudam. O símbolo sozinho serve aos ícones e à navegação recolhida. Moedas e carimbos usam a versão de uma cor (`brandGeometry.path`, `public/brand/stamp.svg`). Na interface, o robô abre os olhos por um instante a cada 7 s e volta a piscar; com redução de movimento, fica parado piscando.

O aplicativo em `apps/mobile` ainda usa a assinatura anterior, em Sora SemiBold (`public/brand/OFL-Sora.txt`).

O tamanho solicitado é um teto, não uma dimensão fixa: `BrandLogo` limita a altura do símbolo à largura da tela e ao contexto. Navegação interna: 18–24px; cabeçalho das páginas públicas: 30px; assinaturas comuns: até 22px em telas pequenas e 32px no desktop; abertura: 28–44px. O texto acompanha proporcionalmente o símbolo. A abertura não deve ocupar a largura inteira da tela.

A abertura mantém robô e nome nas posições finais desde o início. O robô aparece acordado, cada letra é contornada e preenchida de baixo para cima, da esquerda para a direita, e ele pisca quando o nome fica completo. Termina em cerca de 1,45 s, sem fundo decorado, barra ou mudança de escala. Com redução de movimento, a marca já aparece completa.

## Landing page e páginas públicas

A página `/landing` conta uma ideia por seção, em campos de cor chapada até a borda: preto, azul #0083FE, branco e azul-claro #8FD3FF. Títulos em Onest 800, uma frase de apoio e nada mais. Sem degradê, brilho, etiquetas acima do título ou cartões em trio.

O movimento segue a rolagem e volta junto com ela. Cada seção cobre a anterior como uma folha (`Sheet`) e descobre de novo na subida; títulos sobem por trás de uma linha (`ScrollTitle`), as badges rolam como moedas até a bandeja e os blocos da abertura caem em volta do mascote no fim. Com redução de movimento, cada cena aparece parada no resultado (`useStill`). Os componentes ficam em `src/components/home/`.

O mascote da landing é `Bot`: capacete branco, visor escuro, fones e olhos desenhados como código (`^ ^`, `> _`, `> <`). Ele reage ao que a pessoa faz e aparece uma vez por cena. Em fundo branco, `--bot-shell` e `--bot-shade` escurecem para o capacete não sumir. Trilhas e lições seguem com o robô anterior.

O cabeçalho (`HomeNav`) é o mesmo em todas as páginas públicas: logo, idioma, Entrar e Criar conta, todos com 44 px de altura e a mesma letra. O idioma é um globo e a sigla, sem bandeiras. Ele sai ao rolar para baixo e volta ao rolar para cima.

Entrar, criar conta e as telas de e-mail e senha usam `AuthShell`: formulário no preto, robô no azul. O robô acompanha o que é digitado no e-mail, fecha os olhos enquanto a senha está oculta e um bloco cai a cada campo preenchido. Sobre, Termos, Privacidade e Diretrizes usam `Reading`.

Texto pequeno sobre o azul #0083FE usa a tinta #07142E; branco sobre esse azul só em tamanho grande.

## Distribuição das páginas no desktop

A partir de 768 px, a navegação e o conteúdo formam um único conjunto centralizado, com margens externas iguais. A sidebar encosta na coluna principal, compartilhando uma única divisória; a coluna direita conserva o espaçamento interno de seus painéis. A largura do conjunto fica limitada em telas grandes e no zoom reduzido, preservando a leitura dos posts em vez de espalhar as colunas pela viewport.

As classes `dd-platform-shell`, `dd-platform-sidebar`, `dd-platform-body` e `dd-platform-main` compartilham as dimensões em `globals.css`. A navegação mantém 76, 250 e 265 px nos seus breakpoints existentes. O conteúdo padrão tem até 720 px antes da coluna direita aparecer; a partir de 1280 px, conteúdo e coluna direita compartilham 1100 px. Conversas, configurações, avatar e arena do duelo usam a variante `dd-platform-shell--workspace` para preservar espaço útil entre painéis nas larguras intermediárias. As regras desse conjunto não alteram a distribuição abaixo de 768 px.

## Mundinho — refinamento de sprites e escala

O RPG usa atlas PNG animados exportados pelo LibreSprite, com camadas independentes para aparência. Sprites do mapa compartilham escala: jogador e guia em 40 px, criaturas em 28 px. Nomes dos encontros ficam ocultos até hover, reduzindo ruído. O HUD usa controles escuros de 40 px; no toque, um analógico proporcional substitui o direcional por setas. A arena posiciona adversário acima à direita e jogador abaixo à esquerda, com narrativa e habilidades abaixo do cenário. Vida e recompensas continuam autoritativas no servidor. Movimento reduzido desativa animações e transições. Fontes e navegação principal seguem a identidade existente.

Os diálogos, o editor de retrato e os indicadores de seleção do combate usam detalhes brancos sobre preto. O dourado permanece nos elementos de recompensa. O fundo da batalha segue a referência de RPG portátil fornecida: campo claro com faixas horizontais discretas e duas bases ovais, desenhado em camadas e exportado pelo LibreSprite em `battle-background.png`. Os personagens próprios do Stacklyst continuam sobre as bases; HUD e console preservam os dados reais da batalha.

O tabuleiro de código distingue caminho curto com uma pedra e longo com duas. A contagem informa o trecho entre início/objetivos; cada comando ainda anda exatamente uma casa. O nível da criatura determina a progressão: sequência no nível 1, `if`/`else` com sensor no nível 2 e condicionais mais repetição no nível 3. As instruções e o esboço respeitam a linguagem; HTML/CSS identificam o uso de JavaScript. A validação acontece no servidor e exige controle de fluxo executado, sem contar comentários ou strings como estruturas.

Cada escolha de golpe tem chance base de 50% de ataque direto e 50% de exercício. A chance aparece junto das habilidades; depois que um exercício é atribuído, reabrir a tela ou repetir o pedido mantém o mesmo desafio. Ataques diretos usam os mesmos efeitos e contra-ataques, mas não contam como respostas de aprendizagem. Falhas de compilação ou indisponibilidade do executor aparecem no console, sem consumir o turno.

Equipamentos caem nas vitórias e ficam no inventário. Há um amuleto de sorte, uma proteção e uma relíquia de vida equipados por vez; a troca fica bloqueada durante o combate. A sorte aumenta as chances de ataque direto e de drop, a proteção reduz o contra-ataque e a relíquia aumenta a vida máxima. O inventário usa linhas com sprite, nome, raridade, bônus e ação explícita, mantendo a identidade escura do produto. Os nove sprites originais de 32 px são exportados pelo LibreSprite; o resultado da batalha mostra o item recebido antes de voltar ao mundo. Equipamentos repetidos viram cinco moedas.

Roupas e rostos usam contornos seletivos finos e cores de sombra locais. O personagem pequeno é desenhado em células de 32 × 32 px, com cabeça arredondada, pescoço curto, tronco compacto e mãos visíveis. A aparência é composta em camadas: nove peles, doze roupas, nove penteados, cinco cores de olhos, seis opções de acessórios e duas silhuetas. Os índices das escolhas antigas permanecem compatíveis. Os cabelos do mapa usam coroas, franjas, mechas e brilhos próprios em cada direção, aproximando a silhueta do retrato e reservando a área dos olhos; o rosto base não inclui cabelo fixo. Cachos volumosos, coques duplos e ondulado em camadas ocupam os novos índices 6–8. O catálogo compartilhado fica em `src/lib/mundinho/hairstyles.json`; os seis retratos de cabelo anteriores mantêm sua arte.

Os retratos são bustos próprios de 96 × 112 px, inspirados na referência anime: mandíbula curva, olhos menores com brilho, nariz/boca discretos, cabelo em mechas orgânicas e pescoço curto. O editor mostra o busto com largura de 192 px no desktop, 144 px até 600 px de viewport e 96 px até 380 px. Ao lado, uma prévia giratória usa o mesmo personagem pequeno do mapa; no celular, rotação e seleção de silhueta ocupam a largura do painel. As duas escalas compartilham as escolhas de aparência, sem ampliar o sprite de caminhada para formar o retrato.

Golpes, impactos e cura usam sequências de pixel art em atlas PNG transparente: seis quadros de 64 px por sequência, com nove famílias e três etapas. A preparação dura 350 ms; impacto e cura duram 450 ms. O herói executa oito poses discretas de corpo, roupa, braço e espada em 350 ms. Durante o ataque, mão e espada são recompostas na última camada (`hero-weapon-attack.png`), mantendo o golpe visível sobre cabelos longos ou volumosos. As criaturas usam os quadros 0–3 em repouso e 4–7 no ataque. Movimento reduzido mantém um quadro estático dos efeitos. A arte das criaturas e do cenário segue a versão atual preservada do projeto; regenerar o herói não deve substituí-la por exportações antigas.

As fontes geométricas estão em `scripts/lib/mundinho-portrait-art.mjs`, `scripts/lib/mundinho-world-body-art.mjs` e `scripts/lib/mundinho-world-hero-art.mjs`; os efeitos são desenhados em `scripts/build-mundinho-combat-effects.mjs`. As fontes `.ase` editáveis ficam em `artifacts/mundinho/libresprite/portraits/`, `refined/` e `combat-effects/`, com PNGs de produção exportados pelo LibreSprite. O roteamento de regeneração e a origem de cada família estão em `scripts/mundinho-sprites/README.md` e `artifacts/mundinho/sprite-build-manifest.json`.

## Duelos e avaliação de código

A arena mantém o shell centralizado, preto/branco e azul operacional do produto. O limite direito do editor tem uma divisória contínua por toda a altura. Os títulos da listagem e do desafio são texto; espadas permanecem em ações e na fila rápida. O editor ocupa seu painel sem cantos arredondados internos, com sintaxe legível, foco e nome acessível no campo real de edição. No celular, Problema/Código preservam a ordem da tarefa e o console fica acessível no mesmo painel.

O resultado informa o critério que decidiu o duelo. Correção vem antes de complexidade Big-O estimada e de linhas úteis. Códigos diferentes empatados encerram automaticamente; só sintaxe normalizada idêntica de duas soluções aceitas entra na fila humana, sem acusação automática de cópia. Empates usam estado neutro, vitórias usam sucesso e a fila humana tem aviso explícito. A descrição apresenta as regras e seus limites. Erros do juiz aparecem imediatamente, limpam o resultado anterior e preservam o rascunho. A política completa e seus exemplos estão em `docs/quality/duel-judging-policy.md`.

## Badges e certificados verificáveis

A coleção de credenciais preserva Inter/Sora, preto e branco, Electric Blue #0083FE e o shell compartilhado. Badges usam os logos vetoriais originais de Python, JavaScript, TypeScript, Rust, Go e Java, provenientes do Devicon, em uma peça chapada com lateral visível, na cor da linguagem. O formato diz o tipo: círculo para o primeiro passo, hexágono para seção, quadrado arredondado para prática, selo com pontas de fita para curso e estrela para trilha. Não há texto, louros nem níveis inventados. Sem linguagem, a peça usa o robô do Stacklyst. Conquistas verificadas usam as cores da linguagem; requisitos pendentes usam desenho atenuado e cadeado. O cadeado fica fora do logo, acompanhado de estado textual explícito. A mesma arte é compartilhada pela web e pelo selo do PDF.

A lista é operacional: título, descrição, estado, requisitos expansíveis em “Como conquistar”, progresso e ação correspondente. Busca e filtros ajudam a localizar conquistas. A aba Certificados do próprio perfil contém a coleção completa; ao visitar outro perfil, exibe somente as credenciais verificadas daquele titular. O acesso fica nas abas do perfil, após Estatísticas. Em telas pequenas, filtros, dados e ações se reorganizam sem ocultar critérios.

O certificado público apresenta titular, conquista, atividades exigidas, data e carga estimada do conteúdo. O molde anterior do PDF foi preservado: branco, horizontal, composição centralizada, badge pequena no canto superior direito e marca, assinatura visual fornecida pelo proprietário e QR nas posições anteriores. A atualização altera a arte da badge. ID e hash SHA-256 identificam e permitem conferir a integridade do registro; a assinatura visual identifica o emissor e não constitui assinatura criptográfica. O estado de revogação ou falha de integridade deve ficar explícito, sem ação de baixar como certificado válido.

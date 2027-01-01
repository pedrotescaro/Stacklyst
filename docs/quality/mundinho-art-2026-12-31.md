# Meu Mundinho — arte, colisões e telas novas

## Cenário

`node scripts/build-mundinho-world.mjs` desenha o mapa inteiro com 2 px de tela por pixel de arte. Árvores, canteiro, pedras e lago têm posições novas em `src/lib/mundinho/geometry.json`; as colisões saem do mesmo arquivo, com faixas que acompanham a margem do lago e um limite para o mapa todo.

## Inimigos, baú e placa

`node scripts/build-mundinho-creatures.mjs` precisa do LibreSprite 1.3 (`LIBRESPRITE_BIN` muda o caminho). Os projetos editáveis ficam em `artifacts/mundinho/libresprite-v2/enemies/`.

`blue-creatures.png` tem 12 colunas por 9 linhas, em células de 48 px com os pés na linha 42:

| Colunas | Pose                                   |
| ------- | -------------------------------------- |
| 0 a 3   | parado                                 |
| 4 a 7   | ataque: prepara, salta, golpeia, volta |
| 8 a 10  | dano                                   |
| 11      | derrotado                              |

`PixelCreature` recebe `pose` (`idle`, `attack`, `hurt` ou `out`). A ordem das linhas está em `CREATURE_ROWS`. O golpe do inimigo dura 460 ms, e a batalha espera esse tempo. Com movimento reduzido, a pose muda sem animação.

O baú tem 8 quadros, do fechado ao aberto.

## Interface sobre o mapa

`world-ui.css` reúne barras, controle de toque, diálogo e guia. O diálogo ocupa só a base da tela. Avisos do mapa fecham no X, com um toque ou com Enter; só a conversa com a Ada tem respostas. No celular, o jogo termina acima da barra de navegação fixa.

## Painel da batalha

`battle-ui.css` desenha as caixas de vida, a mensagem, as habilidades, as poções, o quiz, o exercício de código e o resultado. O duelo entre jogadores usa o mesmo arquivo. A barra de vida fica em `pixel-meter.css` e também aparece nos inimigos do mapa. Tudo segue o tema claro ou escuro do site. O botão Fugir fica ao lado da mensagem. As regras do jogo não mudaram.

## Limites da verificação

A conferência usou componentes reais com dados de exemplo, no Chromium, em tamanhos de computador e celular. Não cobre conta real, aparelho físico nem o app móvel, que precisa de `npm run mobile:build-mundinho` para receber a arte nova.

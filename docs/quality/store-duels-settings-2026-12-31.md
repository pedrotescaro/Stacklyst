# Loja, duelos e configurações

## Peças novas

- `Pills`: escolha entre poucas opções, com a marca que desliza. `tabs` troca o papel de botão para aba.
- `BotSheet`: pergunta feita pelo robô. Prende o foco, fecha com Esc e devolve o foco ao sair.
- `VersusStage`: os dois lados de um duelo, com o robô no meio.
- `ItemCard`, `Store` e `Wallet`: loja, inventário, saldo e extrato do Mundinho.
- `AccountSettings` e `Settings.module.css`: formulário da conta e estilo de todos os painéis de configurações.

## Defeitos corrigidos

- Cancelar a exclusão de um duelo ainda excluía o duelo.
- "Vagalumes" e "Moldura dourada" eram vendidos sem mudar nada na tela.
- Três roupas tinham nome de uma cor e desenho de outra.
- Falha ao enviar a capa do perfil não mostrava erro.
- Se a conta não carregasse, as configurações mostravam um formulário vazio que podia apagar o perfil. Agora aparece um aviso com "Tentar de novo".
- Falha ao sair da conta não mostrava erro.

## Acesso

`src/lib/supabase/reachable.ts` confere se o Supabase responde antes de o login por GitHub ou Google sair do site. Assim a pessoa vê um aviso na própria página, e não um erro do navegador. Ele não conserta um projeto pausado: isso só no painel do Supabase.

## Limites da verificação

A conferência usou componentes reais com respostas de exemplo, no Chromium, em 360, 390, 800, 1024, 1280 e 1440 px. Não cobre conta real nem aparelho físico.

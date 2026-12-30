<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Hospeda partidas co-op de Cry of Fear no seu próprio PC com Windows: escolha um mapa, inicie o jogo, ative ou desative trapaças e coloque todos os arquivos originais de volta com um só botão.

Gratuito e de código aberto. Os downloads são gerados a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verifique você mesmo](#checking-it-yourself)).

**Cry of Fear é feito pela Team Psykskallar.** Esta é uma ferramenta de fã. Não é feita por eles nem ligada a eles, e não contém nenhum arquivo do jogo: baixe o próprio Cry of Fear, de graça, no [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **As trapaças alteram arquivos da sua própria cópia do jogo.** Cada original é copiado e verificado primeiro, e **Restaurar arquivos originais** coloca todos de volta. O app sempre inicia o jogo com `-insecure`, então ele não pode entrar em servidores protegidos pelo Valve Anti-Cheat. Não use os arquivos alterados para entrar em servidores protegidos: restaure os originais primeiro.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Todos, exceto o inglês, foram traduzidos com uma IA (Claude) e depois verificados com um script, não por falantes nativos: algumas linhas podem soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** altera isso a qualquer momento. Todos os textos estão no próprio app (`web/lang/`): nada é traduzido online. Os nomes dos mapas e os nomes dos valores do próprio jogo ficam em inglês.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Pré-visualização

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Co-op"></a><br><b>Co-op</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Trapaças"></a><br><b>Trapaças</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Configurações"></a><br><b>Configurações</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Tema claro"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Entrar"></a><br><b>Entrar</b></td></tr>
</table>

## O que ele faz

- **Co-op:** 42 mapas da primeira e da segunda campanha, com uma caixa de pesquisa. **Hospedar mapa** inicia o jogo no que você escolheu, para até 4 jogadores.
- **Entrar:** cole o código de convite de um amigo e pressione **Entrar no jogo**. Nada muda nos arquivos do seu jogo. **Voltar ao último jogo** leva você de volta.
- **Um jogador:** abre o menu principal do jogo.
- **Trapaças, todas desativadas:**
  - fôlego infinito
  - munição e seringas infinitas
  - armas iniciais melhores (mapas co-op)
  - pular o diálogo de abertura (co-op)
  - configuração de memória de 4 GB, que permite ao jogo usar mais memória
  - comandos do console nas partidas que você hospeda
- **Valores do jogo:** velocidade, cura, dano das armas e inimigos, para cada dificuldade. Os valores alterados ganham uma borda dourada, e um só botão volta todos ao normal.
- **Arquivos do jogo:** mostra o que foi alterado e coloca os originais de volta.
- **Seu visual:** temas Claro, Escuro e AMOLED, tamanho do texto, movimento (desativado no início) e opções da bandeja.

**Tudo começa desligado.** Todas as chaves estão desligadas na primeira vez que você abre o app, e nada no jogo é alterado até você ativar algo.

## Jogando com amigos

Os amigos precisam de um jeito de chegar ao seu PC. Um túnel como o [playit.gg](https://playit.gg) (um serviço separado, que não faz parte deste app) fornece um endereço, e assim seu próprio endereço IP fica oculto.

1. Configure um túnel UDP para a porta 27015 do seu PC.
2. No app, abra **Configurações → Endereço de conexão**, digite o endereço e a porta que o túnel forneceu e pressione **Salvar**. Um endereço IP sozinho não é aceito, então o seu não pode ser compartilhado por engano.
3. Escolha um mapa e pressione **Hospedar mapa**. Espere até estar dentro do mapa.
4. Pressione **Copiar linha de conexão** e envie para seu amigo, que cola no console do jogo (a tecla ~). Um amigo que tem este app pode usar um código de convite: pressione **Copiar convite**, e ele o cola em **Entrar**. O código contém seu endereço de entrada, o mapa e quais trapaças estão ativadas, nunca seu endereço IP.

Seus amigos também precisam do Cry of Fear, mas não deste app. O jogo é iniciado com `sv_lan 1`, o que o mantém fora da lista pública de servidores.

## Baixar e executar

1. Instale o [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) no Steam e abra-o uma vez.
2. Baixe **`aGoldenCOF.exe`** da [versão mais recente](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Execute-o. Nada a instalar.
4. O arquivo não possui assinatura de código (isso custa dinheiro todos os anos), então o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar assim mesmo**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, veja [Verifique você mesmo](#checking-it-yourself).

O jogo é encontrado pelo Steam, em qualquer pasta de biblioteca. Se ele não for encontrado, escolha a pasta em **Configurações → Pasta do jogo**.

## O que ele acessa no seu PC

| | |
|---|---|
| **Lê** | Onde está o Steam (um valor do registro), a lista de pastas de biblioteca do Steam, os arquivos do jogo listados abaixo e se `cof.exe` e `steam.exe` estão em execução. |
| **Altera no jogo** | Só para o que você ativar: `hl.dll` (fôlego, munição), `skill.cfg` (valores do jogo), 45 arquivos de configuração de mapas (armas), 2 mapas (diálogo), `cof.exe` (configuração de memória), `autoexec.cfg` e `listenserver.cfg` (comandos do console). Um arquivo que ele não reconhece fica como está. |
| **Sua própria pasta** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`, e `Originals` com as cópias dos seus arquivos originais do jogo. |
| **Fecha o jogo** | Só se você disser sim ao iniciá-lo quando ele já está em execução. |
| **Notas do aGoldenHub** | Enquanto está em execução, ele procura dois pequenos arquivos de nota na própria pasta `Settings`: `quit.txt` (fechar) e `raise.txt` (vir para a frente). Ele não lê nada deles e os exclui. Nada é enviado pela internet. |
| **Entrada do menu Iniciar** | O Windows pode criar uma para o app. A cada início, o app verifica se ela abre o `.exe` que você mantém. |
| **Alterações no Windows** | Só se você ativar *Iniciar com o Windows*: uma entrada na sua lista de inicialização, removida quando você desativa. |
| **Direitos de administrador** | Não são pedidos, com uma exceção: se uma segunda cópia estiver aberta como administrador e você escolher **Forçar o fechamento e abrir esta**, o app avisa primeiro e depois o Windows pergunta. |

## O que ele envia pela internet

**Por conta própria: nada.** Não há conta, anúncios, análise de uso nem servidor de logs.

- **Verificar atualizações:** pergunta ao `github.com` onde está a versão mais recente deste repositório.
- **Instalar uma atualização:** baixa o arquivo de `github.com`, lê o SHA-256 dele em `api.github.com` e só o instala quando os dois coincidem. Um prompt de comando oculto do Windows espera o app fechar, troca o `.exe` e o abre de novo.

*Instalar automaticamente quando eu clicar em Verificar atualizações* começa desativado. O Steam e o jogo têm suas próprias conexões, que este app não controla.

<a id="checking-it-yourself"></a>

## Verifique você mesmo

- **O código:** tudo o que o app executa está em `desktop/` e `web/`. As regras de cada alteração estão em [`desktop/patches.js`](desktop/patches.js).
- **Construído pelo GitHub:** cada versão é gerada pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub.
- **Atestações assinadas:** com o [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 e VirusTotal:** cada versão lista o SHA-256 do arquivo e traz o link da análise dele no VirusTotal.
- **Compile você mesmo** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Removendo-o

1. Feche o jogo. No app, abra **Arquivos do jogo** e pressione **Restaurar arquivos originais**.
2. Abra **Configurações → Zona de perigo → Desinstalar** e pressione 3 vezes. O app mostra o que sai e o que fica, e não faz nada a menos que você diga sim.

**Desinstalar** mantém a pasta `Originals`, então seus arquivos do jogo nunca se perdem. Exclua você mesmo `C:\Users\<you>\aGolden\aGoldenCOF` depois que o jogo estiver restaurado. Se você removeu o app primeiro, o Steam pode colocar os arquivos do jogo de volta: clique com o botão direito no jogo → Propriedades → Arquivos instalados → **Verificar integridade dos arquivos do jogo**.

**Redefinir o app** só esvazia a pasta `Settings` dele.

## Observações

- Windows 10 / 11 (64-bit). O app não tem versão para Linux nem Android.
- O jogo bloqueia `god` e `noclip` em co-op.
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

[MIT](LICENSE). Ela cobre só o código deste app, não o Cry of Fear.

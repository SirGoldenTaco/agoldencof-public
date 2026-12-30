<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> このページは機械翻訳されており、誤りが含まれている可能性があります。英語のページが基準です: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

自分の Windows PC で Cry of Fear の協力プレイをホストするアプリです。マップを選んでゲームを起動し、チートのオン/オフを切り替え、ボタン1つで元のファイルをすべて戻せます。

無料かつオープンソースです。ダウンロード版は、このリポジトリのコードから GitHub によってビルドされており、ご自身で確認できます（[自分で確認する](#checking-it-yourself)を参照）。

**Cry of Fear の開発元は Team Psykskallar です。** これはファンが作ったツールです。Team Psykskallar が作ったものではなく、関係もありません。ゲームのファイルは一切含まれていません。Cry of Fear 本体は [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/) で無料で入手してください。

> [!WARNING]
> **チートは、あなたの PC にあるゲームのファイルを変更します。** 元のファイルは先にコピーされ、確認されます。**元のファイルを復元**を押すと、すべて元に戻ります。アプリは常に `-insecure` を付けてゲームを起動するため、Valve Anti-Cheat で保護されたサーバーには参加できません。変更したファイルのまま保護されたサーバーに参加しないでください。先に元のファイルを復元してください。

## 言語

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

英語以外はすべて AI（Claude）で翻訳し、その後スクリプトで確認したものです。ネイティブスピーカーによる確認ではないため、一部の文がやや硬い表現になっている可能性があります。修正の提案を歓迎します（issue を開いてください）。

アプリは、デバイスの言語に対応していればその言語で、対応していなければ英語で開きます。**設定 → 言語**でいつでも変更できます。すべてのテキストはアプリ本体（`web/lang/`）に入っており、オンラインでの翻訳は行いません。マップ名と、ゲーム独自の数値名は英語のままです。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人間の脳、テスト & アイデア
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人間の脳、テスト & アイデア
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人間の脳、テスト & アイデア
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人間の脳、テスト & アイデア

## プレビュー

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="協力プレイ"></a><br><b>協力プレイ</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="チート"></a><br><b>チート</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="設定"></a><br><b>設定</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="ライトテーマ"></a><br><b>ライトテーマ</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="参加"></a><br><b>参加</b></td></tr>
</table>

## 機能

- **協力プレイ:** 第1・第2キャンペーンの 42 マップを、検索ボックス付きで表示します。**マップをホスト**を押すと、選んだマップでゲームが起動します。最大 4 人でプレイできます。
- **参加:** フレンドの招待コードを貼り付けて**ゲームに参加**を押します。あなたのゲームファイルは何も変わりません。**前回のゲームに再参加**で戻れます。
- **シングルプレイ:** ゲームのメインメニューを開きます。
- **チート（すべて初期状態はオフ）:**
  - スタミナ無限
  - 弾薬と注射器無限
  - 初期武器の強化（協力プレイのマップ）
  - 冒頭の会話をスキップ（協力プレイ）
  - 4 GB メモリ設定（ゲームがより多くのメモリを使えるようになります）
  - 自分がホストするゲームでのコンソールコマンド
- **ゲームの数値:** 速度、回復量、武器ダメージ、敵の数値を難易度ごとに設定できます。変更した数値には金色の枠が付き、ボタン1つですべて標準に戻せます。
- **ゲームファイル:** 何が変更されたかを表示し、元のファイルに戻します。
- **外観:** ライト、ダーク、AMOLED のテーマ、テキストサイズ、動き（初期状態はオフ）、トレイのオプション。

**最初はすべてオフです。** 初めて開いたときはどのスイッチもオフで、何かをオンにするまでゲームは一切変更されません。

## フレンドとプレイする

フレンドがあなたの PC に接続するための手段が必要です。[playit.gg](https://playit.gg)（このアプリの一部ではない別のサービス）などのトンネルを使うとアドレスが発行され、自分の IP アドレスは隠されたままになります。

1. PC のポート 27015 への UDP トンネルを設定します。
2. アプリで **設定 → 参加用アドレス**を開き、トンネルから発行されたアドレスとポートを入力して、**保存**を押します。自分の IP アドレスを誤って共有しないよう、IP アドレスそのものは入力できません。
3. マップを選んで**マップをホスト**を押します。自分がマップ内に立てる状態になるまで待ちます。
4. **参加コマンドをコピー**を押してフレンドに送ります。フレンドはそれをゲームのコンソール（~ キー）に貼り付けます。このアプリを持っているフレンドは、代わりに招待コードを使えます。**招待をコピー**を押して送り、フレンドは**参加**に貼り付けます。コードに含まれるのは参加アドレス、マップ、オンのチートだけで、IP アドレスは含まれません。

フレンドにも Cry of Fear が必要ですが、このアプリは不要です。ゲームは `sv_lan 1` で起動するため、公開サーバーリストには表示されません。

## ダウンロードして実行

1. Steam で [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) をインストールし、一度起動します。
2. [最新リリース](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest)から **`aGoldenCOF.exe`** をダウンロードします。
3. 実行します。インストールは不要です。
4. このファイルはコード署名されていないため（毎年費用がかかります）、Windows が *「Windows によって PC が保護されました」* と表示することがあります。その場合は **詳細情報 → 実行**をクリックしてください。ファイルが本当にこのコードからビルドされたものか確かめるには、[自分で確認する](#checking-it-yourself)をご覧ください。

ゲームは、どのライブラリフォルダーにあっても Steam から検出されます。見つからない場合は、**設定 → ゲームフォルダー**でフォルダーを選択してください。

## PC上で変更される箇所

| | |
|---|---|
| **読み取るもの** | Steam の場所（レジストリ値 1 つ）、Steam のライブラリフォルダーの一覧、下記のゲームファイル、そして `cof.exe` と `steam.exe` が実行中かどうか。 |
| **ゲーム内で変更するもの** | オンにしたものに必要なファイルだけです: `hl.dll`（スタミナ、弾薬）、`skill.cfg`（ゲームの数値）、マップ設定ファイル 45 個（武器）、マップ 2 個（会話）、`cof.exe`（メモリ設定）、`autoexec.cfg` と `listenserver.cfg`（コンソールコマンド）。認識できないファイルには手を加えません。 |
| **アプリ自身のフォルダー** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings` と、元のゲームファイルのコピーが入った `Originals`。 |
| **ゲームを閉じる** | ゲームがすでに実行中のときに起動しようとして、「はい」と答えた場合のみです。 |
| **aGoldenHub からのメモ** | 実行中、自身の `Settings` フォルダーに 2 つの小さなメモファイルがないかを調べます: `quit.txt`（閉じる）と `raise.txt`（最前面に表示する）。中身は何も読み取らず、ファイルを削除します。オンラインには何も送信されません。 |
| **スタートメニューの項目** | Windows がこのアプリの項目を作ることがあります。アプリは起動するたびに、その項目が手元の `.exe` を開くかどうかを確認します。 |
| **Windows への変更** | *Windows と一緒に起動*をオンにした場合のみ: スタートアップの一覧に項目が 1 つ追加され、オフにすると削除されます。 |
| **管理者権限** | 要求しません。ただし例外が 1 つあります。別のコピーが管理者として開いていて、あなたが**強制的に閉じる**を選んだ場合は、先にアプリがその旨を伝え、その後 Windows が確認します。 |

## インターネット経由で送信される内容

**アプリが自動的に送信するもの: なし。** アカウントも、広告も、分析機能も、ログサーバーもありません。

- **アップデートを確認:** このリポジトリの最新リリースがどこにあるかを `github.com` に問い合わせます。
- **アップデートのインストール:** `github.com` からファイルをダウンロードし、`api.github.com` からその SHA-256 を読み取り、両者が一致した場合にのみインストールします。非表示の Windows コマンドプロンプトがアプリの終了を待ち、`.exe` を入れ替えてから、もう一度開きます。

*アップデートを確認したときにすぐにインストール*は、最初はオフです。Steam とゲームはそれぞれ独自に通信しており、このアプリはそれを制御しません。

<a id="checking-it-yourself"></a>

## 自分で確認する

- **コード:** アプリが実行するものはすべて `desktop/` と `web/` にあります。各変更のルールは [`desktop/patches.js`](desktop/patches.js) にあります。
- **GitHub によるビルド:** すべてのリリースは、このコードから GitHub Actions によって（[`.github/workflows/build.yml`](.github/workflows/build.yml)）、GitHub 自身のマシン上で作成されます。
- **署名されたアテステーション:** [GitHub CLI](https://cli.github.com) を使用します:
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 と VirusTotal:** すべてのリリースに、ファイルの SHA-256 と VirusTotal のスキャン結果へのリンクが記載されています。
- **自分でビルドする**（Node.js 22）:
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 削除方法

1. ゲームを閉じます。アプリで**ゲームファイル**を開き、**元のファイルを復元**を押します。
2. **設定 → 危険区域 → アンインストール**を開き、3 回押します。アプリは何が削除され何が残るかを表示し、「はい」と答えない限り何もしません。

**アンインストール**しても `Originals` フォルダーは残るため、ゲームファイルが失われることはありません。ゲームを復元したら、`C:\Users\<you>\aGolden\aGoldenCOF` をご自身で削除してください。先にアプリを削除してしまった場合は、Steam でゲームのファイルを元に戻せます: ゲームを右クリック → プロパティ → インストール済みファイル → **ゲームファイルの整合性を確認**。

**アプリをリセット**は、アプリの `Settings` フォルダーを空にするだけです。

## 備考

- Windows 10 / 11 (64ビット)。Linux 版と Android 版はありません。
- 協力プレイでは、`god` と `noclip` はゲーム側でブロックされます。
- 趣味のプロジェクトであり、現状のまま提供され、保証はありません。
- バグを発見しましたか？ [Issueを開く](../../issues/new/choose)（個人情報を含めないでください）。セキュリティ上の問題がありますか？ [SECURITY.md](.github/SECURITY.md) を参照してください。アプリ内では **設定 → アイデアの提案・不具合の報告** から（このページが開きます。アプリ自体は何も送信しません）。

## 変更点

[CHANGELOG.md](CHANGELOG.md) を参照してください。

## ライセンス

[MIT](LICENSE)。対象はこのアプリのコードのみで、Cry of Fear は含まれません。

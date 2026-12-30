<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

在您自己的 Windows 電腦上主持 Cry of Fear 合作遊戲：選擇地圖、啟動遊戲、開啟或關閉作弊，還能一鍵還原所有原始檔案。

免費且開源。下載版本由 GitHub 從本儲存庫的程式碼建置而成，您可以自行驗證（請參閱[自行驗證](#checking-it-yourself)）。

**Cry of Fear 由 Team Psykskallar 製作。** 本應用程式是粉絲製作的工具，並非由他們製作，也與他們沒有關聯，而且不含任何遊戲檔案：請在 [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/) 上免費取得 Cry of Fear 本體。

> [!WARNING]
> **作弊會變更您自己那份遊戲的檔案。** 每個原始檔案都會先複製並檢查，**還原原始檔案**會將它們全部放回原處。應用程式一律以 `-insecure` 啟動遊戲，因此無法加入受 Valve Anti-Cheat 保護的伺服器。請勿使用變更過的檔案加入受保護的伺服器：請先還原原始檔案。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

除英文外，所有語言皆由 AI（Claude）翻譯，再以指令碼檢查，未經母語人士校對：少數語句讀起來可能略顯生硬。歡迎提出修正（請開啟一個 issue）。

若支援您裝置的語言，應用程式會以該語言開啟，否則使用英文。**設定 → 語言**可隨時變更。所有文字都包含在應用程式本身（`web/lang/`）中：不會進行任何線上翻譯。地圖名稱和遊戲本身的數值名稱會保留英文。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人腦、測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人腦、測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="合作模式"></a><br><b>合作模式</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="作弊"></a><br><b>作弊</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="設定"></a><br><b>設定</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="淺色主題"></a><br><b>淺色主題</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="加入"></a><br><b>加入</b></td></tr>
</table>

## 功能說明

- **合作模式：** 第一和第二戰役的 42 張地圖，附搜尋框。**開設地圖**會以您選擇的地圖啟動遊戲，最多 4 名玩家。
- **加入：** 貼上朋友的邀請碼，然後按**加入遊戲**。您的遊戲檔案不會有任何變更。**重新加入上次的遊戲**可讓您回到遊戲。
- **單人模式：** 開啟遊戲的主選單。
- **作弊，預設全部關閉：**
  - 無限體力
  - 無限彈藥和針筒
  - 更好的起始武器（合作地圖）
  - 略過開場對話（合作模式）
  - 4 GB 記憶體設定，讓遊戲可以使用更多記憶體
  - 在您主持的遊戲中使用主控台指令
- **遊戲數值：** 各難度的速度、治療量、武器傷害和敵人數值。變更過的數值會有金色外框，按一個按鈕即可全部恢復為預設值。
- **遊戲檔案：** 顯示變更了哪些內容，並還原原始檔案。
- **外觀：** 淺色、深色和 AMOLED 主題、文字大小、動態效果（預設關閉），以及系統匣選項。

**一切預設都是關閉的。** 第一次開啟時所有開關都是關閉的，在您開啟某個項目之前，遊戲不會有任何變更。

## 和好友一起玩

好友需要有辦法連線到您的電腦。[playit.gg](https://playit.gg)（獨立的服務，不屬於本應用程式）之類的通道服務會提供一個位址給您，讓您自己的 IP 位址保持隱藏。

1. 設定一個通往您電腦連接埠 27015 的 UDP 通道。
2. 在應用程式中開啟**設定 → 加入位址**，輸入通道提供的位址和連接埠，然後按下**儲存**。不接受單純的 IP 位址，以免不小心分享出您的 IP 位址。
3. 選擇一張地圖並按下**開設地圖**。請等到您已進入地圖並站定。
4. 按下**複製加入指令**並傳送給好友，由好友貼到遊戲的主控台（~ 鍵）。安裝了此應用程式的朋友也可以使用邀請碼：按**複製邀請**，朋友將其貼到**加入**中。邀請碼包含您的加入位址、地圖和已開啟的作弊，絕不包含您的 IP 位址。

您的好友也需要 Cry of Fear，但不需要本應用程式。遊戲會以 `sv_lan 1` 啟動，因此不會出現在公開伺服器清單中。

## 下載並執行

1. 在 Steam 上安裝 [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) 並開啟一次。
2. 從[最新發布版本](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest)下載 **`aGoldenCOF.exe`**。
3. 執行它。無需安裝。
4. 該檔案未進行程式碼簽章（這每年都需要費用），因此 Windows 可能會顯示 *「Windows 已保護您的電腦」*：請點擊 **其他資訊 → 仍要執行**。若要確認該檔案確實是由此程式碼建置而成，請參閱[自行驗證](#checking-it-yourself)。

無論遊戲位於哪個收藏庫資料夾，都會透過 Steam 找到。如果找不到，請在**設定 → 遊戲資料夾**中選擇它的資料夾。

## 它會存取您電腦上的哪些項目

| | |
|---|---|
| **讀取** | Steam 的位置（一個登錄值）、Steam 的收藏庫資料夾清單、下列遊戲檔案，以及 `cof.exe` 和 `steam.exe` 是否正在執行。 |
| **對遊戲的變更** | 僅限您開啟的功能所需：`hl.dll`（體力、彈藥）、`skill.cfg`（遊戲數值）、45 個地圖設定檔（武器）、2 張地圖（對話）、`cof.exe`（記憶體設定）、`autoexec.cfg` 和 `listenserver.cfg`（主控台指令）。無法辨識的檔案不會被更動。 |
| **自己的資料夾** | `C:\Users\<you>\aGolden\aGoldenCOF`：包含 `Settings`，以及存放原始遊戲檔案副本的 `Originals`。 |
| **關閉遊戲** | 僅當您在遊戲已執行時再次啟動它，並選擇「是」時。 |
| **來自 aGoldenHub 的備註** | 執行期間，它會在自己的 `Settings` 資料夾中尋找兩個小型備註檔案：`quit.txt`（關閉）和 `raise.txt`（移到最上層）。它不會從中讀取任何內容，並會將其刪除。不會傳送任何內容到網路上。 |
| **開始功能表項目** | Windows 可能會為本應用程式建立一個開始功能表項目。應用程式每次啟動時都會檢查該項目是否開啟您保留的 `.exe`。 |
| **對 Windows 的變更** | 僅當您開啟 *隨 Windows 啟動* 時：在您的啟動清單中加入一個項目，關閉時會移除。 |
| **系統管理員權限** | 不會要求，只有一個例外：如果另一個副本正以系統管理員身分開啟，而您選擇了**強制關閉**，應用程式會先說明，然後由 Windows 詢問。 |

## 它透過網路傳送什麼

**自行傳送：無。** 沒有帳戶、沒有廣告、沒有分析功能，也沒有記錄伺服器。

- **檢查更新：** 向 `github.com` 詢問本儲存庫最新發布版本的位置。
- **安裝更新：** 從 `github.com` 下載檔案，從 `api.github.com` 讀取其 SHA-256，只有兩者相符時才會安裝。一個隱藏的 Windows 命令提示字元會等待應用程式關閉，替換 `.exe`，然後重新開啟應用程式。

*按下「檢查更新」時立即安裝* 預設為關閉。Steam 和遊戲有各自的網路連線，本應用程式無法控制。

<a id="checking-it-yourself"></a>

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在 `desktop/` 和 `web/` 中。每項變更的規則都在 [`desktop/patches.js`](desktop/patches.js) 中。
- **由 GitHub 建置：** 每個版本皆由 GitHub Actions 根據此程式碼（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上建置。
- **簽署的證明：** 使用 [GitHub CLI](https://cli.github.com)：
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 與 VirusTotal：** 每個版本都會列出檔案的 SHA-256，並連結其 VirusTotal 掃描結果。
- **自行建置**（Node.js 22）：
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 移除它

1. 關閉遊戲。在應用程式中開啟**遊戲檔案**，然後按下**還原原始檔案**。
2. 開啟**設定 → 危險區域 → 解除安裝**並按 3 次。應用程式會顯示哪些內容會移除、哪些會保留，除非您選擇「是」，否則不會執行任何動作。

**解除安裝**會保留 `Originals` 資料夾，因此您的遊戲檔案絕不會遺失。還原遊戲後，請自行刪除 `C:\Users\<you>\aGolden\aGoldenCOF`。如果您先移除了應用程式，Steam 可以還原遊戲的檔案：在遊戲上按右鍵 → 內容 → 已安裝檔案 → **驗證遊戲檔案完整性**。

**重置應用程式**只會清空它的 `Settings` 資料夾。

## 備註

- Windows 10 / 11 (64-bit)。本應用程式沒有 Linux 或 Android 版本。
- 遊戲在合作模式中會封鎖 `god` 和 `noclip`。
- 這是一個業餘專案，按原樣提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請勿在內包含個人資訊）。遇到安全問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。

## 授權

[MIT](LICENSE)。僅涵蓋本應用程式的程式碼，不包括 Cry of Fear。

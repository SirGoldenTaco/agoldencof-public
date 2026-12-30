<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

在您自己的 Windows 电脑上主持 Cry of Fear 合作游戏：选择地图、启动游戏、开启或关闭作弊，并可一键恢复所有原始文件。

免费且开源。下载文件由 GitHub 基于本仓库的代码构建，您可以自行验证（参见[自行验证](#checking-it-yourself)）。

**Cry of Fear 由 Team Psykskallar 制作。** 本应用是粉丝制作的工具，并非由他们制作，也与他们没有关联，且不包含任何游戏文件：请在 [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/) 上免费获取 Cry of Fear 本体。

> [!WARNING]
> **作弊会更改您自己游戏副本中的文件。** 每个原始文件都会先被复制并检查，**恢复原始文件**会将它们全部放回原处。应用始终使用 `-insecure` 启动游戏，因此无法加入受 Valve Anti-Cheat 保护的服务器。请勿使用更改后的文件加入受保护的服务器：请先恢复原始文件。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

除英语外，所有语言均由 AI（Claude）翻译，随后用脚本检查，未经母语者校对：少数语句可能读起来略显生硬。欢迎提交更正（请提交 issue）。

如果支持您设备的语言，应用会以该语言打开，否则使用英语。**设置 → 语言**可随时更改。所有文本都包含在应用本身中（`web/lang/`）：不会在线翻译任何内容。地图名称和游戏自身的数值名称保留英文。

## 特别鸣谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="合作模式"></a><br><b>合作模式</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="作弊"></a><br><b>作弊</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="设置"></a><br><b>设置</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="浅色主题"></a><br><b>浅色主题</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="加入"></a><br><b>加入</b></td></tr>
</table>

## 功能说明

- **合作模式：** 第一和第二战役的 42 张地图，带搜索框。**开设地图**会以您选择的地图启动游戏，最多支持 4 名玩家。
- **加入：** 粘贴朋友的邀请码，然后按**加入游戏**。您的游戏文件不会有任何更改。**重新加入上次的游戏**可让您回到游戏。
- **单人模式：** 打开游戏的主菜单。
- **作弊，初始全部关闭：**
  - 无限体力
  - 无限弹药和注射器
  - 更好的初始武器（合作地图）
  - 跳过开场对话（合作模式）
  - 4 GB 内存设置，让游戏可以使用更多内存
  - 在您主持的游戏中使用控制台命令
- **游戏数值：** 每个难度的速度、治疗量、武器伤害和敌人数值。更改过的数值会带有金色边框，一个按钮即可全部恢复为默认值。
- **游戏文件：** 显示更改了哪些内容，并恢复原始文件。
- **外观：** 浅色、深色和 AMOLED 主题、文本大小、动效（默认关闭）以及托盘选项。

**一切初始均为关闭。** 首次打开时所有开关都是关闭的，在您开启某项之前，游戏不会有任何更改。

## 与好友一起玩

好友需要有办法连接到您的电脑。[playit.gg](https://playit.gg)（独立的服务，不属于本应用）等隧道服务会为您提供一个地址，因此您自己的 IP 地址不会暴露。

1. 设置一个通向您电脑 27015 端口的 UDP 隧道。
2. 在应用中打开**设置 → 加入地址**，输入隧道提供的地址和端口，然后按**保存**。不接受单纯的 IP 地址，以免误将您的 IP 地址分享出去。
3. 选择一张地图并按**开设地图**。请等到您已进入地图并站定。
4. 按**复制加入命令**并将其发送给好友，由好友粘贴到游戏的控制台中（~ 键）。安装了此应用的朋友也可以使用邀请码：按**复制邀请**，朋友将其粘贴到**加入**中。邀请码包含您的加入地址、地图和已开启的作弊，绝不包含您的 IP 地址。

您的好友也需要 Cry of Fear，但不需要本应用。游戏使用 `sv_lan 1` 启动，因此不会出现在公共服务器列表中。

## 下载并运行

1. 在 Steam 上安装 [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) 并打开一次。
2. 从[最新发行版](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest)下载 **`aGoldenCOF.exe`**。
3. 运行它。无需安装。
4. 该文件未进行代码签名（这每年都需要付费），因此 Windows 可能会提示 *“Windows 已保护你的电脑”*：点击 **更多信息 → 仍要运行**。若要确认该文件确实由本代码构建，请参阅[自行验证](#checking-it-yourself)。

无论游戏位于哪个库文件夹，都会通过 Steam 找到。如果未找到，请在**设置 → 游戏文件夹**中选择其文件夹。

## 它在您的电脑上会访问哪些内容

| | |
|---|---|
| **读取** | Steam 的位置（一个注册表值）、Steam 的库文件夹列表、下列游戏文件，以及 `cof.exe` 和 `steam.exe` 是否正在运行。 |
| **对游戏的更改** | 仅限您开启的功能所需：`hl.dll`（体力、弹药）、`skill.cfg`（游戏数值）、45 个地图设置文件（武器）、2 张地图（对话）、`cof.exe`（内存设置）、`autoexec.cfg` 和 `listenserver.cfg`（控制台命令）。无法识别的文件不会被改动。 |
| **自己的文件夹** | `C:\Users\<you>\aGolden\aGoldenCOF`：包含 `Settings`，以及存放原始游戏文件副本的 `Originals`。 |
| **关闭游戏** | 仅当您在游戏已运行时再次启动它，并选择“是”时。 |
| **来自 aGoldenHub 的说明** | 运行期间，它会在自己的 `Settings` 文件夹中查找两个小型说明文件：`quit.txt`（关闭）和 `raise.txt`（置于前台）。它不会从中读取任何内容，并会将其删除。不会向网络发送任何内容。 |
| **开始菜单项** | Windows 可能会为本应用建立一个开始菜单项。应用每次启动时都会检查该项是否打开您保留的 `.exe`。 |
| **对 Windows 的更改** | 仅当您开启 *随 Windows 启动* 时：在您的启动列表中增加一个条目，关闭该选项时会被移除。 |
| **管理员权限** | 不会请求，只有一个例外：如果另一个副本正以管理员身份打开，而您选择了**强制关闭**，应用会先说明，然后由 Windows 询问。 |

## 它通过互联网发送的内容

**自行发送：无。** 没有账户、没有广告、没有分析，也没有日志服务器。

- **检查更新：** 向 `github.com` 询问本仓库最新发行版的位置。
- **安装更新：** 从 `github.com` 下载文件，从 `api.github.com` 读取其 SHA-256，仅在两者一致时才安装。一个隐藏的 Windows 命令提示符会等待应用关闭，替换 `.exe`，然后重新打开应用。

*当我按下检查更新时立即安装* 初始为关闭。Steam 和游戏有各自的网络连接，本应用无法控制。

<a id="checking-it-yourself"></a>

## 自行验证

- **代码：** 应用运行的所有内容都在 `desktop/` 和 `web/` 中。每项更改的规则都在 [`desktop/patches.js`](desktop/patches.js) 中。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上生成。
- **签名证明：** 使用 [GitHub CLI](https://cli.github.com)：
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 和 VirusTotal：** 每个版本都会列出文件的 SHA-256，并链接其 VirusTotal 扫描结果。
- **自行构建**（Node.js 22）：
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 移除它

1. 关闭游戏。在应用中打开**游戏文件**，然后按**恢复原始文件**。
2. 打开**设置 → 危险区域 → 卸载**并按 3 次。应用会显示哪些内容会被删除、哪些会保留，除非您选择“是”，否则不会执行任何操作。

**卸载**会保留 `Originals` 文件夹，因此您的游戏文件绝不会丢失。恢复游戏后，请自行删除 `C:\Users\<you>\aGolden\aGoldenCOF`。如果您先移除了应用，Steam 可以恢复游戏的文件：右键点击游戏 → 属性 → 已安装文件 → **验证游戏文件的完整性**。

**重置应用**只会清空其 `Settings` 文件夹。

## 备注

- Windows 10 / 11（64 位）。本应用没有 Linux 或 Android 版本。
- 游戏在合作模式中禁用 `god` 和 `noclip`。
- 这是一个业余项目，按原样提供，不提供任何保修。
- 发现 bug？[提交 issue](../../issues/new/choose)（请勿在其中包含个人详细信息）。存在安全问题？请参见 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 变更内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。

## 许可证

[MIT](LICENSE)。仅涵盖本应用的代码，不包括 Cry of Fear。

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Hosts Cry of Fear co-op on your own Windows PC: pick a map, start the game, switch cheats on or off, and put every original file back with one button.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

**Cry of Fear is made by Team Psykskallar.** This is a fan tool. It isn't made by them or connected to them, and it holds no file of the game: get Cry of Fear itself, free, on [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **The cheats change files of your own copy of the game.** Each original is copied and checked first, and **Restore original files** puts them all back. The app always starts the game with `-insecure`, so it can't join servers protected by Valve Anti-Cheat. Don't use the changed files to join protected servers: restore the originals first.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

All but English were translated with an AI (Claude) and then checked with a script, not by native speakers: a few lines may read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any time. Every text is in the app itself (`web/lang/`): nothing is translated online. Map names and the game's own value names stay in English.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Co-op"></a><br><b>Co-op</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Cheats"></a><br><b>Cheats</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Settings"></a><br><b>Settings</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Light theme"></a><br><b>Light theme</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Join"></a><br><b>Join</b></td></tr>
</table>

## What it does

- **Co-op:** 42 maps from the first and second campaign, with a search box. **Host map** starts the game on the one you picked, for up to 4 players.
- **Join:** paste a friend's invite code and press **Join game**. Nothing in your game files changes. **Rejoin last game** takes you back in.
- **Single-player:** opens the game's main menu.
- **Cheats, all off:**
  - infinite stamina
  - infinite ammo and syringes
  - better starting weapons (co-op maps)
  - skip the opening dialogue (co-op)
  - 4 GB memory setting, which lets the game use more memory
  - console commands in games you host
- **Game values:** speed, healing, weapon damage and enemies, for each difficulty. Changed values get a gold border, and one button sets them all back.
- **Game files:** shows what was changed, and puts the originals back.
- **Your look:** Light, Dark and AMOLED themes, text size, motion (off at first), and tray options.

**Everything starts off.** Every switch is off the first time you open it, and nothing in the game is changed until you turn something on.

## Playing with friends

Friends need a way to reach your PC. A tunnel such as [playit.gg](https://playit.gg) (a separate service, not part of this app) gives you an address, so your own IP address stays hidden.

1. Set up a UDP tunnel to port 27015 on your PC.
2. In the app, open **Settings → Join address**, type the address and port the tunnel gave you, and press **Save**. A bare IP address isn't accepted, so yours can't be shared by mistake.
3. Pick a map and press **Host map**. Wait until you're standing in the map.
4. Press **Copy join line** and send it to your friend, who pastes it into the game's console (the ~ key). A friend who has this app can use an invite code instead: press **Copy invite**, and they paste it under **Join**. The code holds your join address, the map and which cheats are on, never your IP address.

Your friends need Cry of Fear too, but not this app. The game is started with `sv_lan 1`, which keeps it off the public server list.

## Download and run

1. Install [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) on Steam and open it once.
2. Download **`aGoldenCOF.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Run it. Nothing to install.
4. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

The game is found through Steam, in any library folder. If it isn't found, choose its folder in **Settings → Game folder**.

## What it touches on your PC

| | |
|---|---|
| **Reads** | Where Steam is (one registry value), Steam's list of library folders, the game files listed below, and whether `cof.exe` and `steam.exe` are running. |
| **Changes in the game** | Only for what you turn on: `hl.dll` (stamina, ammo), `skill.cfg` (game values), 45 map settings files (weapons), 2 maps (dialogue), `cof.exe` (memory setting), `autoexec.cfg` and `listenserver.cfg` (console commands). A file it doesn't recognise is left alone. |
| **Its own folder** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`, and `Originals` with the copies of your original game files. |
| **Closes the game** | Only if you say yes when you start it while it's already running. |
| **Notes from aGoldenHub** | While it runs, it looks for two small note files in its own `Settings` folder: `quit.txt` (close) and `raise.txt` (come to the front). It reads nothing from them and deletes them. Nothing goes online. |
| **Start menu entry** | Windows may make one for the app. At each start the app checks that it opens the `.exe` you keep. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your startup list, removed when you turn it off. |
| **Administrator rights** | Not asked for, with one exception: if a second copy is open as administrator and you choose **Force close**, the app says so first, then Windows asks. |

## What it sends over the internet

**By itself: nothing.** There's no account, no ads, no analytics and no log server.

- **Check for updates:** asks `github.com` where this repository's newest release is.
- **Installing an update:** downloads the file from `github.com`, reads its SHA-256 from `api.github.com`, and installs it only when they match. A hidden Windows command prompt waits for the app to close, swaps the `.exe` and opens it again.

*Install right away when I press Check for updates* is off at first. Steam and the game have their own connections, which this app doesn't control.

## Checking it yourself

- **The code:** everything the app runs is in `desktop/` and `web/`. The rules for each change are in [`desktop/patches.js`](desktop/patches.js).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines.
- **Signed attestations:** with the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 and VirusTotal:** every release lists the file's SHA-256 and links its VirusTotal scan.
- **Build it yourself** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Removing it

1. Close the game. In the app, open **Game files** and press **Restore original files**.
2. Open **Settings → Danger zone → Uninstall** and press it 3 times. The app shows what goes and what stays, and does nothing unless you say yes.

**Uninstall** keeps the `Originals` folder, so your game files are never lost. Delete `C:\Users\<you>\aGolden\aGoldenCOF` yourself once the game is restored. If you removed the app first, Steam can put the game's files back: right-click the game → Properties → Installed Files → **Verify integrity of game files**.

**Reset the app** only empties its `Settings` folder.

## Notes

- Windows 10 / 11 (64-bit). The app has no Linux or Android version.
- The game blocks `god` and `noclip` in co-op.
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE). It covers this app's code only, not Cry of Fear.

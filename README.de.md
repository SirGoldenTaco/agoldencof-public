<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Hostet Cry of Fear im Koop auf Ihrem eigenen Windows-PC: Karte auswählen, Spiel starten, Cheats ein- oder ausschalten und jede Originaldatei mit einer Schaltfläche zurücklegen.

Kostenlos und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und Sie können das selbst überprüfen (siehe [Selbst prüfen](#checking-it-yourself)).

**Cry of Fear stammt von Team Psykskallar.** Dies ist ein Fan-Tool. Es wurde nicht von ihnen gemacht, steht in keiner Verbindung zu ihnen und enthält keine Datei des Spiels: Cry of Fear selbst gibt es kostenlos auf [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **Die Cheats ändern Dateien Ihrer eigenen Kopie des Spiels.** Jedes Original wird zuerst kopiert und geprüft, und **Originaldateien wiederherstellen** legt sie alle zurück. Die App startet das Spiel immer mit `-insecure`, sodass es keinen Servern beitreten kann, die durch Valve Anti-Cheat geschützt sind. Treten Sie mit den geänderten Dateien keinen geschützten Servern bei: Stellen Sie zuerst die Originale wieder her.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Alle außer Englisch wurden mit einer KI (Claude) übersetzt und dann mit einem Skript geprüft, nicht von Muttersprachlern: Einige Zeilen klingen vielleicht etwas steif. Korrekturen sind willkommen (erstellen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit. Jeder Text befindet sich in der App selbst (`web/lang/`): Nichts wird online übersetzt. Kartennamen und die spieleigenen Namen der Werte bleiben auf Englisch.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Koop"></a><br><b>Koop</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Cheats"></a><br><b>Cheats</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Einstellungen"></a><br><b>Einstellungen</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Helles Design"></a><br><b>Helles Design</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Beitreten"></a><br><b>Beitreten</b></td></tr>
</table>

## Was es tut

- **Koop:** 42 Karten aus der ersten und zweiten Kampagne, mit Suchfeld. **Karte hosten** startet das Spiel auf der ausgewählten Karte, für bis zu 4 Spieler.
- **Beitreten:** Fügen Sie den Einladungscode eines Freundes ein und drücken Sie **Spiel beitreten**. An Ihren Spieldateien ändert sich nichts. **Letztem Spiel erneut beitreten** bringt Sie zurück.
- **Einzelspieler:** öffnet das Hauptmenü des Spiels.
- **Cheats, alle aus:**
  - unendliche Ausdauer
  - unendlich Munition und Spritzen
  - bessere Startwaffen (Koop-Karten)
  - Anfangsdialog überspringen (Koop)
  - 4-GB-Speichereinstellung, mit der das Spiel mehr Speicher nutzen kann
  - Konsolenbefehle in Spielen, die Sie hosten
- **Spielwerte:** Tempo, Heilung, Waffenschaden und Gegner, für jeden Schwierigkeitsgrad. Geänderte Werte bekommen einen goldenen Rahmen, und eine Schaltfläche setzt sie alle zurück.
- **Spieldateien:** zeigt, was geändert wurde, und legt die Originale zurück.
- **Ihr Aussehen:** Designs Hell, Dunkel und AMOLED, Textgröße, Bewegung (anfangs aus) und Optionen für die Systemleiste.

**Alles ist anfangs aus.** Jeder Schalter ist beim ersten Öffnen aus, und nichts im Spiel wird geändert, bis Sie etwas einschalten.

## Mit Freunden spielen

Freunde brauchen einen Weg zu Ihrem PC. Ein Tunnel wie [playit.gg](https://playit.gg) (ein separater Dienst, nicht Teil dieser App) gibt Ihnen eine Adresse, sodass Ihre eigene IP-Adresse verborgen bleibt.

1. Richten Sie einen UDP-Tunnel zu Port 27015 auf Ihrem PC ein.
2. Öffnen Sie in der App **Einstellungen → Beitrittsadresse**, geben Sie Adresse und Port des Tunnels ein und drücken Sie **Speichern**. Eine bloße IP-Adresse wird nicht angenommen, damit Sie Ihre nicht versehentlich weitergeben.
3. Wählen Sie eine Karte und drücken Sie **Karte hosten**. Warten Sie, bis Sie auf der Karte stehen.
4. Drücken Sie **Beitrittszeile kopieren** und senden Sie die Zeile an Ihren Freund, der sie in die Konsole des Spiels einfügt (Taste ~). Ein Freund mit dieser App kann stattdessen einen Einladungscode nutzen: Drücken Sie **Einladung kopieren**, und er fügt ihn unter **Beitreten** ein. Der Code enthält Ihre Beitrittsadresse, die Karte und welche Cheats an sind, nie Ihre IP-Adresse.

Ihre Freunde brauchen ebenfalls Cry of Fear, aber nicht diese App. Das Spiel wird mit `sv_lan 1` gestartet und erscheint dadurch nicht in der öffentlichen Serverliste.

## Herunterladen und ausführen

1. Installieren Sie [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) auf Steam und öffnen Sie es einmal.
2. Laden Sie **`aGoldenCOF.exe`** aus der [neuesten Version](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest) herunter.
3. Führen Sie die Datei aus. Es muss nichts installiert werden.
4. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher zeigt Windows möglicherweise *„Der Computer wurde durch Windows geschützt“* an: Klicken Sie auf **Weitere Informationen → Trotzdem ausführen**. Wie Sie sichergehen, dass die Datei wirklich aus diesem Code erstellt wurde, steht unter [Selbst prüfen](#checking-it-yourself).

Das Spiel wird über Steam gefunden, in jedem Bibliotheksordner. Wird es nicht gefunden, wählen Sie den Ordner unter **Einstellungen → Spielordner**.

## Was es auf Ihrem PC berührt

| | |
|---|---|
| **Liest** | Wo Steam liegt (ein Registrierungswert), die Steam-Liste der Bibliotheksordner, die unten genannten Spieldateien und ob `cof.exe` und `steam.exe` laufen. |
| **Ändert im Spiel** | Nur für das, was Sie einschalten: `hl.dll` (Ausdauer, Munition), `skill.cfg` (Spielwerte), 45 Karteneinstellungsdateien (Waffen), 2 Karten (Dialog), `cof.exe` (Speichereinstellung), `autoexec.cfg` und `listenserver.cfg` (Konsolenbefehle). Eine Datei, die die App nicht erkennt, bleibt unangetastet. |
| **Eigener Ordner** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings` und `Originals` mit den Kopien Ihrer originalen Spieldateien. |
| **Schließt das Spiel** | Nur wenn Sie zustimmen, falls Sie es starten, während es bereits läuft. |
| **Notizen von aGoldenHub** | Während die App läuft, sucht sie in ihrem eigenen `Settings`-Ordner nach zwei kleinen Notizdateien: `quit.txt` (schließen) und `raise.txt` (in den Vordergrund kommen). Sie liest nichts daraus und löscht sie. Nichts geht online. |
| **Startmenüeintrag** | Windows legt möglicherweise einen für die App an. Bei jedem Start prüft die App, ob er die `.exe` öffnet, die Sie behalten. |
| **Änderungen an Windows** | Nur wenn Sie *Mit Windows starten* einschalten: ein Eintrag in Ihrer Autostartliste, der beim Ausschalten entfernt wird. |
| **Administratorrechte** | Werden nicht angefordert, mit einer Ausnahme: Ist eine zweite Kopie als Administrator geöffnet und Sie wählen **Zwangsschließen und diese öffnen**, sagt die App das zuerst, dann fragt Windows. |

## Was über das Internet gesendet wird

**Von selbst: nichts.** Es gibt kein Konto, keine Werbung, keine Analysen und keinen Protokollserver.

- **Auf Updates prüfen:** fragt `github.com`, wo die neueste Version dieses Repositorys liegt.
- **Ein Update installieren:** lädt die Datei von `github.com` herunter, liest ihren SHA-256 von `api.github.com` und installiert sie nur, wenn beide übereinstimmen. Eine unsichtbare Windows-Eingabeaufforderung wartet, bis die App geschlossen ist, tauscht die `.exe` aus und öffnet sie wieder.

*Sofort installieren, wenn ich auf Updates prüfen drücke* ist anfangs aus. Steam und das Spiel haben ihre eigenen Verbindungen, die diese App nicht steuert.

<a id="checking-it-yourself"></a>

## Selbst prüfen

- **Der Code:** Alles, was die App ausführt, liegt in `desktop/` und `web/`. Die Regeln für jede Änderung stehen in [`desktop/patches.js`](desktop/patches.js).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf GitHubs eigenen Rechnern.
- **Signierte Nachweise:** mit der [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 und VirusTotal:** Jede Version nennt den SHA-256 der Datei und verlinkt ihren VirusTotal-Scan.
- **Selbst erstellen** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Entfernen

1. Schließen Sie das Spiel. Öffnen Sie in der App **Spieldateien** und drücken Sie **Originaldateien wiederherstellen**.
2. Öffnen Sie **Einstellungen → Gefahrenbereich → Deinstallieren** und drücken Sie 3 Mal. Die App zeigt, was gelöscht wird und was bleibt, und tut nichts, solange Sie nicht zustimmen.

**Deinstallieren** behält den Ordner `Originals`, sodass Ihre Spieldateien nie verloren gehen. Löschen Sie `C:\Users\<you>\aGolden\aGoldenCOF` selbst, sobald das Spiel wiederhergestellt ist. Falls Sie die App zuerst entfernt haben, kann Steam die Dateien des Spiels zurücklegen: Rechtsklick auf das Spiel → Eigenschaften → Installierte Dateien → **Spieldateien auf Fehler überprüfen**.

**App zurücksetzen** leert nur den Ordner `Settings` der App.

## Hinweise

- Windows 10 / 11 (64-Bit). Die App hat keine Linux- oder Android-Version.
- Das Spiel sperrt `god` und `noclip` im Koop.
- Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
- Einen Fehler gefunden? [Erstellen Sie ein Issue](../../issues/new/choose) (persönliche Daten bitte weglassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md).

## Lizenz

[MIT](LICENSE). Sie gilt nur für den Code dieser App, nicht für Cry of Fear.

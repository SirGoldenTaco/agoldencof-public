<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Host Cry of Fear in co-op op je eigen Windows-pc: kies een map, start het spel, zet cheats aan of uit en zet elk origineel bestand met één knop terug.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

**Cry of Fear is gemaakt door Team Psykskallar.** Dit is een fantool. Het is niet door hen gemaakt of aan hen verbonden, en het bevat geen enkel bestand van het spel: Cry of Fear zelf haal je gratis op [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **De cheats wijzigen bestanden van je eigen kopie van het spel.** Elk origineel wordt eerst gekopieerd en gecontroleerd, en **Originele bestanden herstellen** zet ze allemaal terug. De app start het spel altijd met `-insecure`, zodat het niet kan deelnemen aan servers die door Valve Anti-Cheat worden beschermd. Gebruik de gewijzigde bestanden niet om aan beschermde servers deel te nemen: herstel eerst de originelen.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Alles behalve Engels is vertaald met een AI (Claude) en daarna gecontroleerd met een script, niet door moedertaalsprekers: een paar regels kunnen wat stijf lezen. Verbeteringen zijn welkom (open een issue).

De app opent in de taal van je apparaat als die beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald. Namen van maps en de eigen namen van de spelwaarden blijven in het Engels.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Co-op"></a><br><b>Co-op</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Cheats"></a><br><b>Cheats</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Instellingen"></a><br><b>Instellingen</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Licht thema"></a><br><b>Licht thema</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Meedoen"></a><br><b>Meedoen</b></td></tr>
</table>

## Wat het doet

- **Co-op:** 42 maps uit de eerste en tweede campagne, met een zoekvak. **Map hosten** start het spel op de map die je hebt gekozen, voor maximaal 4 spelers.
- **Meedoen:** plak de uitnodigingscode van een vriend en druk op **Meedoen met het spel**. Er verandert niets in je spelbestanden. **Weer meedoen met het laatste spel** brengt je terug.
- **Singleplayer:** opent het hoofdmenu van het spel.
- **Cheats, allemaal uit:**
  - oneindig uithoudingsvermogen
  - oneindig munitie en spuiten
  - betere startwapens (co-op-maps)
  - openingsdialoog overslaan (co-op)
  - 4 GB-geheugeninstelling, waarmee het spel meer geheugen kan gebruiken
  - consolecommando's in spellen die je host
- **Spelwaarden:** snelheid, genezing, wapenschade en vijanden, voor elke moeilijkheidsgraad. Gewijzigde waarden krijgen een gouden rand, en één knop zet ze allemaal terug.
- **Spelbestanden:** toont wat er is gewijzigd en zet de originelen terug.
- **Jouw uiterlijk:** de thema's Licht, Donker en AMOLED, tekstgrootte, beweging (in het begin uit) en opties voor het systeemvak.

**Alles staat in het begin uit.** Elke schakelaar staat uit wanneer je de app voor het eerst opent, en er wordt niets in het spel gewijzigd totdat je iets aanzet.

## Spelen met vrienden

Vrienden hebben een manier nodig om je pc te bereiken. Een tunnel zoals [playit.gg](https://playit.gg) (een aparte dienst, geen onderdeel van deze app) geeft je een adres, zodat je eigen IP-adres verborgen blijft.

1. Stel een UDP-tunnel in naar poort 27015 op je pc.
2. Open in de app **Instellingen → Deelnameadres**, typ het adres en de poort die de tunnel je gaf en druk op **Opslaan**. Een kaal IP-adres wordt niet geaccepteerd, zodat je het jouwe niet per ongeluk deelt.
3. Kies een map en druk op **Map hosten**. Wacht tot je in de map staat.
4. Druk op **Deelnameregel kopiëren** en stuur de regel naar je vriend, die hem in de console van het spel plakt (de ~-toets). Een vriend met deze app kan in plaats daarvan een uitnodigingscode gebruiken: druk op **Uitnodiging kopiëren**, en die plakt hem bij **Meedoen**. De code bevat je deelnameadres, de map en welke cheats aan staan, nooit je IP-adres.

Je vrienden hebben ook Cry of Fear nodig, maar niet deze app. Het spel wordt gestart met `sv_lan 1`, waardoor het niet in de openbare serverlijst komt.

## Downloaden en uitvoeren

1. Installeer [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) op Steam en open het één keer.
2. Download **`aGoldenCOF.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Voer het uit. Je hoeft niets te installeren.
4. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan *"Windows heeft uw pc beschermd"* tonen: klik op **Meer info → Toch uitvoeren**. Om zeker te zijn dat het bestand echt uit deze code is gebouwd, zie [Zelf controleren](#checking-it-yourself).

Het spel wordt via Steam gevonden, in elke bibliotheekmap. Wordt het niet gevonden, kies dan de map in **Instellingen → Spelmap**.

## Wat het op je PC raakt

| | |
|---|---|
| **Leest** | Waar Steam staat (één registerwaarde), de lijst met bibliotheekmappen van Steam, de hieronder genoemde spelbestanden, en of `cof.exe` en `steam.exe` actief zijn. |
| **Wijzigt in het spel** | Alleen voor wat je aanzet: `hl.dll` (uithoudingsvermogen, munitie), `skill.cfg` (spelwaarden), 45 instellingsbestanden van maps (wapens), 2 maps (dialoog), `cof.exe` (geheugeninstelling), `autoexec.cfg` en `listenserver.cfg` (consolecommando's). Een bestand dat de app niet herkent, blijft ongemoeid. |
| **Eigen map** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`, en `Originals` met de kopieën van je originele spelbestanden. |
| **Sluit het spel** | Alleen als je ja zegt wanneer je het start terwijl het al actief is. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt die naar twee kleine notitiebestanden in de eigen `Settings`-map: `quit.txt` (sluiten) en `raise.txt` (naar voren komen). De app leest er niets uit en verwijdert ze. Er gaat niets online. |
| **Vermelding in het startmenu** | Windows kan er een voor de app maken. Bij elke start controleert de app of die de `.exe` opent die je bewaart. |
| **Wijzigingen in Windows** | Alleen als je *Start met Windows* aanzet: één vermelding in je opstartlijst, die wordt verwijderd als je het uitzet. |
| **Beheerdersrechten** | Worden niet gevraagd, met één uitzondering: als een tweede kopie als administrator open is en je **Forceer het sluiten en open deze** kiest, zegt de app dat eerst, daarna vraagt Windows het. |

## Wat het via internet verstuurt

**Uit zichzelf: niets.** Er is geen account, geen advertenties, geen analyse en geen logserver.

- **Controleer op updates:** vraagt `github.com` waar de nieuwste release van deze repository staat.
- **Een update installeren:** downloadt het bestand van `github.com`, leest de SHA-256 ervan van `api.github.com` en installeert het alleen als ze overeenkomen. Een verborgen Windows-opdrachtprompt wacht tot de app sluit, verwisselt de `.exe` en opent die opnieuw.

*Direct installeren wanneer ik op Controleer op updates druk* staat in het begin uit. Steam en het spel hebben hun eigen verbindingen, waar deze app geen controle over heeft.

<a id="checking-it-yourself"></a>

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in `desktop/` en `web/`. De regels voor elke wijziging staan in [`desktop/patches.js`](desktop/patches.js).
- **Gebouwd door GitHub:** elke release wordt door GitHub Actions van deze code gemaakt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub.
- **Ondertekende attestaties:** met de [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 en VirusTotal:** elke release vermeldt de SHA-256 van het bestand en een link naar de VirusTotal-scan.
- **Zelf bouwen** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Het verwijderen

1. Sluit het spel. Open in de app **Spelbestanden** en druk op **Originele bestanden herstellen**.
2. Open **Instellingen → Gevaarlijk gebied → Verwijderen** en druk er 3 keer op. De app toont wat weggaat en wat blijft, en doet niets tenzij je ja zegt.

**Verwijderen** bewaart de map `Originals`, zodat je spelbestanden nooit verloren gaan. Verwijder `C:\Users\<you>\aGolden\aGoldenCOF` zelf zodra het spel is hersteld. Heb je de app eerst verwijderd, dan kan Steam de bestanden van het spel terugzetten: rechtsklik op het spel → Eigenschappen → Geïnstalleerde bestanden → **Integriteit van spelbestanden verifiëren**.

**App terugzetten** leegt alleen de eigen `Settings`-map.

## Opmerkingen

- Windows 10 / 11 (64-bit). De app heeft geen Linux- of Android-versie.
- Het spel blokkeert `god` en `noclip` in co-op.
- Een hobbyproject, geleverd zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat is er veranderd

Zie [CHANGELOG.md](CHANGELOG.md).

## Licentie

[MIT](LICENSE). Die geldt alleen voor de code van deze app, niet voor Cry of Fear.

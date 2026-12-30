<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Hostuje kooperację w Cry of Fear na Twoim własnym komputerze z Windows: wybierz mapę, uruchom grę, włączaj lub wyłączaj kody i przywróć każdy oryginalny plik jednym przyciskiem.

Darmowy i otwartoźródłowy. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sprawdzić samodzielnie (zobacz [Sprawdź to samodzielnie](#checking-it-yourself)).

**Twórcą Cry of Fear jest Team Psykskallar.** To narzędzie fanowskie. Nie zostało przez nich stworzone, nie jest z nimi powiązane i nie zawiera żadnego pliku gry: samo Cry of Fear pobierzesz za darmo na [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **Kody zmieniają pliki Twojej własnej kopii gry.** Każdy oryginał jest najpierw kopiowany i sprawdzany, a **Przywróć oryginalne pliki** odkłada je wszystkie na miejsce. Aplikacja zawsze uruchamia grę z `-insecure`, więc gra nie może dołączać do serwerów chronionych przez Valve Anti-Cheat. Nie używaj zmienionych plików do dołączania do chronionych serwerów: najpierw przywróć oryginały.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Wszystkie poza angielskim zostały przetłumaczone przez AI (Claude), a potem sprawdzone skryptem, nie przez rodzimych użytkowników języka: kilka zdań może brzmieć nieco sztywno. Poprawki mile widziane (otwórz zgłoszenie).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online. Nazwy map i własne nazwy wartości gry pozostają po angielsku.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Kooperacja"></a><br><b>Kooperacja</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Kody"></a><br><b>Kody</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Ustawienia"></a><br><b>Ustawienia</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Jasny motyw"></a><br><b>Jasny motyw</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Dołącz"></a><br><b>Dołącz</b></td></tr>
</table>

## Co robi

- **Kooperacja:** 42 mapy z pierwszej i drugiej kampanii, z polem wyszukiwania. **Hostuj mapę** uruchamia grę na wybranej mapie, dla maksymalnie 4 graczy.
- **Dołącz:** wklej kod zaproszenia od znajomego i naciśnij **Dołącz do gry**. W plikach twojej gry nic się nie zmienia. **Dołącz ponownie do ostatniej gry** zabierze cię z powrotem.
- **Tryb jednoosobowy:** otwiera menu główne gry.
- **Kody, wszystkie wyłączone:**
  - nieskończona wytrzymałość
  - nieskończona amunicja i strzykawki
  - lepsza broń na start (mapy kooperacji)
  - pominięcie dialogu początkowego (kooperacja)
  - ustawienie pamięci 4 GB, które pozwala grze używać więcej pamięci
  - polecenia konsoli w grach, które hostujesz
- **Wartości gry:** szybkość, leczenie, obrażenia broni i wrogowie, dla każdego poziomu trudności. Zmienione wartości dostają złotą ramkę, a jeden przycisk przywraca je wszystkie.
- **Pliki gry:** pokazuje, co zostało zmienione, i przywraca oryginały.
- **Twój wygląd:** motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, ruch (na początku wyłączony) i opcje zasobnika systemowego.

**Na początku wszystko jest wyłączone.** Przy pierwszym otwarciu każdy przełącznik jest wyłączony i nic w grze się nie zmienia, dopóki czegoś nie włączysz.

## Gra ze znajomymi

Znajomi muszą mieć jak dotrzeć do Twojego komputera. Tunel, na przykład [playit.gg](https://playit.gg) (osobna usługa, nie część tej aplikacji), daje Ci adres, dzięki czemu Twój własny adres IP pozostaje ukryty.

1. Skonfiguruj tunel UDP do portu 27015 na swoim komputerze.
2. W aplikacji otwórz **Ustawienia → Adres dołączania**, wpisz adres i port podane przez tunel i naciśnij **Zapisz**. Sam adres IP nie jest przyjmowany, aby nie udostępnić Twojego przez pomyłkę.
3. Wybierz mapę i naciśnij **Hostuj mapę**. Poczekaj, aż staniesz na mapie.
4. Naciśnij **Kopiuj polecenie dołączenia** i wyślij je znajomemu, który wklei je w konsoli gry (klawisz ~). Znajomy, który ma tę aplikację, może zamiast tego użyć kodu zaproszenia: naciśnij **Kopiuj zaproszenie**, a on wklei go w **Dołącz**. Kod zawiera twój adres dołączania, mapę i włączone kody, nigdy twój adres IP.

Znajomi też potrzebują Cry of Fear, ale nie tej aplikacji. Gra jest uruchamiana z `sv_lan 1`, dzięki czemu nie trafia na publiczną listę serwerów.

## Pobierz i uruchom

1. Zainstaluj [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) na Steam i otwórz grę jeden raz.
2. Pobierz **`aGoldenCOF.exe`** z [najnowszego wydania](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Uruchom plik. Niczego nie trzeba instalować.
4. Plik nie jest podpisany cyfrowo (to kosztuje co roku), więc Windows może wyświetlić komunikat *„System Windows ochronił ten komputer”*: kliknij **Więcej informacji → Uruchom mimo to**. Aby mieć pewność, że plik naprawdę zbudowano z tego kodu, zobacz [Sprawdź to samodzielnie](#checking-it-yourself).

Gra jest znajdowana przez Steam, w dowolnym folderze biblioteki. Jeśli nie zostanie znaleziona, wybierz jej folder w **Ustawienia → Folder gry**.

## Co dotyka na Twoim PC

| | |
|---|---|
| **Odczytuje** | Gdzie jest Steam (jedna wartość rejestru), listę folderów biblioteki Steam, pliki gry wymienione niżej oraz to, czy działają `cof.exe` i `steam.exe`. |
| **Zmienia w grze** | Tylko to, co włączysz: `hl.dll` (wytrzymałość, amunicja), `skill.cfg` (wartości gry), 45 plików ustawień map (broń), 2 mapy (dialog), `cof.exe` (ustawienie pamięci), `autoexec.cfg` i `listenserver.cfg` (polecenia konsoli). Plik, którego aplikacja nie rozpoznaje, pozostaje nietknięty. |
| **Własny folder** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings` oraz `Originals` z kopiami Twoich oryginalnych plików gry. |
| **Zamyka grę** | Tylko jeśli się zgodzisz, gdy uruchamiasz ją, a ona już działa. |
| **Notatki od aGoldenHub** | Podczas działania aplikacja szuka dwóch małych plików notatek we własnym folderze `Settings`: `quit.txt` (zamknij) i `raise.txt` (przejdź na pierwszy plan). Niczego z nich nie odczytuje i je usuwa. Nic nie trafia do sieci. |
| **Wpis w menu Start** | Windows może utworzyć taki dla aplikacji. Przy każdym uruchomieniu aplikacja sprawdza, czy otwiera on plik `.exe`, który przechowujesz. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windowsem*: jeden wpis na liście autostartu, usuwany po wyłączeniu. |
| **Uprawnienia administratora** | Nie są wymagane, z jednym wyjątkiem: jeśli druga kopia jest otwarta jako administrator i wybierzesz **Wymuś zamknięcie i uruchom tę**, aplikacja najpierw o tym powie, a potem zapyta Windows. |

## Co wysyła przez internet

**Sama z siebie: nic.** Nie ma konta, reklam, analityki ani serwera logów.

- **Sprawdź dostępność aktualizacji:** pyta `github.com`, gdzie jest najnowsze wydanie tego repozytorium.
- **Instalowanie aktualizacji:** pobiera plik z `github.com`, odczytuje jego SHA-256 z `api.github.com` i instaluje go tylko wtedy, gdy się zgadzają. Ukryty wiersz polecenia Windows czeka na zamknięcie aplikacji, podmienia plik `.exe` i otwiera go ponownie.

*Zainstaluj od razu po naciśnięciu Sprawdź dostępność aktualizacji* jest na początku wyłączone. Steam i gra mają własne połączenia, nad którymi ta aplikacja nie ma kontroli.

<a id="checking-it-yourself"></a>

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, jest w `desktop/` i `web/`. Reguły każdej zmiany są w [`desktop/patches.js`](desktop/patches.js).
- **Zbudowane przez GitHub:** każde wydanie tworzy GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub.
- **Podpisane poświadczenia:** za pomocą [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 i VirusTotal:** każde wydanie podaje SHA-256 pliku i link do jego skanu w VirusTotal.
- **Zbuduj samodzielnie** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Usuwanie

1. Zamknij grę. W aplikacji otwórz **Pliki gry** i naciśnij **Przywróć oryginalne pliki**.
2. Otwórz **Ustawienia → Strefa zagrożenia → Odinstaluj** i naciśnij 3 razy. Aplikacja pokaże, co zniknie, a co zostanie, i nic nie zrobi, dopóki się nie zgodzisz.

**Odinstaluj** zachowuje folder `Originals`, więc Twoje pliki gry nigdy nie przepadną. Gdy gra zostanie przywrócona, samodzielnie usuń `C:\Users\<you>\aGolden\aGoldenCOF`. Jeśli najpierw usunięto aplikację, Steam może przywrócić pliki gry: kliknij grę prawym przyciskiem myszy → Właściwości → Zainstalowane pliki → **Sprawdź spójność plików gry**.

**Zresetuj aplikację** opróżnia tylko jej folder `Settings`.

## Uwagi

- Windows 10 / 11 (64-bit). Aplikacja nie ma wersji na Linux ani Android.
- Gra blokuje `god` i `noclip` w kooperacji.
- Projekt hobbystyczny, dostarczany bez zmian i bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licencja

[MIT](LICENSE). Obejmuje tylko kod tej aplikacji, nie Cry of Fear.

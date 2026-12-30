<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Ospita partite co-op di Cry of Fear sul tuo PC Windows: scegli una mappa, avvia il gioco, attiva o disattiva i trucchi e rimetti a posto ogni file originale con un solo pulsante.

Gratuito e open source. I download sono generati dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verificarlo da soli](#checking-it-yourself)).

**Cry of Fear è creato da Team Psykskallar.** Questo è uno strumento fatto da fan. Non è creato da loro né collegato a loro, e non contiene alcun file del gioco: scarica Cry of Fear, gratis, su [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **I trucchi modificano file della tua copia del gioco.** Ogni originale viene prima copiato e verificato, e **Ripristina i file originali** li rimette tutti a posto. L'app avvia sempre il gioco con `-insecure`, quindi non può entrare nei server protetti da Valve Anti-Cheat. Non usare i file modificati per entrare in server protetti: ripristina prima gli originali.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Tutte tranne l'inglese sono state tradotte con un'AI (Claude) e poi verificate con uno script, non da madrelingua: alcune righe potrebbero risultare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in qualsiasi momento. Tutti i testi sono nell'app stessa (`web/lang/`): nulla viene tradotto online. I nomi delle mappe e i nomi dei valori propri del gioco restano in inglese.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Co-op"></a><br><b>Co-op</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Trucchi"></a><br><b>Trucchi</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Impostazioni"></a><br><b>Impostazioni</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Tema chiaro"></a><br><b>Tema chiaro</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Unisciti"></a><br><b>Unisciti</b></td></tr>
</table>

## Cosa fa

- **Co-op:** 42 mappe della prima e della seconda campagna, con una casella di ricerca. **Ospita la mappa** avvia il gioco su quella che hai scelto, per un massimo di 4 giocatori.
- **Unisciti:** incolla il codice d'invito di un amico e premi **Unisciti alla partita**. Nei file del tuo gioco non cambia nulla. **Rientra nell'ultima partita** ti riporta dentro.
- **Giocatore singolo:** apre il menu principale del gioco.
- **Trucchi, tutti disattivati:**
  - resistenza infinita
  - munizioni e siringhe infinite
  - armi iniziali migliori (mappe co-op)
  - salta il dialogo iniziale (co-op)
  - impostazione memoria 4 GB, che permette al gioco di usare più memoria
  - comandi della console nelle partite che ospiti
- **Valori di gioco:** velocità, cure, danni delle armi e nemici, per ogni difficoltà. I valori modificati hanno un bordo dorato, e un solo pulsante li riporta tutti alla normalità.
- **File di gioco:** mostra cosa è stato modificato e rimette a posto gli originali.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, movimento (all'inizio disattivato) e opzioni della tray.

**Tutto parte spento.** Ogni interruttore è disattivato la prima volta che apri l'app, e nel gioco non viene modificato nulla finché non attivi qualcosa.

## Giocare con gli amici

Agli amici serve un modo per raggiungere il tuo PC. Un tunnel come [playit.gg](https://playit.gg) (un servizio separato, che non fa parte di questa app) ti dà un indirizzo, così il tuo indirizzo IP resta nascosto.

1. Configura un tunnel UDP verso la porta 27015 del tuo PC.
2. Nell'app, apri **Impostazioni → Indirizzo di connessione**, scrivi l'indirizzo e la porta che ti ha dato il tunnel e premi **Salva**. Un indirizzo IP da solo non è accettato, così il tuo non può essere condiviso per errore.
3. Scegli una mappa e premi **Ospita la mappa**. Aspetta di essere dentro la mappa.
4. Premi **Copia la riga di connessione** e inviala al tuo amico, che la incolla nella console del gioco (il tasto ~). Un amico che ha questa app può usare invece un codice d'invito: premi **Copia invito** e lui lo incolla in **Unisciti**. Il codice contiene il tuo indirizzo di accesso, la mappa e quali trucchi sono attivi, mai il tuo indirizzo IP.

Anche ai tuoi amici serve Cry of Fear, ma non questa app. Il gioco viene avviato con `sv_lan 1`, che lo tiene fuori dall'elenco pubblico dei server.

## Scarica ed esegui

1. Installa [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) su Steam e aprilo una volta.
2. Scarica **`aGoldenCOF.exe`** dall'[ultima release](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Esegui il file. Non è necessario installare nulla.
4. Il file non è firmato digitalmente (un costo che si ripete ogni anno), quindi Windows potrebbe visualizzare il messaggio *"Windows ha protetto il tuo PC"*: clicca su **Altre informazioni → Esegui comunque**. Per verificare che il file sia stato effettivamente compilato da questo codice, consulta [Verificarlo da soli](#checking-it-yourself).

Il gioco viene trovato tramite Steam, in qualsiasi cartella della libreria. Se non viene trovato, scegli la sua cartella in **Impostazioni → Cartella del gioco**.

## Cosa modifica sul tuo PC

| | |
|---|---|
| **Legge** | Dove si trova Steam (un valore del registro), l'elenco delle cartelle della libreria di Steam, i file di gioco indicati sotto e se `cof.exe` e `steam.exe` sono in esecuzione. |
| **Modifica nel gioco** | Solo per ciò che attivi: `hl.dll` (resistenza, munizioni), `skill.cfg` (valori di gioco), 45 file di impostazioni delle mappe (armi), 2 mappe (dialogo), `cof.exe` (impostazione memoria), `autoexec.cfg` e `listenserver.cfg` (comandi della console). Un file che non riconosce viene lasciato com'è. |
| **La sua cartella** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`, e `Originals` con le copie dei tuoi file di gioco originali. |
| **Chiude il gioco** | Solo se dici di sì quando lo avvii mentre è già in esecuzione. |
| **Note di aGoldenHub** | Mentre è in esecuzione, cerca due piccoli file di nota nella propria cartella `Settings`: `quit.txt` (chiudersi) e `raise.txt` (venire in primo piano). Non ne legge nulla e li elimina. Nulla viene inviato online. |
| **Voce del menu Start** | Windows può crearne una per l'app. A ogni avvio l'app controlla che apra il `.exe` che conservi. |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nel tuo elenco di avvio, rimossa quando lo disattivi. |
| **Diritti di amministratore** | Non richiesti, con un'eccezione: se una seconda copia è aperta come amministratore e scegli **Forza la chiusura e apri questa**, prima l'app lo dice, poi Windows chiede. |

## Cosa invia su internet

**Da sola: nulla.** Non ci sono account, pubblicità, analisi né server di log.

- **Verifica aggiornamenti:** chiede a `github.com` dove si trova l'ultima release di questo repository.
- **Installazione di un aggiornamento:** scarica il file da `github.com`, legge il suo SHA-256 da `api.github.com` e lo installa solo se corrispondono. Un prompt dei comandi di Windows nascosto attende che l'app si chiuda, sostituisce il `.exe` e lo riapre.

*Installa subito quando premo Verifica aggiornamenti* è disattivato all'inizio. Steam e il gioco hanno le proprie connessioni, che questa app non controlla.

<a id="checking-it-yourself"></a>

## Verificarlo da soli

- **Il codice:** tutto ciò che l'app esegue si trova in `desktop/` e `web/`. Le regole di ogni modifica sono in [`desktop/patches.js`](desktop/patches.js).
- **Compilato da GitHub:** ogni release viene creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub.
- **Attestazioni firmate:** con la [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 e VirusTotal:** ogni release elenca lo SHA-256 del file e collega la sua scansione VirusTotal.
- **Compilalo tu stesso** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Rimuoverlo

1. Chiudi il gioco. Nell'app, apri **File di gioco** e premi **Ripristina i file originali**.
2. Apri **Impostazioni → Zona pericolosa → Disinstalla** e premilo 3 volte. L'app mostra cosa viene eliminato e cosa resta, e non fa nulla a meno che tu non dica di sì.

**Disinstalla** conserva la cartella `Originals`, così i tuoi file di gioco non vanno mai persi. Elimina tu stesso `C:\Users\<you>\aGolden\aGoldenCOF` una volta ripristinato il gioco. Se hai rimosso prima l'app, Steam può rimettere a posto i file di gioco: clic destro sul gioco → Proprietà → File installati → **Verifica integrità dei file di gioco**.

**Ripristina l'app** svuota solo la sua cartella `Settings`.

## Note

- Windows 10 / 11 (64-bit). L'app non ha una versione per Linux o Android.
- Il gioco blocca `god` e `noclip` in co-op.
- Un progetto hobbistico, fornito così com'è, senza garanzie.
- Hai trovato un bug? [Apri un issue](../../issues/new/choose) (non includere dati personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licenza

[MIT](LICENSE). Copre solo il codice di questa app, non Cry of Fear.

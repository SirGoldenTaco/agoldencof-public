<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Héberge des parties coop de Cry of Fear sur votre propre PC Windows : choisissez une carte, lancez le jeu, activez ou désactivez des triches, et remettez tous les fichiers originaux en place avec un seul bouton.

Gratuit et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérification par vos soins](#checking-it-yourself)).

**Cry of Fear est créé par Team Psykskallar.** Ceci est un outil de fan. Il n'est ni créé par eux ni lié à eux, et il ne contient aucun fichier du jeu : obtenez Cry of Fear lui-même, gratuitement, sur [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **Les triches modifient des fichiers de votre propre copie du jeu.** Chaque original est d'abord copié et vérifié, et **Restaurer les fichiers originaux** les remet tous en place. L'app lance toujours le jeu avec `-insecure`, il ne peut donc pas rejoindre les serveurs protégés par Valve Anti-Cheat. N'utilisez pas les fichiers modifiés pour rejoindre des serveurs protégés : restaurez d'abord les originaux.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Toutes sauf l'anglais ont été traduites avec une IA (Claude) puis vérifiées avec un script, pas par des locuteurs natifs : quelques lignes peuvent sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un ticket).

L'app s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Langue** permet de la changer à tout moment. Tous les textes sont dans l'app elle-même (`web/lang/`) : rien n'est traduit en ligne. Les noms des cartes et les noms des valeurs propres au jeu restent en anglais.

## Remerciements spéciaux

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Coop"></a><br><b>Coop</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Triches"></a><br><b>Triches</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Paramètres"></a><br><b>Paramètres</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Thème clair"></a><br><b>Thème clair</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Rejoindre"></a><br><b>Rejoindre</b></td></tr>
</table>

## Ce qu'il fait

- **Coop :** 42 cartes de la première et de la deuxième campagne, avec un champ de recherche. **Héberger la carte** lance le jeu sur celle que vous avez choisie, pour 4 joueurs au maximum.
- **Rejoindre :** collez le code d'invitation d'un ami et appuyez sur **Rejoindre la partie**. Rien ne change dans les fichiers de votre jeu. **Rejoindre la dernière partie** vous y ramène.
- **Solo :** ouvre le menu principal du jeu.
- **Triches, toutes désactivées :**
  - endurance infinie
  - munitions et seringues infinies
  - meilleures armes de départ (cartes coop)
  - passer le dialogue d'ouverture (coop)
  - réglage mémoire 4 Go, qui permet au jeu d'utiliser plus de mémoire
  - commandes de console dans les parties que vous hébergez
- **Valeurs du jeu :** vitesse, soins, dégâts des armes et ennemis, pour chaque difficulté. Les valeurs modifiées ont une bordure dorée, et un seul bouton les remet toutes à la normale.
- **Fichiers du jeu :** montre ce qui a été modifié et remet les originaux en place.
- **Votre style :** thèmes Clair, Sombre et AMOLED, taille du texte, animations (désactivées au départ) et options de la zone de notification.

**Tout est désactivé au départ.** Chaque interrupteur est désactivé la première fois que vous ouvrez l'app, et rien n'est modifié dans le jeu tant que vous n'activez pas quelque chose.

## Jouer avec des amis

Vos amis ont besoin d'un moyen de joindre votre PC. Un tunnel comme [playit.gg](https://playit.gg) (un service séparé, qui ne fait pas partie de cette app) vous donne une adresse, et votre propre adresse IP reste cachée.

1. Configurez un tunnel UDP vers le port 27015 de votre PC.
2. Dans l'app, ouvrez **Paramètres → Adresse de connexion**, saisissez l'adresse et le port donnés par le tunnel, puis appuyez sur **Enregistrer**. Une adresse IP seule n'est pas acceptée : la vôtre ne peut donc pas être partagée par erreur.
3. Choisissez une carte et appuyez sur **Héberger la carte**. Attendez d'être dans la carte.
4. Appuyez sur **Copier la ligne de connexion** et envoyez-la à votre ami, qui la colle dans la console du jeu (la touche ~). Un ami qui a cette app peut utiliser un code d'invitation à la place : appuyez sur **Copier l'invitation**, et il le colle dans **Rejoindre**. Le code contient votre adresse de connexion, la carte et les triches activées, jamais votre adresse IP.

Vos amis ont aussi besoin de Cry of Fear, mais pas de cette app. Le jeu est lancé avec `sv_lan 1`, ce qui le garde hors de la liste publique des serveurs.

## Télécharger et exécuter

1. Installez [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) sur Steam et ouvrez-le une fois.
2. Téléchargez **`aGoldenCOF.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Lancez-le. Rien à installer.
4. Le fichier n'est pas signé numériquement (ce qui coûte de l'argent chaque année), il est donc possible que Windows affiche *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien compilé à partir de ce code, consultez [Vérification par vos soins](#checking-it-yourself).

Le jeu est trouvé grâce à Steam, dans n'importe quel dossier de bibliothèque. S'il n'est pas trouvé, choisissez son dossier dans **Paramètres → Dossier du jeu**.

## Ce qu'il modifie sur votre PC

| | |
|---|---|
| **Lit** | L'emplacement de Steam (une valeur du registre), la liste des dossiers de bibliothèque de Steam, les fichiers du jeu indiqués ci-dessous, et si `cof.exe` et `steam.exe` sont ouverts. |
| **Modifie dans le jeu** | Seulement pour ce que vous activez : `hl.dll` (endurance, munitions), `skill.cfg` (valeurs du jeu), 45 fichiers de réglages de cartes (armes), 2 cartes (dialogue), `cof.exe` (réglage mémoire), `autoexec.cfg` et `listenserver.cfg` (commandes de console). Un fichier qu'elle ne reconnaît pas est laissé tel quel. |
| **Son propre dossier** | `C:\Users\<you>\aGolden\aGoldenCOF` : `Settings`, et `Originals` avec les copies de vos fichiers originaux du jeu. |
| **Ferme le jeu** | Seulement si vous dites oui quand vous le lancez alors qu'il est déjà ouvert. |
| **Notes d'aGoldenHub** | Pendant qu'elle est ouverte, l'app cherche deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt` (se fermer) et `raise.txt` (passer au premier plan). Elle n'y lit rien et les supprime. Rien n'est envoyé en ligne. |
| **Entrée du menu Démarrer** | Windows peut en créer une pour l'app. À chaque lancement, l'app vérifie qu'elle ouvre bien le `.exe` que vous gardez. |
| **Modifications de Windows** | Seulement si vous activez *Démarrer avec Windows* : une entrée dans votre liste de démarrage, retirée quand vous le désactivez. |
| **Droits d'administrateur** | Jamais demandés, à une exception près : si une deuxième copie est ouverte en tant qu'administrateur et que vous choisissez **Forcer sa fermeture et ouvrir celle-ci**, l'app le dit d'abord, puis Windows demande. |

## Ce qu'il envoie sur Internet

**De lui-même : rien.** Il n'y a ni compte, ni publicité, ni statistiques d'utilisation, ni serveur de journaux.

- **Rechercher des mises à jour :** demande à `github.com` où se trouve la dernière version de ce dépôt.
- **Installer une mise à jour :** télécharge le fichier depuis `github.com`, lit son SHA-256 sur `api.github.com`, et l'installe seulement s'ils correspondent. Une invite de commandes Windows cachée attend que l'app se ferme, remplace le `.exe` et le rouvre.

*Installer tout de suite quand j'appuie sur Rechercher des mises à jour* est désactivé au départ. Steam et le jeu ont leurs propres connexions, que cette app ne contrôle pas.

<a id="checking-it-yourself"></a>

## Vérification par vos soins

- **Le code :** tout ce que l'app exécute se trouve dans `desktop/` et `web/`. Les règles de chaque modification sont dans [`desktop/patches.js`](desktop/patches.js).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub.
- **Attestations signées :** avec le [GitHub CLI](https://cli.github.com) :
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 et VirusTotal :** chaque version indique le SHA-256 du fichier et donne un lien vers son analyse VirusTotal.
- **Construisez-le vous-même** (Node.js 22) :
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Le supprimer

1. Fermez le jeu. Dans l'app, ouvrez **Fichiers du jeu** et appuyez sur **Restaurer les fichiers originaux**.
2. Ouvrez **Paramètres → Zone de danger → Désinstaller** et appuyez 3 fois. L'app montre ce qui part et ce qui reste, et ne fait rien tant que vous ne dites pas oui.

**Désinstaller** garde le dossier `Originals`, vos fichiers du jeu ne sont donc jamais perdus. Supprimez vous-même `C:\Users\<you>\aGolden\aGoldenCOF` une fois le jeu restauré. Si vous avez d'abord supprimé l'app, Steam peut remettre les fichiers du jeu en place : clic droit sur le jeu → Propriétés → Fichiers installés → **Vérifier l'intégrité des fichiers du jeu**.

**Réinitialiser l'app** vide seulement son dossier `Settings`.

## Notes

- Windows 10 / 11 (64-bit). L'app n'a pas de version Linux ni Android.
- Le jeu bloque `god` et `noclip` en coop.
- Un projet de loisir, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrir un ticket](../../issues/new/choose) (n'y mettez pas de détails personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE). Elle couvre seulement le code de cette app, pas Cry of Fear.

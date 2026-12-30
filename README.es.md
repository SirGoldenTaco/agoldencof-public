<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Aloja partidas cooperativas de Cry of Fear en tu propio PC con Windows: elige un mapa, inicia el juego, activa o desactiva trucos y devuelve todos los archivos originales a su sitio con un solo botón.

Gratis y de código abierto. Las descargas se generan a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Compruébalo tú mismo](#checking-it-yourself)).

**Cry of Fear es obra de Team Psykskallar.** Esta es una herramienta hecha por fans. No está hecha por ellos ni tiene relación con ellos, y no contiene ningún archivo del juego: consigue Cry of Fear, gratis, en [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/).

> [!WARNING]
> **Los trucos cambian archivos de tu propia copia del juego.** Cada original se copia y se comprueba primero, y **Restaurar archivos originales** los devuelve todos a su sitio. La app siempre inicia el juego con `-insecure`, así que no puede unirse a servidores protegidos por Valve Anti-Cheat. No uses los archivos cambiados para unirte a servidores protegidos: restaura primero los originales.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Todos excepto el inglés fueron traducidos con una IA (Claude) y luego comprobados con un script, no por hablantes nativos: algunas líneas pueden sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, y en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier momento. Todos los textos están en la propia app (`web/lang/`): nada se traduce en línea. Los nombres de los mapas y los nombres de los valores propios del juego se quedan en inglés.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Cooperativo"></a><br><b>Cooperativo</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Trucos"></a><br><b>Trucos</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Ajustes"></a><br><b>Ajustes</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Tema claro"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Unirse"></a><br><b>Unirse</b></td></tr>
</table>

## Qué hace

- **Cooperativo:** 42 mapas de la primera y la segunda campaña, con un cuadro de búsqueda. **Alojar mapa** inicia el juego en el que elegiste, para un máximo de 4 jugadores.
- **Unirse:** pega el código de invitación de un amigo y pulsa **Unirse a la partida**. Nada cambia en los archivos de tu juego. **Volver a la última partida** te lleva de vuelta.
- **Un jugador:** abre el menú principal del juego.
- **Trucos, todos desactivados:**
  - resistencia infinita
  - munición y jeringuillas infinitas
  - mejores armas iniciales (mapas cooperativos)
  - omitir el diálogo inicial (cooperativo)
  - ajuste de memoria de 4 GB, que permite al juego usar más memoria
  - comandos de consola en las partidas que alojas
- **Valores del juego:** velocidad, curación, daño de las armas y enemigos, para cada dificultad. Los valores cambiados tienen un borde dorado, y un solo botón los devuelve todos a lo normal.
- **Archivos del juego:** muestra qué se cambió y devuelve los originales a su sitio.
- **Tu estilo:** temas Claro, Oscuro y AMOLED, tamaño del texto, movimiento (desactivado al principio) y opciones de la bandeja.

**Todo empieza apagado.** Cada interruptor está desactivado la primera vez que la abres, y no se cambia nada en el juego hasta que actives algo.

## Jugar con amigos

Tus amigos necesitan una forma de llegar a tu PC. Un túnel como [playit.gg](https://playit.gg) (un servicio aparte, que no forma parte de esta app) te da una dirección, así tu propia dirección IP queda oculta.

1. Configura un túnel UDP hacia el puerto 27015 de tu PC.
2. En la app, abre **Ajustes → Dirección de conexión**, escribe la dirección y el puerto que te dio el túnel y pulsa **Guardar**. No se acepta una dirección IP sola, así que la tuya no se puede compartir por error.
3. Elige un mapa y pulsa **Alojar mapa**. Espera hasta estar dentro del mapa.
4. Pulsa **Copiar línea de conexión** y envíasela a tu amigo, que la pega en la consola del juego (la tecla ~). Un amigo que tenga esta app puede usar un código de invitación: pulsa **Copiar invitación** y él lo pega en **Unirse**. El código contiene tu dirección para unirse, el mapa y qué trucos están activados, nunca tu dirección IP.

Tus amigos también necesitan Cry of Fear, pero no esta app. El juego se inicia con `sv_lan 1`, lo que lo mantiene fuera de la lista pública de servidores.

## Descargar y ejecutar

1. Instala [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) en Steam y ábrelo una vez.
2. Descarga **`aGoldenCOF.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest).
3. Ejecútalo. No hay nada que instalar.
4. El archivo no tiene firma digital (eso cuesta dinero cada año), por lo que Windows puede mostrar *"Windows ha protegido tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo se ha generado realmente a partir de este código, consulta [Compruébalo tú mismo](#checking-it-yourself).

El juego se encuentra a través de Steam, en cualquier carpeta de biblioteca. Si no se encuentra, elige su carpeta en **Ajustes → Carpeta del juego**.

## En qué afecta a tu PC

| | |
|---|---|
| **Lee** | Dónde está Steam (un valor del registro), la lista de carpetas de biblioteca de Steam, los archivos del juego indicados abajo y si `cof.exe` y `steam.exe` se están ejecutando. |
| **Cambia en el juego** | Solo para lo que actives: `hl.dll` (resistencia, munición), `skill.cfg` (valores del juego), 45 archivos de ajustes de mapas (armas), 2 mapas (diálogo), `cof.exe` (ajuste de memoria), `autoexec.cfg` y `listenserver.cfg` (comandos de consola). Un archivo que no reconoce se deja como está. |
| **Su propia carpeta** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`, y `Originals` con las copias de tus archivos originales del juego. |
| **Cierra el juego** | Solo si dices que sí cuando lo inicias mientras ya está abierto. |
| **Notas de aGoldenHub** | Mientras se ejecuta, busca dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt` (cerrarse) y `raise.txt` (pasar al frente). No lee nada de ellos y los elimina. Nada se envía por internet. |
| **Entrada del menú Inicio** | Windows puede crear una para la app. En cada inicio, la app comprueba que abra el `.exe` que conservas. |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en tu lista de inicio, que se quita cuando lo desactivas. |
| **Permisos de administrador** | No se piden, con una excepción: si hay una segunda copia abierta como administrador y eliges **Forzar el cierre y abrir esta**, la app lo dice primero y luego Windows pregunta. |

## Lo que envía por internet

**Por sí sola: nada.** No hay cuenta, ni anuncios, ni analíticas, ni servidor de registros.

- **Buscar actualizaciones:** pregunta a `github.com` dónde está la última versión de este repositorio.
- **Instalar una actualización:** descarga el archivo desde `github.com`, lee su SHA-256 en `api.github.com` y lo instala solo si coinciden. Un símbolo del sistema de Windows oculto espera a que la app se cierre, cambia el `.exe` y lo abre de nuevo.

*Instalar inmediatamente cuando presione Buscar actualizaciones* está desactivado al principio. Steam y el juego tienen sus propias conexiones, que esta app no controla.

<a id="checking-it-yourself"></a>

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en `desktop/` y `web/`. Las reglas de cada cambio están en [`desktop/patches.js`](desktop/patches.js).
- **Compilado por GitHub:** cada versión se genera mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub.
- **Atestaciones firmadas:** con la [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 y VirusTotal:** cada versión indica el SHA-256 del archivo y enlaza su análisis en VirusTotal.
- **Compílalo tú mismo** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Eliminarlo

1. Cierra el juego. En la app, abre **Archivos del juego** y pulsa **Restaurar archivos originales**.
2. Abre **Ajustes → Zona de peligro → Desinstalar** y púlsalo 3 veces. La app muestra qué se va y qué se queda, y no hace nada a menos que digas que sí.

**Desinstalar** conserva la carpeta `Originals`, así que tus archivos del juego nunca se pierden. Elimina tú mismo `C:\Users\<you>\aGolden\aGoldenCOF` cuando el juego esté restaurado. Si quitaste la app primero, Steam puede devolver los archivos del juego a su sitio: clic derecho en el juego → Propiedades → Archivos instalados → **Verificar integridad de los archivos del juego**.

**Restablecer la app** solo vacía su carpeta `Settings`.

## Notas

- Windows 10 / 11 (64-bit). La app no tiene versión para Linux ni Android.
- El juego bloquea `god` y `noclip` en cooperativo.
- Un proyecto de afición, ofrecido tal cual, sin garantía.
- ¿Encontraste un error? [Abre un issue](../../issues/new/choose) (no incluyas detalles personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué cambió

Ver [CHANGELOG.md](CHANGELOG.md).

## Licencia

[MIT](LICENSE). Cubre solo el código de esta app, no Cry of Fear.

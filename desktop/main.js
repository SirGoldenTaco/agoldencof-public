// this app's own portable settings are kept in self.js and removed here, so the game it starts doesn't inherit them
require("./self").clean();
const { app, BrowserWindow, ipcMain, clipboard, dialog } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
const fs = require("fs"), path = require("path");
require("./home").setup();      // C:\Users\<you>\aGolden\aGoldenCOF\Settings
const APP = "aGoldenCOF", game = require("./game"), invite = require("./invite"), t = (s, ...v) => require("./i18n-main").t(s, ...v);
const WEB = [path.join(__dirname, "web"), path.join(__dirname, "..", "web")].find((d) => fs.existsSync(path.join(d, "index.html")));
let win = null, busy = false;

if (!require("./single").claim(app, APP)) return;
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
app.on("web-contents-created", (_e, wc) => wc.on("before-input-event", (e, i) => {
  if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) { e.preventDefault(); wc.send("text-size", i.key); }
}));

/* ---- settings */
const DEF = { width: 1920, height: 1080, join: "", last: "cof_manhunt_campaign" };
const file = () => path.join(app.getPath("userData"), "settings.json");
const num = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const { okJoin } = invite;
function load() { let j = {}; try { j = JSON.parse(fs.readFileSync(file(), "utf8")) || {}; } catch {} const s = { ...DEF };
  if (num(j.width, 640, 7680) && num(j.height, 480, 4320)) { s.width = j.width; s.height = j.height; } if (okJoin(j.join)) s.join = j.join; if (typeof j.game === "string") s.game = j.game; if (game.MAPS.some((m) => m.file === j.last)) s.last = j.last; if (typeof j.invite === "string" && invite.read(j.invite, game.MAPS).ok) s.invite = j.invite; return s; }
function save(s) { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify(s, null, 1)); return s; }
const NOGAME = "Cry of Fear wasn't found. Choose its folder in Settings.";
const ask = async (o) => (await require("./agdialog").box(win, { type: "question", title: APP, defaultId: 0, cancelId: 1, noLink: true, ...o })).response === 0;
const once = (fn) => async (...a) => { if (busy) return { ok: false, error: "Still working on the last one." }; busy = true; try { return await fn(...a); } catch (e) { return { ok: false, error: e.message }; } finally { busy = false; } };

ipcMain.handle("cof-info", () => ({ version: app.getVersion(), maps: game.MAPS, settings: load(), game: game.folder() }));
ipcMain.handle("cof-state", () => game.state());
let seen = null;      // the last look at the game files: invite codes use it, so making one never reads a file while a cheat is being written
ipcMain.handle("cof-files", async () => (seen = await game.files()));
ipcMain.handle("cof-save", (_e, o) => { const s = load(); o = o || {};
  if ("width" in o) { if (!num(o.width, 640, 7680) || !num(o.height, 480, 4320)) return { ok: false, error: "Use a width from 640 to 7680 and a height from 480 to 4320." }; s.width = o.width; s.height = o.height; }
  if ("join" in o) { if (!okJoin(o.join)) return { ok: false, error: "Use the playit address and port, such as name.tun.ply.gg:12345. An IP address isn't accepted, so yours can't be shared by mistake." }; s.join = o.join; }
  return { ok: true, settings: save(s) }; });
const launch = async (map, join, done) => {
  if (!game.ready()) return { ok: false, error: NOGAME };
  const st = await game.state();
  if (st !== "off") {
    if (!(await ask({ message: st === "frozen" ? t("Cry of Fear has stopped responding") : t("Cry of Fear is already running"), detail: t("Close it and start again? Anything not saved in the game is lost, and anyone playing with you is disconnected."), buttons: [t("Close it and start"), t("Cancel")] }))) return { ok: false, cancelled: true };
    if (!(await game.close())) return { ok: false, error: "The game couldn't be closed." };
  }
  if (!(await game.steam())) return { ok: false, error: "Steam isn't running. Open Steam and sign in, then try again." };
  const s = load(); await game.start(map || "", s, join); done(s); save(s);
  return { ok: true };
};
ipcMain.handle("cof-start", once(async (_e, map) => {
  if (map && !game.MAPS.some((m) => m.file === map)) return { ok: false, error: "Unknown map." };
  return launch(map, "", (s) => { if (map) s.last = map; });
}));
/* ---- invite codes: made and read here, never by the page; joining always reads the code again */
ipcMain.handle("cof-invite", async (_e, o) => { const m = game.MAPS.find((x) => x.file === (o || {}).map), j = load().join; if (!m) return { ok: false, error: "Unknown map." };
  if (!okJoin(j)) return { ok: false, error: "Set your join address in Settings first." };
  if (!seen) return { ok: false, error: "Checking files..." };
  const code = invite.make({ join: j, map: m.n, on: { ...seen.on, values: seen.changed > 0 } });
  if (o.copy === true) await clipboard.writeText(code); return { ok: true, code }; });
ipcMain.handle("cof-read", (_e, c) => invite.read(c, game.MAPS));
ipcMain.handle("cof-paste", async () => invite.read(await clipboard.readText(), game.MAPS));      // only a code comes back, never what else was copied
ipcMain.handle("cof-join", once(async (_e, c) => { const r = invite.read(c, game.MAPS); if (!r.ok) return r; return launch("", r.join, (s) => { s.invite = r.code; }); }));
ipcMain.handle("cof-restore", once(async () => {
  if (!game.ready()) return { ok: false, error: NOGAME };
  if ((await game.state()) !== "off") return { ok: false, error: "Close Cry of Fear first." };
  if (!(await ask({ type: "warning", message: t("Restore the original game files?"), detail: t("Every cheat is turned off and the game values go back to normal. Your saves stay."), buttons: [t("Restore the originals"), t("Cancel")], defaultId: 1 }))) return { ok: false, cancelled: true };
  return game.restore();
}));
const closed = async () => { if (!game.ready()) throw new Error(NOGAME); if ((await game.state()) !== "off") throw new Error("Close Cry of Fear first."); };
const updates = require("./updates").make(app.getVersion());
ipcMain.handle("update-check", once(() => updates.check()));
ipcMain.handle("update-install", once(async () => { const r = await updates.install(require("./self").file()); if (r.ok) setTimeout(() => app.quit(), 300); return r; }));
ipcMain.handle("cof-values", () => game.values());
ipcMain.handle("cof-cheat", once(async (_e, o) => { await closed(); await game.setCheat(String(o.key), o.on === true); return { ok: true }; }));
ipcMain.handle("cof-setvalues", once(async (_e, o) => { await closed(); await game.setValues(Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, String(v)]))); return { ok: true }; }));
const CMDS = ["god", "noclip", "notarget", "impulse 101", "sv_gravity 400", "sv_gravity 800"];
ipcMain.handle("cof-copy", async (_e, c) => { const j = load().join; if (!CMDS.includes(c) && !j) return { ok: false, error: "Set your join address in Settings first." };
  await clipboard.writeText(CMDS.includes(c) ? c : "connect " + j); return { ok: true }; });
ipcMain.handle("cof-folder", once(async () => { const r = await dialog.showOpenDialog(win, { title: t("Choose the Cry of Fear folder"), defaultPath: game.folder() || undefined, properties: ["openDirectory"] }); if (r.canceled || !r.filePaths[0]) return { ok: false, cancelled: true };
  const d = [r.filePaths[0], path.dirname(r.filePaths[0])].find(game.isGame); if (!d) return { ok: false, error: "That folder has no Cry of Fear in it. Choose the one with cof.exe." };
  const s = load(); s.game = d; save(s); game.locate(d); return { ok: true, folder: d }; }));

app.whenReady().then(() => {
  game.locate(load().game);
  win = new BrowserWindow({ ...require("./frame").opts(), width: 1180, height: 860, minWidth: 380, minHeight: 480, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a", icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith("https://github.com/SirGoldenTaco/agoldencof-public/issues/new?")) require("electron").shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e) => { if (e.url !== win.webContents.getURL()) e.preventDefault(); });      // only its own page again (a new language)
  win.loadFile(path.join(WEB, "index.html"));
  require("./tray").attach(win, { name: APP });
});
app.on("window-all-closed", () => app.quit());

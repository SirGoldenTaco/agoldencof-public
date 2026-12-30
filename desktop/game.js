/* Everything about the game itself: the maps, how it is started, and the original / edited files. */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const steam = require("./steam"), patches = require("./patches");
let GAME = "", ORIG = "";      // the game's folder; the player's own original files, copied before the first change
exports.locate = (saved) => {
  GAME = steam.isGame(saved) ? saved : steam.find();
  ORIG = path.join(require("./home").dir(), "Originals");
  return GAME;
};
exports.folder = () => GAME; exports.isGame = steam.isGame;
const A = [["cof_manhunt_campaign", "Opening", 1], ["c_cof_alley", "Alley"], ["c_cof_street", "Street"], ["c_cof_subway1", "Subway 1", 2], ["c_cof_subway2", "Subway 2"], ["c_cof_subway3", "Subway 3"], ["c_cof_gasstation", "Gas station"], ["c_cof_truckride", "Truck ride"], ["c_cof_foresttrail1", "Forest trail 1", 3], ["c_cof_hospital", "Hospital"], ["c_cof_foresttrail2", "Forest trail 2"], ["c_cof_foresttrail3", "Forest trail 3"], ["c_cof_cabin", "Cabin"]];
const B = [["cof_campaign_01", "Opening", 9], ["c_cof_village2", "Village 2"], ["c_cof_village1", "Village 1"], ["c_cof_fsewer1", "Sewer"], ["c_cof_lake", "Lake"], ["c_cof_forestday", "Forest, day"], ["c_cof_asylum1day", "Asylum, day"], ["cof_campaign_01_p2", "Part 2", 10], ["c_cof_asylum1", "Asylum"], ["c_cof_forest7", "Forest 7"], ["c_cof_forest6", "Forest 6"], ["c_cof_forest5", "Forest 5"], ["c_cof_forest4", "Forest 4"], ["c_cof_forest3", "Forest 3"], ["c_cof_forest2", "Forest 2"], ["c_cof_forest1", "Forest 1"], ["c_cof_bridge", "Bridge"], ["cof_campaign_01_p3", "Part 3", 11], ["c_cof_trainride", "Train ride"], ["c_cof_subway2st3", "Subway 2, station 3"], ["c_cof_subway2st2", "Subway 2, station 2"], ["c_cof_subway2st1", "Subway 2, station 1"], ["c_cof_buscity", "Bus, city"], ["c_cof_city", "City"], ["cof_campaign_01_p4", "Part 4", 12], ["c_cof_park", "Park"], ["c_cof_park2", "Park 2"], ["c_cof_stad", "Town"], ["c_cof_subway1st1", "Subway 1, station 1"]];
const MAPS = A.map((m) => [1, ...m]).concat(B.map((m) => [2, ...m])).map((m, i) => ({ n: i + 1, camp: m[0], file: m[1], name: m[2], chapter: m[3] || 0 }));
exports.MAPS = MAPS;

const BASE = ["-basedir", "cryoffear", "-game", "cryoffear", "-hw"];
exports.args = (map, s) => {
  const size = ["-windowed", "-w", String(s.width), "-h", String(s.height)];
  if (!map) return [...BASE, "-no3dmenu", "-insecure", "-console", ...size];
  if (!MAPS.some((m) => m.file === map)) throw new Error("Unknown map");
  // sv_lan 1 keeps this PC's address off the public server list: always on
  return [...BASE, "-heapsize", "1024000", "-no3dmenu", "-insecure", "-console", "-condebug", "+maxplayers", "4", "+sv_lan", "1", "+sv_cheats", "1", "+sv_maxrate", "0", "+sv_minrate", "20000", "+sv_timeout", "300", "+map", map, ...size];
};
// a friend's game: the host's own files and cheats apply, nothing here changes this player's files
exports.joinArgs = (join, s) => {
  if (!require("./invite").okJoin(join)) throw new Error("Unknown address");
  return [...BASE, "-no3dmenu", "-insecure", "-console", "-windowed", "-w", String(s.width), "-h", String(s.height), "+rate", "20000", "+cl_timeout", "300", "+connect", join];
};
const sys = (n) => path.join(process.env.SystemRoot || "C:\\Windows", "System32", n);
const run = (exe, a) => new Promise((ok) => cp.execFile(sys(exe), a, { windowsHide: true, timeout: 15000 }, (e, out) => ok(String(out || ""))));
const has = async (name, extra) => (await run("tasklist.exe", ["/FI", "IMAGENAME eq " + name, ...(extra || []), "/NH"])).toLowerCase().includes(name);
exports.state = async () => {
  if (!(await has("cof.exe"))) return "off";
  return (await has("cof.exe", ["/FI", "STATUS eq NOT RESPONDING"])) ? "frozen" : "on";
};
exports.steam = async () => has("steam.exe");
exports.close = async () => {
  await run("taskkill.exe", ["/F", "/IM", "cof.exe"]);
  for (let i = 0; i < 12; i++) { if (!(await has("cof.exe"))) return true; await new Promise((r) => setTimeout(r, 500)); }
  return false;
};
exports.start = (map, s, join) => new Promise((ok, bad) => {
  const a = join ? exports.joinArgs(join, s) : exports.args(map, s), exe = path.join(GAME, "cof.exe");
  const p = cp.spawn(exe, a, { cwd: GAME, detached: true, stdio: "ignore" });
  p.once("error", bad); p.once("spawn", () => { p.unref(); ok(); });
});

/* ---- files */
const target = (r) => r.toLowerCase() === "cof.exe" ? path.join(GAME, "cof.exe") : path.join(GAME, "cryoffear", r);
const cheats = require("./cheats").make({ orig: (r) => path.join(ORIG, r), target, patches });
const ready = () => steam.isGame(GAME);
exports.files = async () => ready() ? cheats.status() : { kind: "unknown", on: {}, other: [], part: [], changed: 0 };
exports.values = async () => ready() ? cheats.values() : null;
exports.setCheat = cheats.set; exports.setValues = cheats.setValues; exports.restore = cheats.restore; exports.ready = ready;

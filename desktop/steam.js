/* Finds Cry of Fear on this PC: every Steam library folder is looked at. Only reads. */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const NAME = path.join("steamapps", "common", "Cry of Fear");
const there = (f) => { try { return fs.statSync(f).isFile(); } catch { return false; } };
exports.isGame = (d) => !!d && there(path.join(d, "cof.exe")) && there(path.join(d, "cryoffear", "cl_dlls", "hl.dll"));
exports.libraries = (vdf) => [...String(vdf).matchAll(/"path"\s+"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\(.)/g, "$1"));
exports.find = () => {
  const roots = [path.join(process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)", "Steam")];
  try { const o = cp.execFileSync(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "reg.exe"), ["query", "HKCU\\Software\\Valve\\Steam", "/v", "SteamPath"], { windowsHide: true, timeout: 5000, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }), m = /SteamPath\s+REG_SZ\s+(.+?)\s*$/m.exec(o); if (m) roots.unshift(path.normalize(m[1])); } catch {}
  for (const r of roots) {
    let l = []; try { l = exports.libraries(fs.readFileSync(path.join(r, "steamapps", "libraryfolders.vdf"), "utf8")); } catch {}
    for (const d of [r, ...l]) if (exports.isGame(path.join(d, NAME))) return path.join(d, NAME);
  }
  return "";
};

/* Updates from this app's public GitHub page: no key and no account. Nothing is asked until you press the button. */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process"), crypto = require("crypto");
const REPO = "SirGoldenTaco/agoldencof-public", EXE = "aGoldenCOF.exe", APP = "aGoldenCOF", PAGE = "https://github.com/" + REPO + "/releases/";
const nums = (v) => String(v).split(".").map((n) => parseInt(n, 10) || 0);
const newer = (a, b) => { const x = nums(a), y = nums(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
const ask = (u, o) => fetch(u, { headers: { "User-Agent": APP }, signal: AbortSignal.timeout(20000), ...o });
exports.newer = newer;
exports.make = (current) => {
  let found = "";
  const check = async () => {      // the newest version is where the "newest release" address points
    found = ""; let r; try { r = await ask(PAGE + "latest", { redirect: "manual" }); } catch { return { ok: false, error: "GitHub couldn't be reached." }; }
    if (r.status === 429) return { ok: false, error: "GitHub is busy. Try again in an hour." };
    const v = /\/releases\/tag\/v?(\d+(?:\.\d+){1,2})$/.exec(r.headers.get("location") || ""); if (!v) return { ok: false, error: "No release was found." };
    found = v[1]; return { ok: true, latest: found, available: newer(found, current) };
  };
  const fetchExe = async () => {      // the whole, right file or nothing: its SHA-256 has to be the one GitHub lists
    if (!found) { const c = await check(); if (!c.ok) return c; }
    let b, want;
    try {
      const r = await ask(PAGE + "download/v" + found + "/" + EXE, { signal: AbortSignal.timeout(600000) }); if (!r.ok) return { ok: false, error: "http-" + r.status };
      b = Buffer.from(await r.arrayBuffer());
      const l = await ask("https://api.github.com/repos/" + REPO + "/releases/tags/v" + found); if (!l.ok) return { ok: false, error: "GitHub's checksum couldn't be read, so nothing was installed. Try again in an hour." };
      const a = ((await l.json()).assets || []).find((x) => x.name === EXE); want = /^sha256:([0-9a-f]{64})$/.exec((a && a.digest) || "");
    } catch { return { ok: false, error: "The download didn't finish." }; }
    if (!want || crypto.createHash("sha256").update(b).digest("hex") !== want[1]) return { ok: false, error: "The download was damaged, so it wasn't installed." };
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), APP + "-update-")), file = path.join(dir, EXE); fs.writeFileSync(file, b); return { ok: true, file, dir };
  };
  const install = async (target) => {
    if (!target) return { ok: false, error: "This copy wasn't started from its .exe, so it can't update itself." };
    if (/[%^&|<>!"]/.test(target + os.tmpdir())) return { ok: false, error: "The app's folder name has a character that updates can't handle." };
    const d = await fetchExe(); if (!d.ok) return d;
    const script = path.join(os.tmpdir(), APP + "-update-" + process.pid + ".cmd");
    fs.writeFileSync(script, ["@echo off", "chcp 65001 >nul", "set tries=0", ":wait", "ping -n 2 127.0.0.1 >nul", `copy /y "${d.file}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "goto clean", ":run", `start "" "${target}"`, ":clean", `del "${d.file}"`, `rmdir "${d.dir}"`, 'del "%~f0"'].join("\r\n"));
    cp.spawn(process.env.ComSpec || "cmd.exe", ["/d", "/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    return { ok: true };
  };
  return { check, fetchExe, install };
};

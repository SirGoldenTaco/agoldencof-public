/* The cheats: each one is its own switch, made by the rules in patches.js from the player's own original files. The first
 * time a file is changed, its original is copied and checked; every change starts from that copy. */
"use strict";
const fs = require("fs"), path = require("path");
const LINE = /^([ \t]*)([A-Za-z_][A-Za-z0-9_]*)([ \t]+")([^"\r\n]*)(")/gm;
const parse = (t) => { const m = new Map(); for (const x of t.matchAll(LINE)) m.set(x[2], x[4]); return m; };

module.exports = Object.assign(exports, { make(cfg) {      // cfg: { orig(rel), target(rel), patches }
  const { HL, SKILL, SPOTS, FILES, group, apply, original } = cfg.patches, siteLen = (o, at) => (o[at] === 0x75 ? 1 : 6);
  const read = (f) => fs.promises.readFile(f).catch(() => null), G = (r) => read(cfg.target(r));
  // the original: the copy made before the first change, or the game's own file while nothing changed it yet
  const O = async (r) => { const k = await read(cfg.orig(r)); if (k) return k; const g = await G(r); return g && original(r, g) ? g : null; };
  const write = async (f, buf, r) => { const t = f + ".agcof"; await fs.promises.writeFile(t, buf); if (!(await fs.promises.readFile(t)).equals(buf)) throw new Error("Couldn't write " + r + "."); await fs.promises.rename(t, f); };
  const keep = async (r) => { const f = cfg.orig(r); if (await read(f)) return; const g = await G(r); if (!g || !original(r, g)) throw new Error(changed(r)); await fs.promises.mkdir(path.dirname(f), { recursive: true }); await write(f, g, r); };
  const put = async (r, buf) => { await keep(r); await write(cfg.target(r), buf, r); };
  const changed = (r) => r + " was changed by something else. Restore the original files first, or use Verify integrity of game files in Steam.";
  const hlState = async () => {
    const [o, g] = await Promise.all([O(HL), G(HL)]), e = o && apply(HL, o); if (!g || !e || g.length !== o.length) return null;
    const plain = Buffer.from(g), on = (sites) => { let n = 0; for (const at of sites) { const k = siteLen(o, at), now = g.subarray(at, at + k); if (now.equals(e.subarray(at, at + k))) n++; else if (!now.equals(o.subarray(at, at + k))) return null; o.copy(plain, at, at, at + k); } return n; };
    const a = on(SPOTS.ammo), s = on(SPOTS.stamina); if (a === null || s === null || !plain.equals(o)) return null;      // anything else in the file differs: not ours
    return { o, e, g, ammo: a === SPOTS.ammo.length, stamina: s === SPOTS.stamina.length, part: (a && a !== SPOTS.ammo.length) || (s && s !== SPOTS.stamina.length) };
  };
  const status = async () => {
    const out = { on: {}, other: [], changed: 0 }, n = {};
    for (const r of FILES) {
      const k = group(r); if (k === "hl" || k === "skill") continue;
      const [o, g] = await Promise.all([O(r), G(r)]), e = o && apply(r, o), c = n[k] || (n[k] = { e: 0, o: 0 });
      if (!g || !e) out.other.push(r); else if (g.equals(e)) c.e++; else if (g.equals(o)) c.o++; else out.other.push(r);
    }
    for (const k of ["weapons", "dialogue", "memory", "console"]) out.on[k] = !!(n[k] && n[k].e && !n[k].o);
    out.part = Object.keys(n).filter((k) => n[k].e && n[k].o);
    const h = await hlState(); if (!h) out.other.push(HL); else { out.on.ammo = h.ammo; out.on.stamina = h.stamina; if (h.part) out.part.push("ammo or stamina"); }
    const v = await values(); if (!v) out.other.push(SKILL); else out.changed = v.filter((x) => x.now !== x.def).length;
    const any = Object.values(out.on).some(Boolean) || out.changed || out.part.length;
    out.kind = out.other.length ? "mixed" : any ? "edited" : "original";
    return out;
  };
  const values = async () => {
    const [o, g] = await Promise.all([O(SKILL), G(SKILL)]); if (!g || !o) return null;
    const a = parse(o.toString("latin1")), b = parse(g.toString("latin1")); if ([...a.keys()].some((k) => !b.has(k))) return null;
    return [...a].map(([key, def]) => ({ key, def, now: b.get(key) }));
  };
  const swap = async (k, want) => {
    const jobs = [];
    for (const r of FILES) { if (group(r) !== k) continue; const [o, g] = await Promise.all([O(r), G(r)]), e = o && apply(r, o); if (!g || !e || !(g.equals(o) || g.equals(e))) throw new Error(changed(r)); jobs.push([r, want ? e : o, g]); }
    const done = []; try { for (const [r, b, was] of jobs) if (!was.equals(b)) { await put(r, b); done.push([r, was]); } } catch (x) { for (const [r, was] of done) { try { await put(r, was); } catch {} } throw x; }
  };
  const set = async (k, want) => {
    if (k === "ammo" || k === "stamina") {
      const h = await hlState(); if (!h) throw new Error(changed("hl.dll"));
      const b = Buffer.from(h.g); for (const at of SPOTS[k]) (want ? h.e : h.o).copy(b, at, at, at + siteLen(h.o, at));
      if (!b.equals(h.g)) await put(HL, b);
    } else if (["weapons", "dialogue", "memory", "console"].includes(k)) await swap(k, want); else throw new Error("unknown cheat");
  };
  const setValues = async (ch) => {
    const v = await values(); if (!v) throw new Error(changed("skill.cfg"));
    const known = new Set(v.map((x) => x.key));
    for (const [k, x] of Object.entries(ch)) { if (!known.has(k)) throw new Error("unknown value " + k); const min = /_health\d$|_divide$/.test(k) ? 1 : 0; if (!/^\d{1,5}(\.\d{1,3})?$/.test(x) || +x < min) throw new Error(k + " must be a number from " + min + " to 99999."); }
    const t = (await G(SKILL)).toString("latin1"); await put(SKILL, Buffer.from(t.replace(LINE, (all, a, k, q, _old, z) => Object.hasOwn(ch, k) ? a + k + q + ch[k] + z : all), "latin1"));
  };
  // every file this app copied goes back; a changed file it has no copy of is named
  const restore = async () => {
    const failed = []; let good = 0;
    for (const r of FILES) { const o = await read(cfg.orig(r)), g = await G(r);
      if (!o) { if (g && !original(r, g)) failed.push(r); continue; }
      try { if (!g || !g.equals(o)) await write(cfg.target(r), o, r); if (!(await fs.promises.readFile(cfg.target(r))).equals(o)) throw 0; good++; } catch { failed.push(r); } }
    return { ok: !failed.length, good, failed };
  };
  return { status, values, set, setValues, restore };
} });

/* What each cheat changes in the game's files, as rules used on the player's own copy: a few bytes or words, never a
 * file of the game. apply(file, bytes) gives the changed bytes, or null when the file isn't what the rule expects. */
"use strict";
const HL = "cl_dlls\\hl.dll", SKILL = "skill.cfg", EXE = "cof.exe";
// places in hl.dll: a jump that skips the ammo or stamina use (75 -> EB), or "read the infinite ammo setting" -> "it is on"
const SPOTS = {
  ammo: [0x1a54e, 0x1a8e8, 0x25896, 0x31ded, 0x33767, 0x34b27, 0x360db, 0x3b2ec, 0x3d98e, 0x43d36, 0x463ec, 0x517eb, 0x5aae5, 0x5e336, 0x642c0, 0x642d0, 0x64a6d, 0x64b6d, 0x66790, 0x6d4d7, 0x799ed, 0x79f42, 0x7e84a, 0x84365],
  stamina: [0xdd305, 0xe4540, 0xe7fa8, 0xf46e2, 0xf47f0] };
const HLSIZE = 2413568, READ = Buffer.from("ea210000", "hex"), CFG = ("cof_manhunt_campaign c_cof_alley c_cof_street c_cof_subway1 c_cof_subway2 c_cof_subway3 c_cof_gasstation c_cof_truckride c_cof_foresttrail1 c_cof_foresttrail2 c_cof_foresttrail3 c_cof_hospital c_cof_cabin " +
  "cof_campaign_01 cof_campaign_01_p2 cof_campaign_01_p3 cof_campaign_01_p4 c_cof_village1 c_cof_village2 c_cof_fsewer1 c_cof_lake c_cof_forestday c_cof_asylum1 c_cof_asylum1day c_cof_asylum2 c_cof_forest1 c_cof_forest2 c_cof_forest3 c_cof_forest4 c_cof_forest5 c_cof_forest6 c_cof_forest7 " +
  "c_cof_bridge c_cof_trainride c_cof_trainride2 c_cof_subway1st1 c_cof_subway2st1 c_cof_subway2st2 c_cof_subway2st3 c_cof_buscity c_cof_city c_cof_city2 c_cof_park c_cof_park2 c_cof_stad").split(" ");
// the opening scene of each campaign: the entry that starts the talk starts the part after it (same length, so nothing moves)
const TALK = { "maps\\cof_campaign_01.bsp": ['"message" "multiintroduct"\n"classname" "cof_lobby_start"', '"message" "multicutscne"  \n"classname" "cof_lobby_start"'],
  "maps\\cof_manhunt_campaign.bsp": ['"message" "manhunt_intro_mm"\n"classname" "cof_lobby_start"\n}', '"message" "intro_cutscene_mm"\n"classname" "cof_lobby_start"}'] };
exports.HL = HL; exports.SKILL = SKILL; exports.SPOTS = SPOTS;
exports.FILES = [HL, EXE, SKILL, "autoexec.cfg", "listenserver.cfg", ...Object.keys(TALK), ...CFG.map((m) => "maps\\" + m + ".cfg")];
exports.group = (r) => { const l = r.toLowerCase(); return l === HL ? "hl" : l === SKILL ? "skill" : l === EXE ? "memory" : l.endsWith(".bsp") ? "dialogue" : l.startsWith("maps\\") ? "weapons" : "console"; };

const eol = (t) => (t.includes("\r\n") ? "\r\n" : "\n");
const loadout = (t) => {      // three lines a weapon: name, bullets in it, bullets carried
  const w = t.replace(/\s+$/, "").split(/\r?\n/).map((x) => x.trim()); if (!w.length || w.length % 3) return null;
  const names = w.filter((_x, i) => i % 3 === 0); if (!names.every((n) => /^weapon_\w+$/.test(n)) || w.some((x, i) => i % 3 && !/^-?\d+$/.test(x))) return null;
  const melee = names.find((n) => /^weapon_(nightstick|branch|switchblade)$/.test(n)) || "weapon_nightstick", gun = names.find((n) => /^weapon_(revolver|rifle)$/.test(n));
  return [melee, -1, -1, ...(gun ? [gun, 5, 250] : ["weapon_glock", 15, 250]), "weapon_shotgun", 5, 250, "weapon_m16", 20, 250, "weapon_syringe", -1, 1].join(eol(t));
};
exports.apply = (r, b) => {
  const k = exports.group(r), t = () => b.toString("latin1"), out = (s) => Buffer.from(s, "latin1");
  if (k === "hl") {
    if (b.length !== HLSIZE) return null; const e = Buffer.from(b);
    for (const at of [...SPOTS.ammo, ...SPOTS.stamina]) {
      if (b[at] === 0x75) e[at] = 0xeb;
      else if (b[at] === 0x8a && (b[at + 1] === 0x81 || b[at + 1] === 0x88) && b.subarray(at + 2, at + 6).equals(READ)) Buffer.from([b[at + 1] === 0x81 ? 0xb0 : 0xb1, 1, 0x90, 0x90, 0x90, 0x90]).copy(e, at);
      else return null;
    }
    return e;
  }
  if (k === "memory") {      // the Windows program setting "can use more than 2 GB"
    const p = b.length > 64 && b.toString("latin1", 0, 2) === "MZ" ? b.readUInt32LE(60) : 0; if (!p || p + 24 > b.length || b.toString("latin1", p, p + 4) !== "PE\0\0") return null;
    const e = Buffer.from(b); e[p + 22] |= 0x20; return e;
  }
  if (k === "dialogue") { const [from, to] = TALK[r].map((s) => Buffer.from(s, "latin1")), at = b.indexOf(from); if (at < 0 || b.indexOf(from, at + 1) >= 0) return b.indexOf(to) < 0 ? null : b; const e = Buffer.from(b); to.copy(e, at); return e; }
  if (k === "weapons") { const s = loadout(t()); return s === null ? null : out(s); }
  if (k === "console") { const s = t(), on = /^([ \t]*sv_cheats[ \t]+)"?\d+"?/m; return out(on.test(s) ? s.replace(on, "$11") : s.replace(/\s+$/, "") + (s.trim() ? eol(s) : "") + "sv_cheats 1" + eol(s)); }
  return /^\s*sk_\w+\s+"/m.test(t()) ? b : null;
};
// the game's own file, not one that was changed already
exports.original = (r, b) => { const e = exports.apply(r, b); return !!e && (exports.group(r) === "skill" || !e.equals(b)); };

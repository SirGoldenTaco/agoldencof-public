/* Invite codes: the host's join address, the map and which cheats are on, as one line to paste. A code is only data: reading
 * one gives an address, a known map and on/off marks, or an error.
 * COF1- + base32 of: map number (0 = none), marks, the address, 4 check bytes. */
"use strict";
const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", MARKS = ["stamina", "ammo", "weapons", "values"];
// a name and a port, never a bare IP address
exports.okJoin = (j) => { const m = typeof j === "string" && j.length < 120 && /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z][a-z0-9-]*:(\d{1,5})$/i.exec(j); return !!m && +m[2] > 0 && +m[2] < 65536; };
const sum = (b) => { let h = 0x811c9dc5; for (const x of b) h = Math.imul(h ^ x, 0x01000193) >>> 0; return [h >>> 24, (h >>> 16) & 255, (h >>> 8) & 255, h & 255]; };
exports.make = ({ join, map, on }) => {
  if (!exports.okJoin(join)) throw new Error("Set your join address in Settings first.");
  const b = [map, MARKS.reduce((n, k, i) => n | (on[k] ? 1 << i : 0), 0), ...Buffer.from(join.toLowerCase(), "latin1")]; b.push(...sum(b));
  let out = "", acc = 0, n = 0; for (const x of b) { acc = (acc << 8) | x; n += 8; while (n >= 5) { n -= 5; out += AB[(acc >>> n) & 31]; } acc &= (1 << n) - 1; }
  return "COF1-" + out + (n ? AB[(acc << (5 - n)) & 31] : "");
};
const PART = "This code is incomplete. Ask the host to copy it again.";
exports.read = (text, maps) => {
  const t = String(text || "").slice(0, 4000), m = /\bCOF(\d+)-([A-Z2-7]*)/i.exec(t); if (!m) return { ok: false, error: "That isn't an invite code. It starts with COF1-." };
  if (m[1] !== "1") return { ok: false, error: "This code comes from a newer version. Update aGoldenCOF first." };
  const b = []; let acc = 0, n = 0; for (const c of m[2].toUpperCase()) { acc = (acc << 5) | AB.indexOf(c); n += 5; if (n >= 8) { n -= 8; b.push((acc >>> n) & 255); } acc &= (1 << n) - 1; }
  const body = b.slice(0, -4); if (b.length < 10 || sum(body).join() !== b.slice(-4).join()) return { ok: false, error: PART };
  const join = String.fromCharCode(...body.slice(2)), map = maps.find((x) => x.n === body[0]);
  if (!exports.okJoin(join) || (body[0] && !map)) return { ok: false, error: "This code doesn't hold a usable address." };
  return { ok: true, code: "COF1-" + m[2].toUpperCase(), join, map: map ? map.file : "", on: Object.fromEntries(MARKS.map((k, i) => [k, !!(body[1] & (1 << i))])) };
};

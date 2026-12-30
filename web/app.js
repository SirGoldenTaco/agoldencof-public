"use strict";
const $ = (i) => document.getElementById(i), all = (s) => [...document.querySelectorAll(s)];
let I, camp = 1, pick = "", files = null, working = false;
const say = (t, c) => { $("msg").textContent = t || ""; $("msg").className = "msg " + (c || ""); };
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
function theme(t) { const own = ["dark", "light", "amoled"].includes(t); if (!own) t = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; document.documentElement.dataset.t = t; document.documentElement.dataset.agtheme = t; if (own) store.set("agolden-theme", t); all("[data-theme]").forEach((b) => b.classList.toggle("on", b.dataset.theme === t)); }
let zoom = 1; function size(z) { zoom = Math.min(2, Math.max(.8, Math.round(z * 10) / 10)) || 1; cof.zoom(zoom); $("tz").textContent = Math.round(zoom * 100) + "%"; store.set("agolden-textsize", zoom); }
function tab(t) { all("[data-tab]").forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); $("p-" + b.dataset.tab).hidden = !on; }); say(""); }
function draw() {
  const q = $("q").value.trim().toLowerCase(), list = I.maps.filter((m) => q ? (m.n + " " + m.name + " " + m.file + (m.chapter ? " chapter " + m.chapter : "")).toLowerCase().includes(q) : m.camp === camp);
  all("[data-camp]").forEach((b) => b.classList.toggle("on", !q && +b.dataset.camp === camp));
  $("maps").replaceChildren(...list.map((m) => { const b = document.createElement("button"), s = document.createElement("small"); b.textContent = m.n + ". " + m.name; s.append(m.file, ...(m.chapter ? [" · Chapter " + m.chapter] : [])); b.append(s); b.setAttribute("aria-pressed", m.file === pick); b.onclick = () => { pick = m.file; draw(); }; return b; }));
  if (!list.length) $("maps").textContent = "No map matches.";
  const p = I.maps.find((m) => m.file === pick); $("host").textContent = "Host map " + p.n + ": " + p.name; showCode();
}
/* ---- invite codes */
async function showCode() { const m = pick, r = await cof.invite({ map: m }); if (m !== pick) return; $("code").value = r.ok ? r.code : ""; $("copyCode").disabled = !r.ok;
  $("codeNote").textContent = r.ok ? "Holds your join address, the map picked above and which cheats are on. Never your IP address. Anyone with the code can try to join." : r.error; }
let inv = null, readNo = 0;
const mapName = (f) => { const m = I.maps.find((x) => x.file === f); return m ? m.n + ". " + m.name : "Not given"; };
function showInvite(r, typed) {
  inv = r && r.ok ? r : null; $("ji").hidden = !inv; $("je").textContent = r && !r.ok ? r.error : ""; $("jc").setAttribute("aria-invalid", !!(r && !r.ok));
  if (!inv) return; if (!typed) $("jc").value = r.code; $("ja").textContent = r.join; $("jm").textContent = mapName(r.map); $("jw").textContent = I.settings.width + " x " + I.settings.height;
  const on = [["stamina", "Infinite stamina"], ["ammo", "Infinite ammo and syringes"], ["weapons", "Better starting weapons"], ["values", "Changed game values"]].filter(([k]) => r.on[k]).map((x) => x[1]); lines($("jh"), on.length ? on : ["No cheats"]);
}
async function state() { if (document.hidden) return; const s = await cof.state(); $("gs").textContent = { off: "not running", on: "running", frozen: "not responding" }[s]; $("gs").className = s === "frozen" ? "bad" : s === "on" ? "good" : ""; }
const SW = [["stamina", "Infinite stamina"], ["ammo", "Infinite ammo and syringes"], ["weapons", "Better starting weapons (co-op maps)"], ["dialogue", "Skip the opening dialogue (co-op)"], ["memory", "4 GB memory setting"], ["console", "Console commands in games you host"]];
const lines = (el, l) => el.replaceChildren(...l.filter(Boolean).map((x) => { const s = document.createElement("span"); s.textContent = x; return s; }));
async function check() {
  $("fs").textContent = $("fd").textContent = "Checking files..."; files = await cof.files();
  const on = SW.filter(([k]) => files.on[k]).map((x) => x[1]), t = { edited: "Edited files installed", original: "Original files installed", mixed: "Some files were changed by something else", unknown: "Game not found" }[files.kind];
  $("fs").textContent = $("fd").textContent = t;
  lines($("fo"), files.kind === "original" ? ["The game is as Steam installed it."] : files.kind === "unknown" ? ["Cry of Fear wasn't found. Choose its folder in Settings."] : [...on.map((x) => "On: " + x), files.changed ? files.changed + " game values changed" : "", files.other.length ? "Not recognised: " + files.other.slice(0, 8).join(", ") : "", files.part.length ? "Only partly installed: " + files.part.join(", ") : ""]);
  showCode(); lines($("soloNote"), [files.on.stamina ? "Infinite stamina is on." : "Infinite stamina is off.", files.on.ammo ? "Infinite ammo and syringes are on." : "Infinite ammo and syringes are off.", "Change them in Cheats."]);
  $("sw").replaceChildren(...SW.map(([k, name]) => { const l = document.createElement("label"), c = document.createElement("input"); l.className = "tg"; c.type = "checkbox"; c.dataset.cheat = k; c.checked = !!files.on[k]; c.disabled = working; c.onchange = () => act(async () => { const r = await cof.cheat({ key: k, on: c.checked }); await check(); return r; }, "Changing the game files...", name + (c.checked ? " is on." : " is off.")); l.append(c, name); return l; }));
}
/* ---- the game's own values (skill.cfg) */
let vals = [], edit = {};
const NAMES = { sk_sprint_speed: "Sprint speed", sk_primary_speed: "Movement speed (primary)", sk_secondary_speed: "Movement speed (secondary)", sk_stair_speed: "Stair speed", sk_syringe_heal: "Syringe healing", sk_aom_pills: "Pills healing", sk_plr_buckshot: "Buckshot damage", sk_flare_burn_time: "Flare burn time" };
const nice = (b) => { if (NAMES[b]) return NAMES[b]; const t = b.replace(/^sk_/, "").replace(/^cof_/, "weapon ").replace(/^monster_/, "damage to enemies, ").replace(/^player_/, "damage to players, ").replace(/dmg_/g, "damage ").replace(/_/g, " "); return t[0].toUpperCase() + t.slice(1); };
function rows() { const m = new Map(), keys = new Set(vals.map((v) => v.key)); for (const v of vals) { const x = /^(.*)([1-4])$/.exec(v.key), four = x && [1, 2, 3, 4].every((n) => keys.has(x[1] + n)), b = four ? x[1] : v.key; if (!m.has(b)) m.set(b, []); m.get(b).push(v); } const top = Object.keys(NAMES); return [...m].sort((a, b) => ((top.indexOf(a[0]) + 1 || 99) - (top.indexOf(b[0]) + 1 || 99))); }
const cur = (v) => edit[v.key] === undefined ? v.now : edit[v.key];
function drawVals() {
  const q = $("vq").value.trim().toLowerCase(), only = $("vc").checked;
  const r = rows().filter(([b, vs]) => (!q || (nice(b) + " " + b).toLowerCase().includes(q)) && (!only || vs.some((v) => cur(v) !== v.def)));
  $("vb").replaceChildren(...r.map(([b, vs]) => { const tr = document.createElement("tr"), n = document.createElement("td"), s = document.createElement("small"); n.textContent = nice(b); s.textContent = b; n.translate = !!NAMES[b]; s.translate = false; n.append(s); tr.append(n);
    vs.forEach((v, i) => { const td = document.createElement("td"), c = document.createElement("input"); c.type = "text"; c.inputMode = "decimal"; c.value = cur(v); c.dataset.key = v.key; c.title = "Normal: " + v.def; c.setAttribute("aria-label", nice(b) + (vs.length > 1 ? " (" + ["Easy", "Medium", "Difficult", "Nightmare"][i] + ")" : "")); c.classList.toggle("ch", cur(v) !== v.def); c.oninput = () => { edit[v.key] = c.value.trim(); c.classList.toggle("ch", cur(v) !== v.def); }; td.append(c); if (vs.length === 1) td.colSpan = 4; tr.append(td); }); return tr; }));
  if (!r.length) { const tr = document.createElement("tr"), td = document.createElement("td"); td.colSpan = 5; td.textContent = "Nothing matches."; tr.append(td); $("vb").append(tr); }
}
async function loadVals() { vals = (await cof.values()) || []; edit = {}; drawVals(); }
const saveVals = (o, text) => act(async () => { const r = await cof.setValues(o); if (r.ok) { await loadVals(); await check(); } return r; }, "Saving...", text);
async function act(fn, busyText, okText) {
  if (working) return; working = true; const b = [$("host"), $("solo"), $("joinGo"), $("again2"), $("rest"), $("vs"), $("vd"), ...all("[data-cheat]"), ...all("[data-up]"), $("force")]; b.forEach((x) => x.disabled = true); say(busyText);
  try { const r = await fn(); if (r.ok) say(okText, "good"); else if (r.cancelled) say(""); else say((r.error === "http-404" ? "No release was found." : r.error) || ("No copy of the original, so not restored: " + (r.failed || []).join(", ")), "bad"); } finally { working = false; b.concat(all("[data-cheat]")).forEach((x) => x.disabled = false); state(); }
}
(async () => {
  I = await cof.info(); $("ver").textContent = "v" + I.version; pick = I.settings.last; camp = I.maps.find((m) => m.file === pick).camp;
  $("w").value = I.settings.width; $("h").value = I.settings.height; $("join").value = I.settings.join;
  theme(store.get("agolden-theme")); size(+store.get("agolden-textsize") || 1); tab("coop"); draw();
  all("[data-tab]").forEach((b) => b.onclick = () => tab(b.dataset.tab)); all("[data-theme]").forEach((b) => b.onclick = () => theme(b.dataset.theme));
  all("[data-camp]").forEach((b) => b.onclick = () => { camp = +b.dataset.camp; $("q").value = ""; draw(); }); $("q").oninput = draw;
  $("tm").onclick = () => size(zoom - .1); $("tp").onclick = () => size(zoom + .1); cof.onSize((k) => size(k === "0" ? 1 : zoom + (k === "-" || k === "_" ? -.1 : .1)));
  $("host").onclick = () => act(() => cof.start(pick), "Starting the game...", "The game is starting. Once you're standing in the map, friends can join.");
  $("solo").onclick = () => act(() => cof.start(""), "Starting the game...", "The game is starting. Choose New game or Load game.");
  $("rest").onclick = () => act(async () => { const r = await cof.restore(); if (!r.cancelled) { await check(); await loadVals(); } return r; }, "Restoring...", "All original files are back and checked.");
  $("copy").onclick = async () => { const r = await cof.copy(); say(r.ok ? "Copied. Your friend pastes it into the game's console." : r.error, r.ok ? "good" : "bad"); };
  $("copyCode").onclick = async () => { const r = await cof.invite({ map: pick, copy: true }); say(r.ok ? "Copied. Send it to your friend privately." : r.error, r.ok ? "good" : "bad"); };
  $("jc").oninput = async () => { const n = ++readNo, v = $("jc").value.trim(), r = v ? await cof.read(v) : null; if (n === readNo) showInvite(r, true); };
  $("jp").onclick = async () => { ++readNo; const r = await cof.paste(); if (!r.ok) $("jc").value = ""; showInvite(r); };
  const joinGame = (c) => act(async () => { const r = await cof.join(c); if (r.ok) { I.settings.invite = c; $("again2").hidden = false; } return r; }, "Starting the game...", "The game is starting and joins by itself. If you end up at the main menu, press Rejoin last game.");
  $("joinGo").onclick = () => inv ? joinGame(inv.code) : showInvite({ ok: false, error: $("je").textContent || "Paste the host's invite code first." });
  $("again2").hidden = !I.settings.invite; $("again2").onclick = async () => { showInvite(await cof.read(I.settings.invite)); if (inv) joinGame(inv.code); };
  $("jsize").onclick = () => tab("set");
  $("again").onclick = () => { check(); loadVals(); };
  $("vq").oninput = $("vc").onchange = drawVals;
  $("vs").onclick = () => { const o = Object.fromEntries(vals.filter((v) => cur(v) !== v.now).map((v) => [v.key, cur(v)])); if (!Object.keys(o).length) return say("No values were changed."); saveVals(o, "Saved. They apply the next time a map loads."); };
  $("vd").onclick = () => saveVals(Object.fromEntries(vals.map((v) => [v.key, v.def])), "All game values are back to normal.");
  $("now").checked = store.get("cof-now") === "1"; $("now").onchange = () => store.set("cof-now", $("now").checked ? "1" : "0");
  const put = () => act(() => cof.upInstall(), "Downloading the update. The app reopens by itself...", "Installing. The app closes and reopens by itself.");
  all("[data-up]").forEach((b) => b.onclick = async () => { let r; await act(async () => r = await cof.upCheck(), "Checking for updates...", ""); if (!r || !r.ok) return;
    if (!r.available) return say("You have the newest version.", "good"); if ($("now").checked) return put(); say("Version " + r.latest + " is available. Press Force update in Settings to install it."); });
  $("force").onclick = put;
  $("cmds").append(...[["god", "No damage (single-player)"], ["noclip", "Walk through walls (single-player)"], ["notarget", "Enemies ignore you (single-player)"], ["impulse 101", "Weapons and ammo"], ["sv_gravity 400", "Low gravity"], ["sv_gravity 800", "Normal gravity"]].map(([c, t]) => { const b = document.createElement("button"); b.textContent = t; { const k = document.createElement("small"); k.textContent = " " + c; k.translate = false; k.className = "dim"; b.append(k); } b.onclick = async () => { await cof.copy(c); say("Copied " + c + ".", "good"); }; return b; }));
  const keep = async (o) => { const r = await cof.save(o); if (r.ok) { I.settings = r.settings; showCode(); showInvite(inv, true); } say(r.ok ? "Saved. It's used the next time you start the game." : r.error, r.ok ? "good" : "bad"); };
  $("saveSize").onclick = () => keep({ width: +$("w").value, height: +$("h").value }); $("saveJoin").onclick = () => keep({ join: $("join").value.trim() });
  $("gf").textContent = I.game || "-"; $("pickFolder").onclick = () => act(async () => { const r = await cof.folder(); if (r.ok) { $("gf").textContent = r.folder; await check(); await loadVals(); } return r; }, "", "Saved.");
  if (window.agI18n && agI18n.many) { $("langCard").hidden = false; const showLangs = () => { const q = $("lq").value.trim().toLowerCase();
    $("langs").replaceChildren(...[{ code: "auto", name: "Same as Windows", en: "" }, ...agI18n.langs].filter((l) => !q || (l.name + " " + l.en).toLowerCase().includes(q)).map((l) => { const b = document.createElement("button"); b.textContent = l.name; if (l.code !== "auto") b.translate = false; b.classList.toggle("on", agI18n.chosen === l.code); b.onclick = () => { agI18n.set(l.code); showLangs(); }; return b; })); }; $("lq").oninput = showLangs; showLangs(); }
  const tray = (o) => all("[data-tray]").forEach((c) => c.checked = !!o[c.dataset.tray]); tray(await trayOpt());
  all("[data-tray]").forEach((c) => c.onchange = async () => tray(await trayOpt({ [c.dataset.tray]: c.checked })));
  all("[data-dz]").forEach((b) => { let n = 0; const t = { reset: "Reset the app", uninstall: "Uninstall" }[b.dataset.dz]; b.onclick = async () => { if (++n < 3) { b.textContent = t + " (press " + (3 - n) + " more)"; return; } n = 0; b.textContent = t; const r = await trayOpt({ __x: "danger", v: b.dataset.dz }); if (r && r.note) say(r.note, "bad"); }; });
  const groups = [...$("p-set").querySelectorAll(".card")].filter((g) => !g.hidden), mark = (n) => [...$("rail").children].forEach((b, i) => b.classList.toggle("on", i === n));
  $("rail").append(...groups.map((g, i) => { const b = document.createElement("button"); b.textContent = g.querySelector("h2,summary").textContent; if (g.classList.contains("dz")) b.className = "red"; b.onclick = () => { if (g.tagName === "DETAILS") g.open = true; g.scrollIntoView({ block: "start" }); mark(i); }; return b; })); mark(0);
  state(); await check(); await loadVals(); setInterval(state, 5000); document.addEventListener("visibilitychange", state); window.__ready = true;
})();

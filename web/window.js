/* Shared: the kit's window frame and motion (agoldenhub kit/frame.html, motion.html), put here by kit/framein.py */
(function () {
  if (!window.trayOpt || /Android/i.test(navigator.userAgent) || window.agFrame) return;
  var H = document.documentElement, bar, sp, svg, path, bg, wb, sb, blob, last = "", act = function (v) { return window.trayOpt({ __x: "win", v: v }); };
  var tries = 0; (function ask() { act("state").then(function (s) { if (s && s.frame) wait(s); }, function () { if (tries++ < 40) setTimeout(ask, 100); }); })();      // the app answers a moment after its window opens
  function wait(s) { bar = document.getElementById("agname"); if (!bar) return void setTimeout(function () { wait(s); }, 30); start(s); }
  var IC = { min: "M1 6h10", max: "M3 1.5h6a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 9 10.5H3A1.5 1.5 0 0 1 1.5 9V3A1.5 1.5 0 0 1 3 1.5z", close: "M1.5 1.5l9 9M10.5 1.5l-9 9" }, T = { min: "Minimize", max: "Maximize", close: "Close" };
  function start(s) {
    H.classList.add("ag-fr"); state(s);
    H.insertAdjacentHTML("beforeend", '<div id="agfrbg"></div><div id="agfrp" aria-hidden="true"></div><svg id="agfr" aria-hidden="true"><path fill-rule="evenodd"/></svg><div id="agsb" aria-hidden="true"><i></i></div><div id="agwb"></div>');
    svg = document.getElementById("agfr"); path = svg.firstChild; bg = document.getElementById("agfrbg"); sb = document.getElementById("agsb"); wb = document.getElementById("agwb");
    ["min", "max", "close"].forEach(function (k) { if (k === "min" && !s.canMin || k === "max" && !s.canMax) return; var b = document.createElement("button"); b.type = "button"; b.className = k === "close" ? "x" : ""; b.setAttribute("aria-label", window.agI18n && agI18n.t ? agI18n.t(T[k]) : T[k]); b.innerHTML = '<svg viewBox="0 0 12 12"><path d="' + IC[k] + '"/></svg>'; b.onclick = function () { act(k).then(state, function () {}); b.blur(); }; wb.appendChild(b); });
    blob = document.createElement("i"); blob.id = "agblob"; blob.setAttribute("data-agx", ""); bar.appendChild(blob);
    sp = document.createElement("div"); sp.id = "agnamesp"; sp.setAttribute("aria-hidden", "true"); bar.parentNode.insertBefore(sp, bar.nextSibling);
    window.agFrame = { draw: draw, space: sp, room: room };
    dispatchEvent(new Event("resize"));      // the name bar places itself again, and the spacer for it
    var rs = 0; addEventListener("resize", function () { svg.classList.add("now"); blob.classList.add("now"); draw(); scroll(); clearTimeout(rs); rs = setTimeout(function () { svg.classList.remove("now"); blob.classList.remove("now"); act("state").then(state, function () {}); }, 120); });
    try { var ro = new ResizeObserver(draw); ro.observe(bar); new ResizeObserver(scroll).observe(document.body); } catch (e) {}
    new MutationObserver(function () { requestAnimationFrame(draw); }).observe(bar, { subtree: true, attributes: true, childList: true, attributeFilter: ["class", "aria-selected", "hidden"] });
    new MutationObserver(function () { last = ""; draw(); }).observe(H, { attributes: true, attributeFilter: ["data-agtheme", "data-theme", "class"] });
    new MutationObserver(moving).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["value"] });
    addEventListener("scroll", scroll, { passive: true }); setInterval(function () { if (!document.hidden && !window.agAway) scroll(); }, 1000); grip();
    sticky(); var ns = 0; new MutationObserver(function (m) { if (m.some(function (x) { return [].some.call(x.addedNodes, function (n) { return n.tagName === "STYLE" && n.id !== "ag-inner"; }); })) { clearTimeout(ns); ns = setTimeout(sticky, 60); } }).observe(document.head, { childList: true });
    seeMo = new MutationObserver(soon); seeMo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "hidden", "open"] }); ["resize", "transitionend", "animationend"].forEach(function (k) { addEventListener(k, soon); }); soon();
    svg.classList.add("now"); blob.classList.add("now"); draw(); scroll(); requestAnimationFrame(function () { svg.classList.remove("now"); blob.classList.remove("now"); });
  }
  function state(s) { if (!s) return; var m = !!(s.max || s.full); if (H.classList.contains("ag-frmax") !== m) { H.classList.toggle("ag-frmax", m); last = ""; if (path) draw(); } }
  function seen(e) { if (!e) return null; var r = e.getBoundingClientRect(); return r.width && r.height ? r : null; }
  function colours() {
    var c = "", els = [document.body, H]; for (var i = 0; i < 2 && !c; i++) { var v = getComputedStyle(els[i]).backgroundColor; if (v && !/transparent|, 0\)$/.test(v)) c = v; }
    var n = (c.match(/[\d.]+/g) || [17, 19, 23]).slice(0, 3).map(Number); if (/^color\(/.test(c)) n = n.map(function (x) { return x * 255; });
    var light = n[0] + n[1] + n[2] > 450, k = light ? [92, 86] : [89, 80], ink = light ? "#17120b" : "#fff", b = c || "#111317";
    var key = b + light; if (key === colours.k) return; colours.k = key;
    H.style.setProperty("--agbg", b); H.style.setProperty("--agink", light ? "#17120b" : "#f3ecdc");
    H.style.setProperty("--agsh", "color-mix(in srgb," + b + " " + k[0] + "%," + ink + ")"); H.style.setProperty("--agshl", "color-mix(in srgb," + b + " " + k[1] + "%," + ink + ")");
  }
  function draw() {
    if (!path || !bar.isConnected) return; colours();
    var cz = parseFloat(getComputedStyle(H).zoom) || 1; if (cz !== draw.z) { draw.z = cz; H.style.setProperty("--agcz", 1 / cz); }      // text size as CSS zoom (an app without the window's real zoom): the drawing isn't zoomed
    var W = innerWidth, Hh = innerHeight, r = H.classList.contains("ag-frmax") ? 0 : 8, t = r || 5, R = r ? 13 : 0, wr = wb.getBoundingClientRect();
    var tabs = bar.querySelector(".ag-intop"), T = tabs && getComputedStyle(tabs).visibility !== "hidden" ? seen(tabs) : null, A = bar.querySelector(".agr"), Ar = A && getComputedStyle(A).visibility !== "hidden" ? seen(A) : null, first = null, Lr = 0, i, q;
    var C = bar.children; for (i = 0; i < C.length; i++) { if (C[i] === tabs || C[i] === A || C[i] === blob || C[i].classList.contains("agdiv") || C[i].hasAttribute("data-agx")) continue; q = seen(C[i]); if (!q) continue; if (!first) first = { top: q.top, bottom: q.bottom }; if (q.top < first.bottom) { Lr = Math.max(Lr, q.right); first.bottom = Math.max(first.bottom, q.bottom); } }
    if (!first) return;
    var h1 = Math.max(first.bottom + 9, wr.bottom + 5, 44), rightOn = Ar && Ar.top < first.bottom - 2, Rx = (rightOn ? Math.min(Ar.left, wr.left) : wr.left) - 13, same = T && !bar.hasAttribute("data-agw") && T.top < first.bottom - 2;
    if (rightOn) h1 = Math.max(h1, Ar.bottom + 7);
    var L = Math.min(Lr + 14, Rx - 4), k = 14, n1, n2, h2;
    if (same) { n1 = Math.max(L, T.left - 15); n2 = Math.min(Rx, T.right + 15); h2 = Math.max(h1 + 5, T.bottom + 9); } else { n1 = n2 = (L + Rx) / 2; h2 = t; }
    var kl = Math.min(k, Math.max(0, (n1 - L) / 2)), kr = Math.min(k, Math.max(0, (Rx - n2) / 2)), kn = same ? k : 0; if (!same) { kl = Math.min(k, Math.max(0, (Rx - L) / 4)); kr = kl; }
    var f = function (x) { return Math.round(x * 10) / 10; }, P = [["M", r, h1 + R], ["Q", r, h1, r + R, h1], ["L", L - k, h1], ["Q", L, h1, L, h1 - k], ["L", L, t + kl], ["Q", L, t, L + kl, t], ["L", n1 - (same ? kl : 0), t], ["Q", n1, t, n1, t + (same ? kl : 0)], ["L", n1, h2 - kn], ["Q", n1, h2, n1 + kn, h2], ["L", n2 - kn, h2], ["Q", n2, h2, n2, h2 - kn], ["L", n2, t + (same ? kr : 0)], ["Q", n2, t, n2 + (same ? kr : 0), t], ["L", Rx - kr, t], ["Q", Rx, t, Rx, t + kr], ["L", Rx, h1 - k], ["Q", Rx, h1, Rx + k, h1], ["L", W - r - R, h1], ["Q", W - r, h1, W - r, h1 + R], ["L", W - r, Hh - r - R], ["Q", W - r, Hh - r, W - r - R, Hh - r], ["L", r + R, Hh - r], ["Q", r, Hh - r, r, Hh - r - R]];
    var d = "M-2 -2L" + (W + 2) + " -2L" + (W + 2) + " " + (Hh + 2) + "L-2 " + (Hh + 2) + "Z" + P.map(function (p) { return p[0] + p.slice(1).map(f).join(" "); }).join("") + "Z";
    if (d !== last) { last = d; path.style.d = 'path("' + d + '")'; }
    draw.e = same ? [n1 + k, n2 - k, h2] : [r + R, L - k, h1]; edge();
    var bb = Math.max(h1, h2, T ? T.bottom + 6 : 0, Ar ? Ar.bottom + 4 : 0), bh = Math.round(bb + 6) + "px"; window.agFrame.h = bb; if (bg.style.height !== bh) { bg.style.height = bh; H.style.setProperty("--agfh", Math.floor(bb / cz) + "px"); sb.style.top = Math.round(h1 + 8) + "px"; }
    var on = tabs && T && [].filter.call(tabs.children, function (b) { return b.matches(".on,.active,[aria-selected=true]") && seen(b); })[0], z = (bar.offsetWidth && bar.getBoundingClientRect().width / bar.offsetWidth) || 1;
    if (on) { q = on.getBoundingClientRect(); var o = bar.getBoundingClientRect(), was = blob.style.width === "0px" || !blob.style.width; if (was) blob.classList.add("now"); blob.style.width = q.width / z + "px"; blob.style.height = q.height / z + "px"; blob.style.transform = "translate(" + (q.left - o.left) / z + "px," + (q.top - o.top) / z + "px)"; if (was) { blob.offsetWidth; blob.classList.remove("now"); } }
    else blob.style.width = "0px";
  }
  /* a long job fills the notch's lower edge, whatever tab is open: agBusy("name", 0…1), agBusy("name", null) = no telling
     how long, agBusy("name") = over. A <progress> of the app that is moving shows here by itself. */
  var jobs = {}, jt = 0;
  function edge() {
    var p = document.getElementById("agfrp"), E = draw.e, v = null, any = false; if (!p || !E) return; for (var k in jobs) { any = true; if (jobs[k].v != null) v = Math.max(v || 0, jobs[k].v); }
    p.classList.toggle("on", any); p.classList.toggle("wait", any && v == null); if (!any) return;
    p.style.left = E[0] + "px"; p.style.top = E[2] - 1.5 + "px"; p.style.width = Math.max(0, E[1] - E[0]) * (v == null ? 1 : Math.min(1, v)) + "px";
  }
  window.agBusy = function (id, v) { if (v === undefined) delete jobs[id]; else jobs[id] = { v: v, t: Date.now() }; edge(); };
  function moving(m) { for (var i = 0; i < m.length; i++) { var e = m[i].target; if (e.tagName !== "PROGRESS") continue; if (!e.__agj) e.__agj = "p" + (++jt); var max = e.max || 1; if (!e.isConnected || e.value >= max || !(e.value > 0)) { agBusy(e.__agj); continue; } agBusy(e.__agj, e.value / max); clearTimeout(e.__agt); e.__agt = setTimeout(function (id) { agBusy(id); }, 6000, e.__agj); } }
  /* what sticks to the top of the window while the page scrolls (a list beside the settings, a picture, a table's head) now
     sticks under the top row: every rule with position:sticky gets the row's height on top of its own distance; inside a
     box that scrolls by itself (--agst is 0 there) nothing changes */
  function sticky() {
    var S = {}, inner = "", part = function (x) { return x.split(/,(?![^(]*\))/).map(function (y) { return y.trim(); }); }, PLUS = " + var(--agst,0px))", LESS = " - var(--agst,0px))";
    var each = function (L, f, m) { for (var i = 0; L && i < L.length; i++) { if (L[i].style && L[i].selectorText) f(L[i], m); if (L[i].cssRules) each(L[i].cssRules, f, L[i].media ? L[i].media.mediaText : m); } };
    var all = function (f) { [].forEach.call(document.styleSheets, function (s) { var L; try { L = s.cssRules; } catch (e) {} if (s.ownerNode && /^ag-(frame-css|inner)$/.test(s.ownerNode.id)) return; each(L, f, ""); }); };
    var sum = function (v, end) { return "calc(" + (v === "0" ? "0px" : v.replace(/^calc/, "")) + end; };
    all(function (r) { if (r.style.position === "sticky") part(r.selectorText).forEach(function (x) { S[x] = 1; }); });
    all(function (r, m) { var c = r.style, t = c.top, is = c.position === "sticky" || !c.position && part(r.selectorText).some(function (x) { return S[x]; });
      if (/auto|scroll|hidden/.test(c.overflow + c.overflowX + c.overflowY)) { var q = part(r.selectorText).filter(function (x) { return !/::|^(html|body|:root)[^ >]*$/.test(x); }).map(function (x) { return x + ">*"; }).join(","); if (q) inner += (m ? "@media " + m + "{" : "") + q + "{--agst:0px}" + (m ? "}" : "") + "\n"; }
      if (!is) return; if (t && !/agst|auto/.test(t)) c.setProperty("top", sum(t, PLUS), c.getPropertyPriority("top"));
      ["max-height", "height"].forEach(function (k) { var v = c.getPropertyValue(k); if (/100d?vh/.test(v) && !/agst/.test(v)) c.setProperty(k, sum(v, LESS), c.getPropertyPriority(k)); }); });
    var st = document.getElementById("ag-inner") || document.createElement("style"); st.id = "ag-inner"; if (st.textContent !== inner) st.textContent = inner; if (!st.isConnected) document.head.appendChild(st);
  }
  /* A page or a pop-up that covers the whole window (an editor, a viewer, a question) lies under the window buttons (owner
     12-30: "X in the corner right"): its top row ends before them and moves the window like the app's own; a button that
     hangs in that corner moves over; a pop-up as tall as the window starts lower. Nothing to do in the app itself. */
  var LAY = null, set = [], sig = "", rt = 0, seeMo = null, OWN = "#agwb,#agfr,#agfrbg,#agsb,#agfrp,#agname,#agglow,#agglowu", CTL = "button,a[href],input,select,textarea,summary,[role=button]";
  function soon() { if (!rt) rt = setTimeout(room, 60); }
  function alpha(c) { var m = /^rgba\(.*,\s*([\d.]+)\)$/.exec(c) || /\/\s*([\d.]+)\)$/.exec(c); return c === "transparent" ? 0 : m ? +m[1] : 1; }
  function give(e, k, v) { set.push([e, k, e.style.getPropertyValue(k), e.style.getPropertyPriority(k)]); e.style.setProperty(k, v, "important"); }
  function take() { for (var i = set.length; i--;) { var x = set[i]; if (x[2]) x[0].style.setProperty(x[1], x[2], x[3]); else x[0].style.removeProperty(x[1]); } set = []; }
  function meet(a, b) { return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }
  function layer(w) {
    var E = document.elementsFromPoint((w.left + w.right) / 2, (w.top + w.bottom) / 2), i, n, L = null;
    for (i = 0; i < E.length && !L; i++) { if (E[i].closest(OWN)) continue; for (n = E[i]; n && n !== document.body && n !== H; n = n.parentElement) if (getComputedStyle(n).position === "fixed") L = n; if (!L) return null; }
    if (!L) return null; var r = L.getBoundingClientRect(); return r.top < 5 && r.width > innerWidth * .6 ? L : null;
  }
  function room() {
    clearTimeout(rt); rt = 0; if (!wb) return; var w = wb.getBoundingClientRect(), L = w.width ? layer(w) : null, i, n;
    if (L && L === LAY && L.scrollTop > 0) return;      // its top row is out of sight
    if (L || LAY) {
      take(); if (LAY && LAY !== L) LAY.removeAttribute("data-agov");
      [].forEach.call(document.querySelectorAll("[data-agroom]"), function (e) { e.removeAttribute("data-agroom"); });
    }
    LAY = L; var solid = false, now = "";
    if (L) {
      L.setAttribute("data-agov", ""); var R = L.getBoundingClientRect(), cz = parseFloat(getComputedStyle(H).zoom) || 1, rows = [], x, y;
      solid = R.height > innerHeight * .6 && alpha(getComputedStyle(L).backgroundColor) >= .85;
      for (y = 3; y < w.bottom; y += 10) for (x = w.left + 4; x < w.right; x += 22) {
        var e = document.elementsFromPoint(x, y).filter(function (k) { return k !== L && L.contains(k); })[0], row = null;
        for (n = e; n && n !== L; n = n.parentElement) { var q = n.getBoundingClientRect(); if (q.height <= 150 && q.width >= R.width * .5 && q.right > w.left) row = n; }
        if (row && rows.indexOf(row) < 0) rows.push(row);
      }
      rows.forEach(function (o) { var c = getComputedStyle(o), need = Math.ceil((o.getBoundingClientRect().right - w.left + 8) / cz - parseFloat(c.paddingRight)); o.setAttribute("data-agroom", ""); if (need > 0) { give(o, "box-sizing", "border-box"); give(o, "border-right", need + "px solid transparent"); now += need + ";"; }      // a border, not padding: a row that counts whether its buttons fit sees it
        [].forEach.call(o.querySelectorAll("*"), function (k) { if (!k.hasAttribute("data-agnd") && (k.onclick || /pointer|grab|text|resize/.test(getComputedStyle(k).cursor))) k.setAttribute("data-agnd", ""); }); });
      var C = L.querySelectorAll(CTL), z = { left: w.left - 2, right: innerWidth, top: 0, bottom: w.bottom + 2 }, down = 0;
      for (i = 0; i < C.length; i++) {
        q = C[i].getBoundingClientRect(); if (!q.width || !meet(q, z) || getComputedStyle(C[i]).visibility === "hidden") continue;
        var p = null; for (n = C[i]; n && n !== L; n = n.parentElement) if (/absolute|fixed/.test(getComputedStyle(n).position) && n.getBoundingClientRect().height <= 150) { p = n; break; }
        if (p) { give(p, "translate", -Math.ceil((p.getBoundingClientRect().right - w.left + 8) / cz) + "px 0"); now += "s;"; } else down = 1;
      }
      if (down) {
        var top = Math.ceil((w.bottom + 6) / cz), b = [].filter.call(L.children, function (k) { return meet(k.getBoundingClientRect(), z); })[0]; give(L, "box-sizing", "border-box"); give(L, "padding-top", top + "px"); now += "d;"; if (b) give(b, "flex-shrink", "0");
        if (b && /flex|grid/.test(getComputedStyle(L).display) && /center/.test(getComputedStyle(L).alignItems + getComputedStyle(L).placeItems)) { give(b, "max-height", "calc(100vh / " + cz + " - " + (top + 12) + "px)"); if (getComputedStyle(b).overflowY === "visible") give(b, "overflow-y", "auto"); }
      }
    }
    if (H.classList.contains("ag-ov") !== solid) H.classList.toggle("ag-ov", solid);
    if (seeMo) seeMo.takeRecords();
    if (now !== sig) { sig = now; dispatchEvent(new Event("resize")); }      // a page that fits its row by itself counts again
  }
  /* the page's scroll bar, in the right rim */
  function scroll() { if (!sb) return; var e = document.scrollingElement, max = e.scrollHeight - e.clientHeight, bot = H.classList.contains("ag-frmax") ? 4 : 18; sb.style.bottom = bot + "px"; sb.hidden = max < 2; if (max < 2) return; var h = sb.clientHeight, g = Math.max(36, h * e.clientHeight / e.scrollHeight), i = sb.firstChild; i.style.height = g + "px"; i.style.top = (h - g) * Math.min(1, e.scrollTop / max) + "px"; }
  function grip() {
    var off = 0; sb.style.webkitAppRegion = "no-drag";
    sb.onpointerdown = function (ev) { var i = sb.firstChild.getBoundingClientRect(); off = ev.clientY >= i.top && ev.clientY <= i.bottom ? ev.clientY - i.top : i.height / 2; sb.setPointerCapture(ev.pointerId); sb.classList.add("drag"); go(ev); ev.preventDefault(); };
    sb.onpointermove = function (ev) { if (sb.classList.contains("drag")) go(ev); }; sb.onpointerup = sb.onpointercancel = function () { sb.classList.remove("drag"); };
    function go(ev) { var e = document.scrollingElement, b = sb.getBoundingClientRect(), g = sb.firstChild.offsetHeight; e.scrollTop = (ev.clientY - b.top - off) / Math.max(1, b.height - g) * (e.scrollHeight - e.clientHeight); }
  }
})();
(function () {
  if (window.agMotion) return;
  var H = document.documentElement, KEY = "agolden-motion", N = { full: "Full", calm: "Calm", off: "Off" }, sys = matchMedia("(prefers-reduced-motion:reduce)"), phone = /Android/i.test(navigator.userAgent), D = H.getAttribute("data-agmo-first") || "off";
  function pick() { var v = ""; try { v = localStorage.getItem(KEY) || ""; } catch (e) {} return N[v] ? v : D; }
  function get() { return sys.matches ? "off" : pick(); }
  function off() { return document.hidden || get() === "off"; }
  function apply() { H.setAttribute("data-agmo", get()); [].forEach.call(document.querySelectorAll("#ag-motion-row button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-mo") === pick()); }); if (get() === "off") clear(); }
  window.agMotion = { get: get, set: function (v) { if (!N[v]) return; try { localStorage.setItem(KEY, v); } catch (e) {} apply(); } };
  try { sys.addEventListener("change", apply); } catch (e) {}
  var ms = function (x) { return Math.round(x * (get() === "calm" ? .55 : 1)); }, EASE = "cubic-bezier(.2,.9,.25,1)", SP = "cubic-bezier(.3,1.35,.5,1)";
  /* Settings: under the Theme row */
  function mount() {
    if (document.getElementById("ag-motion-row")) return; var here = document.getElementById("ag-motion-here"); if (here) { here.innerHTML = "<span>Motion</span>"; here.id = "ag-motion-row"; buttons(here); return; }
    var t = document.getElementById("ag-theme"); if (!t) return;
    var own = t.classList.contains("agth"), row = own ? t.parentNode.closest(".ag-row,.setrow,.row,.sw") || t.parentNode : t; if (!row.parentNode) return;
    var r = document.createElement(row.tagName === "SPAN" ? "div" : row.tagName); r.className = own && row === t.parentNode ? "" : row.className; r.id = "ag-motion-row";
    if (r.classList.contains("ag-row")) { var x = document.createElement("div"); x.className = "ag-t"; x.innerHTML = "Motion<small>Off by itself while your system's own animations are off.</small>"; r.appendChild(x); } else { var s = document.createElement("span"); s.textContent = "Motion"; r.appendChild(s); if (!r.className) r.style.cssText = "display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:10px"; }
    row.parentNode.insertBefore(r, row.nextSibling); buttons(r);
  }
  function buttons(r) {
    var g = document.createElement("div"); g.className = "agth"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Motion");
    Object.keys(N).forEach(function (k) { var b = document.createElement("button"); b.type = "button"; b.textContent = N[k]; b.setAttribute("data-mo", k); b.onclick = function (e) { e.stopPropagation(); agMotion.set(k); }; g.appendChild(b); });
    r.appendChild(g); apply();
  }
  /* near: up to six lights, each exactly over a button; the buttons in sight are looked up at most 4 times a second */
  var ALSO = H.getAttribute("data-agmo-also") || "", BTN = "button:not(:disabled),[role=button],a.btn,summary" + (ALSO ? "," + ALSO : ""), list = [], at = 0, q = 0, ev = null, layer = null, under = null, lit = [];
  function top() { if (!layer) { layer = document.createElement("div"); layer.id = "agglow"; layer.setAttribute("popover", "manual"); H.appendChild(layer); } if (top.d !== !!document.querySelector("dialog:modal") || !layer.isConnected) { top.d = !top.d; try { if (layer.matches(":popover-open")) layer.hidePopover(); if (top.d) layer.showPopover(); } catch (e) {} } return sized(layer); }
  function sized(l) { var hz = parseFloat(getComputedStyle(H).zoom) || 1; if (l.__z !== hz) { l.__z = hz; l.style.zoom = 1 / hz; } return l; }
  /* the window's own top row (kit/frame.html) lies over the page: the light of a button that scrolls under it stays under it
     too (12-29: a card's gold edge was drawn over the app's name). Buttons in the row, in a pop-up or in anything else that
     lies over the page keep theirs on top */
  function isTop(b) { if (!H.classList.contains("ag-fr")) return true; for (var p = b; p && p !== H; p = p.parentElement) { if (p.tagName === "DIALOG" || p.hasAttribute("popover")) return true; var c = getComputedStyle(p); if (c.position !== "static" && +c.zIndex > 37) return true; } return false; }
  function place(b) { if (isTop(b)) return top(); if (!under) { under = document.createElement("div"); under.id = "agglowu"; } if (!under.isConnected) H.appendChild(under); return sized(under); }
  /* only the part of the button that is in sight is lit: not what a scrolling box, a table's head or a bar hides */
  function cut(b, R) {
    var hid = function (x, y) { var e = document.elementFromPoint(x, y); return !!e && e !== b && !b.contains(e) && !(e.closest("#agname") && !b.closest("#agname")); };
    var side = function (dx, dy) { var len = dx ? R.width : R.height, x0 = R.left + R.width / 2, y0 = R.top + R.height / 2, at = function (d, o) { return hid(x0 + dx * d + (dy ? o * R.width : 0), y0 + dy * d + (dx ? o * R.height : 0)); }, lo = 0, hi = len / 2 - 1.5; if (!at(hi, 0) || !at(hi, .25) && !at(hi, -.25)) return 0; for (var n = 0; n < 6; n++) { var m = (lo + hi) / 2; if (at(m, 0)) hi = m; else lo = m; } return Math.round(len / 2 - lo); };
    var c = [side(0, -1), side(1, 0), side(0, 1), side(-1, 0)]; return c.some(Boolean) ? "clip-path:inset(" + c.join("px ") + "px);" : "";
  }
  function clear() { for (var i = 0; i < lit.length; i++) lit[i].style.display = "none"; }
  function find() { list = []; var B = document.querySelectorAll(BTN); for (var i = 0; i < B.length && list.length < 400; i++) { var b = B[i], r = b.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > innerHeight || r.width > innerWidth * .7 || r.height > 180 || b.closest("#agwb")) continue; list.push([b, r]); } at = performance.now(); }
  function light(b) { var c = getComputedStyle(b), m = (c.backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number), a = m.length > 3 ? m[3] : 1; if (b.matches(".ag-intop>.on,.ag-intop>.active")) return ["255,255,255", c.borderRadius]; return [a > .5 && m[0] + m[1] + m[2] > 430 ? "255,255,255" : "227,179,65", c.borderRadius]; }
  function near() {
    q = 0; if (get() === "off" || !ev) return; if (performance.now() - at > 250) find();
    var x = ev.clientX, y = ev.clientY, L = [], i, o;
    for (i = 0; i < list.length; i++) { var r = list[i][1], dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), n = 1 - Math.hypot(dx, dy) / 84; if (n > 0) L.push([n, list[i][0], r]); }
    L.sort(function (a, b) { return b[0] - a[0]; }); var k = 0;
    for (i = 0; i < L.length && k < 6; i++) { var b = L[i][1], R = L[i][2], e = document.elementFromPoint(R.left + R.width / 2, R.top + R.height / 2); if (!e || e !== b && !b.contains(e)) continue;
      o = lit[k]; if (!o) o = lit[k] = document.createElement("i"); if (o.__b !== b || !o.isConnected) { o.__b = b; var l = place(b), c = light(b); o.style.setProperty("--c", c[0]); o.style.borderRadius = c[1]; if (o.parentNode !== l) l.appendChild(o); }
      o.style.cssText = cut(b, R) + "--c:" + o.style.getPropertyValue("--c") + ";border-radius:" + o.style.borderRadius + ";left:" + R.left + "px;top:" + R.top + "px;width:" + R.width + "px;height:" + R.height + "px;--x:" + (x - R.left) + "px;--y:" + (y - R.top) + "px;--n:" + L[i][0].toFixed(2); k++; }
    for (; k < lit.length; k++) lit[k].style.display = "none";
  }
  if (!phone) { addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; ev = e; if (!q) q = requestAnimationFrame(near); }, { passive: true });
    addEventListener("scroll", function () { at = 0; if (ev && !q) q = requestAnimationFrame(near); }, { passive: true, capture: true }); document.addEventListener("pointerleave", function () { ev = null; clear(); }); addEventListener("blur", clear); addEventListener("resize", function () { at = 0; clear(); }); }
  /* pressed: a ring from where you pressed */
  var from = null;
  addEventListener("pointerdown", function (e) { var b = e.target.closest && e.target.closest(BTN); from = b ? b.getBoundingClientRect() : null; if (!b || get() !== "full" || !from.width || from.width > innerWidth * .7 || from.height > 180) return;
    var w = document.createElement("i"), u = document.createElement("u"), c = light(b); w.style.cssText = cut(b, from) + "border:0;background:none;--c:" + c[0] + ";border-radius:" + c[1] + ";left:" + from.left + "px;top:" + from.top + "px;width:" + from.width + "px;height:" + from.height + "px"; u.style.left = e.clientX - from.left + "px"; u.style.top = e.clientY - from.top + "px"; w.appendChild(u); place(b).appendChild(w);
    u.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(" + Math.ceil(Math.hypot(from.width, from.height) / 4) + ")", opacity: 0 }], { duration: 460, easing: "ease-out" }).onfinish = function () { w.remove(); }; }, { passive: true, capture: true });
  /* a click: what it brings into sight comes in */
  function shown() { var S = new Set(), go = function (p, d) { for (var c = p.firstElementChild; c; c = c.nextElementSibling) { if (/^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(c.tagName) || c.id === "agname" || c.id === "agnamesp" || c.id === "ag-hb") continue; if (c.getClientRects().length) { S.add(c); if (d < 2) go(c, d + 1); } } }; go(document.body, 0); return S; }
  function covers(e) { var c = getComputedStyle(e); if (c.position !== "fixed") return false; var r = e.getBoundingClientRect(); return r.width > innerWidth * .8 && r.height > innerHeight * .6; }
  function pop(box) { var r = box.getBoundingClientRect(), m = from && get() === "full"; var x = m ? from.left + from.width / 2 - r.left - r.width / 2 : 0, y = m ? from.top + from.height / 2 - r.top - r.height / 2 : 10; box.animate([{ transform: "translate(" + x * .5 + "px," + y * .5 + "px) scale(" + (m ? .55 : .96) + ")", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: ms(260), easing: SP }); }
  document.addEventListener("click", function (e) {
    if (off() || !e.target.closest) return; var tab = e.target.closest(".ag-intop>*,.ag-settab"), b = tab || e.target.closest(BTN); if (!b || b.closest("#agwb") || ALSO && b.matches(ALSO)) return;      // those are links: the page moves its own new content
    var was = shown(), dir = 1; if (tab && tab.parentNode) { var P = [].slice.call(tab.parentNode.children), o = P.findIndex(function (x) { return x.matches(".on,.active,[aria-selected=true]"); }); dir = tab.matches(".ag-settab") || P.indexOf(tab) >= o ? 1 : -1; }
    requestAnimationFrame(function () { setTimeout(function () {
      var now = shown(), n = 0; now.forEach(function (x) { if (was.has(x) || n > 11 || x.parentNode && now.has(x.parentNode) && !was.has(x.parentNode)) return; if (x.tagName === "DIALOG") return; if (covers(x)) { n++; x.animate([{ opacity: 0 }, { opacity: 1 }], ms(150)); if (x.firstElementChild && !x.id.match(/^(ag-setup-o|agus)$/)) pop(x.firstElementChild); return; }
        if (!tab && getComputedStyle(x).position === "fixed") return; n++; var kf = tab ? [{ opacity: 0, transform: "translateX(" + dir * 30 + "px)" }, { opacity: 1, transform: "none" }] : [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }]; x.animate(kf, { duration: ms(tab ? 260 : 190), easing: EASE }); });
    }, 0); });
  }, true);
  document.addEventListener("toggle", function (e) { if (e.newState === "open" && e.target.tagName === "DIALOG" && !off()) pop(e.target); }, true);
  window.agMove = function (box, change) { var old = {}, go = !off(); if (go) [].forEach.call(box.querySelectorAll("[data-mk]"), function (x) { old[x.getAttribute("data-mk")] = x.getBoundingClientRect(); }); change(); if (!go) return; [].forEach.call(box.querySelectorAll("[data-mk]"), function (x) { var o = old[x.getAttribute("data-mk")], r = x.getBoundingClientRect(), z = (x.offsetWidth && r.width / x.offsetWidth) || 1; if (!r.height || r.top > innerHeight + 200) return; if (!o) x.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], { duration: ms(240), easing: EASE }); else if (Math.abs(o.top - r.top) + Math.abs(o.left - r.left) > 1) x.animate([{ transform: "translate(" + (o.left - r.left) / z + "px," + (o.top - r.top) / z + "px)" }, { transform: "none" }], { duration: ms(300), easing: EASE }); }); };
  function begin() { apply(); mount(); try { new MutationObserver(mount).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", begin); else begin();
})();
/* this app's top row has no name bar of the kit: it wraps by itself, so the menu's own line and the room under the row are set here */
(function () {
  var bar = document.getElementById("agname"), was = "";
  function fit() { var F = window.agFrame; if (!F) return; bar.removeAttribute("data-agw"); var n = bar.querySelector("h1").getBoundingClientRect(), m = bar.querySelector(".ag-intop").getBoundingClientRect(), r = bar.querySelector(".agr").getBoundingClientRect();
    if (m.top > n.bottom - 2 || r.top > n.bottom - 2) bar.setAttribute("data-agw", ""); F.draw(); var z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1, h = Math.max(bar.offsetHeight, Math.round(F.h / z)) + "px"; if (h !== was) F.space.style.height = was = h; }
  addEventListener("resize", fit); try { new ResizeObserver(fit).observe(bar); } catch (e) {}
})();

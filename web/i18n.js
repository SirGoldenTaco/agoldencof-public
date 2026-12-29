/* aGolden languages: every text of the app comes from one file per language (lang/<code>.json, plus the shared
     parts in lang/kit/<code>.json), so a new language is one new file. Same block in every aGolden app, in <head>.
     The English text is the key: {"Settings": "Paramètres", "{1} min ago": "il y a {1} min"}. Text on the page is
     swapped as it appears (nothing to change in the app's code); {1} {2}… stand for the parts that change (numbers,
     names). Code that makes text outside the page (pop-ups, files) uses agI18n.t("…", a, b).
     The language: what you picked in Settings → Language or the Start setup, else the same as Windows / the phone, else
     English. Nothing is downloaded: the files are inside the app. */
(function () {
  var S = document.currentScript, LANGS = String(S && S.getAttribute("data-langs") || "en").split(",").filter(Boolean);
  var NAMES = { en: "English", fr: "Français", es: "Español", de: "Deutsch", it: "Italiano", pt: "Português", "pt-BR": "Português (Brasil)", nl: "Nederlands", pl: "Polski",
    ru: "Русский", uk: "Українська", tr: "Türkçe", ja: "日本語", ko: "한국어", "zh-CN": "简体中文", "zh-TW": "繁體中文", sv: "Svenska", da: "Dansk", nb: "Norsk", fi: "Suomi",
    cs: "Čeština", hu: "Magyar", ro: "Română", el: "Ελληνικά", id: "Bahasa Indonesia", vi: "Tiếng Việt", th: "ไทย", hi: "हिन्दी", ar: "العربية", he: "עברית" };
  var KEY = "ag-lang";
  var pick = function () { var v = "auto"; try { v = localStorage.getItem(KEY) || "auto"; } catch (e) {} return v; };
  // "Same as Windows / the phone": the first of its languages this app has (fr-CA → fr, zh-Hant → zh-TW, pt-PT → pt)
  function fromSystem() {
    var want = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
    for (var i = 0; i < want.length; i++) {
      var w = String(want[i] || ""), lo = w.toLowerCase(), base = lo.split("-")[0];
      if (base === "zh") { var tw = /hant|tw|hk|mo/.test(lo) ? "zh-TW" : "zh-CN"; if (LANGS.indexOf(tw) >= 0) return tw; continue; }
      for (var k = 0; k < LANGS.length; k++) if (LANGS[k].toLowerCase() === lo) return LANGS[k];
      if (base === "pt" && LANGS.indexOf("pt-BR") >= 0 && (lo === "pt-br" || LANGS.indexOf("pt") < 0)) return "pt-BR";
      if (base === "no" || base === "nn") base = "nb";
      for (k = 0; k < LANGS.length; k++) if (LANGS[k].toLowerCase().split("-")[0] === base) return LANGS[k];
    }
    return "en";
  }
  var chosen = pick(), CODE = chosen !== "auto" && LANGS.indexOf(chosen) >= 0 ? chosen : fromSystem();
  function load(p) { try { var x = new XMLHttpRequest(); x.open("GET", p, false); x.overrideMimeType("application/json"); x.send(); if (x.status === 200 || x.status === 0 && x.responseText) return JSON.parse(x.responseText); } catch (e) {} return {}; }
  var D = {}, PAT = [];
  if (CODE !== "en") {
    var a = load("lang/kit/" + CODE + ".json"), b = load("lang/" + CODE + ".json"), k2;
    for (k2 in a) D[k2] = a[k2]; for (k2 in b) D[k2] = b[k2];
    for (k2 in D) if (/\{\d\}/.test(k2) && k2.charAt(0) !== "_") {
      // "{1} min ago" → /^(.+?) min ago$/ ; the parts keep their place in the other language ("il y a {1} min")
      var re = "^" + k2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{(\d)\\\}/g, "([\\s\\S]*?)") + "$";
      try { PAT.push([new RegExp(re), k2, (k2.match(/\{\d\}/g) || []).map(function (m) { return +m.charAt(1); })]); } catch (e) {}
    }
  }
  PAT.sort(function (a, b) { return b[1].replace(/\{\d\}/g, "").length - a[1].replace(/\{\d\}/g, "").length; });     // the most specific first
  var norm = function (s) { return String(s).replace(/\s+/g, " ").trim(); };
  function fill(tr, vals) { return tr.replace(/\{(\d)\}/g, function (m, n) { return vals[n] != null ? vals[n] : m; }); }
  function look(s) {
    var n = norm(s); if (!n || CODE === "en") return null;
    if (Object.prototype.hasOwnProperty.call(D, n)) return D[n];
    for (var i = 0; i < PAT.length; i++) {
      var m = PAT[i][0].exec(n); if (!m) continue;
      var vals = {}; PAT[i][2].forEach(function (num, j) { var v = m[j + 1]; vals[num] = Object.prototype.hasOwnProperty.call(D, v) ? D[v] : v; });
      return fill(D[PAT[i][1]], vals);
    }
    return null;
  }
  /* t("Saved {1} files", 3) — for text that isn't on the page (pop-ups, files, notifications) */
  function t(s) { var vals = {}; for (var i = 1; i < arguments.length; i++) vals[i] = arguments[i]; s = String(s); var key = norm(s);
    var tr = CODE !== "en" && Object.prototype.hasOwnProperty.call(D, key) ? D[key] : key;
    return s.match(/^\s*/)[0] + fill(tr, vals) + (key ? s.match(/\s*$/)[0] : ""); }        // spaces around it stay (it's often joined to more text)
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|KBD|SAMP|NOSCRIPT)$/;
  var ATTRS = ["placeholder", "title", "aria-label", "alt", "data-tip"];
  function skipEl(e) { for (var x = e; x && x.nodeType === 1; x = x.parentNode) { if (SKIP.test(x.tagName) || x.isContentEditable || x.hasAttribute("data-no-t") || x.getAttribute("translate") === "no") return true; } return false; }
  function doText(n) {
    if (n.__agT === n.nodeValue) return;                         // already done (this exact text)
    var v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return;
    var p = n.parentNode; if (!p || skipEl(p)) return;
    var tr = look(v); if (tr == null) { n.__agT = v; return; }
    var lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
    // the English stays on the element (data-agen), for code that looks for a button by its words
    if (p.childNodes.length === 1) { try { p.setAttribute("data-agen", norm(v)); } catch (e) {} }
    n.nodeValue = lead + tr + tail; n.__agT = n.nodeValue;
  }
  function doEl(e) {
    if (skipEl(e)) return;
    for (var i = 0; i < ATTRS.length; i++) { var a = ATTRS[i], v = e.getAttribute(a); if (v && e["__agA" + a] !== v) { var tr = look(v); if (tr != null) e.setAttribute(a, tr); e["__agA" + a] = e.getAttribute(a); } }
    if (e.tagName === "INPUT" && /^(button|submit|reset)$/i.test(e.type) && e.value && e.__agV !== e.value) { var tv = look(e.value); if (tv != null) e.value = tv; e.__agV = e.value; }
  }
  function walk(root) {
    if (CODE === "en" || !root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (skipEl(root)) return; doEl(root); }
    var w = document.createTreeWalker(root, 5 /* elements + text */, null), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else if (!SKIP.test(n.tagName)) doEl(n); }
  }
  var RTL = /^(ar|he|fa|ur)$/.test(CODE.split("-")[0]);
  document.documentElement.lang = CODE; if (RTL) document.documentElement.dir = "rtl";
  if (CODE !== "en") {
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") { if (m.target.nodeType === 1) doEl(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(["value"]) });
    if (document.readyState !== "loading") walk(document.body); else document.addEventListener("DOMContentLoaded", function () { walk(document.body); document.title = t(document.title); });
  }
  /* a whole text (a summary, a report to copy or save): line by line, and "Label: value" lines by their label */
  function text(s) {
    if (CODE === "en" || s == null) return s;
    return String(s).split("\n").map(function (line) {
      var m = line.match(/^(\s*[-•*#=]*\s*)(.*?)(\s*)$/), lead = m[1], body = m[2], tail = m[3]; if (!body) return line;
      var nb = norm(body); if (Object.prototype.hasOwnProperty.call(D, nb)) return lead + D[nb] + tail;
      var kv = body.match(/^([^:]{2,60}):(\s+)(.*)$/);
      if (kv && Object.prototype.hasOwnProperty.call(D, norm(kv[1]))) { var v = look(kv[3]); return lead + D[norm(kv[1])] + (CODE === "fr" ? " :" : ":") + kv[2] + (v != null ? v : kv[3]) + tail; }
      var tr = look(body); if (tr != null) return lead + tr + tail;
      return line;
    }).join("\n");
  }
  var EN_NAMES = { en: "English", fr: "French", es: "Spanish", de: "German", it: "Italian", pt: "Portuguese", "pt-BR": "Brazilian Portuguese", nl: "Dutch", pl: "Polish", ru: "Russian", uk: "Ukrainian",
    tr: "Turkish", ja: "Japanese", ko: "Korean", "zh-CN": "Simplified Chinese", "zh-TW": "Traditional Chinese", sv: "Swedish", da: "Danish", nb: "Norwegian", fi: "Finnish", cs: "Czech", hu: "Hungarian",
    ro: "Romanian", el: "Greek", id: "Indonesian", vi: "Vietnamese", th: "Thai", hi: "Hindi", ar: "Arabic", he: "Hebrew" };
  var listeners = [];
  window.tl = t;          // the app's own code: tl("Saved {1} files", n)
  window.agI18n = {
    code: CODE, chosen: chosen, langs: LANGS.map(function (c) { return { code: c, name: NAMES[c] || c, en: EN_NAMES[c] || c }; }),      // name: in its own language; en: in English (for searching)
    t: t, look: look, text: text, many: LANGS.length > 1, rtl: RTL, english: EN_NAMES[CODE] || CODE,
    /* for an AI: the sentence that asks it to answer in the chosen language ("" in English) */
    answerIn: function () { return CODE === "en" ? "" : " Write your whole answer in " + (EN_NAMES[CODE] || CODE) + "."; },
    /* "auto" = same as Windows / the phone. The page opens again in that language (what's on screen stays). */
    set: function (c) { try { if (c === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, c); } catch (e) {}
      listeners.forEach(function (f) { try { f(c); } catch (e) {} });
      if ((c === "auto" ? fromSystem() : c) !== CODE) {
        // the page opens again in the new language: remember the tab that was open and how far it was scrolled, so the
        // user stays where the choice was made (Settings) and isn't sent back to the first tab
        try { var on = document.querySelector("[data-tab].on,[data-tab].active,[data-tab][aria-selected=true]");
          sessionStorage.setItem("ag-lang-back", JSON.stringify({ tab: on ? on.getAttribute("data-tab") : "", y: window.scrollY || 0 })); } catch (e) {}
        location.reload();
      } else { window.agI18n.chosen = c; } },
    onSet: function (f) { listeners.push(f); },
    systemName: function () { var c = fromSystem(); return NAMES[c] || c; }
  };
  // the app's own side (pop-ups, tray menu, files it writes) is told the language too
  try { if (typeof window.trayOpt === "function") window.trayOpt({ __x: "lang", v: CODE }); } catch (e) {}
  try { if (window.AGLang && window.AGLang.set) window.AGLang.set(CODE); } catch (e) {}
})();

/* after a language change: back to the tab (and the place) where the choice was made */
(function () {
  var b = null; try { b = JSON.parse(sessionStorage.getItem("ag-lang-back") || "null"); sessionStorage.removeItem("ag-lang-back"); } catch (e) {}
  if (!b) return;
  function go() { setTimeout(function () {
    var t = b.tab && document.querySelector('[data-tab="' + String(b.tab).replace(/[^\w-]/g, "") + '"]');
    if (t && !/\b(on|active)\b/.test(t.className)) t.click();
    setTimeout(function () { window.scrollTo(0, b.y || 0); }, 350);
  }, 150); }
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
})();

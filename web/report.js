(function () {
  var REPO = "SirGoldenTaco/agoldencof-public", BUG = "bug.yml", WHERE = "where";
  var NAME = (document.querySelector("script[data-agname]") || { getAttribute: function () { return ""; } }).getAttribute("data-agname") || document.title || "";
  function tr(s) { return window.agI18n && window.agI18n.t ? window.agI18n.t.apply(null, arguments) : s.replace(/\{(\d)\}/g, function (a, n) { return this[n]; }.bind(arguments)); }
  function system() { var u = navigator.userAgent; return /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Linux/.test(u) ? "Linux" : ""; }
  /* the version, from where the app shows it (the name at the top left); without one it's left for the person to fill in */
  function version() {
    var L = document.querySelectorAll("#agname,#ver,[data-agver]"), i, m;
    for (i = 0; i < L.length; i++) if ((m = /(?:^|[^\d.])v?(\d+(?:\.\d+){1,3})(?![\d.])/.exec(L[i].textContent || ""))) return m[1];
    return "";
  }
  function open(kind) {
    var v = version(), s = system(), q = ["template=" + (kind === "idea" ? "idea.yml" : BUG)];
    if (kind !== "idea") { if (v) q.push("version=" + encodeURIComponent(v)); if (s && WHERE) q.push(WHERE + "=" + encodeURIComponent(s)); }
    var u = "https://github.com/" + REPO + "/issues/new?" + q.join("&");
    try { if (window.Neutralino && Neutralino.os && Neutralino.os.open) { Neutralino.os.open(u); return; } } catch (e) {}
    var a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove();
  }
  function fill(c) { var f = c.querySelector("small"), t = [(NAME + " " + version()).trim(), WHERE && system()].filter(Boolean).join(", "); t = tr("Filled in when you report a bug: {1}. What you post there is public, and it needs a free GitHub account.", t); if (f.textContent !== t) f.textContent = t; }
  function card() {
    var c = document.createElement("div"); c.className = "card"; c.id = "ag-report";
    c.innerHTML = '<h2>Suggest or report a bug</h2><p>Opens this app\'s page on GitHub in your browser. You write it and send it there; the app itself sends nothing.</p><div class="agr-b"><button type="button" data-agr="idea">Suggest an idea</button><button type="button" data-agr="bug">Report a bug</button></div><small></small>';
    c.addEventListener("click", function (e) { var b = e.target.closest("[data-agr]"); if (b) open(b.getAttribute("data-agr")); });
    return c;
  }
  /* where Settings is, as the other shared cards find it (kit hubbar): above Logs, Updates and Danger zone */
  function place() {
    if (window.agSetupOpen) return;
    var own = document.querySelector("[data-ag-secroot]"), at = document.getElementById("ag-logs") || document.getElementById("ag-upd") || document.getElementById("ag-danger");
    var root = own || (at && at.parentNode !== document.body ? at.parentNode : null); if (!root) return;
    if (at && at.parentNode !== root) at = null;
    var c = document.getElementById("ag-report"); if (!c) c = card(); if (c.parentNode !== root) root.insertBefore(c, at);
    fill(c);
  }
  function start() { place(); var t = 0; new MutationObserver(function () { if (t || window.agAway || document.hidden) return; t = setTimeout(function () { t = 0; var c = document.getElementById("ag-report"); if (!c || !c.isConnected) place(); else fill(c); }, 400); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

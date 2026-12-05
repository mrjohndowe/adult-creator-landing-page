/* Early boot: apply saved theme + age-gate state before the page renders
       (prevents a flash of the wrong theme / content). */
    (function () {
      var d = document.documentElement, c = window.SITE_CONFIG || {};
      d.classList.remove("no-js"); d.classList.add("js");
      try {
        var t = c.theme || {};
        var saved = t.allowToggle !== false ? localStorage.getItem("acl-theme") : null;
        d.setAttribute("data-theme", saved || t.defaultMode || "dark");
        if (t.accent) d.style.setProperty("--accent", t.accent);
        if (t.accent2) d.style.setProperty("--accent-2", t.accent2);
      } catch (e) {}
      try {
        var g = c.ageGate || {};
        if (g.enabled === false) { d.classList.add("age-ok"); return; }
        var store = g.storage === "session" ? sessionStorage : localStorage;
        var rec = JSON.parse(store.getItem("acl-age-verified") || "null");
        var maxAge = (g.rememberDays || 30) * 864e5;
        if (rec && rec.ok && (g.storage === "session" || Date.now() - rec.at < maxAge)) d.classList.add("age-ok");
      } catch (e) {}
    })();
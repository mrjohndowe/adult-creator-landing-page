/* ==========================================================================
   age-verification.js — 18+ self-declaration overlay
   --------------------------------------------------------------------------
   • Shown on the first visit (settings: config.js → ageGate).
   • ENTER stores { ok: true, at: <timestamp> } under "acl-age-verified" in
     localStorage (remembered for `rememberDays`) or sessionStorage.
   • EXIT sends the visitor to `exitUrl`.
   • "Reset age notice" in the footer clears the choice and shows it again.
   NOTE: This is a self-declaration notice only. It is NOT a legally
   compliant age-verification system and must not be described as one.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "acl-age-verified";
  var U = window.SiteUtils;
  var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.ageGate) || {};
  var root = document.documentElement;
  var gate = document.getElementById("age-gate");
  var site = document.getElementById("site");
  if (!gate || !U) return;

  var enterBtn = document.getElementById("age-enter");
  var exitBtn = document.getElementById("age-exit");
  var releaseTrap = null;
  var lastFocus = null;

  // ---- Fill text from config ----
  function setText(id, value) { var n = document.getElementById(id); if (n && value) n.textContent = value; }
  setText("age-title", cfg.title);
  setText("age-message", cfg.message);
  setText("age-enter", cfg.enterLabel);
  setText("age-exit", cfg.exitLabel);
  setText("age-disclaimer", cfg.disclaimer);
  if (cfg.minimumAge) gate.querySelector(".age-gate__badge").textContent = cfg.minimumAge + "+";
  var exitUrl = U.safeUrl(cfg.exitUrl) || "https://www.google.com/";
  exitBtn.setAttribute("href", exitUrl);

  function isVerified() { return root.classList.contains("age-ok"); }

  function open(force) {
    lastFocus = document.activeElement;
    if (force) { gate.classList.add("is-forced"); root.classList.add("gate-open"); }
    gate.hidden = false;
    U.setInert(site, true);
    releaseTrap = U.trapFocus(gate);
    setTimeout(function () { enterBtn.focus(); }, 30);
  }

  function close() {
    root.classList.add("age-ok");
    root.classList.remove("gate-open");
    gate.classList.remove("is-forced");
    gate.hidden = true;
    U.setInert(site, false);
    if (releaseTrap) releaseTrap();
    var target = lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : document.getElementById("main");
    if (target) target.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("agegate:accepted"));
  }

  function accept() {
    var store = U.storage(cfg.storage === "session" ? "session" : "local");
    try { if (store) store.setItem(KEY, JSON.stringify({ ok: true, at: Date.now() })); } catch (e) { /* private mode: still let them in for this page view */ }
    close();
  }

  function reset() {
    ["local", "session"].forEach(function (t) { var s = U.storage(t); try { if (s) s.removeItem(KEY); } catch (e) {} });
    root.classList.remove("age-ok");
    open(false);
    U.toast("Age notice reset — please confirm again.");
  }

  enterBtn.addEventListener("click", accept);
  exitBtn.addEventListener("click", function (e) { e.preventDefault(); window.location.href = exitUrl; });
  // Escape must NOT dismiss the gate (it is a required choice).
  gate.addEventListener("keydown", function (e) { if (e.key === "Escape") e.preventDefault(); });

  var resetBtn = document.getElementById("age-reset");
  if (resetBtn) {
    if (cfg.enabled === false) resetBtn.parentElement.hidden = true;
    resetBtn.addEventListener("click", reset);
  }

  if (cfg.enabled === false) { gate.hidden = true; root.classList.add("age-ok"); }
  else if (!isVerified()) open(false);
  else gate.hidden = true;

  window.AgeGate = { open: function () { open(true); }, reset: reset, isVerified: isVerified };
})();

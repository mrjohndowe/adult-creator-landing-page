/* ==========================================================================
   utils.js — small shared helpers (no need to edit)
   ========================================================================== */
(function () {
  "use strict";

  var ICONS = window.SITE_ICONS || { ui: {}, brand: {} };

  // Fallback colours for platforms that have no official icon in Simple Icons.
  var FALLBACK_BRANDS = {
    fansly: { title: "Fansly", hex: "#1d9bf0" },
    manyvids: { title: "ManyVids", hex: "#d6246e" },
    loyalfans: { title: "LoyalFans", hex: "#3a7bd5" },
    link: { title: "Link", hex: "" },
  };

  /** Create an element. attrs: {class, text, html, on:{click:fn}, ...attributes} */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (key) {
      var val = attrs[key];
      if (val === undefined || val === null || val === false) return;
      if (key === "class") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key === "html") node.innerHTML = val; // only used with trusted icon markup
      else if (key === "on") Object.keys(val).forEach(function (ev) { node.addEventListener(ev, val[ev]); });
      else if (key === "style") node.setAttribute("style", val);
      else node.setAttribute(key, val === true ? "" : val);
    });
    (children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  /** Lucide UI icon as SVG markup (stroke icon). */
  function icon(name) {
    var inner = ICONS.ui && ICONS.ui[name];
    if (!inner) inner = ICONS.ui && ICONS.ui.sparkles || "";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  /** Brand icon (filled) or a monogram fallback. Returns {html, hex, title}. */
  function brand(key, label) {
    key = String(key || "link").toLowerCase().replace(/[^a-z0-9]/g, "");
    var b = ICONS.brand && ICONS.brand[key];
    if (b) {
      return { html: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + b.path + '"/></svg>', hex: b.hex, title: b.title };
    }
    var fb = FALLBACK_BRANDS[key];
    if (key === "link" || key === "website" || key === "other") return { html: icon("globe"), hex: "", title: label || "Link" };
    var letter = String(label || (fb && fb.title) || key || "?").trim().charAt(0).toUpperCase();
    return { html: '<span class="plat-logo__mono" aria-hidden="true">' + escapeHtml(letter) + "</span>", hex: (fb && fb.hex) || "", title: (fb && fb.title) || label || key };
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  /** Only allow safe link types (blocks javascript: etc.). */
  function safeUrl(url) {
    url = String(url || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:|tel:|blob:)/i.test(url) || url.charAt(0) === "#") return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return ""; // other schemes rejected
    if (url.charAt(0) === "/" ) return url.replace(/^\/+/, ""); // force relative (GitHub project-site safe)
    return url;
  }

  function isExternal(url) { return /^https?:\/\//i.test(url); }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  /** Attributes for external links: new tab + no referrer/opener + label. */
  function linkAttrs(url, label) {
    var href = safeUrl(url);
    var attrs = { href: href || "#" };
    if (isExternal(href)) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer nofollow";
      if (label) attrs["aria-label"] = label + " (opens " + (hostOf(href) || "external site") + " in a new tab)";
    }
    return attrs;
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-visible"); }, 2600);
  }

  /** Keep keyboard focus inside a container (for dialogs). Returns a remover. */
  function trapFocus(container) {
    function handler(e) {
      if (e.key !== "Tab") return;
      var f = Array.prototype.filter.call(
        container.querySelectorAll('a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'),
        function (n) { return n.offsetParent !== null || n === document.activeElement; }
      );
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener("keydown", handler);
    return function () { container.removeEventListener("keydown", handler); };
  }

  function setInert(node, on) {
    if (!node) return;
    if (on) { node.setAttribute("inert", ""); node.setAttribute("aria-hidden", "true"); }
    else { node.removeAttribute("inert"); node.removeAttribute("aria-hidden"); }
  }

  function storage(type) {
    try { return type === "session" ? window.sessionStorage : window.localStorage; } catch (e) { return null; }
  }

  window.SiteUtils = {
    el: el, icon: icon, brand: brand, escapeHtml: escapeHtml, safeUrl: safeUrl,
    isExternal: isExternal, hostOf: hostOf, linkAttrs: linkAttrs, toast: toast,
    trapFocus: trapFocus, setInert: setInert, storage: storage,
  };
})();

/* ==========================================================================
   main.js — renders the page from config.js and wires up interactions
   (navigation, theme switching, scroll effects, legal dialogs, metadata).
   You normally don't need to edit this file — edit assets/js/config.js.
   ========================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  var U = window.SiteUtils;
  if (!C || !U) {
    console.error("[site] config.js or utils.js failed to load. Check the file paths and for typos (missing commas/quotes) in assets/js/config.js.");
    return;
  }
  var el = U.el, $ = function (id) { return document.getElementById(id); };
  var creator = C.creator || {};

  function text(id, value) { var n = $(id); if (!n) return; if (value) { n.textContent = value; n.hidden = false; } else n.hidden = true; }
  function enabled(list) { return (list || []).filter(function (x) { return x && x.enabled !== false && U.safeUrl(x.url); }); }

  /* ------------------------------------------------------------------ */
  /* HERO                                                                */
  /* ------------------------------------------------------------------ */
  function renderHero() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-bind="brand"]'), function (n) { n.textContent = creator.displayName || ""; });
    text("hero-badge", creator.badge);
    text("hero-name", creator.displayName);
    text("hero-handle", creator.handle);
    text("hero-tagline", creator.tagline);
    text("hero-bio", creator.shortBio);

    var avatar = $("hero-avatar");
    if (creator.avatar) { avatar.src = U.safeUrl(creator.avatar); }
    avatar.alt = creator.avatarAlt || ("Portrait of " + (creator.displayName || "the creator"));

    var status = $("hero-status");
    if (creator.status) status.lastElementChild.textContent = creator.status; else status.hidden = true;

    // Background (video > image > gradient)
    var bg = $("hero-bg");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (creator.heroVideo && !reduce) {
      var v = el("video", { autoplay: true, loop: true, playsinline: true, preload: "metadata", poster: U.safeUrl(creator.heroBackground) || null, "aria-hidden": "true" });
      v.muted = true;
      v.appendChild(el("source", { src: U.safeUrl(creator.heroVideo), type: "video/mp4" }));
      bg.appendChild(v);
    } else if (creator.heroBackground) {
      bg.appendChild(el("img", { src: U.safeUrl(creator.heroBackground), alt: "", decoding: "async", fetchpriority: "high" }));
    }

    // CTA buttons: featured platform + gallery
    var cta = $("hero-cta");
    cta.textContent = "";
    var plats = enabled(C.platforms && C.platforms.items);
    var featured = plats.filter(function (p) { return p.featured; })[0] || plats[0];
    if (featured) {
      cta.appendChild(el("a", Object.assign({ class: "btn btn--primary" }, U.linkAttrs(featured.url, featured.buttonLabel || featured.name)), [
        featured.buttonLabel || ("Visit " + featured.name), el("span", { html: U.icon("arrow-up-right") }),
      ]));
    }
    cta.appendChild(el("a", { class: "btn btn--ghost", href: "#platforms" }, ["All official platforms"]));

    // Stats
    var stats = $("hero-stats");
    stats.textContent = "";
    (creator.highlights || []).slice(0, 3).forEach(function (h) {
      stats.appendChild(el("div", {}, [el("dt", { text: h.label }), el("dd", { text: h.value })]));
    });
    if (stats.children.length) stats.style.gridTemplateColumns = "repeat(" + stats.children.length + ", 1fr)";

    var ageMin = (C.ageGate && C.ageGate.minimumAge) || 18;
    var disc = $("hero-disclaimer");
    disc.textContent = "";
    disc.appendChild(el("span", { class: "chip chip--outline", text: ageMin + "+" }));
    disc.appendChild(document.createTextNode(" Adults only. This site links to adult content platforms."));
  }

  /* ------------------------------------------------------------------ */
  /* SOCIAL ICON ROWS (hero + footer)                                    */
  /* ------------------------------------------------------------------ */
  function renderSocialRows() {
    var socials = enabled(C.socials && C.socials.items);
    ["hero-socials", "footer-socials"].forEach(function (id) {
      var box = $(id); if (!box) return;
      box.textContent = "";
      socials.forEach(function (s) {
        var b = U.brand(s.network, s.label);
        box.appendChild(el("li", {}, [el("a", Object.assign({ title: s.label, html: b.html }, U.linkAttrs(s.url, s.label + (s.handle ? " " + s.handle : ""))))]));
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* ABOUT                                                               */
  /* ------------------------------------------------------------------ */
  function renderAbout() {
    var a = C.about || {};
    text("about-eyebrow", a.eyebrow);
    text("about-heading", a.heading);
    var p = $("about-portrait");
    if (creator.portrait) p.src = U.safeUrl(creator.portrait);
    p.alt = creator.portraitAlt || creator.avatarAlt || ("Photo of " + creator.displayName);

    var loc = $("about-location");
    loc.textContent = "";
    if (creator.location) { loc.innerHTML = U.icon("map-pin"); loc.appendChild(document.createTextNode(creator.location)); }

    var body = $("about-text");
    body.textContent = "";
    (a.paragraphs || []).forEach(function (t) { body.appendChild(el("p", { text: t })); });

    var q = $("about-quote");
    q.textContent = a.quote ? "“" + a.quote + "”" : "";

    function tags(id, list) {
      var ul = $(id); ul.textContent = "";
      (list || []).forEach(function (t) { ul.appendChild(el("li", { text: t })); });
      ul.hidden = !ul.children.length;
      if (ul.previousElementSibling) ul.previousElementSibling.hidden = !ul.children.length;
    }
    tags("about-personality", a.personality);
    tags("about-interests", a.interests);
  }

  /* ------------------------------------------------------------------ */
  /* CATEGORIES                                                          */
  /* ------------------------------------------------------------------ */
  function renderCategories() {
    var c = C.categories || {};
    text("categories-eyebrow", c.eyebrow); text("categories-heading", c.heading); text("categories-intro", c.intro);
    var grid = $("categories-grid"); grid.textContent = "";
    (c.items || []).forEach(function (it, i) {
      grid.appendChild(el("li", { class: "reveal", style: "transition-delay:" + (i % 4) * 70 + "ms" }, [
        el("article", { class: "cat-card" }, [
          el("div", { class: "cat-card__top" }, [
            el("span", { class: "cat-card__icon", html: U.icon(it.icon) }),
            it.tag ? el("span", { class: "chip chip--outline", text: it.tag }) : null,
          ]),
          el("h3", { text: it.title }),
          it.description ? el("p", { text: it.description }) : null,
        ]),
      ]));
    });
    if (!grid.children.length) $("categories").hidden = true;
  }

  /* ------------------------------------------------------------------ */
  /* GALLERY TEXT (grid itself is built by gallery.js)                   */
  /* ------------------------------------------------------------------ */
  function renderGalleryText() {
    var g = C.gallery || {};
    text("gallery-eyebrow", g.eyebrow); text("gallery-heading", g.heading); text("gallery-intro", g.intro);
    var n = $("gallery-notice");
    n.textContent = "";
    if (g.notice) { n.innerHTML = U.icon("shield-check"); n.appendChild(el("span", { text: g.notice })); }
  }

  /* ------------------------------------------------------------------ */
  /* PLATFORMS                                                           */
  /* ------------------------------------------------------------------ */
  function renderPlatforms() {
    var p = C.platforms || {};
    text("platforms-eyebrow", p.eyebrow); text("platforms-heading", p.heading); text("platforms-intro", p.intro);
    var grid = $("platforms-grid"); grid.textContent = "";
    enabled(p.items).forEach(function (it, i) {
      var b = U.brand(it.icon || it.name, it.name);
      var host = U.hostOf(it.url);
      var label = it.buttonLabel || ("Visit " + it.name);
      grid.appendChild(el("li", { class: "reveal", style: "transition-delay:" + (i % 3) * 80 + "ms" }, [
        el("article", { class: "plat-card" + (it.featured ? " plat-card--featured" : "") }, [
          it.featured ? el("span", { class: "chip chip--solid plat-card__ribbon", text: "Most popular" }) : null,
          el("div", { class: "plat-card__head" }, [
            el("span", { class: "plat-logo", html: b.html, style: b.hex ? "--brand:" + b.hex : null }),
            el("div", {}, [el("h3", { text: it.name }), host ? el("span", { class: "plat-card__host", text: host }) : null]),
          ]),
          it.description ? el("p", { class: "plat-card__desc", text: it.description }) : null,
          it.price ? el("div", { class: "plat-card__price" }, [el("strong", { text: it.price }), it.period ? el("span", { text: it.period }) : null]) : null,
          it.priceNote ? el("p", { class: "plat-card__note", text: it.priceNote }) : null,
          (it.perks && it.perks.length) ? el("ul", { class: "plat-card__perks" }, it.perks.map(function (k) { return el("li", { html: U.icon("check") }, [k]); })) : el("div", { style: "height:1.4rem" }),
          el("a", Object.assign({ class: "btn " + (it.featured ? "btn--primary" : "btn--ghost") }, U.linkAttrs(it.url, label)), [label, el("span", { html: U.icon("arrow-up-right") })]),
          U.isExternal(it.url) ? el("p", { class: "ext-note", html: U.icon("external-link") }, ["External site · " + (host || "opens in new tab")]) : null,
        ]),
      ]));
    });
    if (!grid.children.length) $("platforms").hidden = true;
  }

  /* ------------------------------------------------------------------ */
  /* SOCIAL SECTION                                                      */
  /* ------------------------------------------------------------------ */
  function renderSocialSection() {
    var s = C.socials || {};
    text("social-eyebrow", s.eyebrow); text("social-heading", s.heading); text("social-intro", s.intro);
    var grid = $("social-grid"); grid.textContent = "";
    enabled(s.items).forEach(function (it, i) {
      var b = U.brand(it.network, it.label);
      grid.appendChild(el("li", { class: "reveal", style: "transition-delay:" + (i % 4) * 60 + "ms" }, [
        el("a", Object.assign({ class: "soc-card" }, U.linkAttrs(it.url, it.label + (it.handle ? " " + it.handle : ""))), [
          el("span", { class: "soc-card__icon", html: b.html, style: b.hex && b.hex !== "#000000" ? "--brand:" + b.hex : null }),
          el("span", { class: "soc-card__text" }, [
            el("span", { class: "soc-card__name", text: it.label || b.title }),
            el("span", { class: "soc-card__handle", text: it.handle || U.hostOf(it.url) }),
          ]),
          el("span", { class: "soc-card__arrow", html: U.icon("arrow-up-right") }),
        ]),
      ]));
    });
    if (!grid.children.length) $("social").hidden = true;
  }

  /* ------------------------------------------------------------------ */
  /* CONTACT                                                             */
  /* ------------------------------------------------------------------ */
  function copy(textValue) {
    function done() { U.toast("Copied: " + textValue); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textValue).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = el("textarea", { style: "position:fixed;opacity:0" }); ta.value = textValue;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { U.toast(textValue); }
      ta.remove();
    }
  }

  function contactCard(iconName, title, desc, email, extra) {
    if (!email) return null;
    var subject = encodeURIComponent(title + " — " + (creator.displayName || ""));
    return el("article", { class: "contact-card reveal" }, [
      el("span", { class: "contact-card__icon", html: U.icon(iconName) }),
      el("h3", { text: title }),
      desc ? el("p", { text: desc }) : null,
      extra || null,
      el("a", { class: "contact-card__email", href: "mailto:" + email + "?subject=" + subject, text: email }),
      el("div", { class: "contact-card__actions" }, [
        el("a", { class: "btn btn--primary", href: "mailto:" + email + "?subject=" + subject, "aria-label": "Send email to " + email }, [el("span", { html: U.icon("mail") }), "Email"]),
        el("button", { type: "button", class: "btn btn--ghost", "aria-label": "Copy email address " + email, on: { click: function () { copy(email); } } }, [el("span", { html: U.icon("copy") }), "Copy"]),
      ]),
    ]);
  }

  function renderContact() {
    var c = C.contact || {};
    text("contact-eyebrow", c.eyebrow); text("contact-heading", c.heading); text("contact-intro", c.intro);
    var grid = $("contact-grid"); grid.textContent = "";
    var m = c.management || {};
    [
      contactCard("briefcase", "Business inquiries", "Brand partnerships, sponsorships and press.", c.email),
      contactCard("users", "Collaborations", c.collabNote, c.collabEmail),
      contactCard("badge-check", "Management", [m.name, m.company].filter(Boolean).join(" · "), m.email),
    ].forEach(function (n) { if (n) grid.appendChild(n); });

    var note = $("contact-note"); note.textContent = c.responseTime || "";
    var formUrl = U.safeUrl(c.formUrl);
    if (formUrl) {
      var wrap = el("p", { class: "reveal", style: "text-align:center;margin-top:1.4rem" }, [
        el("a", Object.assign({ class: "btn btn--ghost" }, U.linkAttrs(formUrl, c.formLabel || "Contact form")), [c.formLabel || "Open contact form", el("span", { html: U.icon("external-link") })]),
      ]);
      grid.parentNode.insertBefore(wrap, note);
    }
  }

  /* ------------------------------------------------------------------ */
  /* FOOTER & LEGAL                                                      */
  /* ------------------------------------------------------------------ */
  function renderFooter() {
    var f = C.footer || {};
    text("footer-tagline", f.tagline);
    text("footer-disclaimer", f.disclaimer);
    text("footer-age", f.ageNotice);
    var year = !f.copyrightYear || f.copyrightYear === "auto" ? String(new Date().getFullYear()) : f.copyrightYear;
    $("footer-copy").textContent = "© " + year + " " + (f.copyrightName || creator.displayName || "") + ". All rights reserved.";
  }

  var modal = $("legal-modal"), modalTrap = null, modalReturn = null;
  function openLegal(type) {
    var doc = C.legal && C.legal[type];
    if (!doc) return;
    modalReturn = document.activeElement;
    $("legal-title").textContent = doc.title || "";
    $("legal-updated").textContent = doc.updated || "";
    var body = $("legal-body"); body.textContent = "";
    (doc.sections || []).forEach(function (s) { body.appendChild(el("section", {}, [el("h3", { text: s.heading }), el("p", { text: s.text })])); });
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    U.setInert($("site"), true);
    modalTrap = U.trapFocus(modal);
    modal.querySelector(".modal__close").focus();
  }
  function closeLegal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    U.setInert($("site"), false);
    if (modalTrap) modalTrap();
    if (location.hash === "#privacy" || location.hash === "#terms") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ } }
    if (modalReturn && document.contains(modalReturn)) modalReturn.focus();
  }
  function initLegal() {
    modal.querySelector(".modal__close").innerHTML = U.icon("x");
    Array.prototype.forEach.call(document.querySelectorAll("[data-legal]"), function (b) {
      b.addEventListener("click", function () { openLegal(b.getAttribute("data-legal")); });
    });
    Array.prototype.forEach.call(modal.querySelectorAll("[data-close]"), function (b) { b.addEventListener("click", closeLegal); });
    modal.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLegal(); });
    // Deep links: yoursite/#privacy or #terms
    function fromHash() {
      var h = location.hash.replace("#", "");
      if ((h === "privacy" || h === "terms") && document.documentElement.classList.contains("age-ok")) openLegal(h);
    }
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("agegate:accepted", fromHash);
    fromHash();
  }

  /* ------------------------------------------------------------------ */
  /* THEME                                                               */
  /* ------------------------------------------------------------------ */
  function initTheme() {
    var t = C.theme || {};
    var btn = $("theme-toggle");
    var root = document.documentElement;
    if (t.allowToggle === false) { btn.hidden = true; return; }
    function paint() {
      var dark = root.getAttribute("data-theme") !== "light";
      btn.querySelector(".theme-toggle__icon").innerHTML = U.icon(dark ? "sun" : "moon");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", dark ? "#0c0809" : "#fbf6f3");
    }
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("acl-theme", next); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ------------------------------------------------------------------ */
  /* NAVIGATION, HEADER, REVEAL                                          */
  /* ------------------------------------------------------------------ */
  function initNav() {
    var header = $("header"), toggle = $("nav-toggle"), menu = $("nav-menu");
    var desktop = window.matchMedia("(min-width: 900px)");
    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
      document.body.classList.toggle("menu-open", open);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });
    (desktop.addEventListener ? desktop.addEventListener.bind(desktop, "change") : desktop.addListener.bind(desktop))(function () { setOpen(false); });

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Highlight current section in the nav
    if ("IntersectionObserver" in window) {
      var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) {
            var on = a.getAttribute("href") === "#" + en.target.id;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
    }
  }

  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { Array.prototype.forEach.call(nodes, function (n) { n.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  /* ------------------------------------------------------------------ */
  /* METADATA (title, description, canonical, Open Graph, JSON-LD)       */
  /* ------------------------------------------------------------------ */
  function setMeta(selector, attr, value) { var m = document.querySelector(selector); if (m && value) m.setAttribute(attr, value); }
  function initMeta() {
    var s = C.site || {};
    if (s.language) document.documentElement.lang = s.language;
    if (s.title) document.title = s.title;
    setMeta('meta[name="description"]', "content", s.description);
    setMeta('meta[property="og:title"]', "content", s.title);
    setMeta('meta[name="twitter:title"]', "content", s.title);
    setMeta('meta[property="og:description"]', "content", s.description);
    setMeta('meta[name="twitter:description"]', "content", s.description);
    setMeta('meta[property="og:site_name"]', "content", creator.displayName);

    var base = s.url && /^https?:\/\//.test(s.url) ? s.url : "";
    function abs(p) { try { return new URL(p, base || location.href).href; } catch (e) { return p; } }
    if (base) {
      setMeta('link[rel="canonical"]', "href", base);
      setMeta('meta[property="og:url"]', "content", base);
      if (s.shareImage) { setMeta('meta[property="og:image"]', "content", abs(s.shareImage)); setMeta('meta[name="twitter:image"]', "content", abs(s.shareImage)); }
    }

    var sameAs = enabled(C.socials && C.socials.items).concat(enabled(C.platforms && C.platforms.items)).map(function (x) { return x.url; }).filter(U.isExternal);
    var ld = {
      "@context": "https://schema.org", "@type": "ProfilePage", name: s.title, url: base || undefined,
      mainEntity: { "@type": "Person", name: creator.displayName, alternateName: creator.handle || undefined, description: creator.shortBio, image: creator.avatar ? abs(creator.avatar) : undefined, sameAs: sameAs },
    };
    var tag = $("structured-data");
    if (tag) tag.textContent = JSON.stringify(ld);
  }

  /* ------------------------------------------------------------------ */
  /* BOOT                                                                */
  /* ------------------------------------------------------------------ */
  function safe(fn, name) { try { fn(); } catch (e) { console.error("[site] Failed to render " + name + ":", e); } }
  safe(initMeta, "metadata");
  safe(renderHero, "hero");
  safe(renderSocialRows, "social icons");
  safe(renderAbout, "about");
  safe(renderCategories, "categories");
  safe(renderGalleryText, "gallery text");
  safe(renderPlatforms, "platforms");
  safe(renderSocialSection, "social section");
  safe(renderContact, "contact");
  safe(renderFooter, "footer");
  safe(initLegal, "legal dialogs");
  safe(initTheme, "theme toggle");
  safe(initNav, "navigation");
  safe(initReveal, "scroll animations");
})();

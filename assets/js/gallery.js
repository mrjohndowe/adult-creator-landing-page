/* ==========================================================================
   gallery.js — preview grid, category filters & lightbox
   Items come from config.js → gallery.items. Supports images and videos.
   Keyboard: Enter/Space opens, ←/→ navigates, Esc closes. Swipe on touch.
   ========================================================================== */
(function () {
  "use strict";

  var U = window.SiteUtils;
  var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.gallery) || {};
  if (!U) return;

  var grid = document.getElementById("gallery-grid");
  var filtersBox = document.getElementById("gallery-filters");
  var lb = document.getElementById("lightbox");
  if (!grid || !lb) return;

  var items = (cfg.items || []).filter(function (it) { return it && it.src && U.safeUrl(it.src); });
  var current = []; // currently visible (filtered) items
  var activeFilter = "all";
  var index = 0;
  var lastTrigger = null;
  var releaseTrap = null;
  var badgeText = cfg.previewBadge || "Free preview";

  // ---------------- Filters ----------------
  function buildFilters() {
    if (!filtersBox) return;
    filtersBox.textContent = "";
    var cats = [];
    items.forEach(function (it) { if (it.category && cats.indexOf(it.category) === -1) cats.push(it.category); });
    if (cfg.showFilters === false || cats.length < 2) { filtersBox.hidden = true; return; }
    var all = [{ key: "all", label: cfg.allFilterLabel || "All", count: items.length }].concat(
      cats.map(function (c) { return { key: c, label: c, count: items.filter(function (i) { return i.category === c; }).length }; })
    );
    all.forEach(function (f) {
      filtersBox.appendChild(U.el("button", {
        type: "button", class: "filter-btn", "aria-pressed": String(f.key === activeFilter), "data-filter": f.key,
        on: { click: function () { setFilter(f.key); } },
      }, [f.label, U.el("span", { class: "count", text: String(f.count), "aria-hidden": "true" })]));
    });
  }

  function setFilter(key) {
    activeFilter = key;
    Array.prototype.forEach.call(filtersBox.querySelectorAll(".filter-btn"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key));
    });
    render();
  }

  // ---------------- Grid ----------------
  function render() {
    current = activeFilter === "all" ? items.slice() : items.filter(function (i) { return i.category === activeFilter; });
    grid.textContent = "";

    if (!current.length) {
      grid.appendChild(U.el("li", { class: "gallery-empty", text: "No preview items yet. Add some in assets/js/config.js → gallery.items." }));
    }

    current.forEach(function (it, i) {
      var w = Number(it.width) || 0, h = Number(it.height) || 0;
      var wide = w && h && w / h > 1.2;
      var isVideo = it.type === "video";
      var thumb = U.safeUrl(isVideo ? (it.poster || it.thumb) : (it.thumb || it.src));
      var label = (isVideo ? "Play video preview: " : "Open image preview: ") + (it.caption || it.alt || "gallery item");

      var media = thumb
        ? U.el("img", { src: thumb, alt: it.alt || it.caption || "", loading: "lazy", decoding: "async", width: w || null, height: h || null })
        : U.el("div", { class: "g-item__ph", "aria-hidden": "true" });
      if (thumb) media.addEventListener("error", function () { media.style.opacity = "0"; console.warn("[gallery] Image not found:", thumb); }, { once: true });

      var btn = U.el("button", { type: "button", class: "g-item__btn", "aria-label": label, on: { click: function () { open(i, btn); } } }, [
        media,
        U.el("span", { class: "chip g-item__badge", text: badgeText }),
        isVideo ? U.el("span", { class: "g-item__play", html: U.icon("play"), "aria-hidden": "true" }) : U.el("span", { class: "g-item__zoom", html: U.icon("arrow-up-right"), "aria-hidden": "true" }),
        U.el("span", { class: "g-item__meta", "aria-hidden": "true" }, [
          it.category ? U.el("span", { class: "g-item__cat", text: it.category }) : null,
          it.caption ? U.el("span", { class: "g-item__cap", text: it.caption }) : null,
        ]),
      ]);
      var li = U.el("li", { class: "g-item" + (wide ? " g-item--wide" : ""), style: (wide ? "aspect-ratio:" + w + "/" + h + ";" : "") + "animation-delay:" + Math.min(i * 60, 420) + "ms" }, [btn]);
      grid.appendChild(li);
    });

    var mc = cfg.membersCard;
    if (mc && mc.enabled !== false) {
      grid.appendChild(U.el("li", { class: "g-item g-members" }, [
        U.el("span", { class: "g-members__icon", html: U.icon("lock"), "aria-hidden": "true" }),
        U.el("h3", { text: mc.title || "Members-only content" }),
        mc.text ? U.el("p", { text: mc.text }) : null,
        U.el("a", Object.assign({ class: "btn btn--primary" }, U.linkAttrs(mc.buttonLink || "#platforms", mc.buttonLabel)), [mc.buttonLabel || "See platforms"]),
      ]));
    }
  }

  // ---------------- Lightbox ----------------
  var mediaBox = document.getElementById("lightbox-media");
  var capEl = document.getElementById("lightbox-caption");
  var countEl = document.getElementById("lightbox-count");
  var prevBtn = document.getElementById("lightbox-prev");
  var nextBtn = document.getElementById("lightbox-next");
  document.getElementById("lightbox-badge").textContent = badgeText;
  lb.querySelector(".lightbox__close").innerHTML = U.icon("x");
  prevBtn.innerHTML = U.icon("chevron-left");
  nextBtn.innerHTML = U.icon("chevron-right");

  function show(i) {
    if (!current.length) return;
    index = (i + current.length) % current.length;
    var it = current[index];
    var old = mediaBox.querySelector("video");
    if (old) old.pause();
    mediaBox.textContent = "";
    var node;
    if (it.type === "video") {
      node = U.el("video", { src: U.safeUrl(it.src), poster: U.safeUrl(it.poster || it.thumb) || null, controls: true, playsinline: true, preload: "metadata", "aria-label": it.alt || it.caption || "Video preview" });
      node.muted = true;
      node.addEventListener("error", function () { console.warn("[gallery] Video not found:", it.src); }, { once: true });
    } else {
      node = U.el("img", { src: U.safeUrl(it.src), alt: it.alt || it.caption || "", decoding: "async" });
    }
    mediaBox.appendChild(node);
    capEl.textContent = it.caption || "";
    countEl.textContent = current.length > 1 ? (index + 1) + " / " + current.length : "";
    var multi = current.length > 1;
    prevBtn.hidden = nextBtn.hidden = !multi;
    lb.setAttribute("aria-label", (it.type === "video" ? "Video" : "Image") + " preview: " + (it.caption || it.alt || ""));
    // Preload neighbours for snappy navigation
    [index + 1, index - 1].forEach(function (n) {
      var nb = current[(n + current.length) % current.length];
      if (nb && nb.type !== "video") { var im = new Image(); im.src = U.safeUrl(nb.src); }
    });
  }

  function open(i, trigger) {
    lastTrigger = trigger || document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    U.setInert(document.getElementById("site"), true);
    show(i);
    releaseTrap = U.trapFocus(lb);
    lb.querySelector(".lightbox__close").focus();
  }

  function close() {
    var v = mediaBox.querySelector("video");
    if (v) v.pause();
    lb.hidden = true;
    mediaBox.textContent = "";
    document.body.style.overflow = "";
    U.setInert(document.getElementById("site"), false);
    if (releaseTrap) releaseTrap();
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  }

  Array.prototype.forEach.call(lb.querySelectorAll("[data-close]"), function (n) { n.addEventListener("click", close); });
  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "ArrowRight") show(index + 1);
  });

  // Touch swipe
  var sx = 0, sy = 0;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  buildFilters();
  render();

  window.Gallery = { open: open, close: close, setFilter: setFilter, items: items };
})();

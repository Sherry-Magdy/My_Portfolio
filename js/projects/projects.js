/* n8n project pages — theme, language, tabs, diagram zoom */
(function () {
  "use strict";

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function applyTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#070b18" : "#fdfaff");
    store.set("sm-theme", t);
    var btn = document.getElementById("theme-btn");
    if (btn) btn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
    setTimeout(initialScales, 60);
  }

  function applyLang(lang) {
    var l = lang === "ar" ? "ar" : "en";
    root.lang = l;
    root.dir = l === "ar" ? "rtl" : "ltr";
    store.set("sm-lang", l);
    var txt = document.getElementById("lang-txt");
    if (txt) txt.textContent = l === "ar" ? "EN" : "عربي";
    document.dispatchEvent(new CustomEvent("pp:lang", { detail: l }));
  }

  var params = new URLSearchParams(location.search);
  var qLang = params.get("lang"), qTheme = params.get("theme");
  var savedLang = store.get("sm-lang"), savedTheme = store.get("sm-theme");
  applyTheme(qTheme === "dark" || qTheme === "light" ? qTheme : (savedTheme === "dark" ? "dark" : "light"));
  applyLang(qLang === "ar" || qLang === "en" ? qLang : (savedLang === "ar" ? "ar" : "en"));

  var themeBtn = document.getElementById("theme-btn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  var langBtn = document.getElementById("lang-btn");
  if (langBtn) langBtn.addEventListener("click", function () {
    applyLang(root.lang === "ar" ? "en" : "ar");
  });

  /* ---------- workflow tabs ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var tabs = group.querySelectorAll(".pp-tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
        group.querySelectorAll(".pp-panel").forEach(function (panel) {
          panel.hidden = panel.id !== tab.getAttribute("aria-controls");
        });
        fitAll();
      });
    });
  });

  /* ---------- diagram zoom ---------- */

  function setScale(shell, scale) {
    var svg = shell.querySelector("svg");
    if (!svg) return;
    var nat = parseFloat(svg.dataset.w) || svg.viewBox.baseVal.width || 1200;
    var next = Math.min(1.4, Math.max(0.28, scale));
    svg.style.width = Math.round(nat * next) + "px";
    svg.style.height = "auto";
    shell.dataset.scale = next;
    var natH = parseFloat(svg.dataset.h) || 400;
    var scroll = shell.querySelector(".dg-scroll");
    if (scroll) {
      var cap = window.innerWidth < 700 ? window.innerHeight * 0.56 : Math.min(window.innerHeight * 0.62, 460);
      scroll.style.maxHeight = Math.round(Math.min(natH * next + 34, cap)) + "px";
    }
  }

  function fit(shell) {
    var scroll = shell.querySelector(".dg-scroll");
    var svg = shell.querySelector("svg");
    if (!scroll || !svg) return;
    var nat = parseFloat(svg.dataset.w) || 1200;
    var avail = scroll.clientWidth - 36;
    var scale = avail / nat;
    if (scale > 1) scale = 1;
    if (window.innerWidth < 700 && scale < 0.6) scale = 0.6;
    setScale(shell, scale);
    scroll.scrollLeft = 0;
  }

  function fitAll() {
    document.querySelectorAll(".dg").forEach(function (shell) {
      if (shell.closest(".pp-panel[hidden]")) return;
      fit(shell);
    });
  }

  document.querySelectorAll(".dg").forEach(function (shell) {
    shell.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-zoom]");
      if (!btn) return;
      var cur = parseFloat(shell.dataset.scale) || 1;
      var act = btn.getAttribute("data-zoom");
      if (act === "in") setScale(shell, cur + 0.15);
      else if (act === "out") setScale(shell, cur - 0.15);
      else if (act === "fit") fit(shell);
      else setScale(shell, 1);
    });
  });

  function initialScales() {
    var s = window.innerWidth < 700 ? 0.62 : 1;
    document.querySelectorAll(".dg").forEach(function (shell) {
      if (shell.closest(".pp-panel[hidden]")) return;
      setScale(shell, s);
    });
  }

  initialScales();
  function reflow() {
    document.querySelectorAll(".dg").forEach(function (shell) {
      var cur = parseFloat(shell.dataset.scale) || 1;
      setScale(shell, cur);
    });
  }
  window.addEventListener("resize", function () { clearTimeout(window.__dgT); window.__dgT = setTimeout(reflow, 180); });

  /* drag to pan */
  document.querySelectorAll(".dg-scroll").forEach(function (sc) {
    var down = false, sx = 0, sl = 0;
    sc.addEventListener("pointerdown", function (e) {
      if (e.target.closest("a")) return;
      down = true; sx = e.clientX; sl = sc.scrollLeft; sc.classList.add("is-drag");
    });
    window.addEventListener("pointerup", function () { down = false; sc.classList.remove("is-drag"); });
    sc.addEventListener("pointermove", function (e) {
      if (!down) return;
      sc.scrollLeft = sl - (e.clientX - sx);
    });
  });

  /* ---------- live demo links: probe, badge, offline preview ---------- */
  var DEMO = window.PP_DEMO || {};

  document.querySelectorAll("[data-demo]").forEach(function (field) {
    var parts = field.getAttribute("data-demo").split(":");
    var url = (DEMO[parts[0]] || {})[parts[1]] || "";
    var open = field.querySelector("[data-open]");
    var retry = field.querySelector("[data-retry]");
    if (!url) { field.setAttribute("data-state", "todo"); return; }
    if (open) open.setAttribute("href", url);

    function settle(ok) {
      field.setAttribute("data-state", ok ? "live" : "offline");
      if (open) open.hidden = !ok;
      if (retry) retry.hidden = !!ok;
    }

    function probe() {
      field.setAttribute("data-state", "checking");
      if (open) open.hidden = true;
      if (retry) retry.hidden = true;
      var done = false, ctrl = null;
      try { ctrl = new AbortController(); } catch (e) { ctrl = null; }
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        try { if (ctrl) ctrl.abort(); } catch (e) {}
        settle(false);
      }, 5000);
      try {
        fetch(url, {
          mode: "no-cors", cache: "no-store", credentials: "omit",
          signal: ctrl ? ctrl.signal : undefined
        }).then(function () {
          if (done) return; done = true; clearTimeout(timer); settle(true);
        }).catch(function () {
          if (done) return; done = true; clearTimeout(timer); settle(false);
        });
      } catch (e) {
        done = true; clearTimeout(timer); settle(false);
      }
    }

    if (retry) retry.addEventListener("click", probe);
    probe();
  });

  /* ---------- project story, screenshots, other projects ---------- */
  var GAL = window.PP_GALLERY || {};
  var STR = {
    story:    { en: "The story", ar: "الحكاية" },
    problem:  { en: "The problem", ar: "المشكلة" },
    built:    { en: "What I built", ar: "اللي بنيته" },
    tools:    { en: "Tools", ar: "الأدوات" },
    shots:    { en: "Screenshots", ar: "صور من الشغل" },
    wf:       { en: "The workflow in n8n", ar: "الوورك فلو في n8n" },
    out:      { en: "What it produces", ar: "الناتج" },
    other:    { en: "Other projects", ar: "مشاريع تانية" },
    otherSub: { en: "Smaller builds and experiments", ar: "شغل أصغر وتجارب" },
    shotsHint:{ en: "Tap a shot to open it full size", ar: "دوسي على أي صورة تفتحها بالحجم الكامل" },
    open:     { en: "Open image", ar: "افتح الصورة" },
    close:    { en: "Close", ar: "إغلاق" },
    prev:     { en: "Previous image", ar: "الصورة السابقة" },
    next:     { en: "Next image", ar: "الصورة التالية" }
  };

  function gEsc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function bi(o) {
    if (!o) return "";
    var en = o.en || "", ar = o.ar || o.en || "";
    return '<span class="t-en">' + gEsc(en) + '</span><span class="t-ar">' + gEsc(ar) + '</span>';
  }
  function has(o) { return !!(o && (o.en || o.ar)); }

  function renderStory() {
    var host = document.getElementById("pp-story");
    if (!host) return;
    var g = GAL[host.getAttribute("data-project")] || {};
    var cards = [];
    [["problem", g.problem], ["built", g.built]].forEach(function (pair) {
      if (!has(pair[1])) return;
      cards.push('<article class="pp-story-card"><h3>' + bi(STR[pair[0]]) + '</h3><p>' + bi(pair[1]) + '</p></article>');
    });
    if (g.tools && g.tools.length) {
      cards.push('<article class="pp-story-card"><h3>' + bi(STR.tools) + '</h3><ul class="chips chips-sm">' +
        g.tools.map(function (t) { return "<li>" + gEsc(t) + "</li>"; }).join("") + "</ul></article>");
    }
    if (!cards.length) return;
    host.innerHTML = '<section class="pp-block pp-reveal"><h2>' + bi(STR.story) + '</h2>' +
      '<div class="pp-story">' + cards.join("") + '</div></section>';
  }

  var LB_SETS = {};   /* id -> [{src, cap}] : one flip-through set per gallery or card */

  function renderShots() {
    var host = document.getElementById("pp-shots");
    if (!host) return;
    var project = host.getAttribute("data-project");
    var g = GAL[project] || {};
    var setId = "gal:" + project;
    var set = LB_SETS[setId] = [];
    var figs = [];

    function add(src, cap) {
      if (!src) return;
      var i = set.length;
      set.push({ src: src, cap: cap });
      figs.push('<figure class="pp-shot">' +
        '<a class="pp-thumb" href="' + gEsc(src) + '" data-lb="' + setId + '" data-lb-i="' + i + '" data-missing="' + gEsc(src) + '" aria-label="' + gEsc(STR.open) + '">' +
        '<img src="' + gEsc(src) + '" alt="' + gEsc((cap && cap.en) || "") + '" loading="lazy" decoding="async"' +
        ' onerror="var f=this.closest(\'figure\');if(f){f.classList.add(\'is-missing\');}">' +
        '<span class="pp-thumb-zoom" aria-hidden="true"></span></a>' +
        (has(cap) ? '<figcaption>' + bi(cap) + '</figcaption>' : '') + '</figure>');
    }

    if (g.workflow) add(g.workflow, has(g.workflowCaption) ? g.workflowCaption : STR.wf);
    function addGroup(srcs, cap, k) {
      srcs = srcs.filter(Boolean);
      if (!srcs.length) return;
      var gid = setId + ":" + k;
      LB_SETS[gid] = srcs.map(function (s) { return { src: s, cap: cap }; });
      figs.push('<figure class="pp-shot">' +
        '<a class="pp-thumb" href="' + gEsc(srcs[0]) + '" data-lb="' + gid + '" data-lb-i="0" data-missing="' + gEsc(srcs[0]) + '" aria-label="' + gEsc(STR.open) + '">' +
        '<img src="' + gEsc(srcs[0]) + '" alt="' + gEsc((cap && cap.en) || "") + '" loading="lazy" decoding="async"' +
        ' onerror="var f=this.closest(\'figure\');if(f){f.classList.add(\'is-missing\');}">' +
        '<span class="pp-thumb-zoom" aria-hidden="true"></span>' +
        (srcs.length > 1 ? '<b class="pp-count">' + srcs.length + '</b>' : '') + '</a>' +
        (has(cap) ? '<figcaption>' + bi(cap) + '</figcaption>' : '') + '</figure>');
    }
    (g.outputs || []).forEach(function (src, i) {
      var cap = (g.outputCaptions || [])[i];
      if (!has(cap) && i === 0) cap = STR.out;
      if (Array.isArray(src)) addGroup(src, cap, i); else add(src, cap);
    });
    if (!figs.length) return;

    host.innerHTML = '<section class="pp-block pp-reveal"><div class="pp-sec-head"><h2>' + bi(STR.shots) + '</h2>' +
      '<p>' + bi(STR.shotsHint) + '</p></div><div class="pp-shots">' + figs.join("") + '</div></section>';

    host.querySelectorAll("img").forEach(function (img) {
      /* a file that failed before this script ran still needs to be visible,
         not an empty tile: mark it so the CSS shows the missing path */
      if (img.complete && img.naturalWidth === 0) {
        var bad = img.closest("figure");
        if (bad) bad.classList.add("is-missing");
      }
      img.addEventListener("error", function () {
        var f = img.closest("figure");
        if (f) f.classList.add("is-missing");
      });
      /* tall phone / chat shots keep the whole frame inside the same thumbnail box */
      function shape() {
        var fig = img.closest("figure");
        if (!fig || !img.naturalWidth || !img.naturalHeight) return;
        if (img.naturalHeight / img.naturalWidth > 1.05) fig.classList.add("is-tall");
      }
      if (img.complete) shape(); else img.addEventListener("load", shape);
    });
  }

  function renderOther() {
    var host = document.getElementById("pp-other");
    if (!host) return;
    var list = window.PP_OTHER || [];
    var cards = [];
    list.forEach(function (it, i) {
      if (!it || !it.title) return;
      var shots = (it.shots && it.shots.length)
        ? it.shots.filter(function (s) { return s && s.src; })
        : (it.image ? [{ src: it.image }] : []);
      var setId = "other:" + i;
      if (shots.length) LB_SETS[setId] = shots.map(function (s) { return { src: s.src, cap: s.cap }; });

      var media = "";
      if (it.image || shots.length) {
        var mSrc = it.image || shots[0].src;
        media = '<button class="op-media" type="button" data-lb="' + setId + '" data-lb-i="0" data-missing="' + gEsc(mSrc) + '" aria-label="' + gEsc(STR.open) + '">' +
          '<img src="' + gEsc(mSrc) + '" alt="" loading="lazy" decoding="async"' +
          ' onerror="var m=this.closest(\'.op-media\');if(m){m.classList.add(\'is-missing\');}">' +
          '<span class="op-zoom" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.2"/><path d="m15.6 15.6 4.4 4.4M11 8.6v4.8M8.6 11h4.8"/></svg>' +
            (shots.length > 1 ? '<b>' + shots.length + '</b>' : '') +
          '</span></button>';
      }
      var inner = '<strong>' + bi(it.title) + '</strong>' +
                  (has(it.line) ? '<span class="op-line">' + bi(it.line) + '</span>' : '');
      if (it.url) {
        var attrs = ' href="' + gEsc(it.url) + '"' + (/^https?:/i.test(it.url) ? ' target="_blank" rel="noopener"' : '');
        cards.push('<div class="op-card">' + media + '<a class="op-body op-link"' + attrs + '>' + inner + '</a></div>');
      } else {
        cards.push('<div class="op-card">' + media + '<span class="op-body">' + inner + '</span></div>');
      }
    });
    if (!cards.length) return;
    host.innerHTML = '<section class="pp-block pp-reveal"><div class="pp-sec-head"><h2>' + bi(STR.other) + '</h2>' +
      '<p>' + bi(STR.otherSub) + '</p></div><div class="op-grid">' + cards.join("") + '</div></section>';
    host.querySelectorAll(".op-media img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        var bad = img.closest(".op-media");
        if (bad) bad.classList.add("is-missing");
      }
      img.addEventListener("error", function () {
        var m = img.closest(".op-media");
        if (m) m.classList.add("is-missing");
      });
    });
  }

  /* ---------- reveal on scroll (safe: everything is shown even if this never runs) ---------- */
  var io = null;
  function observeReveals() {
    var els = Array.prototype.slice.call(document.querySelectorAll(".pp-reveal:not(.in)"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
    }
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- lightbox: click any shot or card to open it full size ---------- */
  function isRtl() { return document.documentElement.dir === "rtl"; }

  function initLightbox() {
    var box = document.createElement("div");
    box.className = "pp-lb";
    box.id = "pp-lb";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML =
      '<div class="pp-lb-top"><span class="pp-lb-count"></span>' +
        '<button class="pp-lb-btn pp-lb-x" type="button" aria-label="' + gEsc(STR.close) + '">✕</button></div>' +
      '<button class="pp-lb-btn pp-lb-nav pp-lb-prev" type="button" aria-label="' + gEsc(STR.prev) + '">‹</button>' +
      '<figure class="pp-lb-fig"><img alt=""><figcaption hidden></figcaption></figure>' +
      '<button class="pp-lb-btn pp-lb-nav pp-lb-next" type="button" aria-label="' + gEsc(STR.next) + '">›</button>';
    document.body.appendChild(box);

    var img = box.querySelector("img");
    var cap = box.querySelector("figcaption");
    var count = box.querySelector(".pp-lb-count");
    var prev = box.querySelector(".pp-lb-prev");
    var next = box.querySelector(".pp-lb-next");
    var closeBtn = box.querySelector(".pp-lb-x");
    var cur = { set: [], i: 0 };
    var lastFocus = null;

    function paint() {
      var it = cur.set[cur.i];
      if (!it) return;
      img.src = it.src;
      img.alt = (it.cap && it.cap.en) || "";
      if (has(it.cap)) { cap.innerHTML = bi(it.cap); cap.hidden = false; }
      else { cap.innerHTML = ""; cap.hidden = true; }
      var many = cur.set.length > 1;
      count.textContent = many ? (cur.i + 1) + " / " + cur.set.length : "";
      prev.hidden = !many;
      next.hidden = !many;
      if (many) {
        [cur.i + 1, cur.i - 1].forEach(function (k) {
          var n = cur.set[(k + cur.set.length) % cur.set.length];
          if (n && n.src) { var pre = new Image(); pre.src = n.src; }
        });
      }
    }
    function open(setId, i) {
      var set = LB_SETS[setId];
      if (!set || !set.length) return;
      cur.set = set;
      cur.i = Math.max(0, Math.min(set.length - 1, i || 0));
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.classList.add("lb-open");
      paint();
      closeBtn.focus();
    }
    function go(d) {
      if (cur.set.length < 2) return;
      cur.i = (cur.i + d + cur.set.length) % cur.set.length;
      paint();
    }
    function close() {
      if (box.hidden) return;
      box.hidden = true;
      img.removeAttribute("src");
      document.body.classList.remove("lb-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    box.addEventListener("click", function (e) {
      if (e.target.closest(".pp-lb-x")) { close(); return; }
      if (e.target.closest(".pp-lb-next")) { go(isRtl() ? -1 : 1); return; }
      if (e.target.closest(".pp-lb-prev")) { go(isRtl() ? 1 : -1); return; }
      if (e.target === box || e.target.closest(".pp-lb-fig")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(isRtl() ? -1 : 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(isRtl() ? 1 : -1); }
      else if (e.key === "Tab") {
        var stops = [closeBtn, prev, next].filter(function (b) { return !b.hidden; });
        var at = stops.indexOf(document.activeElement);
        e.preventDefault();
        stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
      }
    });
    var sx = null, sy = null;
    box.addEventListener("touchstart", function (e) {
      var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY;
    }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      sx = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      go((dx < 0 ? 1 : -1) * (isRtl() ? -1 : 1));
    }, { passive: true });

    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-lb]");
      if (!t) return;
      e.preventDefault();
      open(t.getAttribute("data-lb"), parseInt(t.getAttribute("data-lb-i"), 10) || 0);
    });
    document.addEventListener("pp:lang", function () { if (!box.hidden) paint(); });
  }

  /* ---------- try-it chat demo (scripted, no server) ---------- */
  function renderDemo() {
    var chatCfg = window.PP_CHAT || {};
    var shotsHost = document.getElementById("pp-shots");
    var storyHost = document.getElementById("pp-story");
    var project = (shotsHost && shotsHost.getAttribute("data-project")) ||
                  (storyHost && storyHost.getAttribute("data-project"));
    var cfg = project && chatCfg[project];
    var anchor = storyHost || shotsHost;
    if (!cfg || !anchor || document.getElementById("pp-demo")) return;

    var sec = document.createElement("div");
    sec.id = "pp-demo";
    sec.innerHTML = '<section class="pp-block pp-reveal pp-demo">' +
      '<div class="pp-sec-head"><h2>' + bi(cfg.title) + '</h2><p>' + bi(cfg.note) + '</p></div>' +
      (cfg.roles ? '<div class="pp-roles">' + cfg.roles.map(function (r) {
        return '<div class="pp-role"><span class="pp-role-k">' + bi(r.name) + '</span><p>' + bi(r.does) + '</p></div>';
      }).join("") + '</div>' : '') +
      '<div class="pp-demo-chat">' +
        '<div class="pp-chat-head"><span class="pp-chat-dot" aria-hidden="true"></span>' +
          '<b>' + bi(cfg.name) + '</b><span class="pp-chat-badge">' + bi(cfg.badge) + '</span>' +
          '<button class="pp-chat-reset" type="button">' + bi({ en: "Reset", ar: "من الأول" }) + '</button></div>' +
        '<div class="pp-chat-log" role="log" aria-live="polite"></div>' +
        '<div class="pp-chat-quick"></div>' +
        '<form class="pp-chat-form" autocomplete="off">' +
          '<input class="pp-chat-in" type="text" maxlength="120" aria-label="' + gEsc(cfg.placeholder && cfg.placeholder.en || "Message") + '">' +
          '<button class="pp-chat-send" type="submit" aria-label="' + gEsc(cfg.send && cfg.send.en || "Send") + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-6 16-3.2-6.4z"/></svg>' +
          '</button>' +
        '</form>' +
        (cfg.clock ? '<div class="pp-chat-tools"><button class="pp-clock-btn" type="button">' + bi(cfg.clock.label) + '</button>' +
          '<span class="pp-clock-time"></span></div>' : '') +
      '</div></section>';
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);

    var log = sec.querySelector(".pp-chat-log");
    var quick = sec.querySelector(".pp-chat-quick");
    var form = sec.querySelector(".pp-chat-form");
    var input = sec.querySelector(".pp-chat-in");
    var resetBtn = sec.querySelector(".pp-chat-reset");
    var clockBtn = sec.querySelector(".pp-clock-btn");
    var clockOut = sec.querySelector(".pp-clock-time");
    var state = { cart: [], step: "idle", address: "", id: null };
    var clockAt = 10;

    /* tell the workflow lab (lab.js) what just happened */
    function fire(kind, extra) {
      try {
        document.dispatchEvent(new CustomEvent("pp:step", {
          detail: { project: project, kind: kind, extra: extra || null }
        }));
      } catch (e) {}
    }

    function money(n) { return n + " " + (root.lang === "ar" ? cfg.currency.ar : cfg.currency.en); }
    function say(who, text) {
      var row = document.createElement("div");
      row.className = "pp-msg pp-msg--" + who;
      row.innerHTML = '<span class="pp-bubble">' + bi(text) + '</span>';
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
      return row;
    }
    function typing() {
      var row = document.createElement("div");
      row.className = "pp-msg pp-msg--bot pp-msg--typing";
      row.innerHTML = '<span class="pp-bubble"><i></i><i></i><i></i></span>';
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
      return row;
    }
    function bot(text) {
      var t = typing();
      setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
        say("bot", text);
      }, 420);
    }
    function cartTotal() {
      return state.cart.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
    }
    function cartLines() {
      return state.cart.map(function (l) {
        var nm = root.lang === "ar" ? l.name.ar : l.name.en;
        return "• " + l.qty + " × " + nm + " — " + money(l.price * l.qty);
      });
    }
    function renderQuick() {
      quick.innerHTML = "";
      (cfg.quick || []).forEach(function (q) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pp-chip-btn";
        b.innerHTML = bi(q.label);
        b.addEventListener("click", function () { send(root.lang === "ar" ? q.text.ar : q.text.en); });
        quick.appendChild(b);
      });
    }
    function orderId() {
      if (!state.id) state.id = "#" + (1000 + Math.floor(Math.random() * 8999));
      return state.id;
    }
    function findItems(text) {
      var low = " " + text.toLowerCase() + " ";
      var cands = [];
      (cfg.items || []).forEach(function (it) {
        var best = null;
        it.keys.forEach(function (k) {
          var key = k.toLowerCase();
          var at = low.indexOf(key);
          if (at === -1) return;
          if (!best || key.length > best.key.length) best = { key: key, at: at };
        });
        if (best) cands.push({ item: it, at: best.at, end: best.at + best.key.length, len: best.key.length });
      });
      /* "spanish latte" also contains "latte": keep the longer match only */
      cands = cands.filter(function (c) {
        return !cands.some(function (o) {
          return o !== c && o.len > c.len && o.at <= c.at && o.end >= c.end;
        });
      });
      cands.sort(function (a, b) { return a.at - b.at; });
      return cands.map(function (c) {
        var before = low.slice(Math.max(0, c.at - 4), c.at).match(/(\d{1,2})\s*$/);
        var qty = before ? parseInt(before[1], 10) : 1;
        if (!qty || qty > 20) qty = 1;
        return { item: c.item, qty: qty, at: c.at };
      });
    }
    var GREETING = /^\s*(hello|hi|hey|hiya|hola|salam|good\s*(morning|evening)|سلام|السلام|اهلا|أهلا|اهلاً|أهلاً|هاي|هلا|هلو|ازيك|إزيك|مرحبا|صباح|مساء)/i;
    

    function send(raw) {
      var text = String(raw || "").trim();
      if (!text) return;
      say("user", { en: text, ar: text });
      input.value = "";
      var S = cfg.strings, low = text.toLowerCase();
      fire("message", text);

      if (/^(cancel|الغاء|إلغاء)$/i.test(text) || /\bcancel\b/.test(low)) {
        state.cart = []; state.step = "idle"; state.id = null;
        fire("cancel");
        bot(S.cancelled); return;
      }
      if (/^(menu|منيو|المنيو)$/i.test(text) || /\bmenu\b/.test(low)) {
        fire("menu");
        bot({ en: S.menuTitle.en + "\n" + (cfg.items || []).map(function (it) {
          return "• " + it.name.en + " — " + money(it.price);
        }).join("\n"),
          ar: S.menuTitle.ar + "\n" + (cfg.items || []).map(function (it) {
          return "• " + it.name.ar + " — " + money(it.price);
        }).join("\n") });
        return;
      }
      if (state.step === "mode") {
        if (/delivery|توصيل|دليفري/.test(low)) {
          state.step = "address";
          bot(S.askAddress); return;
        }
        if (/pickup|استلام|الفرع|reserve|احجز/.test(low)) {
          state.step = "done";
          fire("confirm", { id: orderId(), total: money(cartTotal()) });
          bot({ en: S.confirmedPickup.en.replace("{id}", orderId()), ar: S.confirmedPickup.ar.replace("{id}", orderId()) });
          setTimeout(function () { bot(S.again); }, 900);
          return;
        }
      }
      if (state.step === "address") {
        state.address = text;
        state.step = "done";
        fire("confirm", { id: orderId(), total: money(cartTotal()) });
        bot({ en: S.confirmedDelivery.en.replace("{id}", orderId()), ar: S.confirmedDelivery.ar.replace("{id}", orderId()) });
        setTimeout(function () { bot(S.again); }, 900);
        return;
      }

      var hits = findItems(text);
      var stock = window.PP_STOCK && window.PP_STOCK[project];
      if (stock && hits.length) {
        var blocked = hits.filter(function (x) {
          return stock[x.item.name.en] != null && stock[x.item.name.en] <= 0;
        });
        if (blocked.length && S.out) {
          bot({ en: S.out.en.replace("{item}", blocked[0].item.name.en),
                ar: S.out.ar.replace("{item}", blocked[0].item.name.ar) });
          hits = hits.filter(function (x) { return blocked.indexOf(x) === -1; });
          if (!hits.length) return;
        }
      }
      if (!hits.length) {
         if (S.hello && GREETING.test(text)) bot(S.hello);
         else bot(S.demo || S.nope);
         return;
     }
      hits.forEach(function (h) {
        var line = state.cart.filter(function (l) { return l.name.en === h.item.name.en; })[0];
        if (line) line.qty += h.qty;
        else state.cart.push({ name: h.item.name, price: h.item.price, qty: h.qty });
      });
      state.step = "mode";
      state.id = null;
      fire("items", { lines: cartLines(), total: money(cartTotal()), items: state.cart.slice() });
      var summary = { en: S.added.en + "\n" + cartLines().join("\n") + "\n" + S.cart.en + ": " + money(cartTotal()),
                      ar: S.added.ar + "\n" + cartLines().join("\n") + "\n" + S.cart.ar + ": " + money(cartTotal()) };
      bot(summary);
      var needsOk = hits.filter(function (h) { return h.item.needsApproval; })[0];
      if (needsOk && cfg.strings.pending) {
        setTimeout(function () { approvalCard(needsOk.item); }, 900);
      } else {
        setTimeout(function () { bot(S.askMode); }, 900);
      }
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });

    function approvalCard(item) {
      var row = document.createElement("div");
      row.className = "pp-msg pp-msg--bot";
      row.innerHTML = '<span class="pp-bubble pp-approval"><b>' + bi(cfg.strings.pending) + '</b>' +
        '<span class="pp-approval-btns"><button type="button" data-ok="1">' + bi(cfg.strings.approve) + '</button>' +
        '<button type="button" data-no="1">' + bi(cfg.strings.reject) + '</button></span></span>';
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
      row.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b || !row.querySelector(".pp-approval-btns")) return;
        var ok = b.hasAttribute("data-ok");
        row.querySelector(".pp-approval-btns").parentNode.removeChild(row.querySelector(".pp-approval-btns"));
        say("pharmacist", ok ? cfg.strings.approved : cfg.strings.rejected);
        if (ok) { state.step = "mode"; bot(cfg.strings.askMode); }
        else {
          state.cart = state.cart.filter(function (l) { return l.name.en !== item.name.en; });
          state.step = "idle";
        }
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", function () {
      log.innerHTML = "";
      state = { cart: [], step: "idle", address: "", id: null };
      clockAt = 10;
      if (clockOut) clockOut.textContent = "";
      renderQuick();
      say("bot", cfg.greet);
    });

    if (clockBtn) clockBtn.addEventListener("click", function () {
      clockAt += 1;
      var ev = cfg.clock.events[(clockAt - 11) % cfg.clock.events.length];
      if (clockOut) clockOut.textContent = clockAt + ":00";
      fire("clock", clockAt);
      say("system", ev);
    });
    document.addEventListener("pp:lang", function () {
      renderQuick();
      input.setAttribute("placeholder", root.lang === "ar" ? cfg.placeholder.ar : cfg.placeholder.en);
    });
    input.setAttribute("placeholder", root.lang === "ar" ? cfg.placeholder.ar : cfg.placeholder.en);
    renderQuick();
    say("bot", cfg.greet);
  }

  /* ---------- try-it quiz demo (scripted, no server) ---------- */
  function renderQuiz() {
    var all = window.PP_QUIZ || {};
    var storyHost = document.getElementById("pp-story");
    var shotsHost = document.getElementById("pp-shots");
    var project = (storyHost && storyHost.getAttribute("data-project")) ||
                  (shotsHost && shotsHost.getAttribute("data-project"));
    var cfg = project && all[project];
    var anchor = storyHost || shotsHost;
    if (!cfg || !anchor || document.getElementById("pp-demo")) return;

    var sec = document.createElement("div");
    sec.id = "pp-demo";
    sec.innerHTML = '<section class="pp-block pp-reveal pp-demo">' +
      '<div class="pp-sec-head"><h2>' + bi(cfg.title) + '</h2><p>' + bi(cfg.note) + '</p></div>' +
      (cfg.roles ? '<div class="pp-roles">' + cfg.roles.map(function (r) {
        return '<div class="pp-role"><span class="pp-role-k">' + bi(r.name) + '</span><p>' + bi(r.does) + '</p></div>';
      }).join("") + '</div>' : '') +
      '<div class="pp-quiz">' +
        '<div class="pp-quiz-top"><span class="pp-quiz-count"></span>' +
          '<span class="pp-chat-badge">' + bi(cfg.badge) + '</span>' +
          '<button class="pp-chat-reset pp-quiz-reset" type="button">' + bi(cfg.again) + '</button></div>' +
        '<p class="pp-quiz-q"></p>' +
        '<div class="pp-quiz-opts"></div>' +
        '<p class="pp-quiz-fb" hidden></p>' +
        '<button class="pp-quiz-next" type="button" hidden></button>' +
      '</div></section>';
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);

    var countEl = sec.querySelector(".pp-quiz-count");
    var qEl = sec.querySelector(".pp-quiz-q");
    var optsEl = sec.querySelector(".pp-quiz-opts");
    var fbEl = sec.querySelector(".pp-quiz-fb");
    var nextBtn = sec.querySelector(".pp-quiz-next");
    var resetBtn = sec.querySelector(".pp-quiz-reset");
    var qs = cfg.questions || [];
    var i = 0, score = 0, done = false;

    function start() { i = 0; score = 0; done = false; paint(); }

    function paint() {
      var q = qs[i];
      if (!q) return;
      countEl.textContent = (root.lang === "ar"
        ? (i + 1) + " من " + qs.length
        : "Question " + (i + 1) + " of " + qs.length);
      qEl.innerHTML = bi(q.q);
      fbEl.hidden = true;
      fbEl.className = "pp-quiz-fb";
      nextBtn.hidden = true;
      nextBtn.innerHTML = bi(i === qs.length - 1 ? cfg.finish : cfg.next);
      optsEl.innerHTML = "";
      (q.options || []).forEach(function (opt, k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pp-quiz-opt";
        b.innerHTML = bi(opt);
        b.addEventListener("click", function () { answer(k, b); });
        optsEl.appendChild(b);
      });
    }

    function answer(k, btn) {
      if (done || btn.parentNode.getAttribute("data-answered")) return;
      var q = qs[i];
      optsEl.setAttribute("data-answered", "1");
      var opts = optsEl.querySelectorAll(".pp-quiz-opt");
      opts.forEach(function (b, n) {
        if (n === q.correct) b.classList.add("is-ok");
        else if (n === k) b.classList.add("is-no");
      });
      var ok = k === q.correct;
      if (ok) score += 1;
      fbEl.className = "pp-quiz-fb " + (ok ? "is-ok" : "is-no");
      fbEl.innerHTML = '<b>' + bi(ok ? cfg.correctLabel : cfg.wrongLabel) + '</b><span>' + bi(q.why) + '</span>';
      fbEl.hidden = false;
      nextBtn.hidden = false;
    }

    nextBtn.addEventListener("click", function () {
      if (i < qs.length - 1) { i += 1; optsEl.removeAttribute("data-answered"); paint(); return; }
      done = true;
      var grade = score >= qs.length - 1
        ? { en: "a pass", ar: "ناجح" }
        : { en: "needs review", ar: "محتاج مراجعة" };
      qEl.innerHTML = bi({ en: cfg.scoreLine.en.replace("{n}", score), ar: cfg.scoreLine.ar.replace("{n}", score) });
      optsEl.innerHTML = "";
      fbEl.hidden = false;
      fbEl.className = "pp-quiz-fb " + (score >= qs.length - 1 ? "is-ok" : "is-no");
      fbEl.innerHTML = '<span>' + bi({ en: cfg.gradeLine.en.replace("{g}", grade.en), ar: cfg.gradeLine.ar.replace("{g}", grade.ar) }) + '</span>';
      nextBtn.hidden = true;
      countEl.textContent = "";
    });

    resetBtn.addEventListener("click", function () { optsEl.removeAttribute("data-answered"); start(); });
    document.addEventListener("pp:lang", function () { if (!done) paint(); });
    start();
  }

  /* ---------- contact block at the end of every project page ---------- */
  function renderContact() {
    var cfg = window.PP_CONTACT;
    var wrap = document.querySelector(".pp-main .wrap");
    if (!cfg || !wrap || document.getElementById("contact")) return;
    var links = (cfg.links || []).filter(function (l) { return l && l.href; }).map(function (l) {
      return '<a class="pp-contact-link" href="' + gEsc(l.href) + '" target="_blank" rel="noopener">' + gEsc(l.label) + '</a>';
    }).join("");
    var mail = cfg.email
      ? '<a class="pp-contact-link pp-contact-mail" href="mailto:' + gEsc(cfg.email) + '">' +
        '<span class="t-en">' + gEsc(cfg.emailLabel.en) + '</span><span class="t-ar">' + gEsc(cfg.emailLabel.ar) + '</span>' +
        '<b>' + gEsc(cfg.email) + '</b></a>'
      : "";
    var sec = document.createElement("section");
    sec.id = "contact";
    sec.className = "pp-block pp-reveal pp-contact";
    sec.innerHTML = '<div class="pp-sec-head"><h2>' + bi(cfg.title) + '</h2><p>' + bi(cfg.line) + '</p></div>' +
      '<div class="pp-contact-row">' + mail + links + '</div>' +
      '<a class="pp-contact-back" href="../index.html">' + bi(cfg.back) + ' →</a>';
    wrap.appendChild(sec);

    /* the nav button goes to this block instead of nowhere */
    document.querySelectorAll('.nav-cta').forEach(function (a) {
      a.setAttribute("href", "#contact");
    });
  }

  renderStory();
  renderShots();
  renderOther();
  initLightbox();
  renderDemo();
  renderQuiz();
  renderContact();
  observeReveals();
  window.addEventListener("load", observeReveals);
  setTimeout(function () {
    document.querySelectorAll(".pp-reveal:not(.in)").forEach(function (e) { e.classList.add("in"); });
  }, 2500);
})();

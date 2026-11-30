/* ------------------------------------------------------------------
   Sherry Magdy — portfolio
   theme · language · nav · background canvas · content rendering
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = { lang: "en", theme: "light" };

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function t(key) {
    var dict = window.I18N[state.lang] || window.I18N.en;
    return dict[key] != null ? dict[key] : (window.I18N.en[key] || "");
  }
  window.t = t;
  window.getLang = function () { return state.lang; };

  /* ---------------- language ---------------- */
  function applyLang(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    root.lang = state.lang;
    root.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var bits = pair.split(":");
        if (bits.length === 2) el.setAttribute(bits[0].trim(), t(bits[1].trim()));
      });
    });

    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));

    var langTxt = document.getElementById("lang-txt");
    if (langTxt) langTxt.textContent = state.lang === "ar" ? "EN" : "عربي";

    renderProjects();
    renderCertificates();
    if (window.Chatbot && window.Chatbot.onLangChange) window.Chatbot.onLangChange();
    store.set("sm-lang", state.lang);
  }

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", state.theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#070b18" : "#fdfaff");
    store.set("sm-theme", state.theme);
    if (window.__netColors) window.__netColors();
  }

  /* ---------------- render: projects ---------------- */
  function renderProjects() {
    var grid = document.getElementById("project-grid");
    if (!grid || !window.PROJECTS) return;
    grid.innerHTML = "";

    window.PROJECTS.forEach(function (p) {
      var card = document.createElement(p.featured ? "article" : "article");
      card.className = "project-card" + (p.featured ? " featured" : "");

      var tags = (p.tags || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      var tagLabel = p.tag ? (p.tag[state.lang] || p.tag.en) : "";
      var title = p.title[state.lang] || p.title.en;
      var desc = p.desc[state.lang] || p.desc.en;

      var action = "";
      if (p.url) {
        action = '<a class="p-link" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
                 "<span>" + esc(p.status === "live" ? t("ui.live") : t("ui.open")) + "</span>" +
                 '<svg class="ico"><use href="#i-external"/></svg></a>';
      } else {
        action = '<span class="p-link" aria-disabled="true">' +
                 "<span>" + esc(p.status === "internal" ? t("ui.internal") : t("ui.soon")) + "</span></span>";
      }

      if (p.featured) {
        card.innerHTML =
          '<div class="featured-body">' +
            '<div class="p-top"><span class="p-tag live">' + esc(tagLabel) + "</span>" +
              '<span class="p-status">' + (p.status === "live" ? '<span class="pulse"></span>' : '<span class="dot-idle"></span>') + esc(p.status === "live" ? t("ui.live") : t("ui.soon")) + "</span></div>" +
            "<h3>" + esc(title) + "</h3>" +
            "<p>" + esc(desc) + "</p>" +
            '<ul class="chips chips-sm">' + tags + "</ul>" +
            (p.url ? '<div class="featured-actions">' + action + "</div>" : "") +
          "</div>" +
          (p.image
            ? '<div class="featured-media has-img" aria-hidden="true">' +
                '<img class="fm-img" src="' + esc(p.image) + '" alt="" decoding="async">' +
              "</div>"
            : '<div class="featured-media" aria-hidden="true">' +
            '<div class="ph-grid"></div>' +
            '<div class="ph-inner">' +
              '<svg class="ico"><use href="#i-flow"/></svg>' +
              "<strong>" + esc(state.lang === "ar" ? "وورك فلو n8n" : "n8n workflows") + "</strong>" +
              "<p>" + esc(state.lang === "ar" ? "صورة أو فيديو للمشاريع يتحط هنا" : "Project preview goes here") + "</p>" +
              '<span class="ph-badge">' + esc(p.status === "live" ? t("ui.live") : t("ui.soon")) + "</span>" +
            "</div>" +
          "</div>");
      } else {
        card.innerHTML =
          '<div class="p-top"><span class="p-tag' + (p.status === "live" ? " live" : "") + '">' + esc(tagLabel) + "</span>" +
            (p.status === "live" ? '<span class="p-status"><span class="pulse"></span>' + esc(t("ui.live")) + "</span>" : "") +
          "</div>" +
          "<h3>" + esc(title) + "</h3>" +
          "<p>" + esc(desc) + "</p>" +
          '<ul class="chips chips-sm">' + tags + "</ul>" +
          action;
      }
      grid.appendChild(card);
    });
  }

  /* ---------------- render: certificates ---------------- */
  function renderCertificates() {
    var grid = document.getElementById("cert-grid");
    if (!grid || !window.CERTIFICATES) return;
    grid.innerHTML = "";

    window.CERTIFICATES.forEach(function (c) {
      var card = document.createElement("article");
      card.className = "cert-card";
      var title = c.title[state.lang] || c.title.en;
      var issuer = c.issuer[state.lang] || c.issuer.en;
      card.innerHTML =
        '<button class="cert-thumb" type="button" data-src="' + esc(c.img) + '" aria-label="' + esc(t("ui.viewCert")) + '">' +
          '<img src="' + esc(c.img) + '" alt="' + esc(title + " — " + issuer) + '" loading="lazy" width="800" height="600">' +
        "</button>" +
        '<div class="cert-info">' +
          "<h4>" + esc(title) + "</h4>" +
          "<p>" + esc(issuer) + "</p>" +
          '<span class="cert-year">' + esc(c.year) + "</span>" +
        "</div>";
      grid.appendChild(card);
    });
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------------- nav ---------------- */
  function initNav() {
    var nav = document.querySelector(".nav");
    var links = document.getElementById("nav-links");
    var burger = document.getElementById("burger");

    function onScroll() {
      if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function closeMenu() {
      if (!links) return;
      links.classList.remove("open");
      if (burger) burger.setAttribute("aria-expanded", "false");
    }
    if (burger) {
      burger.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    if (links) links.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    // active section
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- reveal ---------------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;
    if (reduceMotion) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }

    var pending = items;
    var queued = false;

    function check() {
      queued = false;
      var vh = window.innerHeight || 800;
      pending = pending.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > -40) {
          el.classList.add("in");
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    }
    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(check);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", check);
    check();
    // safety pass for late layout shifts (fonts, images)
    setTimeout(check, 400);
    setTimeout(check, 1200);
  }

  /* ---------------- spotlight on cards ---------------- */
  function initSpotlight() {
    if (window.matchMedia("(hover: none)").matches) return;
    document.addEventListener("mousemove", function (e) {
      var card = e.target.closest && e.target.closest(".card, .project-card, .edu-card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  /* ---------------- background: n8n-style workflow canvas ---------------- */
  function initNet() {
    var cv = document.getElementById("net");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, raf = 0, running = false, startedAt = 0, lastT = 0;
    var mouse = { x: 0, y: 0, active: false };
    var pal = {};
    var lanes = [];

    var NODE_W = 60, NODE_H = 42, GAP = 62, STEP = NODE_W + GAP;

    function readColors() {
      var dark = root.getAttribute("data-theme") === "dark";
      pal.dark = dark;
      pal.card = dark ? "rgba(20,28,52,.92)" : "rgba(255,255,255,.93)";
      pal.border = dark ? "rgba(255,143,189,.42)" : "rgba(255,92,158,.32)";
      pal.border2 = dark ? "rgba(142,230,246,.34)" : "rgba(47,201,232,.30)";
      pal.icon = dark ? "rgba(255,163,201,.95)" : "rgba(225,61,129,.85)";
      pal.iconAlt = dark ? "rgba(142,230,246,.95)" : "rgba(36,175,205,.9)";
      pal.wire = dark ? "rgba(142,230,246,.34)" : "rgba(112,104,150,.30)";
      pal.port = dark ? "rgba(255,143,189,.75)" : "rgba(255,92,158,.6)";
      pal.pulse = dark ? "rgba(142,230,246,1)" : "rgba(255,92,158,.95)";
      pal.pulseGlow = dark ? "rgba(47,201,232,.45)" : "rgba(255,92,158,.35)";
      pal.grid = dark ? "rgba(255,255,255,.05)" : "rgba(16,20,42,.05)";
      pal.alpha = dark ? 0.72 : 0.6;
    }
    window.__netColors = readColors;
    readColors();

    function lane(i, count, yFrac, dir, speed, offset) {
      var types = ["trigger", "ai", "webhook", "sheet", "mail", "db", "chat", "clock"];
      var list = [];
      for (var k = 0; k < count; k++) list.push(types[(i * 5 + k * 2 + 1) % types.length]);
      return { y: yFrac, dir: dir, speed: speed, offset: offset, types: list, depth: 0.4 + (i % 3) * 0.3 };
    }

    function buildLanes() {
      var wide = W > 760;
      lanes = [
        lane(0, wide ? 5 : 3, 0.19, 1, 7, -120),
        lane(1, wide ? 4 : 3, 0.41, -1, 5, W * 0.4),
        lane(2, wide ? 5 : 4, 0.63, 1, 6, -W * 0.3),
        lane(3, wide ? 4 : 3, 0.85, -1, 4.5, W * 0.6)
      ];
    }

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLanes();
      draw(0, true);
    }

    /* ---- shapes ---- */
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function icon(type, cx, cy, s) {
      var h = s / 2;
      ctx.lineWidth = 1.7;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (type === "trigger") {
        ctx.beginPath();
        ctx.moveTo(cx + h * 0.25, cy - h);
        ctx.lineTo(cx - h * 0.65, cy + h * 0.12);
        ctx.lineTo(cx - h * 0.05, cy + h * 0.12);
        ctx.lineTo(cx - h * 0.28, cy + h);
        ctx.lineTo(cx + h * 0.68, cy - h * 0.16);
        ctx.lineTo(cx + h * 0.06, cy - h * 0.16);
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
        return;
      }
      if (type === "ai") {
        ctx.beginPath();
        ctx.moveTo(cx, cy - h);
        ctx.quadraticCurveTo(cx + h * 0.22, cy - h * 0.22, cx + h, cy);
        ctx.quadraticCurveTo(cx + h * 0.22, cy + h * 0.22, cx, cy + h);
        ctx.quadraticCurveTo(cx - h * 0.22, cy + h * 0.22, cx - h, cy);
        ctx.quadraticCurveTo(cx - h * 0.22, cy - h * 0.22, cx, cy - h);
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
        return;
      }
      if (type === "webhook") {
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.15, h * 0.42, 0, Math.PI * 2);
        ctx.moveTo(cx - h * 0.35, cy + h * 0.62);
        ctx.lineTo(cx - h * 0.12, cy + h * 0.18);
        ctx.moveTo(cx + h * 0.35, cy + h * 0.62);
        ctx.lineTo(cx + h * 0.12, cy + h * 0.18);
        ctx.stroke();
        return;
      }
      if (type === "sheet") {
        roundRect(cx - h * 0.8, cy - h * 0.8, s * 0.8, s * 0.8, 2.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - h * 0.8, cy);
        ctx.lineTo(cx + h * 0.8, cy);
        ctx.moveTo(cx, cy - h * 0.8);
        ctx.lineTo(cx, cy + h * 0.8);
        ctx.stroke();
        return;
      }
      if (type === "mail") {
        roundRect(cx - h * 0.9, cy - h * 0.62, s * 0.9, s * 0.62, 2.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - h * 0.85, cy - h * 0.55);
        ctx.lineTo(cx, cy + h * 0.12);
        ctx.lineTo(cx + h * 0.85, cy - h * 0.55);
        ctx.stroke();
        return;
      }
      if (type === "db") {
        ctx.beginPath();
        ctx.ellipse(cx, cy - h * 0.55, h * 0.78, h * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - h * 0.78, cy - h * 0.55);
        ctx.lineTo(cx - h * 0.78, cy + h * 0.55);
        ctx.quadraticCurveTo(cx, cy + h * 0.95, cx + h * 0.78, cy + h * 0.55);
        ctx.lineTo(cx + h * 0.78, cy - h * 0.55);
        ctx.stroke();
        return;
      }
      if (type === "chat") {
        roundRect(cx - h * 0.9, cy - h * 0.8, s * 0.9, s * 0.72, 3);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - h * 0.3, cy + h * 0.3);
        ctx.lineTo(cx - h * 0.45, cy + h * 0.8);
        ctx.lineTo(cx + h * 0.05, cy + h * 0.3);
        ctx.stroke();
        return;
      }
      ctx.beginPath();
      ctx.arc(cx, cy, h * 0.82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - h * 0.45);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + h * 0.4, cy + h * 0.25);
      ctx.stroke();
    }

    function nodePos(laneObj, k) {
      var x = laneObj.offset + k * STEP;
      var y = H * laneObj.y + Math.sin(k * 1.4 + laneObj.y * 9) * 9;
      return { x: x, y: y };
    }

    function bezier(p, a, b, c, d) {
      var mt = 1 - p;
      return {
        x: mt * mt * mt * a.x + 3 * mt * mt * p * b.x + 3 * mt * p * p * c.x + p * p * p * d.x,
        y: mt * mt * mt * a.y + 3 * mt * mt * p * b.y + 3 * mt * p * p * c.y + p * p * p * d.y
      };
    }

    function draw(time, still) {
      ctx.clearRect(0, 0, W, H);

      /* n8n canvas dot grid */
      ctx.fillStyle = pal.grid;
      for (var gx = 14; gx < W; gx += 28) {
        for (var gy = 14; gy < H; gy += 28) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = pal.alpha;
      var px = mouse.active ? (mouse.x - W / 2) : 0;
      var py = mouse.active ? (mouse.y - H / 2) : 0;

      lanes.forEach(function (ln, li) {
        var ox = px * 0.012 * ln.depth;
        var oy = py * 0.008 * ln.depth;
        var pts = [];
        ln.types.forEach(function (type, k) {
          var p = nodePos(ln, k);
          pts.push({ x: p.x + ox, y: p.y + oy, type: type });
        });

        /* wires first, so cards sit on top */
        for (var k = 0; k < pts.length - 1; k++) {
          var a = pts[k], b = pts[k + 1];
          var x1 = a.x + NODE_W, y1 = a.y + NODE_H / 2;
          var x2 = b.x, y2 = b.y + NODE_H / 2;
          var dx = Math.max(28, (x2 - x1) * 0.55);
          var c1 = { x: x1 + dx, y: y1 };
          var c2 = { x: x2 - dx, y: y2 };

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, x2, y2);
          ctx.strokeStyle = pal.wire;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.fillStyle = pal.port;
          [{ x: x1, y: y1 }, { x: x2, y: y2 }].forEach(function (pt) {
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2); ctx.fill();
          });

          if (!still) {
            var speed = 0.16 + (li % 3) * 0.05;
            var t = ((time * speed + k * 0.34 + li * 0.21) % 1 + 1) % 1;
            var head = bezier(t, { x: x1, y: y1 }, c1, c2, { x: x2, y: y2 });
            var tailT = Math.max(0, t - 0.07);
            var tail = bezier(tailT, { x: x1, y: y1 }, c1, c2, { x: x2, y: y2 });

            ctx.strokeStyle = pal.pulse;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tail.x, tail.y);
            ctx.lineTo(head.x, head.y);
            ctx.stroke();
            ctx.globalAlpha = 1;

            ctx.beginPath();
            ctx.arc(head.x, head.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = pal.pulseGlow;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(head.x, head.y, 2.6, 0, Math.PI * 2);
            ctx.fillStyle = pal.pulse;
            ctx.fill();
          }
        }

        /* node cards */
        pts.forEach(function (p, k) {
          if (p.x > W + 40 || p.x + NODE_W < -40) return;

          roundRect(p.x, p.y, NODE_W, NODE_H, 10);
          ctx.fillStyle = pal.card;
          ctx.fill();
          ctx.strokeStyle = (k % 2 === 0) ? pal.border : pal.border2;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          var cx = p.x + NODE_W / 2;
          var cy = p.y + NODE_H / 2;
          ctx.strokeStyle = (k % 2 === 0) ? pal.icon : pal.iconAlt;
          icon(p.type, cx, cy, 15);

          if (!still) {
            var prog = ((time * 0.25 + k * 0.3) % 1);
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = (k % 2 === 0) ? pal.icon : pal.iconAlt;
            roundRect(p.x + 10, p.y + NODE_H + 5, (NODE_W - 20) * prog, 2, 1);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        });
      });
      ctx.globalAlpha = 1;
    }

    function step(now) {
      if (!startedAt) startedAt = now;
      var t = (now - startedAt) / 1000;
      var dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
      lastT = now;

      lanes.forEach(function (ln) {
        ln.offset += ln.dir * ln.speed * dt;
        var chainW = ln.types.length * STEP;
        if (ln.offset > W + 80) ln.offset = -chainW - 80;
        if (ln.offset < -chainW - 80) ln.offset = W + 80;
      });

      draw(t, false);
      raf = requestAnimationFrame(step);
    }

    function start() { if (running) return; running = true; lastT = 0; raf = requestAnimationFrame(step); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize();
    if (reduceMotion) {
      draw(0, true);
    } else {
      start();
    }

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        resize();
        if (reduceMotion) draw(0, true);
      }, 180);
    });
    window.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    }, { passive: true });
    window.addEventListener("mouseleave", function () { mouse.active = false; });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (!reduceMotion) start();
    });
  }

  /* ---------------- lightbox ---------------- */
  function initLightbox() {
    var box = document.getElementById("lightbox");
    if (!box) return;
    var img = box.querySelector("img");
    var closeBtn = box.querySelector(".lightbox-close");
    var lastFocus = null;

    function open(src, alt) {
      lastFocus = document.activeElement;
      img.src = src; img.alt = alt || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }
    function close() {
      box.hidden = true;
      img.removeAttribute("src");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.addEventListener("click", function (e) {
      var thumb = e.target.closest && e.target.closest(".cert-thumb");
      if (thumb) {
        var im = thumb.querySelector("img");
        open(thumb.getAttribute("data-src"), im ? im.alt : "");
        return;
      }
      if (!box.hidden && (e.target === box || e.target.closest(".lightbox-close"))) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!box.hidden && e.key === "Escape") close();
    });
  }

  /* ---------------- copy email ---------------- */
  function initCopy() {
    var btn = document.getElementById("copy-email");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var label = btn.querySelector("span");
      var original = label ? label.textContent : "";
      function done() {
        if (label) label.textContent = t("ui.copyDone");
        btn.classList.add("is-done");
        setTimeout(function () {
          if (label) label.textContent = t("contact.copy");
          btn.classList.remove("is-done");
        }, 1800);
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { if (label) label.textContent = value; }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, fallback);
      } else fallback();
      void original;
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var savedLang = store.get("sm-lang");
    var savedTheme = store.get("sm-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

    // ?lang=ar and ?theme=dark give shareable deep links
    var params = new URLSearchParams(window.location.search);
    var qLang = params.get("lang");
    var qTheme = params.get("theme");

    var theme = qTheme === "dark" || qTheme === "light"
      ? qTheme
      : (savedTheme === "dark" || savedTheme === "light" ? savedTheme : (prefersDark ? "dark" : "light"));
    var lang = qLang === "ar" || qLang === "en" ? qLang : (savedLang === "ar" ? "ar" : "en");

    applyTheme(theme);
    applyLang(lang);

    var themeBtn = document.getElementById("theme-btn");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
    var langBtn = document.getElementById("lang-btn");
    if (langBtn) langBtn.addEventListener("click", function () {
      applyLang(state.lang === "ar" ? "en" : "ar");
    });

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    initNav();
    initReveal();
    initSpotlight();
    initNet();
    initLightbox();
    initCopy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else boot();
})();

/* n8n-node canvas background: same renderer and palette as the home page (js/home/main.js) */
(function () {
  "use strict";
  var root = document.documentElement;
  /* was missing here (the home page defines it): without it the canvas stopped after one still frame */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function initNet() {
    var cv = document.getElementById("net");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, raf = 0, running = false, startedAt = 0, lastT = 0;
    var mouse = { x: 0, y: 0, active: false };
    var pal = {};   // current palette (see colors below)
    var lanes = [];

    var NODE_W = 60, NODE_H = 42, GAP = 62, STEP = NODE_W + GAP;

    /* ===== background canvas colors (same as the home page) ===== */
    var COLORS_LIGHT = {
      card: "rgba(255,255,255,.93)",      // node box fill
      border: "rgba(255,92,158,.32)",     // node border (pink)
      border2: "rgba(47,201,232,.30)",    // node border (cyan)
      icon: "rgba(225,61,129,.85)",       // node icon (pink)
      iconAlt: "rgba(36,175,205,.9)",     // node icon (cyan)
      wire: "rgba(112,104,150,.30)",      // lines between nodes
      port: "rgba(255,92,158,.6)",        // dots at the line ends
      pulse: "rgba(255,92,158,.95)",      // moving dot on the lines
      pulseGlow: "rgba(255,92,158,.35)",  // glow around the moving dot
      grid: "rgba(16,20,42,.05)",         // background dot grid
      alpha: 0.6                          // overall strength
    };
    /* ===== background canvas colors (dark) ===== */
    var COLORS_DARK = {
      card: "rgba(20,28,52,.92)",
      border: "rgba(255,143,189,.42)",
      border2: "rgba(142,230,246,.34)",
      icon: "rgba(255,163,201,.95)",
      iconAlt: "rgba(142,230,246,.95)",
      wire: "rgba(142,230,246,.34)",
      port: "rgba(255,143,189,.75)",
      pulse: "rgba(142,230,246,1)",
      pulseGlow: "rgba(47,201,232,.45)",
      grid: "rgba(255,255,255,.05)",
      alpha: 0.72
    };

    /* pick the palette that matches the current theme */
    function readColors() {
      var dark = root.getAttribute("data-theme") === "dark";
      pal = dark ? COLORS_DARK : COLORS_LIGHT;
      pal.dark = dark;
    }
    /* re-read the colors (and repaint) whenever the theme button changes data-theme */
    function onThemeChange() {
      readColors();
      if (!running) draw(0, true);
    }
    new MutationObserver(onThemeChange).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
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
  function boot() { try { initNet(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

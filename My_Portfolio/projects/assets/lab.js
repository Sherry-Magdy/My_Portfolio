/* ------------------------------------------------------------------
   Workflow lab — shared pieces + the two chat demos (Orders, Pharmacy)

   Draws, under the try-it chat:
     · an n8n-style execution log that lights up as the visitor types
     · the Google Sheet the workflow reads and writes, editable
     · back-office job cards with their own run buttons
     · an error branch you can trigger by hand

   Text and sample data live in lab-data.js. Scenes for the quiz and
   recruitment pages live in lab-scenes.js.
   ------------------------------------------------------------------ */
(function () {
  var SCENES = (window.PP_SCENES = window.PP_SCENES || {});
  var D = window.PP_LAB || {};

  /* ---------- tiny helpers ---------- */
  function lang() { return document.documentElement.lang === "ar" ? "ar" : "en"; }
  function T(o) { return o ? (o[lang()] || o.en || "") : ""; }
  function E(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function bi(o) {
    if (!o) return "";
    return '<span class="t-en">' + E(o.en || "") + '</span><span class="t-ar">' + E(o.ar || o.en || "") + "</span>";
  }
  function h(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html).trim();
    return d.firstElementChild;
  }
  function fmt(t) {
    var hh = Math.floor(t), mm = Math.round((t - hh) * 60);
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function project() {
    var host = document.getElementById("pp-story") || document.getElementById("pp-shots");
    return host && host.getAttribute("data-project");
  }

  /* ---------- execution log ---------- */
  function execPanel(cfg, clockLabel) {
    var wrap = h(
      '<aside class="lab-panel lab-exec">' +
        '<div class="lab-head"><b>' + bi(cfg.title) + '</b>' +
          '<span class="lab-pill">' + bi(cfg.idle) + "</span></div>" +
        '<div class="lab-body"><div class="lab-nodes"></div>' +
          '<div class="lab-logline" aria-live="polite"></div>' +
          '<div class="lab-tools"><span class="lab-clock">' + E(clockLabel) + " 10:00</span></div>" +
        "</div></aside>"
    );
    var nodesEl = wrap.querySelector(".lab-nodes");
    var pill = wrap.querySelector(".lab-pill");
    var logEl = wrap.querySelector(".lab-logline");
    var clockEl = wrap.querySelector(".lab-clock");
    var rows = [];
    cfg.nodes.forEach(function (n) {
      var row = h('<div class="lab-node"><i class="lab-dot"></i><span>' + bi(n) + "</span><time></time></div>");
      nodesEl.appendChild(row);
      rows.push(row);
    });

    var cur = 0, clock = 10, busy = false, q = [];

    function stamp(row) {
      var t = row.querySelector("time");
      if (t) t.textContent = fmt(clock);
    }
    function setPill(state) {
      pill.className = "lab-pill" + (state ? " is-" + state : "");
      pill.innerHTML = bi(state === "run" ? cfg.running : state === "err" ? cfg.failed : cfg.idle);
    }
    function mark(i, cls) {
      if (!rows[i]) return;
      rows[i].className = "lab-node" + (cls ? " is-" + cls : "");
      if (cls) stamp(rows[i]);
    }
    function runOne(i, cls, done) {
      mark(i, cls || "run");
      setPill(cls === "err" ? "err" : "run");
      setTimeout(function () {
        mark(i, cls === "err" ? "err" : "done");
        done && done();
      }, 340);
    }
    function advanceTo(target, errAt) {
      target = Math.min(target, rows.length - 1);
      var i = cur;
      (function next() {
        if (i > target) { cur = target + 1; setPill(errAt != null ? "err" : "done"); busy = false; flush(); return; }
        runOne(i, i === errAt ? "err" : "run", function () { i += 1; next(); });
      })();
      cur = Math.max(cur, target + 1);
    }
    function flush() {
      if (busy || !q.length) return;
      busy = true;
      var job = q.shift();
      job();
    }
    return {
      el: wrap,
      reset: function () {
        cur = 0; clock = 10; q.length = 0; busy = false;
        rows.forEach(function (r) { r.className = "lab-node"; r.querySelector("time").textContent = ""; });
        logEl.innerHTML = ""; clockEl.textContent = clockLabel + " 10:00";
        setPill("");
      },
      line: function (text, isErr) {
        var s = document.createElement("span");
        if (isErr) s.className = "is-err";
        s.textContent = fmt(clock) + " · " + text;
        logEl.appendChild(s);
        logEl.scrollTop = logEl.scrollHeight;
      },
      tick: function (n) {
        clock += n == null ? 1 : n;
        clockEl.textContent = clockLabel + " " + fmt(clock);
        return fmt(clock);
      },
      now: function () { return fmt(clock); },
      queue: function (fn) { q.push(fn); flush(); },
      to: advanceTo,
      fail: function (i) { mark(i, "err"); setPill("err"); },
      done: function () { setPill("done"); }
    };
  }

  /* ---------- editable sheet ---------- */
  function sheetPanel(cfg, opts) {
    var wrap = h(
      '<div class="lab-panel lab-sheet">' +
        '<div class="lab-head"><b>' + bi(cfg.title) + "</b></div>" +
        '<div class="lab-body"><div class="lab-tabs" role="tablist"></div>' +
          '<div class="lab-tablewrap"></div>' +
          '<p class="lab-sub" style="margin:10px 0 0">' + bi(cfg.note) + "</p>" +
        "</div></div>"
    );
    var tabsEl = wrap.querySelector(".lab-tabs");
    var bodyEl = wrap.querySelector(".lab-tablewrap");
    var active = cfg.tabs[0].id;

    function paintTabs() {
      tabsEl.innerHTML = "";
      cfg.tabs.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "lab-tab";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", t.id === active ? "true" : "false");
        b.innerHTML = bi(t.label);
        b.addEventListener("click", function () { active = t.id; paintTabs(); paintTable(); });
        tabsEl.appendChild(b);
      });
    }
    function paintTable() {
      var tab = cfg.tabs.filter(function (t) { return t.id === active; })[0];
      var data = opts.rows(active);
      bodyEl.innerHTML = "";
      if (!data || !data.length) {
        bodyEl.appendChild(h('<p class="lab-empty">' + bi(cfg.empty) + "</p>"));
        return;
      }
      var head = tab.cols.map(function (c) { return "<th>" + bi(c) + "</th>"; }).join("");
      var rows = data.map(function (row, ri) {
        var cells = row.map(function (cell, ci) {
          var v = cell && cell.v != null ? cell.v : cell;
          var cls = cell && cell.cls ? " class=\"" + cell.cls + "\"" : "";
          if (cell && cell.edit) {
            return "<td" + cls + '><input type="number" min="0" max="999" value="' + E(v) + '" data-r="' + ri + '" data-c="' + ci + '" aria-label="' + E(v) + '"></td>';
          }
          return "<td" + cls + ">" + (cell && cell.html ? cell.html : E(v)) + "</td>";
        }).join("");
        return "<tr>" + cells + "</tr>";
      }).join("");
      bodyEl.appendChild(h('<table class="lab-table"><thead><tr>' + head + "</tr></thead><tbody>" + rows + "</tbody></table>"));
      bodyEl.querySelectorAll("input[data-r]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var val = Math.max(0, Math.min(999, parseInt(inp.value, 10) || 0));
          inp.value = val;
          opts.edit && opts.edit(active, parseInt(inp.getAttribute("data-r"), 10), parseInt(inp.getAttribute("data-c"), 10), val);
        });
      });
    }
    paintTabs(); paintTable();
    return {
      el: wrap,
      repaint: function () { paintTabs(); paintTable(); },
      show: function (id) { active = id; paintTabs(); paintTable(); }
    };
  }

  /* ---------- job cards ---------- */
  function jobsPanel(cfg) {
    var wrap = h('<div class="lab-panel"><div class="lab-body"><div class="lab-jobs"></div></div></div>');
    return { el: wrap, host: wrap.querySelector(".lab-jobs") };
  }
  function jobCard(item) {
    var card = h(
      '<div class="lab-job"><b>' + bi(item.title) + "</b><p>" + bi(item.desc) + "</p>" +
        '<div class="lab-tools"></div><div class="lab-out"></div></div>'
    );
    return { el: card, tools: card.querySelector(".lab-tools"), out: card.querySelector(".lab-out") };
  }
  function btn(label, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "lab-btn" + (cls ? " " + cls : "");
    b.innerHTML = bi(label);
    return b;
  }

  /* ================= chat scenes ================= */
  function chatScene(p) {
    var cfg = D[p];
    var chat = (window.PP_CHAT || {})[p];
    var demo = document.getElementById("pp-demo");
    if (!cfg || !chat || !demo) return;
    var chatEl = demo.querySelector(".pp-demo-chat");
    if (!chatEl) return;

    /* --- stock model, shared with the chat bot through window.PP_STOCK --- */
    var defaults = p === "pharmacy"
      ? { "Panadol Extra 24 tabs": 40, "Augmentin 1g 14 tabs": 6, "Vitamin D3 50000": 22, "Cough syrup 120ml": 3, "Concor 5mg 30 tabs": 15, "Insulin pen": 2 }
      : { "Spanish latte": 40, "Iced latte": 25, "Latte": 30, "Cappuccino": 18, "Americano": 6, "Iced tea": 9, "Espresso": 35, "Butter croissant": 4, "Cheesecake": 12 };
    var expiry = p === "pharmacy"
      ? { "Panadol Extra 24 tabs": 12, "Augmentin 1g 14 tabs": 45, "Vitamin D3 50000": 20, "Cough syrup 120ml": 8, "Concor 5mg 30 tabs": 60, "Insulin pen": 90 }
      : {};
    window.PP_STOCK = window.PP_STOCK || {};
    window.PP_STOCK[p] = defaults;

    var carts = [], orders = [], errs = [];
    var clockLabel = T(cfg.clock.at);

    /* --- 1. chat + execution log side by side --- */
    var grid = h('<div class="lab-chatgrid"></div>');
    chatEl.parentNode.insertBefore(grid, chatEl);
    grid.appendChild(chatEl);

    var ex = execPanel(cfg.exec, clockLabel);
    grid.appendChild(ex.el);

    /* channel toggle + failure switch live under the log */
    var tools = ex.el.querySelector(".lab-tools");
    var chan = { id: "messenger" };
    if (cfg.channel) {
      var chanWrap = h('<span class="lab-sub" style="margin:0">' + bi(cfg.channel.label) + "</span>");
      tools.appendChild(chanWrap);
      cfg.channel.options.forEach(function (o) {
        var b = btn(o.label, "lab-btn--ghost");
        b.addEventListener("click", function () {
          chan.id = o.id;
          tools.querySelectorAll(".lab-btn--ghost").forEach(function (x) { x.style.borderColor = ""; x.style.color = ""; });
          b.style.borderColor = "rgba(47,201,232,.6)";
          b.style.color = "var(--cyan)";
          var first = ex.el.querySelector(".lab-node span");
          if (first) first.innerHTML = bi({ en: o.label.en + " trigger", ar: "تريجر " + o.label.ar });
        });
        tools.appendChild(b);
      });
      tools.querySelector(".lab-btn--ghost").click();
    }
    var armed = false;
    if (cfg.fail) {
      var lab = h('<label class="lab-check"><input type="checkbox"><span>' + bi(cfg.fail.label) + "</span></label>");
      var box = lab.querySelector("input");
      box.addEventListener("change", function () { armed = box.checked; });
      tools.appendChild(lab);
    }

    /* --- 2. the sheet + back-office section --- */
    var sec = h(
      '<section class="lab-section pp-block">' +
        '<div class="pp-sec-head"><h2>' + bi(cfg.jobs.title) + "</h2><p>" + bi(cfg.jobs.note) + "</p></div>" +
        '<div class="lab-jobs-host"></div>' +
        '<div class="lab-sheet-host" style="margin-block-start:14px"></div>' +
      "</section>"
    );
    demo.appendChild(sec);

    var jp = jobsPanel(cfg.jobs);
    sec.querySelector(".lab-jobs-host").appendChild(jp.el);

    function stockRows() {
      return (chat.items || []).map(function (it) {
        var st = window.PP_STOCK[p][it.name.en] || 0;
        if (p === "pharmacy") {
          var d = expiry[it.name.en] || 0;
          return [
            { v: T(it.name) },
            { v: it.price + " " + T(chat.currency) },
            { v: st, edit: true, cls: st < 5 ? "is-low" : "" },
            { v: d, edit: true, cls: d <= 30 ? "is-low" : "" }
          ];
        }
        return [
          { v: T(it.name) },
          { v: it.price + " " + T(chat.currency) },
          { v: st, edit: true, cls: st < 5 ? "is-low" : "" }
        ];
      });
    }
    function rowsFor(tab) {
      if (tab === "menu" || tab === "catalog") return stockRows();
      if (tab === "carts") return carts;
      if (tab === "reservations") return carts;
      if (tab === "orders") return orders;
      return errs;
    }
    var sheet = sheetPanel(cfg.sheet, {
      rows: rowsFor,
      edit: function (tab, r, c, val) {
        var it = chat.items[r];
        if (!it) return;
        if (p === "pharmacy" && c === 3) { expiry[it.name.en] = val; ex.line("Sheet edit: " + T(it.name) + " expiry → " + val + " days"); }
        else { window.PP_STOCK[p][it.name.en] = val; ex.line("Sheet edit: " + T(it.name) + " stock → " + val); }
        sheet.repaint();
      }
    });
    sec.querySelector(".lab-sheet-host").appendChild(sheet.el);

    /* --- 3. job cards --- */
    function addError(what, handled) {
      errs.unshift([{ v: ex.now() }, { v: what }, { v: handled }]);
      sheet.repaint();
    }
    cfg.jobs.items.forEach(function (item) {
      var card = jobCard(item);
      jp.host.appendChild(card.el);
      if (item.presets) {
        item.presets.forEach(function (pre) {
          var b = btn(pre.label, "lab-btn--ghost");
          b.addEventListener("click", function () {
            ex.fail(cfg.exec.nodes.length - 1);
            addError(T(pre.row), T(pre.fix));
            card.out.className = "lab-out is-err";
            card.out.textContent = ex.now() + " · " + T(pre.row) + "\n→ " + T(pre.fix);
            ex.line(T(pre.row) + " → " + T(pre.fix), true);
            setTimeout(function () { ex.done(); }, 1200);
            ex.tick(1);
          });
          card.tools.appendChild(b);
        });
        return;
      }
      var run = btn(item.btn, "lab-btn--run");
      run.addEventListener("click", function () {
        card.out.className = "lab-out";
        var lines = [], out = "";
        if (item.id === "prep") {
          if (!carts.length) { card.out.textContent = T(item.empty); return; }
          var tally = {}, order = [];
          carts.forEach(function (c) {
            if (!c._items) return;
            c._items.forEach(function (l) {
              var key = l.name.en;
              if (!tally[key]) { tally[key] = { n: l.name, q: 0 }; order.push(key); }
              tally[key].q += l.qty;
            });
          });
          order.forEach(function (k) { lines.push("• " + tally[k].q + " × " + T(tally[k].n)); });
          out = T(item.out).replace("{lines}", "\n" + lines.join("\n"));
        } else if (item.id === "reorder") {
          var low = (chat.items || []).filter(function (it) { return (window.PP_STOCK[p][it.name.en] || 0) < 5; });
          if (!low.length) { card.out.textContent = T(item.none); return; }
          low.forEach(function (it) { lines.push("• " + T(it.name) + " — " + (window.PP_STOCK[p][it.name.en] || 0) + " " + T({ en: "left", ar: "باقي" })); });
          out = T(item.out).replace("{n}", low.length).replace("{lines}", "\n" + lines.join("\n"));
        } else if (item.id === "expiry") {
          var soon = (chat.items || []).filter(function (it) { return (expiry[it.name.en] || 999) <= 30; });
          if (!soon.length) { card.out.textContent = T(item.none); return; }
          soon.forEach(function (it) { lines.push("• " + T(it.name) + " — " + expiry[it.name.en] + " " + T({ en: "days left", ar: "يوم باقي" })); });
          out = T(item.out).replace("{n}", soon.length).replace("{lines}", "\n" + lines.join("\n"));
        }
        card.out.textContent = ex.now() + "\n" + out;
        ex.line(T(item.title) + " — " + T({ en: "ran", ar: "اشتغلت" }));
        ex.to(3);
        ex.tick(1);
      });
      card.tools.appendChild(run);
    });

    /* --- 4. react to the chat --- */
    function say(text) {
      var log = chatEl.querySelector(".pp-chat-log");
      if (!log) return;
      var row = document.createElement("div");
      row.className = "pp-msg pp-msg--system";
      row.innerHTML = '<span class="pp-bubble">' + E(text) + "</span>";
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
    }
    document.addEventListener("pp:step", function (e) {
      var d = e.detail || {};
      if (d.project !== p) return;
      if (d.kind === "message") {
        ex.to(2);
        ex.line(T({ en: "Inbound message", ar: "رسالة داخلة" }) + (cfg.channel ? " · " + chan.id : ""));
        if (armed && cfg.fail) {
          armed = false;
          var bx = ex.el.querySelector(".lab-check input");
          if (bx) bx.checked = false;
          setTimeout(function () {
            ex.fail(cfg.exec.nodes.length - 1);
            say(T(cfg.fail.line));
            addError(T(cfg.fail.short), T({ en: "Error branch, kitchen told", ar: "مسار الأخطاء، والمطبخ اتبلّغ" }));
            ex.line(T(cfg.fail.short) + " → " + T({ en: "error branch", ar: "مسار الأخطاء" }), true);
            setTimeout(function () { ex.done(); }, 1400);
          }, 500);
        }
      }
      if (d.kind === "items") {
        ex.to(3);
        if (d.extra) {
          var t = ex.now();
          carts.unshift([
            { v: t },
            { v: d.extra.lines.join(" · ") },
            { v: d.extra.total }
          ]);
          carts[0]._items = d.extra.items;
          sheet.repaint();
          ex.line(T({ en: "Cart row written", ar: "سطر السلة اتكتب" }));
        }
      }
      if (d.kind === "confirm") {
        ex.to(cfg.exec.nodes.length - 1);
        var tm = ex.now();
        orders.unshift([
          { v: d.extra && d.extra.id ? d.extra.id : "—" },
          { v: cfg.channel ? chan.id : "—" },
          { v: d.extra && d.extra.total ? d.extra.total : "—" },
          { v: T({ en: "sent to kitchen", ar: "اتبعت للمطبخ" }), html: '<span class="lab-tag ok">' + bi({ en: "sent to kitchen", ar: "اتبعت للمطبخ" }) + "</span>" }
        ]);
        sheet.repaint();
        ex.line(T({ en: "Order written and sent", ar: "الطلب اتكتب واتبعت" }));
      }
      if (d.kind === "clock") { ex.tick(1); ex.to(3); }
    });

    /* repaint the sheet when the language flips */
    document.addEventListener("pp:lang", function () { setTimeout(function () { sheet.repaint(); }, 40); });
  }

  SCENES["orders-kitchen"] = function () { chatScene("orders-kitchen"); };
  SCENES["pharmacy"] = function () { chatScene("pharmacy"); };

  window.PPLab = { T: T, E: E, bi: bi, h: h, fmt: fmt, btn: btn, project: project, panel: execPanel, sheet: sheetPanel };
})();

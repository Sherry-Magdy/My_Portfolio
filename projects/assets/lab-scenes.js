/* ------------------------------------------------------------------
   Workflow lab — the quiz page (Mozakra) and the recruitment page.

   Mozakra:  lecture → quiz pipeline, the Leitner memory machine,
             the question checker you can try to break, live tracker.
   Recruitment: the three-agent screening run with a match score.

   Text lives in lab-data.js.
   ------------------------------------------------------------------ */
(function () {
  var SCENES = (window.PP_SCENES = window.PP_SCENES || {});
  var D = window.PP_LAB || {};
  var L = window.PPLab;
  var T = L.T, E = L.E, bi = L.bi, h = L.h, btn = L.btn;

  function section(title, note) {
    return h(
      '<section class="lab-section pp-block">' +
        '<div class="pp-sec-head"><h2>' + bi(title) + "</h2><p>" + bi(note) + "</p></div>" +
      "</section>"
    );
  }
  function demoHost() {
    var demo = document.getElementById("pp-demo");
    if (demo) return demo;
    var anchor = document.getElementById("pp-story") || document.getElementById("pp-shots");
    if (!anchor) return null;
    demo = document.createElement("div");
    demo.id = "pp-demo";
    anchor.parentNode.insertBefore(demo, anchor.nextSibling);
    return demo;
  }

  /* ================= Mozakra ================= */
  SCENES["mozakra"] = function () {
    var cfg = D.mozakra, host = demoHost();
    if (!cfg || !host) return;

    /* ---------- 1. pipeline + tracker ---------- */
    var s1 = section(cfg.pipeline.title, cfg.pipeline.note);
    s1.appendChild(
      h(
        '<div class="lab-grid2">' +
          '<div class="lab-panel"><div class="lab-head"><b>' + bi({ en: "Teacher workflow", ar: "وورك فلو المدرّس" }) + "</b>" +
            '<span class="lab-pill">' + bi({ en: "idle", ar: "مستني" }) + "</span></div>" +
            '<div class="lab-body"><div class="lab-nodes"></div>' +
            '<div class="lab-out"></div>' +
            '<div class="lab-tools"><button type="button" class="lab-btn lab-btn--run" data-run></button>' +
            '<button type="button" class="lab-btn lab-btn--ghost" data-reset></button></div></div></div>' +
          '<div class="lab-panel"><div class="lab-head"><b>' + bi(cfg.tracker.title) + "</b></div>" +
            '<div class="lab-body"><div class="lab-tiles"></div>' +
            '<p class="lab-sub" style="margin-block:14px 8px">' + bi(cfg.memory.bar) + "</p>" +
            '<div class="lab-bar"><i></i><i></i><i></i><i></i></div>' +
            '<div class="lab-legend"></div>' +
            '<p class="lab-sub" style="margin:12px 0 0">' + bi(cfg.tracker.footnote) + "</p></div></div>" +
        "</div>"
      )
    );
    host.appendChild(s1);

    var nodesEl = s1.querySelector(".lab-nodes");
    var pill = s1.querySelector(".lab-pill");
    var outEl = s1.querySelector(".lab-out");
    var runBtn = s1.querySelector("[data-run]");
    var resetBtn = s1.querySelector("[data-reset]");
    runBtn.innerHTML = bi(cfg.pipeline.run);
    resetBtn.innerHTML = bi(cfg.pipeline.reset);
    var nodes = cfg.pipeline.nodes.map(function (n) {
      var row = h('<div class="lab-node"><i class="lab-dot"></i><span>' + bi(n) + "</span><time></time></div>");
      nodesEl.appendChild(row);
      return row;
    });
    var tilesEl = s1.querySelector(".lab-tiles");
    var barEl = s1.querySelector(".lab-bar");
    var legendEl = s1.querySelector(".lab-legend");

    var st = { day: 0, answered: 0, right: 0, lectures: 1, bank: 12, students: 24, mastery: 45, boxes: [[], [], [], []] };
    for (var i = 1; i <= 12; i++) st.boxes[0].push("Q" + i);

    function paintTracker() {
      var mastered = st.boxes[2].length + st.boxes[3].length;
      var vals = { lectures: st.lectures, bank: st.bank, students: st.students, avg: st.mastery + "%" };
      tilesEl.innerHTML = cfg.tracker.tiles.map(function (t) {
        return '<div class="lab-tile"><strong>' + E(vals[t.id]) + "</strong><span>" + bi(t.label) + "</span></div>";
      }).join("");
      var total = 12;
      barEl.innerHTML = st.boxes.map(function (b) {
        return '<i style="width:' + (b.length / total) * 100 + '%"></i>';
      }).join("");
      legendEl.innerHTML = cfg.memory.boxes.map(function (b, k) {
        return "<span><i style=\"background:" + ["var(--pink)", "#f2b544", "var(--cyan)", "#35c98a"][k] + '"></i>' + bi(b) + ": " + st.boxes[k].length + "</span>";
      }).join("");
    }

    function runPipeline() {
      runBtn.disabled = true;
      nodes.forEach(function (n) { n.className = "lab-node"; });
      var k = 0;
      (function next() {
        if (k >= nodes.length) {
          pill.className = "lab-pill is-done";
          pill.innerHTML = bi({ en: "done", ar: "خلص" });
          outEl.textContent = T(cfg.pipeline.result);
          st.lectures = 2; st.bank = 17; paintTracker();
          runBtn.disabled = false;
          return;
        }
        pill.className = "lab-pill is-run";
        pill.innerHTML = bi({ en: "running", ar: "بيشتغل" });
        nodes[k].className = "lab-node is-run";
        setTimeout(function () {
          nodes[k].className = "lab-node is-done";
          nodes[k].querySelector("time").textContent = "0" + Math.min(9, k + 1) + "s";
          k += 1;
          next();
        }, 520);
      })();
    }
    runBtn.addEventListener("click", runPipeline);
    resetBtn.addEventListener("click", function () {
      nodes.forEach(function (n) { n.className = "lab-node"; n.querySelector("time").textContent = ""; });
      pill.className = "lab-pill";
      pill.innerHTML = bi({ en: "idle", ar: "مستني" });
      outEl.textContent = "";
      st.lectures = 1; st.bank = 12; paintTracker();
    });

    /* ---------- 2. memory machine ---------- */
    var s2 = section(cfg.memory.title, cfg.memory.note);
    s2.appendChild(
      h(
        '<div class="lab-panel"><div class="lab-body">' +
          '<div class="lab-boxes"></div>' +
          '<div class="lab-tools" style="margin-block-start:14px">' +
            '<button type="button" class="lab-btn lab-btn--run" data-play></button>' +
            '<button type="button" class="lab-btn lab-btn--ghost" data-day></button>' +
            '<button type="button" class="lab-btn lab-btn--ghost" data-reset></button>' +
            '<label class="lab-check" style="margin-inline-start:auto">' + bi(cfg.memory.mastery) +
              '<input type="range" min="10" max="95" step="5" value="45" data-mastery>' +
              '<b data-mval style="font-family:var(--font-mono);font-size:.68rem;color:var(--cyan)">45%</b></label>' +
          "</div>" +
          '<div class="lab-tiles" style="margin-block:14px 8px"></div>' +
          '<p class="lab-sub" style="margin:0 0 6px">' + bi(cfg.memory.bar) + "</p>" +
          '<div class="lab-bar"><i></i><i></i><i></i><i></i></div>' +
          '<div class="lab-days" data-days></div>' +
        "</div></div>"
      )
    );
    host.appendChild(s2);

    var boxesEl = s2.querySelector(".lab-boxes");
    var playBtn = s2.querySelector("[data-play]");
    var dayBtn = s2.querySelector("[data-day]");
    var resetM = s2.querySelector("[data-reset]");
    var rangeEl = s2.querySelector("[data-mastery]");
    var mval = s2.querySelector("[data-mval]");
    var tilesM = s2.querySelector(".lab-tiles");
    var barM = s2.querySelector(".lab-bar");
    var daysEl = s2.querySelector("[data-days]");
    playBtn.innerHTML = bi(cfg.memory.play);
    dayBtn.innerHTML = bi(cfg.memory.day);
    resetM.innerHTML = bi(cfg.memory.reset);

    function paintBoxes() {
      boxesEl.innerHTML = "";
      cfg.memory.boxes.forEach(function (b, k) {
        var box = h('<div class="lab-box"><h4>' + bi(b) + "</h4><small>" + bi(b.sub) + '</small><div class="lab-chips"></div></div>');
        var chips = box.querySelector(".lab-chips");
        st.boxes[k].forEach(function (c) { chips.appendChild(h('<span class="lab-chip">' + E(c) + "</span>")); });
        boxesEl.appendChild(box);
      });
      var vals = {
        day: st.day,
        mastered: st.boxes[2].length + st.boxes[3].length,
        answered: st.answered,
        streak: st.right
      };
      tilesM.innerHTML = cfg.memory.tiles.map(function (t) {
        return '<div class="lab-tile"><strong>' + E(vals[t.id]) + "</strong><span>" + bi(t.label) + "</span></div>";
      }).join("");
      var total = 12;
      barM.innerHTML = st.boxes.map(function (b) { return '<i style="width:' + (b.length / total) * 100 + '%"></i>'; }).join("");
      paintTracker();
    }

    function stepDay() {
      st.day += 1;
      var due = [];
      st.boxes.forEach(function (b, k) {
        var every = [1, 2, 7, 14][k];
        if (st.day % every === 0) b.forEach(function (c) { due.push({ card: c, box: k }); });
      });
      var ok = 0, no = 0;
      due.forEach(function (d) {
        var arr = st.boxes[d.box];
        var at = arr.indexOf(d.card);
        if (at > -1) arr.splice(at, 1);
        if (Math.random() * 100 < st.mastery) { ok += 1; st.boxes[Math.min(3, d.box + 1)].push(d.card); }
        else { no += 1; st.boxes[0].push(d.card); }
      });
      st.answered += due.length;
      st.right += ok;
      var line = document.createElement("span");
      line.textContent = T(cfg.memory.dayLine).replace("{d}", st.day).replace("{n}", due.length).replace("{ok}", ok).replace("{no}", no);
      daysEl.appendChild(line);
      while (daysEl.children.length > 4) daysEl.removeChild(daysEl.firstChild);
      daysEl.scrollTop = daysEl.scrollHeight;
      paintBoxes();
    }
    function resetMemory() {
      st.day = 0; st.answered = 0; st.right = 0; st.boxes = [[], [], [], []];
      for (var k = 1; k <= 12; k++) st.boxes[0].push("Q" + k);
      daysEl.innerHTML = "<span>" + E(T(cfg.memory.start)) + "</span>";
      paintBoxes();
    }
    dayBtn.addEventListener("click", stepDay);
    resetM.addEventListener("click", resetMemory);
    rangeEl.addEventListener("input", function () {
      st.mastery = parseInt(rangeEl.value, 10);
      mval.textContent = st.mastery + "%";
      paintTracker();
    });
    playBtn.addEventListener("click", function () {
      playBtn.disabled = true;
      var n = 0;
      (function tick() {
        if (n >= 30) { playBtn.disabled = false; return; }
        stepDay(); n += 1;
        setTimeout(tick, 130);
      })();
    });
    resetMemory();

    /* ---------- 3. checker ---------- */
    var s3 = section(cfg.checker.title, cfg.checker.note);
    s3.appendChild(
      h(
        '<div class="lab-check-grid">' +
          '<div class="lab-panel"><div class="lab-body">' +
            '<div class="lab-tools" style="margin:0 0 12px"></div>' +
            '<div class="lab-form">' +
              '<label>' + bi(cfg.checker.fields.q) + '<input data-q maxlength="140"></label>' +
              '<div class="lab-opts">' +
                "<label>" + bi(cfg.checker.fields.a) + '<input data-o="0" maxlength="70"></label>' +
                "<label>" + bi(cfg.checker.fields.b) + '<input data-o="1" maxlength="70"></label>' +
                "<label>" + bi(cfg.checker.fields.c) + '<input data-o="2" maxlength="70"></label>' +
                "<label>" + bi(cfg.checker.fields.d) + '<input data-o="3" maxlength="70"></label>' +
              "</div>" +
              '<label>' + bi(cfg.checker.fields.answer) +
                '<select data-ans><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label>' +
              '<div class="lab-tools"><button type="button" class="lab-btn lab-btn--run" data-check></button></div>' +
            "</div>" +
          "</div></div>" +
          '<div class="lab-verdict" data-verdict></div>' +
        "</div>"
      )
    );
    host.appendChild(s3);

    var qIn = s3.querySelector("[data-q]");
    var oIns = s3.querySelectorAll("[data-o]");
    var ansSel = s3.querySelector("[data-ans]");
    var verdict = s3.querySelector("[data-verdict]");
    var presetHost = s3.querySelector(".lab-tools");
    var checkBtn = s3.querySelector("[data-check]");
    checkBtn.innerHTML = bi(cfg.checker.fields.check);
    var S = cfg.checker.sample;
    var presets = {
      good: [T(S.q), T(S.a), T(S.b), T(S.c), T(S.d), 0],
      three: [T(S.q), T(S.a), T(S.b), T(S.c), "", 0],
      dupe: [T(S.q), T(S.a), T(S.b), T(S.b), T(S.d), 0],
      all: [T(S.q), T(S.a), T(S.b), T(S.c), T({ en: "All of the above", ar: "كل ما سبق" }), 0]
    };
    function fill(id) {
      var v = presets[id];
      qIn.value = v[0];
      oIns.forEach(function (inp, k) { inp.value = v[k + 1]; });
      ansSel.value = String(v[5]);
      verdict.className = "lab-verdict";
      verdict.innerHTML = "<p>" + bi(cfg.checker.hint) + "</p>";
    }
    cfg.checker.presets.forEach(function (p) {
      var b = btn(p.label, "lab-btn--ghost");
      b.addEventListener("click", function () { fill(p.id); });
      presetHost.appendChild(b);
    });
    function check() {
      var opts = [];
      oIns.forEach(function (i) { opts.push(i.value.trim()); });
      var problems = [];
      var filled = opts.filter(function (o) { return o; }).length;
      if (filled < 4) problems.push(T(cfg.checker.rules.options));
      else if (opts.some(function (o) { return !o; })) problems.push(T(cfg.checker.rules.blank));
      var low = opts.map(function (o) { return o.toLowerCase(); });
      if (low.some(function (o, k) { return o && low.indexOf(o) !== k; })) problems.push(T(cfg.checker.rules.dupe));
      if (low.some(function (o) { return /all of the above|كل ما سبق/.test(o); })) problems.push(T(cfg.checker.rules.all));
      if (!opts[parseInt(ansSel.value, 10)]) problems.push(T(cfg.checker.rules.answer));
      if (qIn.value.trim().length < 12) problems.push(T(cfg.checker.rules.short));
      var ok = problems.length === 0;
      verdict.className = "lab-verdict " + (ok ? "is-ok" : "is-bad");
      verdict.innerHTML = "<b>" + bi(ok ? cfg.checker.kept : cfg.checker.rejected) + "</b>" +
        (ok ? "<p>" + bi(cfg.checker.keptLine) + "</p>" : "<ul>" + problems.map(function (p) { return "<li>" + E(p) + "</li>"; }).join("") + "</ul>");
    }
    checkBtn.addEventListener("click", check);
    fill("good");

    /* ---------- 4. build it yourself ---------- */
    var s4 = section(cfg.steps.title, cfg.steps.note);
    s4.appendChild(
      h(
        '<div class="lab-jobs">' +
          cfg.steps.items.map(function (it, k) {
            return '<div class="lab-job"><b>' + (k + 1) + ". " + bi(it.t) + "</b><p>" + bi(it.d) + "</p></div>";
          }).join("") +
        "</div>"
      )
    );
    host.appendChild(s4);
  };

  /* ================= Recruitment ================= */
  SCENES["recruitment"] = function () {
    var cfg = D.recruitment, host = demoHost();
    if (!cfg || !host) return;
    var c = cfg.coach;

    var s1 = section(c.title, c.note);
    s1.appendChild(
      h(
        '<div class="lab-grid2">' +
          '<div class="lab-panel"><div class="lab-head"><b>' + bi({ en: "Screening run", ar: "تشغيل الفرز" }) + "</b>" +
            '<span class="lab-pill">' + bi({ en: "idle", ar: "مستني" }) + "</span></div>" +
            '<div class="lab-body">' +
              '<div class="lab-tools" style="margin:0 0 12px" data-samples></div>' +
              '<div data-orch style="margin-block-end:10px"></div>' +
              '<div class="lab-agents" data-agents></div>' +
              '<div class="lab-tools"><button type="button" class="lab-btn lab-btn--run" data-run></button>' +
              '<button type="button" class="lab-btn lab-btn--ghost" data-reset></button></div>' +
              '<div data-result style="margin-block-start:14px"></div>' +
            "</div></div>" +
          '<div class="lab-panel"><div class="lab-head"><b>' + bi(c.role.name) + "</b></div>" +
            '<div class="lab-body"><p class="lab-sub">' + bi(c.role.note) + "</p>" +
              '<div class="lab-req">' +
                "<div><p class=\"lab-sub\">" + bi(c.role.mustTitle) + "</p><ul>" +
                  c.role.must.map(function (m) { return '<li class="is-must"><i>✓</i><span>' + bi(m) + "</span></li>"; }).join("") +
                "</ul></div>" +
                "<div><p class=\"lab-sub\">" + bi(c.role.niceTitle) + "</p><ul>" +
                  c.role.nice.map(function (m) { return '<li class="is-nice"><i>○</i><span>' + bi(m) + "</span></li>"; }).join("") +
                "</ul></div>" +
              "</div></div></div>" +
        "</div>"
      )
    );
    host.appendChild(s1);

    var sampleHost = s1.querySelector("[data-samples]");
    var agentsHost = s1.querySelector("[data-agents]");
    var orchHost = s1.querySelector("[data-orch]");
    var runBtn = s1.querySelector("[data-run]");
    var resetBtn = s1.querySelector("[data-reset]");
    var pill = s1.querySelector(".lab-pill");
    var resultHost = s1.querySelector("[data-result]");
    runBtn.innerHTML = bi(c.run);
    resetBtn.innerHTML = bi(c.reset);

    var picked = "strong";
    c.samples.forEach(function (s) {
      var b = btn(s.label, "lab-btn--ghost");
      b.addEventListener("click", function () {
        picked = s.id;
        sampleHost.querySelectorAll(".lab-btn").forEach(function (x) { x.style.borderColor = ""; x.style.color = ""; });
        b.style.borderColor = "rgba(47,201,232,.6)";
        b.style.color = "var(--cyan)";
        reset();
      });
      sampleHost.appendChild(b);
      if (s.id === picked) b.style.borderColor = "rgba(47,201,232,.6)", b.style.color = "var(--cyan)";
    });

    function cardHTML(a, state) {
      var s = (state && state[a.id]) || "idle";
      var label = s === "run" ? { en: "working", ar: "بيشتغل" } : s === "done" ? a.done : a.idle;
      return '<div class="lab-agent' + (s === "run" ? " is-run" : s === "done" ? " is-done" : "") + '">' +
        '<div class="lab-agent-top"><b>' + bi(a.name) + '</b><span class="lab-pill' +
          (s === "run" ? " is-run" : s === "done" ? " is-done" : "") + '">' + bi(label) + "</span></div>" +
        '<p>' + bi(a.does) + "</p><small>" + E(a.model) + "</small></div>";
    }
    function paintAgents(state) {
      var orch = c.agents.filter(function (a) { return a.id === "orchestrator"; })[0];
      orchHost.innerHTML = orch ? cardHTML(orch, state) : "";
      agentsHost.innerHTML = c.agents.filter(function (a) { return a.id !== "orchestrator"; })
        .map(function (a) { return cardHTML(a, state); }).join("");
    }
    function reset() {
      paintAgents(null);
      pill.className = "lab-pill";
      pill.innerHTML = bi({ en: "idle", ar: "مستني" });
      resultHost.innerHTML = '<p class="lab-sub" style="margin:0">' + bi(c.labels.idleHint) + "</p>";
      runBtn.disabled = false;
    }

    function run() {
      var res = c.results[picked];
      runBtn.disabled = true;
      var order = ["orchestrator", "matcher", "letter", "interview"];
      var state = {};
      var k = 0;
      (function next() {
        if (k >= order.length) {
          pill.className = "lab-pill is-done";
          pill.innerHTML = bi({ en: "done", ar: "خلص" });
          showResult(res);
          runBtn.disabled = false;
          return;
        }
        state[order[k]] = "run";
        paintAgents(state);
        pill.className = "lab-pill is-run";
        pill.innerHTML = bi({ en: "running", ar: "بيشتغل" });
        setTimeout(function () {
          state[order[k]] = "done";
          paintAgents(state);
          k += 1;
          next();
        }, 620);
      })();
    }
    function showResult(res) {
      resultHost.innerHTML =
        '<div class="lab-score"><b>' + res.score + '</b><span>' + bi(c.labels.score) + " · " + bi(res.verdict) + "</span></div>" +
        '<div class="lab-meter"><i></i></div>' +
        '<div class="lab-req" style="margin-block-start:12px">' +
          '<div><p class="lab-sub">' + bi(c.labels.hit) + "</p><ul>" +
            res.hit.map(function (x) { return '<li class="is-must"><i>✓</i><span>' + bi(x) + "</span></li>"; }).join("") + "</ul></div>" +
          '<div><p class="lab-sub">' + bi(c.labels.gap) + "</p><ul>" +
            res.gap.map(function (x) { return '<li class="is-nice"><i>!</i><span>' + bi(x) + "</span></li>"; }).join("") + "</ul></div>" +
        "</div>" +
        '<p class="lab-out" style="color:var(--ink-soft)">' + bi(c.labels.next) + ": " + bi(res.next) + "</p>";
      var meter = resultHost.querySelector(".lab-meter i");
      setTimeout(function () { meter.style.width = res.score + "%"; }, 40);
    }
    runBtn.addEventListener("click", run);
    resetBtn.addEventListener("click", reset);
    reset();

    /* ---------- what happens next ---------- */
    var s2 = section(cfg.steps.title);
    s2.appendChild(
      h(
        '<div class="lab-panel"><div class="lab-body"><div class="lab-steps">' +
          cfg.steps.items.map(function (it) {
            return "<div class=\"lab-step\"><div><b>" + bi(it.t) + "</b><span>" + bi(it.d) + "</span></div></div>";
          }).join("") +
        "</div></div></div>"
      )
    );
    host.appendChild(s2);
  };

  /* ---------- boot ---------- */
  function boot() {
    var p = L.project();
    if (p && SCENES[p]) {
      try { SCENES[p](); } catch (err) { if (window.console) console.error("lab:", err); }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

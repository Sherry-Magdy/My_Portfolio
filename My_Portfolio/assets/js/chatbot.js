/* ------------------------------------------------------------------
   AI portfolio assistant — front-end widget.
   Talks to /api/chat (serverless function). The API key never
   reaches the browser.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var fab = document.getElementById("chat-fab");
  var panel = document.getElementById("chat-panel");
  var closeBtn = document.getElementById("chat-close");
  var body = document.getElementById("chat-body");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var sendBtn = panel ? panel.querySelector(".chat-send") : null;
  var suggestBox = document.getElementById("chat-suggest");
  if (!fab || !panel || !body || !form || !input) return;

  var history = [];
  var greeted = false;
  var pending = false;

  function t(key) {
    return window.t ? window.t(key) : "";
  }
  function lang() {
    return window.getLang ? window.getLang() : "en";
  }

  function bubble(text, cls) {
    var el = document.createElement("div");
    el.className = "msg " + cls;
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }

  function loadingBubble() {
    var el = document.createElement("div");
    el.className = "msg bot loading";
    el.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }

  function renderSuggestions() {
    if (!suggestBox) return;
    suggestBox.innerHTML = "";
    ["chat.suggest1", "chat.suggest2", "chat.suggest3"].forEach(function (key) {
      var label = t(key);
      if (!label) return;
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function () {
        ask(label);
      });
      suggestBox.appendChild(b);
    });
  }

  function greet(force) {
    if (greeted && !force) return;
    greeted = true;
    body.innerHTML = "";
    bubble(t("chat.greeting"), "bot");
    renderSuggestions();
  }

  function open() {
    panel.hidden = false;
    fab.classList.add("is-open");
    fab.setAttribute("aria-expanded", "true");
    greet();
    setTimeout(function () { input.focus(); }, 120);
  }
  function close() {
    panel.hidden = true;
    fab.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
    fab.focus();
  }

  fab.addEventListener("click", function () {
    if (panel.hidden) open(); else close();
  });
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) close();
  });

  function setPending(on) {
    pending = on;
    if (sendBtn) sendBtn.disabled = on;
  }

  function ask(text) {
    text = (text || "").trim();
    if (!text || pending) return;
    if (suggestBox) suggestBox.innerHTML = "";

    bubble(text, "user");
    history.push({ role: "user", content: text });
    input.value = "";
    setPending(true);
    var loader = loadingBubble();

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: text,
        lang: lang(),
        history: history.slice(-8)
      })
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { ok: res.ok, status: res.status, data: data };
        });
      })
      .then(function (r) {
        loader.remove();
        if (!r.ok) {
          if (r.status === 503 || r.status === 404 || r.status === 501) {
            bubble(t("chat.notConfigured"), "err");
          } else {
            bubble(t("chat.error"), "err");
          }
          return;
        }
        var reply = (r.data && r.data.reply ? String(r.data.reply) : "").trim();
        if (!reply) { bubble(t("chat.error"), "err"); return; }
        bubble(reply, "bot");
        history.push({ role: "assistant", content: reply });
      })
      .catch(function () {
        loader.remove();
        bubble(t("chat.notConfigured"), "err");
      })
      .then(function () {
        setPending(false);
        input.focus();
      });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
  });

  window.Chatbot = {
    onLangChange: function () {
      renderSuggestions();
      if (!panel.hidden) {
        // refresh greeting if the conversation hasn't started
        if (history.length === 0) greet(true);
        input.placeholder = t("chat.placeholder");
      }
    }
  };
})();

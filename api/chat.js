/* ------------------------------------------------------------------
   POST /api/chat   →  { reply: "..." }
   GET  /api/chat   →  health check (no key is ever returned)
   GET  /api/chat?ping=1 → sends one tiny message to Groq to prove the
                           whole chain works (key + model + network)

   Serverless function (Vercel, Node runtime). The API key stays here.

   Env vars:
     GROQ_API_KEY   required
     GROQ_MODEL     optional — a model id to try first
   ------------------------------------------------------------------ */
const { buildSystemPrompt } = require("./profile");

const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const MODELS_ENDPOINT = "https://api.groq.com/openai/v1/models";
const MAX_MESSAGE = 800;

/* Groq retires model ids from time to time (llama-3.3-70b-versatile was
   shut down on 16 Aug 2026). We try the configured model first, then the
   current production models, so a retirement never takes the chat down. */
const MODELS = [
  process.env.GROQ_MODEL,
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b"
].filter(Boolean);

/* best-effort in-memory rate limit (per warm instance) */
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = hits.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) { entry.count = 0; entry.start = now; }
  entry.count += 1;
  hits.set(ip, entry);
  if (hits.size > 500) hits.clear();
  return entry.count > 40;
}

function cleanHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, MAX_MESSAGE) }));
}

/* one chat completion, with a model fallback chain */
async function complete(key, messages, opts) {
  const o = opts || {};
  const tries = [];
  MODELS.forEach((model) => {
    if (o.maxTokens === false) tries.push({ model, body: { model, messages } });
    else tries.push({ model, body: { model, messages, max_completion_tokens: o.maxTokens || 300 } });
  });

  let last = { status: 0, detail: "", model: MODELS[0] };

  for (const t of tries) {
    let upstream;
    try {
      upstream = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify(
          Object.assign({}, t.body, { temperature: 0.3, top_p: 0.9 })
        )
      });
    } catch (err) {
      return { ok: false, status: 0, detail: "network: " + (err && err.message), model: t.model };
    }

    if (upstream.ok) {
      const data = await upstream.json().catch(() => null);
      const reply =
        data && data.choices && data.choices[0] && data.choices[0].message
          ? String(data.choices[0].message.content || "").trim()
          : "";
      if (reply) return { ok: true, reply, model: t.model };
      last = { status: 502, detail: "empty reply", model: t.model };
      continue;
    }

    const detail = await upstream.text().catch(() => "");
    last = { status: upstream.status, detail: String(detail).slice(0, 300), model: t.model };
    console.error("groq_error", upstream.status, t.model, last.detail);

    /* a retired or unknown model id: try the next one */
    if (upstream.status === 404 || /model|does not exist|decommission|deprecat/i.test(last.detail)) continue;
    /* a token-cap parameter the model rejects: retry once without it */
    if (upstream.status === 400 && /max_completion_tokens|max_tokens/i.test(last.detail)) {
      const retry = await complete(key, messages, { maxTokens: false });
      return retry;
    }
    /* auth or rate limit: no point trying another model */
    return { ok: false, status: upstream.status, detail: last.detail, model: t.model };
  }

  return { ok: false, status: last.status, detail: last.detail, model: last.model };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    return res.status(204).end();
  }

  const key = process.env.GROQ_API_KEY;
  const url = String(req.url || "");
  const wantsPing = /[?&]ping=1/.test(url) || (req.query && String(req.query.ping) === "1");

  /* ---------- GET: health check you can open in a browser ---------- */
  if (req.method === "GET") {
    const out = {
      ok: false,
      service: "portfolio-chat",
      configured: Boolean(key),
      models_tried: MODELS
    };
    if (!key) {
      out.hint = "Set GROQ_API_KEY in Vercel → Settings → Environment Variables, then redeploy.";
      return res.status(503).json(out);
    }
    try {
      const r = await fetch(MODELS_ENDPOINT, {
        headers: { Authorization: `Bearer ${key}` }
      });
      out.key_status = r.status;
      if (!r.ok) {
        out.hint = "Groq rejected the key. Create a new one at console.groq.com/keys and update GROQ_API_KEY.";
        return res.status(502).json(out);
      }
      const list = await r.json().catch(() => null);
      out.available_models = ((list && list.data) || []).map((m) => m.id).slice(0, 40);
    } catch (err) {
      out.hint = "Could not reach Groq from this deployment.";
      out.detail = String(err && err.message);
      return res.status(502).json(out);
    }

    if (wantsPing) {
      const p = await complete(key, [
        { role: "user", content: "Reply with the single word: OK" }
      ], { maxTokens: 8 });
      out.ping = p.ok ? { ok: true, model: p.model, reply: p.reply } : { ok: false, status: p.status, detail: p.detail, model: p.model };
      out.ok = p.ok;
      out.model = p.model;
      return res.status(p.ok ? 200 : 502).json(out);
    }

    out.ok = true;
    out.model = MODELS[0];
    return res.status(200).json(out);
  }

  /* ---------- POST: the chat itself ---------- */
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  if (!key) return res.status(503).json({ error: "not_configured" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) return res.status(400).json({ error: "empty_message" });
  if (message.length > MAX_MESSAGE) return res.status(413).json({ error: "message_too_long" });

  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    (req.socket && req.socket.remoteAddress) ||
    "unknown";
  if (rateLimited(ip)) return res.status(429).json({ error: "rate_limited" });

  const lang = body.lang === "ar" ? "ar" : "en";
  const messages = [
    { role: "system", content: buildSystemPrompt(lang) },
    ...cleanHistory(body.history).slice(0, -1),
    { role: "user", content: message }
  ];

  const result = await complete(key, messages, { maxTokens: 300 });

  if (result.ok) {
    res.setHeader("X-Chat-Model", result.model);
    return res.status(200).json({ reply: result.reply });
  }

  /* 401/403 from Groq means the key is wrong: the visitor should see the
     "not configured" message, not a generic failure. */
  if (result.status === 401 || result.status === 403) {
    return res.status(503).json({ error: "not_configured" });
  }
  if (result.status === 429) {
    return res.status(429).json({ error: "rate_limited" });
  }
  return res.status(502).json({ error: "upstream_error" });
};

/* ------------------------------------------------------------------
   POST /api/chat  →  { reply: "..." }
   Serverless function (Vercel). The API key stays on the server.

   Env vars:
     GROQ_API_KEY   required
     GROQ_MODEL     optional (default below)
   ------------------------------------------------------------------ */
const { buildSystemPrompt } = require("./profile");

const MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const MAX_MESSAGE = 800;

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

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return res.status(503).json({ error: "not_configured" });
  }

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

  try {
    const upstream = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 400,
        top_p: 0.9
      })
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      console.error("groq_error", upstream.status, detail.slice(0, 400));
      return res.status(502).json({ error: "upstream_error" });
    }

    const data = await upstream.json();
    const reply =
      data && data.choices && data.choices[0] && data.choices[0].message
        ? String(data.choices[0].message.content || "").trim()
        : "";

    if (!reply) return res.status(502).json({ error: "empty_reply" });
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("chat_failure", err && err.message);
    return res.status(502).json({ error: "upstream_error" });
  }
};

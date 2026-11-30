# Sherry Magdy — Portfolio

A bilingual (English / Arabic), light-and-dark personal portfolio built with plain HTML, CSS and JavaScript — plus one small serverless function for the AI chatbot.

No build step. No framework. Open it and it works.

---

## What's inside

```
index.html                 the page
assets/css/styles.css      all styling (design tokens at the top)
assets/js/data.js          ← EDIT HERE: projects + certificates
assets/js/i18n.js          ← EDIT HERE: every piece of text, EN + AR
assets/js/main.js          theme, language, nav, background canvas, rendering
assets/js/chatbot.js       the chat widget (front end)
api/chat.js                serverless function that talks to the AI model
api/profile.js             ← EDIT HERE: what the chatbot knows about you
assets/img/                photo, certificates, favicon, logo
vercel.json                caching headers
.env.example               the one variable you need to set
```

---

## The n8n projects hub

`projects/` holds a small site of its own: a hub page plus one page per project (Orders & Kitchen, Mozakra, Pharmacy assistant, Recruitment pipeline). The n8n card on the main page links to it.

```
projects/index.html          the hub (four cards)
projects/orders-kitchen.html
projects/mozakra.html
projects/pharmacy.html
projects/recruitment.html
projects/assets/projects.css diagram + page styling
projects/assets/projects.js  theme, language, tabs, zoom, live-link check
projects/assets/demo-links.js  ← EDIT HERE: the live demo links
projects/assets/gallery.js     ← EDIT HERE: screenshots + write-up per project
projects/assets/other-projects.js  ← EDIT HERE: the small "other projects" cards
projects/downloads/          clean .json exports (one per workflow)
```

Every workflow diagram on those pages is generated from the real n8n export, so the nodes and the links between them are exactly what runs. Credentials, spreadsheet ids, chat ids and keys were stripped before anything was written.

### What you still need to fill

1. **Live demo links** — `projects/assets/demo-links.js`. Paste a URL next to each key. The page checks it when it opens: reachable shows a green **Live** badge and the button opens the form; unreachable shows **Offline** with a static preview of the form. Leave `""` to keep a labelled placeholder.
2. **Already wired:** the kitchen form, the application form and the Mozakra quiz page point at your ngrok links. The quiz webhook needs `?quiz=…&t=…` (the values the workflow emails to each student), so opening it bare shows the workflow's own "link not valid" page — that is expected, the badge only tells you the tunnel answered.
3. **Chat + Telegram slots (orders + pharmacy):** there is no page to embed for Instagram or WhatsApp, so those cards show a static chat preview and a link slot. Fill `instagram` with an `m.me/...` link and `whatsapp` with a `wa.me/20...` link. Every project that uses Telegram (orders & kitchen, pharmacy) also has a `telegram` slot for a `t.me/...` bot link. All of them stay labelled placeholders until you fill them.
4. **Kitchen form and application form** need your n8n instance and the ngrok agent running on the same ngrok account. The free `*.ngrok-free.dev` domain stays the same across restarts, so those two lines only need editing if you change account or domain.
5. **Card cover** — already in place: `assets/img/n8n-projects.jpg`. To change it, drop a new file with the same name, or set `image: ""` in `data.js` to get the placeholder back.
6. **Card link** — it points at `projects/index.html` by default. Replace `url` in `data.js` with a full URL if you ever want it to open something else.
7. **Screenshots and the write-up** — `projects/assets/gallery.js`. Put the images in `projects/assets/gallery/<project>/`, then fill: `workflow` (one wide screenshot of the workflow open in n8n), `outputs` (a list of the screenshots showing what it produces), and the short write-up `problem` / `built` / `tools`. Anything left empty is simply not rendered, so the pages look finished right now and fill in as you send images.
8. **Other projects** — `projects/assets/other-projects.js`. One object per small card (title, one line, optional image and link). The whole section stays hidden while the list is empty.

### Adding screenshots later

Both files are plain lists — no build step. Save the image, paste its path, reload the page. A path that points at a missing file is dropped silently instead of showing a broken image.

### If you don't want the exports public

Delete `projects/downloads/` and the two download links in each project page (`<ul class="pp-dl">`). Nothing else breaks.

---

## Run it locally

```bash
# from this folder
python3 -m http.server 8000
# open http://localhost:8000
```

The page works fully this way except the chatbot, which needs its server function (it will say it isn't connected yet).

To run the chatbot locally too:

```bash
npm i -g vercel
vercel dev          # asks you to log in the first time
```

`vercel dev` serves the page **and** `/api/chat` on one port.

---

## Deploy (Vercel, free)

1. Create a free account at vercel.com.
2. Add a new project and upload this folder (or push it to GitHub and import the repo).
3. Before the first visit, open **Project → Settings → Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `GROQ_API_KEY` | your key from https://console.groq.com/keys |
   | `GROQ_MODEL` *(optional)* | `llama-3.3-70b-versatile` |

   Tick **Production**, **Preview** and **Development**.
4. Deploy (or **Redeploy** if you already deployed before adding the variable).

The chatbot is the only part that needs the key, and the key never leaves the server. If the variable is missing, the widget shows a polite message instead of breaking.

> If Groq ever retires that model name, change `GROQ_MODEL` to a current one — no code change needed.

---

## Editing content

Everything is data, not markup.

**Projects** — `assets/js/data.js`, the `PROJECTS` array. One object per project:

```js
{
  id: "my-project",
  tag: { en: "n8n · Live", ar: "n8n · لايف" },
  title: { en: "Project name", ar: "اسم المشروع" },
  desc: { en: "One or two lines.", ar: "سطر أو سطرين." },
  tags: ["n8n", "AI agents"],
  url: "https://…",          // leave "" and the card shows a disabled "coming soon"
  image: "",                  // optional cover: "assets/img/my-cover.jpg"
  status: "live"              // "live" | "soon" | "internal"
}
```

Add a project by adding one object. The grid, the chips and the link state follow automatically.

**The n8n card** is the object with `id: "n8n-live"` and `featured: true`. To publish it, set its `url` (and optionally `image`) and change `status` to `"live"`. Until then it shows the labelled placeholder panel.

**Text** — `assets/js/i18n.js`. Each key exists twice: once under `en`, once under `ar`. Anything you change in one language should be mirrored in the other.

**Chatbot knowledge** — `api/profile.js`. Keep it factual; the assistant is instructed to answer only from that file and to say when it doesn't know.

**Certificates** — `assets/js/data.js`, the `CERTIFICATES` array (image, title, issuer, year).

---

## Placeholders you still need to fill

| Where | What |
| --- | --- |
| `assets/js/data.js` → the `n8n-live` object, `url: ""` | the link to your new n8n projects site |
| `assets/js/data.js` → the same object, `image: ""` | a cover image, e.g. `assets/img/n8n-cover.jpg` (drop the file in `assets/img/`) |
| `index.html` → `<link rel="canonical">`, `og:url`, `og:image` | your final domain, once it's live |
| `assets/js/i18n.js` → `meta.title`, `meta.desc` | already written, adjust after your CV update |
| `assets/js/data.js`, `api/profile.js` | refresh after the DEPI course ends and the CV is updated |

---

## How the chatbot works

```
browser  →  POST /api/chat  →  Groq API  →  answer
            (key stays here)
```

- The system prompt is built from `api/profile.js`, so the assistant can only talk about what's in that file.
- It answers in the language the visitor is reading (English or Arabic).
- Simple in-memory rate limit (40 requests / 10 minutes / IP) to keep the key from being hammered.
- Nothing about the key, the model or the instructions is exposed to the browser.

If you ever paste a key anywhere public (chat, screenshot, gist, commit), rotate it in the Groq console and update the Vercel variable.

---

## Accessibility & behaviour

- Full keyboard navigation, visible focus, skip link.
- `prefers-reduced-motion` disables the animated background and reveals.
- Language choice and theme are saved in `localStorage`; `?lang=ar` and `?theme=dark` also work as shareable links.
- Arabic switches the whole layout to RTL with Arabic typography.
- No tracking, no cookies, no third-party scripts except Google Fonts.

---

## Credits

Design and build: Sherry Magdy. Fonts: Fraunces, Outfit, Cairo, IBM Plex Mono, Great Vibes (Google Fonts).

# Sherry Magdy — Portfolio

موقع بورتفوليو ثنائي اللغة (EN / AR) فاتح وغامق. HTML + CSS + JavaScript عادي، من غير build ولا framework، وفيه function واحدة للشات بوت (`api/chat.js`).

## خريطة الفولدر

```
index.html                   الصفحة الرئيسية
projects/                    صفحات المشاريع بس
  index.html                 صفحة الكروت الأربعة
  orders-kitchen.html  mozakra.html  pharmacy.html  recruitment.html
  downloads/                 ملفات .json للـ workflows (نضيفة من أي credentials)

css/
  home.css                   ستايل الصفحة الرئيسية (الألوان والخطوط في :root فوق)
  projects.css               ستايل صفحات المشاريع والدياجرام
  lab.css                    ستايل الـ Workflow Lab

js/
  home/                      الصفحة الرئيسية
    data.js                  ← عدلي: المشاريع والشهادات
    i18n.js                  ← عدلي: كل النصوص EN + AR
    main.js                  الثيم واللغة والناف والخلفية والرندر
    chatbot.js               واجهة الشات
  projects/                  صفحات المشاريع
    demo-links.js            ← عدلي: اللينكات الحية
    gallery.js               ← عدلي: السكرين شوتس والشرح لكل مشروع
    other-projects.js        ← عدلي: كروت "مشاريع تانية"
    contact.js               ← عدلي: لينكات التواصل
    projects.js              ثيم، لغة، تابات، زوم الدياجرام، فحص Live
    lab.js  lab-scenes.js  lab-data.js    الـ Workflow Lab (النصوص في lab-data.js)
    chat-demo.js  quiz-demo.js            ديمو الشات والكويز
    netbg.js                 خلفية الكانفس

imgs/
  site/                      صورتك، الشهادات، favicon، اللوجو، غلاف n8n
  gallery/<project>/         صور المشاريع (orders-kitchen, mozakra, pharmacy, recruitment, other)

api/
  chat.js                    الـ function اللي بتكلم Groq (المفتاح من Environment Variables بس)
  profile.js                 ← عدلي: اللي البوت يعرفه عنك

vercel.json  package.json  .env.example  .gitignore  README.md
```

الملفات اللي عليها "عدلي" هي اللي هتفتحيها في الغالب. الباقي كود.

## عايزة تعدلي إيه؟

| التعديل | الملف |
|---|---|
| نص مترجم (العنوان، عني، الخبرة) | `js/home/i18n.js`، في قسم `en` وقسم `ar` |
| الأرقام فوق (240h / 90h ...) | `index.html` (`<ul class="stats">`) |
| صورتك | `imgs/site/sherry.jpg` (نفس الاسم) |
| الشهادات / كروت المشاريع الرئيسية | `js/home/data.js` |
| الألوان والخطوط | `css/home.css` أول الملف |
| شرح المشاريع الأربعة وصورها | `js/projects/gallery.js` + `imgs/gallery/<project>/` |
| كروت "مشاريع تانية" | `js/projects/other-projects.js` |
| لينكات Live / Telegram / WhatsApp للمشاريع | `js/projects/demo-links.js` |
| لينكات التواصل (واتساب، تيليجرام) | `js/projects/contact.js` وكمان `index.html` |
| ردود ديمو الشات / أسئلة الكويز | `js/projects/chat-demo.js` / `quiz-demo.js` |
| نصوص وأرقام الـ Lab | `js/projects/lab-data.js` (كل نص `{ en, ar }`) |
| معرفة الشات بوت عنك | `api/profile.js` |

**فخ الترجمة:** أي عنصر عليه `data-i18n` في `index.html` نصه بييجي من `i18n.js` مش من الـ HTML. عدلي هناك في اللغتين.

**صفحات المشاريع الأربعة:** الدياجرام (الـ SVG الطويل في نص كل صفحة) متولد من الـ workflow الحقيقي. لو عدلتي workflow، الدياجرام بيتغير في الصفحة دي بس. باقي الصفحة (الهيدر، التابات، الفوتر) نفس البنية في الأربعة، فأي تغيير فيها اعمليه في الأربعة.

## الشات بوت

`المتصفح ← POST /api/chat ← Groq`. المفتاح بيتحط في Vercel بس:
Settings → Environment Variables → `GROQ_API_KEY` (واختياري `GROQ_MODEL`)، وتفعيل Production و Preview و Development، وبعدين Redeploy.

- فحص: افتحي `https://<الدومين>/api/chat`. لو `"configured": true` و `key_status: 200` يبقى المفتاح شغال. `401` يعني المفتاح غلط.
- فحص كامل: `https://<الدومين>/api/chat?ping=1` لازم يرجع `"ok": true`.
- Groq بيوقف موديلات كل فترة. الكود بيجرب `GROQ_MODEL` ثم `openai/gpt-oss-120b` و `openai/gpt-oss-20b` و `qwen/qwen3.8-27b`.
- لو المفتاح اتنشر في أي مكان عام، غيريه من Groq وحدثي Vercel.

## تشغيل محلي

```bash
python3 -m http.server 8000     # الموقع من غير الشات
npx vercel dev                  # الموقع + /api/chat
```

## النشر

Framework Preset: **Other**. ارفعي الفولدر على GitHub وVercel بيعمل deploy تلقائي.

## ملاحظات

- لو مش عايزة ملفات الـ workflows تظهر: امسحي `projects/downloads/` ولينكات التحميل (`<ul class="pp-dl">`) من كل صفحة مشروع.
- الأسعار والأصناف في ديمو الشات أمثلة، ومكتوب كده في الصفحة.
- لينك n8n/ngrok بيشتغل طول ما n8n والـ ngrok شغالين على نفس الحساب.
- لو الديمو اللايف ظهر "Offline"، زرار Retry بيحل غالبًا (Google Sheets بطيء في أول طلب).
- شيت الـ Teacher لازم يفضل Anyone with the link / Viewer.
- قبل ما تنشري على دومين نهائي، حدثي `canonical` و `og:url` و `og:image` في `index.html`.

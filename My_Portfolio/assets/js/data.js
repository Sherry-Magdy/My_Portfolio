/* ------------------------------------------------------------------
   Content data — edit here only.
   Add a project by adding one object to PROJECTS. Nothing else changes.
   Leave `url` empty ("") and the card shows a disabled "coming soon"
   state instead of a broken link.
   ------------------------------------------------------------------ */

window.PROJECTS = [
  {
    id: "n8n-live",
    featured: true,
    tag: { en: "n8n · Live workflows", ar: "n8n · وورك فلو شغّال" },
    title: { en: "Explore my live n8n projects", ar: "جرّب مشاريعي الحية على n8n" },
    desc: {
      en: "Featured automation builds, end to end: Instagram ordering and a kitchen board, a quiz platform, a pharmacy assistant and a hiring pipeline. Each page shows the real workflow diagram, what every step does, and a clean export you can download.",
      ar: "مشاريع أتمتة مختارة من الأول للآخر: طلبات إنستجرام وشاشة مطبخ، منصة اختبارات، مساعد صيدلية، وخط توظيف. كل صفحة فيها رسم الوورك فلو الحقيقي، وكل خطوة بتعمل إيه، ونسخة نضيفة تقدر تحمّلها."
    },
    tags: ["n8n", "Gemini", "AI agents", "Webhooks"],
    // Opens the projects hub that ships inside this folder.
    // Want the card to point somewhere else? Put a full URL here instead.
    url: "projects/index.html",
    image: "assets/img/n8n-projects.jpg", // swap this file to change the card cover; "" brings back the placeholder
    status: "live" // "soon" | "live"
  },
  {
    id: "ai-assistant",
    tag: { en: "Internal tool · 2026", ar: "أداة داخلية · 2026" },
    title: { en: "AI Employee Assistant — Eva Group", ar: "مساعد الموظفين الذكي — إيفا جروب" },
    desc: {
      en: "A conversational assistant for the IT department that answers questions about people, departments and office locations from verified master data only — with multi-match clarification and clear no-match replies, so it never invents an answer. Shipped in an 8-day sprint.",
      ar: "مساعد محادثة لقسم الـ IT بيجاوب على أسئلة عن الموظفين والأقسام والمكاتب من داتا معتمدة بس — مع توضيح لو فيه أكتر من نتيجة، ورد واضح لو مفيش نتيجة، عشان ميفترضش إجابات من عنده. اتسلّم في 8 أيام."
    },
    tags: ["Conversational AI", "Verified data", "Sprint delivery"],
    url: "", // internal — no public demo
    image: "",
    status: "internal"
  },
  {
    id: "brightsmile",
    tag: { en: "NTI capstone · Live", ar: "مشروع NTI · لايف" },
    title: { en: "BrightSmile Clinic — responsive website", ar: "عيادة BrightSmile — موقع متجاوب" },
    desc: {
      en: "The end-of-course project for the 90-hour NTI web design program: a clean, mobile-first clinic site built with semantic HTML5, CSS Grid and Flexbox, and JavaScript for the interactive parts.",
      ar: "مشروع آخر كورس في برنامج تصميم الويب (90 ساعة) من NTI: موقع لعيادة بتصميم نضيف يبدأ من الموبايل، مبني بـ HTML5 دلالي وCSS Grid وFlexbox، وجافاسكريبت في الأجزاء التفاعلية."
    },
    tags: ["HTML5", "CSS Grid", "JavaScript"],
    url: "https://sherry-magdy.github.io/BrightSmile-Clinic/",
    image: "",
    status: "live"
  }
];

window.CERTIFICATES = [
  {
    id: "nti",
    img: "assets/img/cert-nti.jpg",
    title: { en: "Web Designer — 120 hours", ar: "مصمم ويب — 120 ساعة" },
    issuer: { en: "NTI · ITIDA", ar: "المعهد القومي للاتصالات · ITIDA" },
    year: "Sep 2026"
  },
  {
    id: "iti",
    img: "assets/img/cert-iti.jpg",
    title: { en: "AI & Machine Learning Foundations L1", ar: "أساسيات الذكاء الاصطناعي وتعلم الآلة — مستوى 1" },
    issuer: { en: "ITI · 90 hours", ar: "معهد تكنولوجيا المعلومات · 90 ساعة" },
    year: "Aug — Sep 2026"
  },
  {
    id: "huawei",
    img: "assets/img/cert-huawei.jpg",
    title: { en: "Overview of AI", ar: "مقدمة في الذكاء الاصطناعي" },
    issuer: { en: "Huawei ICT Academy", ar: "أكاديمية هواوي للاتصالات" },
    year: "Sep 2026"
  },
  {
    id: "akhnaton",
    img: "assets/img/cert-akhnaton.jpg",
    title: { en: "Summer internship — Digital Transformation", ar: "تدريب صيفي — التحول الرقمي" },
    issuer: { en: "Akhnaton · Eva Group", ar: "أخناتون · إيفا جروب" },
    year: "Aug — Sep 2026"
  }
];

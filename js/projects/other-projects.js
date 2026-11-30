/* ------------------------------------------------------------------
   Other projects — small cards under the four main ones on the hub.
   Add one object per project. The whole section stays hidden while
   this list is empty, so the hub looks finished as it is.

   title  { en, ar }   card title
   line   { en, ar }   one short line under it
   image  optional path, e.g. "../imgs/gallery/other/thing.png"
   url    optional link; leave "" for a card that is just a card
   ------------------------------------------------------------------ */
window.PP_OTHER = [
  {
    title: { en: "AI Support Ticket", ar: "تذكرة دعم بالـ AI" },
    line: {
      en: "Every new ticket gets a sentiment check; negative ones alert the team on Slack before the reply",
      ar: "كل تذكرة جديدة بيتعملها تحليل مشاعر، والسلبية بتنبه الفريق على سلاك قبل الرد"
    },
    image: "../imgs/gallery/other/support.jpg",
    url: ""
  },
  {
    title: { en: "VIP RSVP", ar: "دعوات VIP" },
    line: {
      en: "One RSVP form, three paths: VIP confirmation, standard confirmation, or the waitlist sheet",
      ar: "فورم رد واحد وتلات مسارات: تأكيد VIP، تأكيد عادي، أو شيت قائمة الانتظار"
    },
    image: "../imgs/gallery/other/rsvp.jpg",
    url: ""
  },
  {
    title: { en: "Weekly Remote Job Alert", ar: "تنبيه وظايف ريموت أسبوعي" },
    line: {
      en: "Collects fresh remote roles and emails the shortlist once a week",
      ar: "بيجمع وظايف ريموت جديدة وبيبعتهم على الإيميل مرة كل أسبوع"
    },
    image: "../imgs/gallery/other/job-alert.jpg",
    url: ""
  },
  {
    title: { en: "Telegram Daily Questions", ar: "أسئلة يومية على تيليجرام" },
    line: {
      en: "A question goes out on schedule, and the answer follows after a wait",
      ar: "سؤال بيتبعت في ميعاده، والإجابة بتيجي بعده بعد وقفة"
    },
    image: "../imgs/gallery/other/telegram-q.jpg",
    url: ""
  },
  {
    title: { en: "LinkedIn Posts with Gemini", ar: "بوستات لينكدإن بالـ Gemini" },
    line: {
      en: "Gemini writes the post from her notes, then publishes it to LinkedIn",
      ar: "Gemini بيكتب البوست من ملاحظاتها وبينشره على لينكدإن"
    },
    image: "../imgs/gallery/other/linkedin.jpg",
    url: ""
  },
  {
    title: { en: "Student Results Report", ar: "تقرير نتايج الطلبة" },
    line: {
      en: "Reads the sheet, loops through every student, and writes an AI report on their performance",
      ar: "بيقرا الشيت، بيلف على كل طالب، وبيكتب تقرير بالـ AI عن أداءه"
    },
    image: "../imgs/gallery/other/student-results.jpg",
    shots: [
      { src: "../imgs/gallery/other/student-results.jpg", cap: { en: "The workflow: sheet in, a loop over every student, an AI report each", ar: "الوورك فلو: الشيت داخل، لفة على كل طالب، وتقرير بالـ AI لكل واحد" } },
      { src: "../imgs/gallery/other/student-results-output.jpg", cap: { en: "The report it writes for the teacher: attendance, grades, who needs support and what to do", ar: "التقرير اللي بيكتبه للمدرّس: الحضور والدرجات ومين محتاج دعم وإيه المطلوب" } }
    ],
    url: ""
  },
  {
    title: { en: "Egypt Weather Alert", ar: "تنبيه طقس مصر" },
    line: {
      en: "Checks four cities every morning and emails a brief sorted from hottest to coolest",
      ar: "بيتابع أربع مدن كل صباح وبيبعت ملخص مرتب من الأحر للأبرد"
    },
    image: "../imgs/gallery/other/weather.jpg",
    shots: [
      { src: "../imgs/gallery/other/weather.jpg", cap: { en: "The workflow that runs every morning at 7:00", ar: "الوورك فلو اللي بيشتغل كل صباح الساعة 7" } },
      { src: "../imgs/gallery/other/weather-output.jpg", cap: { en: "The email it sends: four cities sorted from hottest to coolest, with a heat or rain alert on each", ar: "الإيميل اللي بيتبعت: أربع مدن مرتبة من الأحر للأبرد، وكل مدينة عليها تنبيه حر أو مطر" } }
    ],
    url: ""
  },
  {
    title: { en: "Hacker News Digest", ar: "ملخص Hacker News" },
    line: {
      en: "Pulls the top stories of the day, ranks them, and sends them as one email",
      ar: "بيجيب أهم أخبار اليوم، بيرتبها، وبيبعتهم في إيميل واحد"
    },
    image: "../imgs/gallery/other/hacker-news.jpg",
    shots: [
      { src: "../imgs/gallery/other/hacker-news-output.jpg", cap: { en: "The email it sends: the top 7 stories of the day, ranked, in one message", ar: "الإيميل اللي بيتبعت: أهم 7 أخبار في اليوم، مرتبة، في رسالة واحدة" } }
    ],
    url: ""
  },
  {
    title: { en: "HR Policy Assistant", ar: "مساعد سياسات الموارد البشرية" },
    line: {
      en: "A RAG chat that answers policy questions in Arabic from the company documents",
      ar: "شات RAG بيجاوب على أسئلة السياسات بالعربي من ملفات الشركة"
    },
    image: "../imgs/gallery/other/hr-policy.jpg",
    shots: [
      { src: "../imgs/gallery/other/hr-policy.jpg", cap: { en: "The RAG workflow: documents in, answers out", ar: "وورك فلو الـ RAG: الملفات داخلة والإجابات خارجة" } },
      { src: "../imgs/gallery/other/hr-policy-output.jpg", cap: { en: "The chat answering in Arabic from the company documents, and saying plainly when a question is out of scope", ar: "الشات بيجاوب بالعربي من ملفات الشركة، وبيقول بصراحة لما السؤال برّه النطاق" } }
    ],
    url: ""
  }
];

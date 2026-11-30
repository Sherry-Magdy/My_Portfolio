/* ------------------------------------------------------------------
   Other projects — small cards under the four main ones on the hub.
   Add one object per project. The whole section stays hidden while
   this list is empty, so the hub looks finished as it is.

   title  { en, ar }   card title
   line   { en, ar }   one short line under it
    image  optional path, e.g. "../imgs/gallery/other/support.jpg"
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
    shots: [
  { src: "../imgs/gallery/other/support.jpg", cap: { en: "The workflow: new ticket in, sentiment check, Slack alert if negative, then the reply", ar: "الوورك فلو: تذكرة جديدة، تحليل مشاعر، تنبيه على سلاك لو سلبية، وبعدها الرد" } },
  { src: "../imgs/gallery/other/support_form.png", cap: { en: "The form where the customer submits a ticket", ar: "الفورم اللي العميل بيبعت منها التذكرة" } },
  { src: "../imgs/gallery/other/support_output_neg.jpg", cap: { en: "A negative ticket: the reply the customer gets", ar: "تذكرة سلبية: الرد اللي بيوصل للعميل" } },
  { src: "../imgs/gallery/other/support_output_neg_slack.jpg", cap: { en: "A negative ticket: the alert the team gets on Slack", ar: "تذكرة سلبية: التنبيه اللي بيوصل للفريق على سلاك" } },
  { src: "../imgs/gallery/other/support_output_pos.jpg", cap: { en: "A positive ticket: a normal acknowledgement, no alert", ar: "تذكرة إيجابية: رد عادي من غير تنبيه" } }
],
    
    url: ""
  },
  {
    title: { en: "VIP RSVP", ar: "دعوات VIP" },
    line: {
      en: "One RSVP form, three paths: VIP confirmation, standard confirmation, or the waitlist sheet",
      ar: "فورم رد واحد وتلات مسارات: تأكيد VIP، تأكيد عادي، أو شيت قائمة الانتظار"
    },
    image: "../imgs/gallery/other/rsvp.png",
    shots: [
  { src: "../imgs/gallery/other/rsvp.png", cap: { en: "The workflow: one form, three paths", ar: "الوورك فلو: فورم واحد وتلات مسارات" } },
  { src: "../imgs/gallery/other/rsvp_form.png", cap: { en: "The RSVP form guests fill in", ar: "فورم الرد اللي الضيف بيملاه" } },
  { src: "../imgs/gallery/other/rsvp_vip_email.jpg", cap: { en: "VIP guests get a VIP confirmation email", ar: "ضيف الـ VIP بيوصله إيميل تأكيد VIP" } },
  { src: "../imgs/gallery/other/rsvp_standard_email.jpg", cap: { en: "Standard guests get the standard confirmation", ar: "الضيف العادي بيوصله التأكيد العادي" } },
  { src: "../imgs/gallery/other/rsvp_sheet.png", cap: { en: "Waitlist guests are logged to the sheet", ar: "ضيوف قائمة الانتظار بيتسجلوا في الشيت" } },
  { src: "../imgs/gallery/other/rsvp_slack.png", cap: { en: "The team gets a Slack message for VIP guests", ar: "الفريق بيوصله رسالة على سلاك لضيوف الـ VIP" } }
],
    url: ""
  },
  {
    title: { en: "Weekly Remote Job Alert", ar: "تنبيه وظايف ريموت أسبوعي" },
    line: {
      en: "Collects fresh remote roles and emails the shortlist once a week",
      ar: "بيجمع وظايف ريموت جديدة وبيبعتهم على الإيميل مرة كل أسبوع"},
    image: "../imgs/gallery/other/job-alert.png",
    shots: [
  { src: "../imgs/gallery/other/job-alert.png", cap: { en: "The workflow that collects remote roles once a week", ar: "الوورك فلو اللي بيجمع وظايف الريموت مرة في الأسبوع" } },
  { src: "../imgs/gallery/other/jobAlert_gmail.jpg", cap: { en: "The weekly shortlist by email", ar: "القايمة الأسبوعية على الإيميل" } },
  { src: "../imgs/gallery/other/jobAlert_discord.jpg", cap: { en: "The same roles posted to Discord", ar: "نفس الوظايف منشورة على ديسكورد" } }
],
    url: ""
  },
  {
    title: { en: "Telegram Daily Questions", ar: "أسئلة يومية على تيليجرام" },
    line: {
      en: "A question goes out on schedule, and the answer follows after a wait",
      ar: "سؤال بيتبعت في ميعاده، والإجابة بتيجي بعده بعد وقفة"
    },
    image: "../imgs/gallery/other/telegram-q.png",
    shots: [
  { src: "../imgs/gallery/other/telegram-q.png", cap: { en: "The workflow: a scheduled question, then the answer after a wait", ar: "الوورك فلو: سؤال بميعاد، وبعده الإجابة بعد انتظار" } },
  { src: "../imgs/gallery/other/telegram-q-Sheet.png", cap: { en: "The question bank the workflow picks from", ar: "بنك الأسئلة اللي الوورك فلو بيختار منه" } },
  { src: "../imgs/gallery/other/telegram-q-ans.png", cap: { en: "The question and its answer in the Telegram chat", ar: "السؤال وإجابته في شات تيليجرام" } }
],
    url: ""
  },
  {
    title: { en: "LinkedIn Posts with Gemini", ar: "بوستات لينكدإن بالـ Gemini" },
    line: {
      en: "Gemini writes the post from her notes, then publishes it to LinkedIn",
      ar: "Gemini بيكتب البوست من ملاحظاتها وبينشره على لينكدإن"
    },
    image: "../imgs/gallery/other/linkedin.png",
    shots: [
  { src: "../imgs/gallery/other/linkedin.png", cap: { en: "The workflow: notes in, Gemini writes the post, then it publishes to LinkedIn", ar: "الوورك فلو: الملاحظات داخلة، Gemini بيكتب البوست، وبينشره على لينكدإن" } },
  { src: "../imgs/gallery/other/linkedin_post.png", cap: { en: "The post it published on LinkedIn", ar: "البوست اللي نشره على لينكدإن" } }
],
    url: ""
  },
  {
    title: { en: "Student Results Report", ar: "تقرير نتايج الطلبة" },
    line: {
      en: "Reads the sheet, loops through every student, and writes an AI report on their performance",
      ar: "بيقرا الشيت، بيلف على كل طالب، وبيكتب تقرير بالـ AI عن أداءه"
    },
    image: "../imgs/gallery/other/student-results.png",
    shots: [
  { src: "../imgs/gallery/other/student-results.png", cap: { en: "The workflow: sheet in, a loop over every student, an AI report each", ar: "الوورك فلو: الشيت داخل، لفة على كل طالب، وتقرير بالـ AI لكل واحد" } },
  { src: "../imgs/gallery/other/student-sheet.png", cap: { en: "The student sheet the workflow reads", ar: "شيت الطلبة اللي الوورك فلو بيقراه" } },
  { src: "../imgs/gallery/other/student-results-output.jpg", cap: { en: "The report it writes for the teacher: attendance, grades, who needs support and what to do", ar: "التقرير اللي بيكتبه للمدرّس: الحضور والدرجات ومين محتاج دعم وإيه المطلوب" } },
  { src: "../imgs/gallery/other/student-emails.jpg", cap: { en: "Every student gets their own email", ar: "كل طالب بيوصله إيميل لوحده" } },
  { src: "../imgs/gallery/other/student-email.jpg", cap: { en: "A congratulation email for a high performer", ar: "إيميل تهنئة لطالب متفوق" } },
  { src: "../imgs/gallery/other/student-email2.jpg", cap: { en: "Another student's personal email", ar: "إيميل شخصي لطالب تاني" } }
],url: ""
  },
  {
    title: { en: "Egypt Weather Alert", ar: "تنبيه طقس مصر" },
    line: {
      en: "Checks four cities every morning and emails a brief sorted from hottest to coolest",
      ar: "بيتابع أربع مدن كل صباح وبيبعت ملخص مرتب من الأحر للأبرد"
    },
    image: "../imgs/gallery/other/weather.png",
    shots: [
      { src: "../imgs/gallery/other/weather.png", cap: { en: "The workflow that runs every morning at 7:00", ar: "الوورك فلو اللي بيشتغل كل صباح الساعة 7" } },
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
    image: "../imgs/gallery/other/hacker-news.png",
shots: [
  { src: "../imgs/gallery/other/hacker-news.png", cap: { en: "The workflow: pulls the top stories, ranks them, and emails one digest", ar: "الوورك فلو: بيجيب أهم الأخبار، بيرتبها، وبيبعت ملخص واحد" } },
  { src: "../imgs/gallery/other/hacker-output.jpg", cap: { en: "The email it sends: the top 7 stories of the day, ranked, in one message", ar: "الإيميل اللي بيتبعت: أهم 7 أخبار في اليوم، مرتبة، في رسالة واحدة" } }
],
    url: ""
  },
  {
    title: { en: "HR Policy Assistant", ar: "مساعد سياسات الموارد البشرية" },
    line: {
      en: "A RAG chat that answers policy questions in Arabic from the company documents",
      ar: "شات RAG بيجاوب على أسئلة السياسات بالعربي من ملفات الشركة"
    },
    image: "../imgs/gallery/other/hr-policy.png",
   shots: [
  { src: "../imgs/gallery/other/hr-policy.png", cap: { en: "The RAG workflow: documents in, answers out", ar: "وورك فلو الـ RAG: الملفات داخلة والإجابات خارجة" } },
  { src: "../imgs/gallery/other/hr-policy-full-workflow.png", cap: { en: "The full workflow, end to end", ar: "الوورك فلو كامل من الأول للآخر" } },
  { src: "../imgs/gallery/other/hr-policy-output.jpg", cap: { en: "The chat answering in Arabic from the company documents, and saying plainly when a question is out of scope", ar: "الشات بيجاوب بالعربي من ملفات الشركة، وبيقول بصراحة لما السؤال برّه النطاق" } },
  { src: "../imgs/gallery/other/hr-policy-output2.png", cap: { en: "Another question answered from the policy documents", ar: "سؤال تاني اتجاب عليه من ملفات السياسات" } },
  { src: "../imgs/gallery/other/hr-policy-output3.png", cap: { en: "A third answer from the policy documents", ar: "إجابة تالتة من ملفات السياسات" } }
],
    url: ""
  },
  {
    title: { en: "Job Application Coach + CV Feedback Bot", ar: "مدرب التقديم للوظايف + بوت تقييم السيرة الذاتية" },
    line: {
      en: "Two workflows: a multi-agent coach that matches your CV to a job, and a bot that reviews your CV by email",
      ar: "وورك فلوهين: مدرب متعدد الـ Agents بيطابق سيرتك الذاتية على الوظيفة، وبوت بيراجع السيرة وبيبعت التقييم على الإيميل"
    },
    image: "../imgs/gallery/other/coach-workflow.jpg",
    shots: [
  { src: "../imgs/gallery/other/coach-workflow.jpg", cap: { en: "Workflow 1, Job Application Coach: an orchestrator agent with three sub-agents (CV matcher, cover letter writer, interview coach)", ar: "الوورك فلو الأول، مدرب التقديم: Agent رئيسي ومعاه تلات Agents فرعية (مطابقة السيرة، خطاب التقديم، تدريب المقابلة)" } },
  { src: "../imgs/gallery/other/coach-form.jpg", cap: { en: "The application form: the job and the CV go in", ar: "فورم التقديم: الوظيفة والسيرة الذاتية بيدخلوا منها" } },
  { src: "../imgs/gallery/other/coach-report.jpg", cap: { en: "The report by email: match score, strengths and gaps, a tailored cover letter and interview questions", ar: "التقرير على الإيميل: نسبة التطابق، نقاط القوة والفجوات، خطاب تقديم مخصص وأسئلة مقابلة" } },
  { src: "../imgs/gallery/other/coach-email.jpg", cap: { en: "The top of the email the applicant receives", ar: "أول الإيميل اللي بيوصل للمتقدم" } },
  { src: "../imgs/gallery/other/cv-workflow.jpg", cap: { en: "Workflow 2, CV Feedback Bot: form, read the PDF, Gemini review, email", ar: "الوورك فلو التاني، بوت تقييم السيرة: فورم، قراءة الـ PDF، تقييم Gemini، إيميل" } },
  { src: "../imgs/gallery/other/cv-form.jpg", cap: { en: "The CV upload form", ar: "فورم رفع السيرة الذاتية" } },
  { src: "../imgs/gallery/other/cv-email.jpg", cap: { en: "The feedback email: overall rating, strengths, weaknesses and concrete improvements", ar: "إيميل التقييم: التقييم العام، نقاط القوة والضعف وتحسينات محددة" } }
],
    url: ""
  },
  {
    title: { en: "Session Recap Bot", ar: "بوت ملخص الجلسات" },
    line: {
      en: "One form after a session: a LinkedIn post, a recap email to every attendee, and a Telegram note",
      ar: "فورم واحد بعد الجلسة: بوست لينكدإن، إيميل ملخص لكل حاضر، ورسالة على تيليجرام"
    },
    image: "../imgs/gallery/other/recap-workflow.jpg",
    shots: [
  { src: "../imgs/gallery/other/recap-workflow.jpg", cap: { en: "The workflow: Gemini cleans the notes, writes the LinkedIn post, then loops through the attendees", ar: "الوورك فلو: Gemini بينضف الملاحظات، بيكتب بوست لينكدإن، وبعدها بيلف على الحاضرين" } },
  { src: "../imgs/gallery/other/recap-form.jpg", cap: { en: "The Session Recap form: title, track, speaker and key notes", ar: "فورم ملخص الجلسة: العنوان، المسار، المتحدث والملاحظات الأساسية" } },
  { src: "../imgs/gallery/other/recap-sheet.jpg", cap: { en: "The attendee sheet the workflow reads", ar: "شيت الحاضرين اللي الوورك فلو بيقراه" } },
  { src: "../imgs/gallery/other/recap-email-kevin.jpg", cap: { en: "A recap email to an attendee", ar: "إيميل الملخص لواحد من الحاضرين" } },
  { src: "../imgs/gallery/other/recap-email-sherry.jpg", cap: { en: "Another attendee's recap email", ar: "إيميل الملخص لحاضر تاني" } },
  { src: "../imgs/gallery/other/recap-linkedin.jpg", cap: { en: "The LinkedIn post it writes from the notes", ar: "بوست لينكدإن اللي بيكتبه من الملاحظات" } },
  { src: "../imgs/gallery/other/recap-telegram.jpg", cap: { en: "The Telegram message when the post and the emails are done", ar: "رسالة تيليجرام لما البوست والإيميلات تخلص" } }
],
    url: ""
  },
  {
    title: { en: "AI Lead Qualifier", ar: "مقيّم العملاء المحتملين بالـ AI" },
    line: {
      en: "Scores every new lead with Gemini: hot leads get a booked discovery call and a Slack alert, the rest get an email",
      ar: "بيقيّم كل عميل محتمل بـ Gemini: الساخن بيتحجزله مكالمة وتنبيه على سلاك، والباقي بيوصله إيميل"
    },
    image: "../imgs/gallery/other/lead-workflow-true.jpg",
    shots: [
  { src: "../imgs/gallery/other/lead-workflow-true.jpg", cap: { en: "The workflow, hot lead path: create the calendar event, send the email, alert Slack", ar: "الوورك فلو، مسار العميل الساخن: إنشاء حدث في التقويم، إرسال إيميل، تنبيه سلاك" } },
  { src: "../imgs/gallery/other/lead-workflow-false.jpg", cap: { en: "The same workflow, other path: a lead that does not qualify gets an email", ar: "نفس الوورك فلو، المسار التاني: العميل اللي مش مؤهل بيوصله إيميل" } },
  { src: "../imgs/gallery/other/lead-form.jpg", cap: { en: "The lead form: name, work email, company and job title", ar: "فورم العميل: الاسم، إيميل العمل، الشركة والمسمى الوظيفي" } },
  { src: "../imgs/gallery/other/lead-form2.jpg", cap: { en: "A test submission", ar: "تجربة إدخال بيانات" } },
  { src: "../imgs/gallery/other/lead-email-booked.jpg", cap: { en: "A hot lead gets a discovery call booked and a confirmation email", ar: "العميل الساخن بيتحجزله مكالمة ويوصله إيميل تأكيد" } },
  { src: "../imgs/gallery/other/lead-slack.jpg", cap: { en: "The sales team gets a Slack alert with the AI score and the reason", ar: "فريق المبيعات بيوصله تنبيه على سلاك فيه تقييم الـ AI والسبب" } },
  { src: "../imgs/gallery/other/lead-email-thanks.jpg", cap: { en: "A lead that does not qualify gets a thank-you email with resources", ar: "العميل غير المؤهل بيوصله إيميل شكر فيه مصادر" } },
  { src: "../imgs/gallery/other/lead-email-blocked.jpg", cap: { en: "A test with a fake company address: the mail bounced, which shows the email step really runs", ar: "تجربة بإيميل شركة مش حقيقي: الإيميل رجع، وده بيثبت إن خطوة الإيميل بتشتغل فعلاً" } }
],
    url: ""
  },
  {
    title: { en: "Startup Pitch Review Board", ar: "لجنة مراجعة أفكار الشركات الناشئة" },
    line: {
      en: "A chair agent runs three AI specialists on a pitch and emails a scored report; strong pitches ping Slack",
      ar: "Agent رئيسي بيشغّل تلات متخصصين بالـ AI على الفكرة وبيبعت تقرير بدرجة، والأفكار القوية بتنبّه سلاك"
    },
    image: "../imgs/gallery/other/pitch-workflow.jpg",
    shots: [
  { src: "../imgs/gallery/other/pitch-workflow.jpg", cap: { en: "The workflow: a chair agent with a market analyst, a risk investor and a pitch writer", ar: "الوورك فلو: Agent رئيسي ومعاه محلل سوق، مستثمر مخاطر وكاتب Pitch" } },
  { src: "../imgs/gallery/other/pitch-form.jpg", cap: { en: "The pitch form: founder, startup, idea, customers and business model", ar: "فورم الفكرة: المؤسس، الشركة، الفكرة، العملاء ونموذج العمل" } },
  { src: "../imgs/gallery/other/pitch-email1.jpg", cap: { en: "The report by email: readiness score, market analysis and top 5 risks", ar: "التقرير على الإيميل: درجة الجاهزية، تحليل السوق وأهم 5 مخاطر" } },
  { src: "../imgs/gallery/other/pitch-email2.jpg", cap: { en: "The rest of the report: score breakdown, verdict, elevator pitch and a LinkedIn launch post", ar: "باقي التقرير: تفصيل الدرجة، الحكم النهائي، Elevator pitch وبوست إطلاق لينكدإن" } },
  { src: "../imgs/gallery/other/pitch-slack.jpg", cap: { en: "The Slack alert for the team", ar: "تنبيه سلاك للفريق" } }
],
    url: ""
  },
  {
    title: { en: "Invoice Reader", ar: "قارئ الفواتير" },
    line: {
      en: "Upload an invoice as a PDF or a photo; it reads it, with OCR when needed, and adds a row to the sheet",
      ar: "ارفع فاتورة PDF أو صورة؛ بيقراها، وبيستخدم OCR لو لزم، وبيضيف صف في الشيت"
    },
    image: "../imgs/gallery/other/invoice-workflow.jpg",
    shots: [
  { src: "../imgs/gallery/other/invoice-workflow.jpg", cap: { en: "The workflow: PDF text layer or OCR, then the data is extracted and saved to the sheet", ar: "الوورك فلو: قراءة النص من الـ PDF أو OCR، وبعدها استخراج البيانات وحفظها في الشيت" } },
  { src: "../imgs/gallery/other/invoice-form.jpg", cap: { en: "The upload form", ar: "فورم الرفع" } },
  { src: "../imgs/gallery/other/invoice-files.jpg", cap: { en: "Three invoice types: a PDF, a photo and a scanned PDF", ar: "تلات أنواع فواتير: PDF، صورة، وPDF ممسوح ضوئياً" } },
  { src: "../imgs/gallery/other/invoice-sheet.jpg", cap: { en: "The Invoices sheet: vendor, number, dates, tax, total and items", ar: "شيت الفواتير: المورد، الرقم، التواريخ، الضريبة، الإجمالي والبنود" } }
],
    url: ""
  },
  {
    title: { en: "Sales Report Generator", ar: "مولّد تقارير المبيعات" },
    line: {
      en: "On a weekly schedule or a webhook, it reads the orders sheet and emails an AI-written report with an Excel file",
      ar: "بجدول أسبوعي أو Webhook، بيقرا شيت الأوردرات وبيبعت تقرير مكتوب بالـ AI معاه ملف Excel"
    },
    image: "../imgs/gallery/other/sales-workflow.jpg",
    shots: [
  { src: "../imgs/gallery/other/sales-workflow.jpg", cap: { en: "The workflow: schedule or webhook, KPIs, an AI executive summary, an HTML report and an Excel file", ar: "الوورك فلو: جدول أو Webhook، حساب المؤشرات، ملخص تنفيذي بالـ AI، تقرير HTML وملف Excel" } },
  { src: "../imgs/gallery/other/sales-sheet.jpg", cap: { en: "The orders sheet the workflow reads", ar: "شيت الأوردرات اللي الوورك فلو بيقراه" } },
  { src: "../imgs/gallery/other/sales-postman.jpg", cap: { en: "Triggering a report through the webhook", ar: "تشغيل التقرير عن طريق الـ Webhook" } },
  { src: "../imgs/gallery/other/sales-email.jpg", cap: { en: "The report email: revenue, orders, executive summary and top products", ar: "إيميل التقرير: الإيرادات، الأوردرات، الملخص التنفيذي وأهم المنتجات" } },
  { src: "../imgs/gallery/other/sales-attachments.jpg", cap: { en: "The report and the Excel file attached", ar: "التقرير وملف الإكسل مرفقين" } }
],
    url: ""
  }
];

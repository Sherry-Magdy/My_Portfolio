/* ------------------------------------------------------------------
   Project gallery + write-up — the only file to edit to fill these in.
   Sherry sends images project by project: drop the files in
   projects/../imgs/gallery/<project>/ and paste the paths below.

   Every field is optional. Anything left empty is simply not rendered,
   so the pages look finished today and grow as images arrive.

   workflow        one wide screenshot of the workflow open in n8n
   workflowCaption optional caption under it (en/ar)
   outputs         the screenshots of what the workflow produces
   outputCaptions  optional captions, same order as outputs
   problem         the problem in her words (en/ar)
   built           what she built (en/ar)
   tools           short list, shown as chips
   ------------------------------------------------------------------ */
window.PP_GALLERY = {
  "orders-kitchen": {
    workflow: "../imgs/gallery/orders-kitchen/dm-orders.jpg",
    workflowCaption: {
      en: "DM Orders — Instagram and Messenger intake, the live cart, and the kitchen handoff",
      ar: "ورك فلو طلبات الرسائل — استقبال من إنستجرام وماسنجر، السلة الحية، والتحويل للمطبخ"
    },
    outputs: [
      "../imgs/gallery/orders-kitchen/kitchen.jpg",
      /* one card, flip through the 4 chat screenshots (same as the pharmacy page) */
      [
        "../imgs/gallery/orders-kitchen/instagram.jpg",
        "../imgs/gallery/orders-kitchen/messenger-menu.jpg",
        "../imgs/gallery/orders-kitchen/messenger-order.jpg",
        "../imgs/gallery/orders-kitchen/telegram-kitchen.jpg"
      ]
    ],
    outputCaptions: [
      {
        en: "Kitchen side — order confirmation, the daily special, special requests, and its own error branch",
        ar: "جهة المطبخ — تأكيد الطلب، طلب اليوم، الطلبات الخاصة، ومسار الأخطاء"
      },
      /* caption for the chat card (it covers all 4 screenshots) */
      {
        en: "The chats: a real Instagram DM order that the cart follows, the same flow on Messenger (menu, Arabic and English, confirmation), and what the kitchen gets on Telegram",
        ar: "الشاتات: طلب حقيقي على إنستجرام والسلة بتتغير معاه، نفس الفلو على ماسنجر (المنيو، عربي وإنجليزي، التأكيد)، واللي بيوصل للمطبخ على تيليجرام"
      }
    ],
    problem: {
      en: "Orders arrived as ordinary DMs. Someone had to read each message, work out the items, write the total and pass it to the kitchen, while the customer waited for a reply.",
      ar: "الطلبات كانت بتيجي رسايل عادية على إنستجرام. حد لازم يقرا كل رسالة، يطلّع الأصناف، يحسب الإجمالي، ويبلّغ المطبخ، والعميل مستني رد."
    },
    built: {
      en: "A workflow that reads the DM, keeps a live cart in Google Sheets, answers the customer in the same chat, and sends a formatted order to the kitchen on Telegram. A second workflow confirms the order, handles the daily special and special requests, and reports its own errors.",
      ar: "ورك فلو بيقرا الرسالة، بيحفظ سلة حية في جوجل شيتس، بيرد على العميل في نفس المحادثة، وبيبعت الطلب منسّق للمطبخ على تيليجرام. وورك فلو تاني بيأكد الطلب، وبيتعامل مع طلب اليوم والطلبات الخاصة، وبيبلّغ عن أخطاءه بنفسه."
    },
    tools: ["n8n", "Gemini", "Instagram & Messenger API", "Google Sheets", "Telegram"]
  },
  "mozakra": {
    workflow: "../imgs/gallery/mozakra/student.jpg",
    workflowCaption: {
      en: "Student side — lecture PDF in, quiz link by email out",
      ar: "جهة الطالب — محاضرة PDF داخلة، ولينك اختبار على الإيميل"
    },
    outputs: [
      "../imgs/gallery/mozakra/teacher.jpg",
      "../imgs/gallery/mozakra/drive.jpg",
      "../imgs/gallery/mozakra/tracker.jpg",
      "../imgs/gallery/mozakra/error.jpg",
       "../imgs/gallery/mozakra/review-email.jpg",
      "../imgs/gallery/mozakra/review-quiz.jpg",
      "../imgs/gallery/mozakra/review-results.jpg",
      "../imgs/gallery/mozakra/weekly-report.jpg"
    ],
    outputCaptions: [
      {
        en: "Teacher side — upload, AI question generation, grading and the study pack",
        ar: "جهة المدرّس — الرفع، توليد الأسئلة بالـ AI، التصحيح، والملزمة"
      },
      {
        en: "Lectures, study packs and quizzes land in Google Drive, one folder per course",
        ar: "المحاضرات والملازم والاختبارات بتتحفظ على درايف، فولدر لكل كورس"
      },
      {
        en: "A run log in Google Sheets: which node ran, and the exact message when something broke",
        ar: "سجل تشغيل في جوجل شيتس: أي خطوة اشتغلت، والرسالة بالظبط لما يحصل خطأ"
      },
      {
        en: "When the file isn't a PDF, the teacher gets a plain-language email instead of a silent failure",
        ar: "لما الملف مايكونش PDF، المدرّس بيوصله إيميل بلغة واضحة بدل ما العملية تفشل في صمت"
      },
      {
        en: "The daily 5-minute review email: today's questions, picked for the student",
        ar: "إيميل المراجعة اليومي، 5 دقايق: أسئلة النهارده مختارة للطالب"
      },
      {
        en: "The review quiz: five questions to answer",
        ar: "اختبار المراجعة: خمس أسئلة للإجابة عليها"
      },
      {
        en: "The results: right answers move up a box, wrong ones come back tomorrow",
        ar: "النتيجة: الإجابات الصح بتطلع لصندوق أعلى، والغلط بترجع بكرة"
      },
      {
        en: "The weekly report for the teacher: scores per student, weakest topics and hardest questions",
        ar: "التقرير الأسبوعي للمدرّس: درجات كل طالب، أضعف المواضيع وأصعب الأسئلة"
      }
    ],
    problem: {
      en: "Writing a quiz for every lecture by hand took hours, and students waited days for their marks.",
      ar: "عمل اختبار لكل محاضرة بالإيد كان بياخد ساعات، والطلبة كانوا مستنيين أيام على درجاتهم."
    },
    built: {
      en: "Drop the lecture PDF in Drive and the workflow reads it, writes the questions with AI, emails every student their own quiz link, grades the answers the moment they submit, and writes the study pack back to Drive. If anything fails, the teacher gets a readable email instead of a stack trace.",
      ar: "بترفع محاضرة PDF على الدرايف، الوورك فلو بيقراها، بيكتب الأسئلة بالـ AI، بيبعت لكل طالب لينكه، بيصحح الإجابات لحظة التسليم، وبيحفظ الملزمة على الدرايف. ولو حصل خطأ بيوصلك إيميل مفهوم مش رسالة تقنية."
    },
    tools: ["n8n", "Gemini", "Google Drive", "Google Docs", "Gmail", "Webhooks"]
  },
  "pharmacy": {
    workflow: "../imgs/gallery/pharmacy/requests.jpg",
    workflowCaption: {
      en: "Requests & reservations — WhatsApp in, catalog match, reservation out",
      ar: "الطلبات والحجز — واتساب داخل، مطابقة على الكتالوج، وحجز خارج"
    },
    outputs: [
      "../imgs/gallery/pharmacy/expiry.jpg",
      "../imgs/gallery/pharmacy/telegram.jpg",
       [
        "../imgs/gallery/pharmacy/whatsapp-1.jpg",
        "../imgs/gallery/pharmacy/whatsapp-2.jpg",
        "../imgs/gallery/pharmacy/whatsapp-3.jpg",
        "../imgs/gallery/pharmacy/whatsapp-4.jpg"
      ],

      "../imgs/gallery/pharmacy/sheet.jpg"
    ],
    outputCaptions: [
      {
        en: "Expiry, stock and errors, handled in a second workflow",
        ar: "الصلاحية والمخزون والأخطاء، في وورك فلو تاني"
      },
      {
        en: "Unclear prescriptions go to the pharmacist on Telegram, with approve and reject on the message",
        ar: "الروشتات غير الواضحة بتروح للصيدلي على تيليجرام، بزرار موافقة ورفض على الرسالة نفسها"
      },
      {
        en: "The customer's side: order in a normal WhatsApp chat, answer in the same chat",
        ar: "جهة العميل: الطلب في محادثة واتساب عادية، والرد في نفس المحادثة"
      },
      {
        en: "The catalog the workflow matches against: active ingredient, strength, price, stock and reorder level",
        ar: "الكتالوج اللي الوورك فلو بيطابق عليه: المادة الفعالة، التركيز، السعر، المخزون، وحد إعادة الطلب"
      }
    ],
    problem: {
      en: "Prescriptions arrive on WhatsApp as text, photos and voice notes, and matching them against what is actually in stock was done by hand.",
      ar: "الروشتات بتيجي على واتساب نص وصور ورسائل صوتية، ومطابقتها على اللي موجود فعلاً في المخزن كانت بالإيد."
    },
    built: {
      en: "AI reads the message, matches each item against the catalog sheet, reserves the clear cases automatically, and sends the unclear ones to the pharmacist with approve and reject buttons. The customer gets a reply on WhatsApp either way, and a second workflow watches expiry dates and stock levels.",
      ar: "الـ AI بيقرا الرسالة، بيطابق كل صنف على شيت الكتالوج، بيحجز الحالات الواضحة أوتوماتيك، وبيبعت غير الواضحة للصيدلي بزرار موافقة ورفض. والعميل بيوصله رد على واتساب في كل الحالات، وورك فلو تاني بيراقب الصلاحية والمخزون."
    },
    tools: ["n8n", "Gemini", "WhatsApp Cloud API", "Telegram", "Google Sheets"]
  },
  "recruitment": {
    workflow: "../imgs/gallery/recruitment/intake.jpg",
    workflowCaption: {
      en: "Intake — the application form writes the CV to Drive and the row to the sheet",
      ar: "التقديم — الفورم بيحفظ الـ CV على الدرايف والسطر في الشيت"
    },
    outputs: [
      "../imgs/gallery/recruitment/eval.jpg",
      "../imgs/gallery/recruitment/applications.jpg",
      "../imgs/gallery/recruitment/drive-cvs.jpg",
      "../imgs/gallery/recruitment/invite.jpg",
      /* RAG HR assistant: ONE card, flip through all 5 images (2 workflow shots, then 3 chat answers) */
      [
        "../imgs/gallery/other/hr-policy.png",
        "../imgs/gallery/other/hr-policy-full-workflow.png",
        "../imgs/gallery/other/hr-policy-output.jpg",
        "../imgs/gallery/other/hr-policy-output2.png",
        "../imgs/gallery/other/hr-policy-output3.png"
      ]
    ],
    outputCaptions: [
      {
        en: "Batch evaluation — OCR for scanned CVs, AI scoring against the role, then the decision",
        ar: "التقييم — OCR للمسكان، تقييم بالـ AI على الوظيفة، وبعدين القرار"
      },
      {
        en: "Every application with its score, recommendation, top skills and missing requirements",
        ar: "كل تقديم بدرجته وتوصيته وأهم مهاراته والناقص فيه"
      },
      {
        en: "CVs land in a Drive folder straight from the form, named by date and role",
        ar: "الـ CV بيوصل فولدر على الدرايف على طول من الفورم، مسمّى بالتاريخ والوظيفة"
      },
      {
        en: "The candidate gets an interview invitation with a one-tap availability button",
        ar: "المتقدم بيوصله دعوة مقابلة بزرار يبعت فيه مواعيده"
      },
      /* one caption for the whole RAG card (it explains all 5 images) */
      {
        en: "HR Policy Assistant (RAG) — flip through: the workflow in n8n end to end (company documents in, answers out), then the chat answering in Arabic from the policy documents and saying plainly when a question is out of scope",
        ar: "مساعد سياسات الموارد البشرية (RAG) — قلّبي فيهم: الوورك فلو في n8n من الأول للآخر (ملفات الشركة داخلة والإجابات خارجة)، وبعدين الشات بيجاوب بالعربي من ملفات السياسات وبيقول بصراحة لما السؤال برّه النطاق"
      }
    ],
    problem: {
      en: "Every application was read by hand: open the CV, guess the fit, write back. Past a hundred applications, nobody gets an answer.",
      ar: "كل تقديم كان بيتقرا بالإيد: تفتح الـ CV، تخمّن مدى المناسبة، وترد. وبعد مية تقديم محدش بياخد رد."
    },
    built: {
      en: "The form drops the CV in Drive and the row in a sheet. Every hour the workflow reads each new CV, OCRs the scanned ones, extracts the profile with AI, scores it against the role, and sends the invite, a borderline flag for a human decision, or the polite decline. A third workflow watches the pipeline for failures and applications that got stuck.",
      ar: "الفورم بيحط الـ CV على الدرايف والسطر في الشيت. كل ساعة الوورك فلو بيقرا كل CV جديد، بيعمل OCR للمسكان، بيستخرج البيانات بالـ AI، بيقيّمها على الوظيفة، وبيبعت الدعوة، أو يحوّلها لقرار بشري لو على الحد، أو يعتذر بأدب. وورك فلو تالت بيراقب الأخطاء والتقديمات اللي واقفة."
    },
    tools: ["n8n", "LangChain", "Gemini", "Google Sheets", "Google Drive", "Gmail"]
  }
};

/* ------------------------------------------------------------------
   Workflow lab — all the text and sample data for the panels under
   each demo. Change a word here and the page changes; no other file
   needs touching.

   Every string is { en, ar }.
   The engine that reads this file is lab.js.
   ------------------------------------------------------------------ */
window.PP_LAB = {

  /* ================= Orders & Kitchen ================= */
  "orders-kitchen": {
    exec: {
      title: { en: "n8n execution log", ar: "سجل تشغيل n8n" },
      idle: { en: "idle", ar: "مستني" },
      running: { en: "running", ar: "بيشتغل" },
      failed: { en: "error", ar: "خطأ" },
      nodes: [
        { en: "Messenger trigger", ar: "تريجر الماسنجر" },
        { en: "Read the message", ar: "قراءة الرسالة" },
        { en: "Match the menu", ar: "مطابقة المنيو" },
        { en: "Check stock in the sheet", ar: "مراجعة المخزون في الشيت" },
        { en: "Write the cart row", ar: "كتابة سطر السلة" },
        { en: "Send to the kitchen on Telegram", ar: "إرسال للمطبخ على تيليجرام" },
        { en: "Reply to the customer", ar: "الرد على العميل" }
      ]
    },
    channel: {
      label: { en: "Channel", ar: "القناة" },
      options: [
        { id: "messenger", label: { en: "Messenger", ar: "ماسنجر" } },
        { id: "instagram", label: { en: "Instagram", ar: "إنستجرام" } }
      ]
    },
    fail: {
      label: { en: "Simulate Meta refusing a reply", ar: "جرّبي ميتا ترفض الرد" },
      line: {
        en: "Meta refused the reply (the 24-hour window closed). The error branch caught it, told the kitchen on Telegram, and wrote the row to the Errors tab.",
        ar: "ميتا رفضت الرد (نافذة الـ 24 ساعة قفلت). مسار الأخطاء لقطها، بلّغ المطبخ على تيليجرام، وكتب السطر في تاب الأخطاء."
      },
      short: { en: "Meta refused the reply", ar: "ميتا رفضت الرد" }
    },
    sheet: {
      title: { en: "The Google Sheet behind it", ar: "الجوجل شيت اللي وراه" },
      note: {
        en: "The same workbook the workflow reads and writes. Change a stock number and the bot respects it on the next message.",
        ar: "نفس الملف اللي الوورك فلو بيقرا منه ويكتب فيه. غيّري رقم المخزون والبوت هيحترمه في الرسالة الجاية."
      },
      tabs: [
        { id: "menu", label: { en: "Menu", ar: "المنيو" }, cols: [{ en: "Item", ar: "الصنف" }, { en: "Price", ar: "السعر" }, { en: "Stock", ar: "المخزون" }] },
        { id: "carts", label: { en: "Carts", ar: "السلات" }, cols: [{ en: "Time", ar: "الوقت" }, { en: "Items", ar: "الأصناف" }, { en: "Total", ar: "الإجمالي" }] },
        { id: "orders", label: { en: "Orders", ar: "الطلبات" }, cols: [{ en: "Order", ar: "الطلب" }, { en: "Channel", ar: "القناة" }, { en: "Total", ar: "الإجمالي" }, { en: "Status", ar: "الحالة" }] },
        { id: "errors", label: { en: "Errors", ar: "الأخطاء" }, cols: [{ en: "Time", ar: "الوقت" }, { en: "What happened", ar: "اللي حصل" }, { en: "Handled by", ar: "اتعالج إزاي" }] }
      ],
      empty: { en: "Nothing here yet. Send a message in the demo and this fills up.", ar: "مفيش حاجة لسه. ابعت رسالة في الديمو والسطر ده يتملى." },
      lowLabel: { en: "low", ar: "قليل" },
      stockTitle: { en: "Stock", ar: "المخزون" }
    },
    jobs: {
      title: { en: "Back office", ar: "المكتب" },
      note: {
        en: "Three jobs the workflow runs on its own. Press one to run it now and watch the sheet change.",
        ar: "تلات شغلانات الوورك فلو بيعملها لوحده. دوسي على واحدة تشغلها دلوقتي وتشوفي الشيت بيتغير."
      },
      items: [
        {
          id: "prep",
          title: { en: "Build today's prep list", ar: "قائمة تحضير النهاردة" },
          desc: { en: "Counts everything ordered today and sends the kitchen a prep list at 8:00.", ar: "بيعد كل اللي اتطلب النهاردة وبيبعت للمطبخ قائمة تحضير الساعة ٨." },
          btn: { en: "Run the prep list", ar: "شغّلي قائمة التحضير" },
          out: {
            en: "Prep list sent to the kitchen:\n{lines}",
            ar: "قائمة التحضير وصلت للمطبخ:\n{lines}"
          },
          empty: { en: "Nothing ordered yet, so there's nothing to prep. Try the demo first.", ar: "مفيش طلبات لسه، فمفيش حاجة تتحضّر. جرّبي الديمو الأول." }
        },
        {
          id: "reorder",
          title: { en: "Run the low-stock reorder", ar: "إعادة طلب المخزون القليل" },
          desc: { en: "Checks the stock column and emails the supplier anything under 5.", ar: "بيراجع عمود المخزون وبيبعت للمورد إيميل بأي صنف تحت ٥." },
          btn: { en: "Run the reorder", ar: "شغّلي إعادة الطلب" },
          out: {
            en: "Reorder email sent for {n} item(s):\n{lines}",
            ar: "إيميل إعادة الطلب اتبعت لـ {n} صنف:\n{lines}"
          },
          none: { en: "Everything is above the reorder level. No email sent.", ar: "كل حاجة فوق حد إعادة الطلب. مفيش إيميل اتبعت." }
        },
        {
          id: "error",
          title: { en: "Classify a failed message", ar: "تصنيف رسالة فاشلة" },
          desc: { en: "Pick a failure and see how the error branch files it and who gets told.", ar: "اختاري نوع فشل وشوفي مسار الأخطاء بيسجله إزاي ومين بيتبلّغ." },
          btn: { en: "Trigger the error", ar: "شغّلي الخطأ" },
          presets: [
            {
              id: "noitems",
              label: { en: "Message with no items", ar: "رسالة مفيهاش أصناف" },
              row: { en: "No items found in the message", ar: "مفيش أصناف في الرسالة" },
              fix: { en: "Customer got a retry hint", ar: "العميل وصله رد يعيد المحاولة" }
            },
            {
              id: "meta",
              label: { en: "Meta refuses the reply", ar: "ميتا رفضت الرد" },
              row: { en: "Reply rejected by Meta (24h window)", ar: "ميتا رفضت الرد (نافذة 24 ساعة)" },
              fix: { en: "Kitchen pinged on Telegram", ar: "المطبخ وصله تنبيه على تيليجرام" }
            },
            {
              id: "sheet",
              label: { en: "Sheet write fails", ar: "الكتابة في الشيت فشلت" },
              row: { en: "Sheets quota exceeded", ar: "تجاوز حد جوجل شيتس" },
              fix: { en: "Retried twice, then queued", ar: "حاول تاني مرتين وبعدين اتحفظ في الطابور" }
            }
          ]
        }
      ]
    },
    clock: { at: { en: "Kitchen clock", ar: "ساعة المطبخ" } }
  },

  /* ================= Pharmacy assistant ================= */
  "pharmacy": {
    exec: {
      title: { en: "n8n execution log", ar: "سجل تشغيل n8n" },
      idle: { en: "idle", ar: "مستني" },
      running: { en: "running", ar: "بيشتغل" },
      failed: { en: "error", ar: "خطأ" },
      nodes: [
        { en: "WhatsApp trigger", ar: "تريجر واتساب" },
        { en: "Parse the medicine name", ar: "استخراج اسم الدواء" },
        { en: "Catalog lookup", ar: "بحث في الكتالوج" },
        { en: "Stock and expiry check", ar: "مراجعة المخزون والصلاحية" },
        { en: "Ask the pharmacist on Telegram", ar: "سؤال الصيدلي على تيليجرام" },
        { en: "Write the reservation", ar: "كتابة الحجز" },
        { en: "Reply on WhatsApp", ar: "الرد على واتساب" }
      ]
    },
    fail: {
      label: { en: "Simulate WhatsApp rejecting the reply", ar: "جرّبي واتساب يرفض الرد" },
      line: {
        en: "WhatsApp rejected the reply (the session expired). The error branch filed it, told the pharmacist on Telegram, and the customer was sent a template message instead.",
        ar: "واتساب رفض الرد (الجلسة انتهت). مسار الأخطاء سجّلها، بلّغ الصيدلي على تيليجرام، والعميل وصله قالب رسالة بدل الرد."
      },
      short: { en: "WhatsApp rejected the reply", ar: "واتساب رفض الرد" }
    },
    sheet: {
      title: { en: "The catalog sheet", ar: "شيت الكتالوج" },
      note: {
        en: "Stock and expiry live here. Lower a stock number and the assistant stops reserving that item; shorten an expiry and the sweep picks it up.",
        ar: "المخزون والصلاحية هنا. قلّلي رقم المخزون والمساعد يبطّل يحجز الصنف؛ قصّري الصلاحية ومراجعة الصلاحية تلقطه."
      },
      tabs: [
        { id: "catalog", label: { en: "Catalog", ar: "الكتالوج" }, cols: [{ en: "Item", ar: "الصنف" }, { en: "Price", ar: "السعر" }, { en: "Stock", ar: "المخزون" }, { en: "Expiry (days)", ar: "الصلاحية (يوم)" }] },
        { id: "reservations", label: { en: "Reservations", ar: "الحجوزات" }, cols: [{ en: "Time", ar: "الوقت" }, { en: "Item", ar: "الصنف" }, { en: "Status", ar: "الحالة" }] },
        { id: "errors", label: { en: "Errors", ar: "الأخطاء" }, cols: [{ en: "Time", ar: "الوقت" }, { en: "What happened", ar: "اللي حصل" }, { en: "Handled by", ar: "اتعالج إزاي" }] }
      ],
      empty: { en: "Nothing here yet. Try the assistant above and this fills up.", ar: "مفيش حاجة لسه. جرّبي المساعد فوق والسطر ده يتملى." },
      lowLabel: { en: "low", ar: "قليل" },
      expiryLabel: { en: "expiring", ar: "قرب ينتهي" }
    },
    jobs: {
      title: { en: "Back office", ar: "المكتب" },
      note: {
        en: "The three jobs that keep the pharmacy honest. Each one runs on a schedule, and each one can be run by hand.",
        ar: "التلات شغلانات اللي بتحافظ على الصيدلية. كل واحدة بتشتغل بمعاد، وكل واحدة ينفع تشغليها بإيدك."
      },
      items: [
        {
          id: "expiry",
          title: { en: "Run the expiry sweep", ar: "مراجعة الصلاحية" },
          desc: { en: "Finds everything inside 30 days and adds it to the reorder list before it is wasted.", ar: "بيلاقي كل اللي داخل في الـ 30 يوم ويضيفه لقائمة إعادة الطلب قبل ما يتبهدل." },
          btn: { en: "Run the sweep", ar: "شغّلي المراجعة" },
          out: {
            en: "Sweep done. {n} item(s) inside 30 days:\n{lines}",
            ar: "المراجعة خلصت. {n} صنف داخل الـ 30 يوم:\n{lines}"
          },
          none: { en: "Nothing expires in the next 30 days. The shelf is clean.", ar: "مفيش حاجة بتنتهي في الـ 30 يوم الجاية. الرف نضيف." }
        },
        {
          id: "reorder",
          title: { en: "Build tonight's reorder list", ar: "قائمة إعادة طلب الليل" },
          desc: { en: "Adds low stock and near-expiry items to one purchasing list and emails it at 9pm.", ar: "بيجمع المخزون القليل والقريب من الانتهاء في قائمة شراء واحدة وبيبعت إيميل الساعة ٩ بالليل." },
          btn: { en: "Build the list", ar: "اعملي القائمة" },
          out: {
            en: "Purchasing list sent for {n} item(s):\n{lines}",
            ar: "قائمة الشراء اتبعتت لـ {n} صنف:\n{lines}"
          },
          none: { en: "Nothing to reorder tonight.", ar: "مفيش حاجة تتعاد طلبها الليلة." }
        },
        {
          id: "error",
          title: { en: "Classify a failed case", ar: "تصنيف حالة فاشلة" },
          desc: { en: "Pick a failure and see which branch catches it and who hears about it.", ar: "اختاري نوع فشل وشوفي أي مسار بيلقطه ومين بيتبلّغ." },
          btn: { en: "Trigger the error", ar: "شغّلي الخطأ" },
          presets: [
            {
              id: "rx",
              label: { en: "No prescription attached", ar: "مفيش روشتة مرفقة" },
              row: { en: "Controlled item without a prescription", ar: "صنف بيتطلب روشتة ومفيهاش روشتة" },
              fix: { en: "Pharmacist asked to review", ar: "الصيدلي اتبعتله للمراجعة" }
            },
            {
              id: "tg",
              label: { en: "Telegram chat not set", ar: "شات تيليجرام مش متظبط" },
              row: { en: "Telegram chat id missing", ar: "chat id بتاع تيليجرام ناقص" },
              fix: { en: "Logged and held for 1 hour", ar: "اتسجل واستنى ساعة" }
            },
            {
              id: "sheet",
              label: { en: "Sheet row locked", ar: "سطر الشيت مقفول" },
              row: { en: "Row locked by another editor", ar: "السطر مقفول من محرر تاني" },
              fix: { en: "Retried after 30 seconds", ar: "حاول تاني بعد 30 ثانية" }
            }
          ]
        }
      ]
    },
    clock: { at: { en: "Pharmacy clock", ar: "ساعة الصيدلية" } }
  },

  /* ================= Mozakra — quiz platform ================= */
  "mozakra": {
    pipeline: {
      title: { en: "Watch a lecture become a quiz", ar: "شوفي المحاضرة بتبقى اختبار" },
      note: {
        en: "One PDF in, a checked quiz pack out. Press run and follow the six nodes; the checker rejects anything broken before a student ever sees it.",
        ar: "PDF يدخل، وحزمة أسئلة متأكدة تطلع. دوسي شغّل وتابعي الست نودز؛ المدقّق بيرفض أي سؤال بايظ قبل ما الطالب يشوفه."
      },
      run: { en: "Run on a sample lecture", ar: "شغّليها على محاضرة تجريبية" },
      reset: { en: "Reset", ar: "من الأول" },
      nodes: [
        { en: "Google Drive trigger — new lecture PDF", ar: "تريجر الدرايف — محاضرة PDF جديدة" },
        { en: "Extract the text", ar: "استخراج النص" },
        { en: "Gemini writes the questions", ar: "Gemini بيكتب الأسئلة" },
        { en: "Code node — check every question", ar: "نود كود — مراجعة كل سؤال" },
        { en: "Write to the question bank sheet", ar: "كتابة في شيت بنك الأسئلة" },
        { en: "Email the students their quiz links", ar: "إيميل لكل طالب بلينك اختباره" }
      ],
      result: {
        en: "Done: 6 questions written, 5 passed the checker, 1 rejected (only three options). The pack is in the bank and the students have their links.",
        ar: "خلص: ٦ أسئلة اتكتبوا، ٥ عدّوا المدقّق، وواحد اترفض (تلات اختيارات بس). الحزمة في البنك والطلبة وصلهم لينكهم."
      }
    },
    memory: {
      title: { en: "The memory machine", ar: "ماكينة الذاكرة" },
      note: {
        en: "Leitner boxes: answer right and the card moves up a box, so you see it later. Answer wrong and it drops back to Box 1, so you see it tomorrow. Simulate a month in one click.",
        ar: "صناديق لايتنر: لو الإجابة صح الكارت بيطلع صندوق فوق فيجيلك بعد فترة أطول، ولو غلط بيرجع لصندوق ١ فيجيلك بكرة. جرّبي شهر كامل بدوسة واحدة."
      },
      play: { en: "Play 30 days", ar: "شغّلي 30 يوم" },
      day: { en: "+1 day", ar: "+يوم" },
      reset: { en: "Reset", ar: "من الأول" },
      mastery: { en: "How good is the student?", ar: "الطالب شاطر قد إيه؟" },
      boxes: [
        { en: "Box 1", ar: "صندوق ١", sub: { en: "every day", ar: "كل يوم" } },
        { en: "Box 2", ar: "صندوق ٢", sub: { en: "in 2 days", ar: "بعد يومين" } },
        { en: "Box 3", ar: "صندوق ٣", sub: { en: "in 7 days", ar: "بعد ٧ أيام" } },
        { en: "Box 4", ar: "صندوق ٤", sub: { en: "in 14 days", ar: "بعد ١٤ يوم" } }
      ],
      tiles: [
        { id: "day", label: { en: "Day", ar: "اليوم" } },
        { id: "mastered", label: { en: "Cards mastered", ar: "كروت اتقفلت" } },
        { id: "answered", label: { en: "Questions answered", ar: "أسئلة اتجاوبت" } },
        { id: "streak", label: { en: "Right answers", ar: "إجابات صح" } }
      ],
      bar: { en: "Where every card is right now", ar: "كل كارت فين دلوقتي" },
      dayLine: {
        en: "Day {d}: {n} card(s) came back, {ok} right, {no} wrong.",
        ar: "اليوم {d}: {n} كارت رجع، {ok} صح و{no} غلط."
      },
      start: { en: "Day 0: 12 new cards sit in Box 1. Press play.", ar: "اليوم ٠: ١٢ كارت جديد في صندوق ١. دوسي شغّل." }
    },
    checker: {
      title: { en: "Try to break the checker", ar: "جرّبي تكسري المدقّق" },
      note: {
        en: "AI writes questions and AI makes mistakes. Before any question reaches a student, a code node checks it. These are the real rules, running in this page.",
        ar: "الـ AI بيكتب الأسئلة والـ AI بيغلط. قبل أي سؤال يوصل لطالب، نود كود بيراجعه. دي القواعد الحقيقية، بتشتغل في الصفحة دي."
      },
      presets: [
        { id: "good", label: { en: "Good question", ar: "سؤال سليم" } },
        { id: "three", label: { en: "Only 3 options", ar: "٣ اختيارات بس" } },
        { id: "dupe", label: { en: "Repeated option", ar: "اختيار مكرر" } },
        { id: "all", label: { en: "“All of the above”", ar: "«كل ما سبق»" } }
      ],
      fields: {
        q: { en: "Question", ar: "السؤال" },
        a: { en: "A", ar: "أ" },
        b: { en: "B", ar: "ب" },
        c: { en: "C", ar: "ج" },
        d: { en: "D", ar: "د" },
        answer: { en: "Answer", ar: "الإجابة" },
        check: { en: "Check this question", ar: "راجعي السؤال" }
      },
      hint: {
        en: "Press check and the code node runs the real rules on whatever is in the boxes.",
        ar: "دوسي راجعي، ونود الكود هيشغّل القواعد الحقيقية على اللي في الخانات."
      },
      kept: { en: "KEPT", ar: "اتقبل" },
      rejected: { en: "REJECTED", ar: "اترفض" },
      keptLine: {
        en: "Four different options, one clear answer, no “all of the above”. It becomes a card for every student in the lecture.",
        ar: "أربع اختيارات مختلفة، إجابة واحدة واضحة، ومفيش «كل ما سبق». السؤال ده بيبقى كارت لكل طالب في المحاضرة."
      },
      rules: {
        options: { en: "Needs four options, not three.", ar: "محتاج أربع اختيارات، مش تلاتة." },
        blank: { en: "An option is empty.", ar: "فيه اختيار فاضي." },
        dupe: { en: "Two options say the same thing.", ar: "اختيارين بيقولوا نفس الحاجة." },
        all: { en: "“All of the above” hides what the student actually knows.", ar: "«كل ما سبق» بتخفي الطالب عارف إيه فعلاً." },
        answer: { en: "The marked answer has to be one of the options.", ar: "الإجابة المحددة لازم تكون واحدة من الاختيارات." },
        short: { en: "The question is too short to be clear.", ar: "السؤال قصير أوي على إنه يكون واضح." }
      },
      sample: {
        q: { en: "Which key makes a table column unique for every row?", ar: "أي مفتاح بيخلي عمود في الجدول مميز لكل سطر؟" },
        a: { en: "Primary key", ar: "المفتاح الأساسي" },
        b: { en: "Foreign key", ar: "المفتاح الأجنبي" },
        c: { en: "Candidate key", ar: "المفتاح المرشح" },
        d: { en: "Composite key", ar: "المفتاح المركّب" }
      }
    },
    tracker: {
      title: { en: "The teacher's tracker, live", ar: "متابعة المدرّس، لايف" },
      note: {
        en: "The numbers the teacher sees, read from the sheet the workflows write to. No student emails, no answers — just how the class is doing.",
        ar: "الأرقام اللي المدرّس بيشوفها، مقروءة من الشيت اللي الوورك فلوز بتكتب فيه. مفيش إيميلات طلبة ولا إجابات — بس الفصل ماشي إزاي."
      },
      tiles: [
        { id: "lectures", label: { en: "Lectures turned into packs", ar: "محاضرات بقت حزم أسئلة" } },
        { id: "bank", label: { en: "Questions in the bank", ar: "أسئلة في البنك" } },
        { id: "students", label: { en: "Students reviewing", ar: "طلبة بيراجعوا" } },
        { id: "avg", label: { en: "Average score", ar: "متوسط الدرجات" } }
      ],
      footnote: {
        en: "Read-only. The tracker workflow never writes to the class sheet.",
        ar: "قراءة فقط. وورك فلو المتابعة مش بيكتب في شيت الفصل."
      }
    },
    steps: {
      title: { en: "Build it yourself in four steps", ar: "اعمليها بنفسك في أربع خطوات" },
      note: {
        en: "Everything here runs on free tiers: n8n, Gemini, Google Drive, Docs, Sheets and Gmail.",
        ar: "كل حاجة هنا بتشتغل على الباقات المجانية: n8n وGemini ودرايف وDocs وSheets وجيميل."
      },
      items: [
        { t: { en: "Make the sheet", ar: "اعملي الشيت" }, d: { en: "Seven tabs: students, lectures, questions, quizzes, attempts, settings, errors.", ar: "سبع تابات: الطلبة، المحاضرات، الأسئلة، الاختبارات، المحاولات، الإعدادات، الأخطاء." } },
        { t: { en: "Import workflow 1", ar: "حمّلي وورك فلو ١" }, d: { en: "Teacher side: Drive folder, Docs, Sheets, Gemini, Gmail. Point it at your folders.", ar: "ناحية المدرّس: فولدر الدرايف وDocs وSheets وGemini وجيميل. وجّهيه على فولدراتك." } },
        { t: { en: "Import workflow 2", ar: "حمّلي وورك فلو ٢" }, d: { en: "Student side: the quiz page, the answer check, the mark and the follow-up email.", ar: "ناحية الطالب: صفحة الاختبار، مراجعة الإجابة، الدرجة، وإيميل المتابعة." } },
        { t: { en: "Optional: live API", ar: "اختياري: API لايف" }, d: { en: "Workflow 3 serves the quiz page so students never see the answer key.", ar: "وورك فلو ٣ بيخدم صفحة الاختبار عشان الطالب ميشوفش الإجابات." } }
      ]
    }
  },

  /* ================= Recruitment pipeline ================= */
  "recruitment": {
    coach: {
      title: { en: "Run the screening yourself", ar: "شغّلي الفرز بنفسك" },
      note: {
        en: "Pick a sample CV and press screen. Three agents run in order: match the CV, draft the letter, prepare the interview questions. The report goes to the recruiter, never to the candidate.",
        ar: "اختاري سيرة تجريبية ودوسي فرز. تلات أجنت بيشتغلوا بالترتيب: مطابقة السيرة، كتابة الخطاب، تجهيز أسئلة المقابلة. التقرير بيروح للمسؤول، مش للمتقدم."
      },
      run: { en: "Screen this CV", ar: "اعملي فرز للسيرة" },
      reset: { en: "Reset", ar: "من الأول" },
      samples: [
        { id: "strong", label: { en: "Strong CV", ar: "سيرة قوية" } },
        { id: "borderline", label: { en: "Borderline CV", ar: "سيرة على الحد" } },
        { id: "weak", label: { en: "Weak CV", ar: "سيرة ضعيفة" } }
      ],
      agents: [
        { id: "orchestrator", name: { en: "Screening coach", ar: "مدرب الفرز" }, model: "GPT-4.1 mini", does: { en: "Runs the three agents in order and writes the summary.", ar: "بيشغّل التلات أجنت بالترتيب وبيكتب الملخص." }, idle: { en: "waiting", ar: "مستني" }, done: { en: "done", ar: "خلص" } },
        { id: "matcher", name: { en: "CV matcher", ar: "مطابق السيرة" }, model: "GPT-4.1", does: { en: "Scores the CV against the must-haves and names the gaps.", ar: "بيقيّم السيرة على الأساسيات ويسمّي النواقص." }, idle: { en: "idle", ar: "مستني" }, done: { en: "done", ar: "خلص" } },
        { id: "letter", name: { en: "Letter writer", ar: "كاتب الخطاب" }, model: "GPT-4.1", does: { en: "Drafts the reply: interview, hold, or a polite no.", ar: "بيكتب الرد: مقابلة، أو استنى، أو اعتذار مؤدب." }, idle: { en: "idle", ar: "مستني" }, done: { en: "done", ar: "خلص" } },
        { id: "interview", name: { en: "Interview coach", ar: "مدرب المقابلة" }, model: "GPT-4.1 mini", does: { en: "Writes five questions aimed at the gaps it found.", ar: "بيكتب خمس أسئلة موجهة للنواقص اللي لقاها." }, idle: { en: "idle", ar: "مستني" }, done: { en: "done", ar: "خلص" } }
      ],
      role: {
        name: { en: "Automation engineer · sample role", ar: "مهندس أتمتة · وظيفة تجريبية" },
        note: { en: "Sample data, not a real opening. The scorer only checks the lines below.", ar: "داتا تجريبية، مش وظيفة حقيقية. الفرز بيقيس على البنود اللي تحت بس." },
        mustTitle: { en: "Must have", ar: "لازم" },
        niceTitle: { en: "Nice to have", ar: "يفضّل" },
        must: [
          { en: "Built at least one n8n or Make workflow end to end", ar: "عمل وورك فلو كامل على n8n أو Make" },
          { en: "Reads and writes APIs, JSON and webhooks", ar: "بيتعامل مع APIs وJSON وويب هوكس" },
          { en: "Writes clear Arabic and English", ar: "بيكتب عربي وإنجليزي واضح" }
        ],
        nice: [
          { en: "Prompt engineering with an LLM", ar: "هندسة برومبت مع LLM" },
          { en: "Google Sheets and Apps Script", ar: "جوجل شيتس وApps Script" },
          { en: "Docker or basic server setup", ar: "Docker أو إعداد سيرفر بسيط" }
        ]
      },
      results: {
        strong: {
          score: 88,
          verdict: { en: "Move to interview", ar: "يتنقل لمقابلة" },
          hit: [
            { en: "Three n8n workflows in production", ar: "تلات وورك فلوز n8n شغالين" },
            { en: "REST APIs and webhooks in two projects", ar: "REST APIs وويب هوكس في مشروعين" },
            { en: "Bilingual documentation", ar: "توثيق بلغتين" }
          ],
          gap: [{ en: "No Docker experience", ar: "مفيش خبرة Docker" }],
          next: { en: "Interview booked, and the five questions target the missing Docker line.", ar: "اتحددت مقابلة، والخمس أسئلة موجهة لنقطة الـ Docker الناقصة." }
        },
        borderline: {
          score: 62,
          verdict: { en: "Hold for a second look", ar: "استنى مراجعة تانية" },
          hit: [
            { en: "One Make workflow, still a prototype", ar: "وورك فلو Make واحد، لسه تجربة" },
            { en: "Comfortable with JSON", ar: "مرتاح مع JSON" }
          ],
          gap: [
            { en: "No production workflow", ar: "مفيش وورك فلو في الإنتاج" },
            { en: "English writing is thin", ar: "الكتابة بالإنجليزي ضعيفة" }
          ],
          next: { en: "Held with a note: ask for a sample workflow before booking time.", ar: "اتحفظ بملاحظة: نطلب منه وورك فلو تجريبي قبل ما نحجز وقت." }
        },
        weak: {
          score: 31,
          verdict: { en: "Polite no", ar: "اعتذار مؤدب" },
          hit: [{ en: "Good Excel skills", ar: "مهارات إكسل كويسة" }],
          gap: [
            { en: "No workflow tool at all", ar: "مفيش أي أداة وورك فلو" },
            { en: "No API experience", ar: "مفيش خبرة APIs" }
          ],
          next: { en: "A short, kind no is drafted. Nothing else is sent.", ar: "اتكتب اعتذار قصير ومحترم. مفيش أي حاجة تانية بتتبعت." }
        }
      },
      labels: {
        score: { en: "Match score", ar: "درجة المطابقة" },
        hit: { en: "Met", ar: "اتحقق" },
        gap: { en: "Missing", ar: "ناقص" },
        next: { en: "What happens next", ar: "الخطوة الجاية" },
        idleHint: { en: "Pick a sample CV, then press screen.", ar: "اختاري سيرة تجريبية، وبعدين دوسي فرز." }
      }
    },
    steps: {
      title: { en: "What happens after someone applies", ar: "بيحصل إيه بعد ما حد يقدم" },
      items: [
        { t: { en: "The form writes a row", ar: "الفورم بيكتب سطر" }, d: { en: "Name, email, role and the CV file land in the sheet, and a copy goes to Drive.", ar: "الاسم والإيميل والوظيفة وملف السيرة بيوصلوا للشيت، ونسخة على الدرايف." } },
        { t: { en: "The CV is read", ar: "السيرة بتتقرأ" }, d: { en: "Text is pulled from the PDF or DOCX, and the model scores it against the role's must-haves.", ar: "النص بيتسحب من الـ PDF أو الـ DOCX، والموديل بيقيّمه على أساسيات الوظيفة." } },
        { t: { en: "The reply is drafted", ar: "الرد بيتكتب" }, d: { en: "Interview, hold, or a polite no — written from the score, never sent without a person reading it.", ar: "مقابلة، أو استنى، أو اعتذار مؤدب — مكتوب من الدرجة، ومش بيتبعت غير بعد ما حد يقراه." } },
        { t: { en: "The recruiter hears", ar: "المسؤول بيعرف" }, d: { en: "One message with the score, the gaps and the suggested questions. The candidate gets a reply, not a score.", ar: "رسالة واحدة فيها الدرجة والنواقص والأسئلة المقترحة. المتقدم بيوصله رد، مش درجة." } }
      ]
    }
  }
};

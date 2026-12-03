/* ------------------------------------------------------------------
   Try-it chat demo — scripted, works with no server.

   The engine lives in projects.js; this file is only the script:
   what the bot says, what it sells, and what the quick buttons do.
   Edit any text here and the demo changes. Prices are sample prices,
   the real bot reads them from the Google Sheet.

   keys     words that match the item (English or Arabic, any case)
   price    number, in the currency below
   ------------------------------------------------------------------ */
window.PP_CHAT = {

  /* ---------------- Orders & Kitchen ---------------- */
  "orders-kitchen": {
    name: { en: "Orders bot", ar: "بوت الطلبات" },
    title: { en: "Try the order bot", ar: "جرّبي بوت الطلبات" },
    note: {
      en: "A scripted demo: no server, no real order. The live bot answers on Instagram and Messenger and writes the cart to the sheet.",
      ar: "تجربة بردود جاهزة: مفيش سيرفر ولا طلب حقيقي. البوت الحقيقي بيرد على إنستجرام وماسنجر وبيكتب السلة في الشيت."
    },
    badge: { en: "Demo", ar: "تجربة" },
    placeholder: { en: "Type an order, e.g. 2 spanish latte", ar: "اكتبي طلبك، مثلاً 2 سبانيش لاتيه" },
    send: { en: "Send", ar: "ابعت" },
    currency: { en: "EGP", ar: "ج.م" },
    greet: {
      en: "Hey 👋 I'm the orders bot. Tell me what you'd like — for example “2 spanish latte” — or tap menu.",
      ar: "أهلاً 👋 أنا بوت الطلبات. قوللي عايزة إيه — مثلاً «2 سبانيش لاتيه» — أو دوسي على المنيو."
    },
    items: [
      { keys: ["spanish latte", "سبانيش لاتيه", "سبانيش"], name: { en: "Spanish latte", ar: "سبانيش لاتيه" }, price: 75 },
      { keys: ["iced latte", "ايس لاتيه", "آيس لاتيه", "لاتيه بارد"], name: { en: "Iced latte", ar: "ايس لاتيه" }, price: 70 },
      { keys: ["latte", "لاتيه"], name: { en: "Latte", ar: "لاتيه" }, price: 65 },
      { keys: ["cappuccino", "كابتشينو"], name: { en: "Cappuccino", ar: "كابتشينو" }, price: 65 },
      { keys: ["americano", "امريكانو"], name: { en: "Americano", ar: "امريكانو" }, price: 55 },
      { keys: ["espresso", "اسبريسو"], name: { en: "Espresso", ar: "اسبريسو" }, price: 40 },
      { keys: ["iced tea", "ايس تي", "شاي بارد"], name: { en: "Iced tea", ar: "ايس تي" }, price: 50 },
      { keys: ["croissant", "كرواسون"], name: { en: "Butter croissant", ar: "كرواسون بالزبدة" }, price: 45 },
      { keys: ["cheesecake", "تشيز كيك"], name: { en: "Cheesecake", ar: "تشيز كيك" }, price: 60 }
    ],
    quick: [
      { label: { en: "Menu", ar: "المنيو" }, text: { en: "menu", ar: "منيو" } },
      { label: { en: "2 spanish latte", ar: "2 سبانيش لاتيه" }, text: { en: "2 spanish latte", ar: "2 سبانيش لاتيه" } },
      { label: { en: "Pickup", ar: "استلام" }, text: { en: "pickup", ar: "استلام" } },
      { label: { en: "Delivery", ar: "توصيل" }, text: { en: "delivery", ar: "توصيل" } },
      { label: { en: "Cancel", ar: "إلغاء" }, text: { en: "cancel", ar: "إلغاء" } }
    ],
    roles: [
      { name: { en: "Customer", ar: "العميل" }, does: { en: "Orders in a normal DM and gets an answer in the same chat.", ar: "بيطلب في رسالة عادية وبيجيله الرد في نفس المحادثة." } },
      { name: { en: "Kitchen", ar: "المطبخ" }, does: { en: "Gets the order on Telegram with the items and the total.", ar: "بيوصله الطلب على تيليجرام بالأصناف والإجمالي." } },
      { name: { en: "Back office", ar: "المكتب" }, does: { en: "Sees the cart and the run log in Google Sheets.", ar: "بيشوف السلة وسجل التشغيل في جوجل شيتس." } }
    ],
    clock: {
      label: { en: "Advance 1 hour", ar: "قدّم ساعة" },
      events: [
        { en: "Kitchen confirmed the last order on Telegram. Cart row marked done.", ar: "المطبخ أكد آخر طلب على تيليجرام. السطر في الشيت اتعلّم إنه خلص." },
        { en: "Daily special posted to the story, and the kitchen workflow picked it up.", ar: "عرض اليوم اتنشر على الستوري، ووورك فلو المطبخ لقطه." },
        { en: "Error branch ran once: one message had no items, the customer got a polite retry.", ar: "مسار الأخطاء اشتغل مرة: رسالة مفيهاش أصناف، والعميل وصله رد يعيد المحاولة." }
      ]
    },
    strings: {
      menuTitle: { en: "Here's the menu:", ar: "ده المنيو:" },
      added: { en: "Added:", ar: "ضفت:" },
      cart: { en: "Your cart", ar: "سلتك" },
      total: { en: "Total", ar: "الإجمالي" },
      askMode: { en: "Pickup from the branch, or delivery?", ar: "استلام من الفرع، ولا توصيل؟" },
      askAddress: { en: "Sure — what's the address?", ar: "تمام — العنوان إيه؟" },
      fee: { en: "Delivery fee", ar: "رسوم التوصيل" },
      confirmedPickup: { en: "Order {id} is confirmed for pickup. Ready in about 15 minutes ☕", ar: "الطلب {id} اتأكد للاستلام. جاهز في حدود 15 دقيقة ☕" },
      confirmedDelivery: { en: "Order {id} is confirmed for delivery. On its way in 30–40 minutes 🛵", ar: "الطلب {id} اتأكد للتوصيل. هيوصلك في 30–40 دقيقة 🛵" },
      cancelled: { en: "Cancelled — the cart is empty. Start again whenever you like.", ar: "اتلغى — السلة فاضية. ابدأي من جديد وقت ما تحبي." },
      empty: { en: "Your cart is empty — tell me what you'd like first.", ar: "سلتك فاضية — قوللي عايزة إيه الأول." },
      nope: { en: "I didn't catch that. Try “2 spanish latte”, or tap menu.", ar: "مفهمتش. جرّبي «2 سبانيش لاتيه»، أو دوسي على المنيو." },
      hello: { en: "Hey there 👋 Welcome! Try “2 spanish latte”, or type “menu” to see what we have.", ar: "أهلاً بيكي 👋 نورتي! جرّبي «2 سبانيش لاتيه»، أو اكتبي «منيو» تشوفي المتاح." },
      demo: { en: "This is a demo, not a live chat, so I only understand a few things 🙂 Try “2 spanish latte”, “menu”, “pickup” or “delivery”, or just tap the buttons above.", ar: "ده ديمو مش شات حقيقي، فبفهم شوية حاجات بس 🙂 جرّبي «2 سبانيش لاتيه» أو «منيو» أو «استلام» أو «توصيل»، أو دوسي على الأزرار فوق." },
      again: { en: "Want to order something else? Tap menu.", ar: "عايزة تطلبي حاجة تانية؟ دوسي على المنيو." },
      out: { en: "Sorry — {item} is sold out right now, so I didn't add it. Want something else?", ar: "معلش — {item} خلص دلوقتي، فمضفتهوش. تحبي حاجة تانية؟" }
      
    }
  },

  /* ---------------- Pharmacy assistant ---------------- */
  "pharmacy": {
    name: { en: "Pharmacy assistant", ar: "مساعد الصيدلية" },
    title: { en: "Try the pharmacy assistant", ar: "جرّبي مساعد الصيدلية" },
    note: {
      en: "A scripted demo: no server, no real reservation. The live assistant answers on WhatsApp and checks the catalog sheet.",
      ar: "تجربة بردود جاهزة: مفيش سيرفر ولا حجز حقيقي. المساعد الحقيقي بيرد على واتساب وبيراجع شيت الكتالوج."
    },
    badge: { en: "Demo", ar: "تجربة" },
    placeholder: { en: "Type a medicine, e.g. panadol", ar: "اكتبي اسم دواء، مثلاً بنادول" },
    send: { en: "Send", ar: "ابعت" },
    currency: { en: "EGP", ar: "ج.م" },
    greet: {
      en: "Hello 👋 Send me a medicine and I'll check the catalog — for example “panadol” — or tap menu.",
      ar: "أهلاً 👋 ابعتيلي اسم الدواء وأنا أشوفه في الكتالوج — مثلاً «بنادول» — أو دوسي على المنيو."
    },
    items: [
      { keys: ["panadol", "بنادول"], name: { en: "Panadol Extra 24 tabs", ar: "بنادول اكسترا 24 قرص" }, price: 55 },
      { keys: ["augmentin", "اوجمنتين", "أوجمنتين"], name: { en: "Augmentin 1g 14 tabs", ar: "اوجمنتين 1 جم 14 قرص" }, price: 185, needsApproval: true },
      { keys: ["vitamin d", "فيتامين د"], name: { en: "Vitamin D3 50000", ar: "فيتامين د3 50000" }, price: 90 },
      { keys: ["cough syrup", "شراب كحة", "شراب للكحة"], name: { en: "Cough syrup 120ml", ar: "شراب كحة 120 مل" }, price: 65 },
      { keys: ["concor", "كونكور"], name: { en: "Concor 5mg 30 tabs", ar: "كونكور 5 مجم 30 قرص" }, price: 120, needsApproval: true },
      { keys: ["insulin", "انسولين", "أنسولين"], name: { en: "Insulin pen", ar: "قلم أنسولين" }, price: 240, needsApproval: true }
    ],
    quick: [
      { label: { en: "Menu", ar: "المنيو" }, text: { en: "menu", ar: "منيو" } },
      { label: { en: "Panadol", ar: "بنادول" }, text: { en: "panadol", ar: "بنادول" } },
      { label: { en: "Augmentin", ar: "اوجمنتين" }, text: { en: "augmentin", ar: "اوجمنتين" } },
      { label: { en: "Reserve", ar: "احجز" }, text: { en: "reserve", ar: "احجز" } },
      { label: { en: "Cancel", ar: "إلغاء" }, text: { en: "cancel", ar: "إلغاء" } }
    ],
    roles: [
      { name: { en: "Customer", ar: "العميل" }, does: { en: "Sends the prescription or the medicine name on WhatsApp.", ar: "بيبعت الروشتة أو اسم الدواء على واتساب." } },
      { name: { en: "Pharmacist", ar: "الصيدلي" }, does: { en: "Gets the unclear cases on Telegram with approve and reject.", ar: "بتوصله الحالات غير الواضحة على تيليجرام بموافقة ورفض." } },
      { name: { en: "Back office", ar: "المكتب" }, does: { en: "Stock, prices and expiry dates live in one sheet.", ar: "المخزون والأسعار والصلاحية في شيت واحد." } }
    ],
    clock: {
      label: { en: "Advance 1 hour", ar: "قدّم ساعة" },
      events: [
        { en: "Expiry sweep: 2 items are inside 30 days, so both went to the reorder sheet.", ar: "مراجعة الصلاحية: صنفين داخل الـ 30 يوم، واتنقلوا لشيت إعادة الطلب." },
        { en: "Stock check: Augmentin dropped below the reorder level and the pharmacist was pinged.", ar: "مراجعة المخزون: اوجمنتين نزل تحت حد إعادة الطلب، ووصل تنبيه للصيدلي." },
        { en: "A reservation nobody picked up expired, and the stock went back automatically.", ar: "حجز محدش استلمه انتهت مدته، والمخزون رجع أوتوماتيك." }
      ]
    },
    strings: {
      menuTitle: { en: "In stock right now:", ar: "المتوفر دلوقتي:" },
      added: { en: "Found in the catalog:", ar: "لقيت في الكتالوج:" },
      cart: { en: "Reserved for you", ar: "محجوز لك" },
      total: { en: "Total", ar: "الإجمالي" },
      askMode: { en: "Reserve it for pickup, or should the pharmacist call you?", ar: "أحجزه للاستلام، ولا الصيدلي يكلمك؟" },
      askAddress: { en: "Okay — what's the best number to call?", ar: "تمام — أحسن رقم نكلمك عليه؟" },
      fee: { en: "Reservation hold", ar: "حجز مؤقت" },
      confirmedPickup: { en: "Reservation {id} is held for 24 hours. Bring the prescription if the item needs one 💊", ar: "الحجز {id} محفوظ 24 ساعة. هاتي الروشتة لو الصنف محتاجها 💊" },
      confirmedDelivery: { en: "Reservation {id} is held, and the pharmacist will call you in a few minutes 💊", ar: "الحجز {id} محفوظ، والصيدلي هيكلمك في خلال دقايق 💊" },
      cancelled: { en: "Cancelled — nothing is reserved. Start again whenever you like.", ar: "اتلغى — مفيش حجز. ابدأي من جديد وقت ما تحبي." },
      nope: { en: "I couldn't find that in the catalog. Try “panadol”, or tap menu.", ar: "مش لاقيه في الكتالوج. جرّبي «بنادول»، أو دوسي على المنيو." },
      hello: { en: "Hello 👋 Welcome! Try “panadol”, or type “menu” to see what's in stock.", ar: "أهلاً بيكي 👋 نورتي! جرّبي «بنادول»، أو اكتبي «منيو» تشوفي المتوفر." },
demo: { en: "This is a demo, not a live chat, so I only know a few medicines 🙂 Try “panadol”, “augmentin” or “menu”, or just tap the buttons above.", ar: "ده ديمو مش شات حقيقي، فبعرف كام دوا بس 🙂 جرّبي «بنادول» أو «اوجمنتين» أو «منيو»، أو دوسي على الأزرار فوق." },
      again: { en: "Anything else? Tap menu to see what's in stock.", ar: "حاجة تانية؟ دوسي على المنيو تشوفي المتوفر." },
      pending: { en: "This one needs the pharmacist before I reserve it.", ar: "الصنف ده محتاج موافقة الصيدلي قبل ما أحجزه." },
      approve: { en: "Approve", ar: "موافقة" },
      reject: { en: "Reject", ar: "رفض" },
      approved: { en: "Pharmacist approved — reserved and the customer was told on WhatsApp.", ar: "الصيدلي وافق — اتحجز، والعميل وصله رد على واتساب." },
      rejected: { en: "Pharmacist rejected — needs a prescription, so nothing was reserved.", ar: "الصيدلي رفض — الصنف محتاج روشتة، فمفيش حجز." },
      out: { en: "Sorry — {item} is out of stock right now. The pharmacist can order it for you.", ar: "معلش — {item} مش موجود دلوقتي. الصيدلي يقدر يطلبه لك." }
    }
  }
};

/* ------------------------------------------------------------------
   Try-it quiz demo for the Mozakra page — scripted, no server.

   The engine lives in projects.js; this file is only the script:
   the questions, the answers, and the feedback.

   correct   index of the right option (0-based)
   ------------------------------------------------------------------ */
window.PP_QUIZ = {
  "mozakra": {
    title: { en: "Try a quiz", ar: "جرّبي اختبار" },
    note: {
      en: "Three sample questions, graded in the browser. The real workflow writes the questions from the lecture PDF with AI, emails each student their own link, and grades on submit.",
      ar: "تلات أسئلة تجريبية، بتتصحح في المتصفح. الوورك فلو الحقيقي بيكتب الأسئلة من محاضرة الـ PDF بالـ AI، وبيبعت لكل طالب لينكه، وبيصحح لحظة التسليم."
    },
    badge: { en: "Demo", ar: "تجربة" },
    roles: [
      { name: { en: "Teacher", ar: "المدرّس" }, does: { en: "Drops the lecture PDF in Drive and gets the questions written for them.", ar: "بيرفع محاضرة الـ PDF على الدرايف والأسئلة بتتكتب لوحدها." } },
      { name: { en: "Student", ar: "الطالب" }, does: { en: "Gets a personal quiz link by email and sees the mark the moment they submit.", ar: "بيوصله لينك اختبار خاص بيه على الإيميل وبيشوف الدرجة لحظة التسليم." } },
      { name: { en: "Back office", ar: "المكتب" }, does: { en: "Every attempt, mark and error lands in one sheet.", ar: "كل محاولة ودرجة وخطأ بيتسجلوا في شيت واحد." } }
    ],
    intro: { en: "Question 1 of 3", ar: "سؤال 1 من 3" },
    next: { en: "Next question", ar: "السؤال التالي" },
    finish: { en: "See my mark", ar: "شوفي درجتي" },
    again: { en: "Try again", ar: "من الأول" },
    correctLabel: { en: "Correct", ar: "صح" },
    wrongLabel: { en: "Not quite", ar: "مش بالظبط" },
    scoreLine: { en: "You scored {n} out of 3", ar: "درجتك {n} من 3" },
    gradeLine: { en: "The workflow would file this as {g} and write the row to the sheet.", ar: "الوورك فلو هيسجلها {g} ويكتب السطر في الشيت." },
    questions: [
      {
        q: {
          en: "A student uploads a scanned lecture instead of a PDF. What does the workflow do?",
          ar: "طالب رفع محاضرة ممسوحة (سكان) بدل PDF. الوورك فلو بيعمل إيه؟"
        },
        options: [
          { en: "Emails the teacher a plain-language error and stops", ar: "بيبعت للمدرّس إيميل واضح بالخطأ ويوقف" },
          { en: "Reads it with OCR and continues", ar: "بيقراها بالـ OCR ويكمل" },
          { en: "Emails the student an empty quiz", ar: "بيبعت للطالب اختبار فاضي" }
        ],
        correct: 1,
        why: { en: "OCR runs first, so a scan still becomes questions.", ar: "الـ OCR بيشتغل الأول، فالسكان برضه بيتحول لأسئلة." }
      },
      {
        q: {
          en: "Where does the student's quiz link come from?",
          ar: "لينك الاختبار بتاع الطالب بييجي منين؟"
        },
        options: [
          { en: "The teacher sends it by hand", ar: "المدرّس بيبعته بإيده" },
          { en: "The workflow emails it to each student", ar: "الوورك فلو بيبعته لكل طالب على الإيميل" },
          { en: "It is the same link for everyone", ar: "نفس اللينك للكل" }
        ],
        correct: 1,
        why: { en: "Each student gets their own link, tied to their row in the sheet.", ar: "كل طالب بياخد لينكه، مربوط بالسطر بتاعه في الشيت." }
      },
      {
        q: {
          en: "What happens the moment a student submits?",
          ar: "بيحصل إيه لحظة ما الطالب يسلّم؟"
        },
        options: [
          { en: "The answers are graded and the result page opens", ar: "الإجابات بتتصحح وصفحة النتيجة بتفتح" },
          { en: "The teacher grades it the next morning", ar: "المدرّس بيصححها تاني يوم الصبح" },
          { en: "Nothing until the lecture ends", ar: "مفيش حاجة لحد ما المحاضرة تخلص" }
        ],
        correct: 0,
        why: { en: "Grading is instant, and the mark is written back to the sheet.", ar: "التصحيح فوري، والدرجة بتتكتب في الشيت." }
      }
    ]
  }
};

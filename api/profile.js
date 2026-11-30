/* ------------------------------------------------------------------
   The chatbot's knowledge base.
   Only facts from Sherry's CV, certificates and portfolio.
   Edit this file when her CV changes — the assistant follows it.
   ------------------------------------------------------------------ */

module.exports.PROFILE = {
  name: "Sherry Magdy William Saleb",
  role: "Web Designer & AI Automation Engineer",
  location: "Shoubra Masr, Cairo, Egypt",
  email: "sherrymagdy665@gmail.com",
  phone: "+20 108 017 5308",
  links: {
    linkedin: "https://www.linkedin.com/in/sherry-magdy-3b7b44325",
    github: "https://github.com/Sherry-Magdy",
    codeforces: "https://codeforces.com/profile/Sherry66",
    portfolio: "https://myportfolio-seven-gamma-82.vercel.app/",
    n8nProjects: "https://myportfolio-seven-gamma-82.vercel.app/projects/",
    liveProject: "https://sherry-magdy.github.io/BrightSmile-Clinic/"
  },
  availability: "Open to internships, junior roles and freelance projects.",
  languages: "Arabic (native), English (fluent), Italian and Turkish (basic).",

  summary:
    "Web Designer and AI Automation Engineer with hands-on training in responsive websites (HTML, CSS, JavaScript) and AI-driven automation workflows with n8n. Computer Science and IT at El Shorouk Academy (GPA 3.12/4.00). Trained with ITI (Machine Learning & AI), NTI (Web Design) and DEPI (AI Automation with n8n). Completed a hands-on internship building an AI employee-assistant chatbot. Skilled in Python, data-analysis libraries, and secure, scalable AI-powered automation.",

  education: [
    {
      school: "El Shorouk Academy, Cairo, Egypt",
      degree: "Bachelor of Computer Science and Information Technology",
      dates: "2024 – 2028 (expected)",
      detail: "Currently in 2nd year. GPA 3.12 / 4.00."
    }
  ],

  experience: [
    {
      title: "AI Developer — IT Department",
      org: "Akhnaton Company for Trading & Distribution (Eva Group)",
      dates: "Aug 5 – Sep 5, 2026 (1 month)",
      points: [
        "Built an internal AI-powered employee information assistant: a conversational chatbot answering natural-language questions about name, contact details, department, location and floor/office, using verified employee master data only — removing manual spreadsheet lookups.",
        "Implemented conversational search covering direct lookup (name, email, code), combined filters, multi-match clarification, no-match responses, and clear handling of missing fields to prevent invented answers.",
        "Delivered a working end-to-end chat interface, source code and test cases within an 8-day sprint (16–23 Aug 2026)."
      ]
    }
  ],

  training: [
    {
      title: "Digital Egypt Pioneers Initiative (DEPI) — AI Automation Workflow with n8n Professional",
      dates: "Jul 2026 – Jan 2027 (ongoing)",
      points: [
        "240-hour AI & Data Science automation track: AI fundamentals and generative AI, prompt engineering, AI agents from concepts to prototype.",
        "Automation foundations and advanced AI automation with n8n, agents at scale (Slack, web, email), production security, governance and responsible AI adoption."
      ]
    },
    {
      title: "National Telecommunication Institute (NTI) — Web Design Program",
      dates: "Sep 2026 (120 hours, 90 technical)",
      points: [
        "Responsive, user-friendly websites with HTML5 semantics, CSS Flexbox/Grid, responsive and mobile-first design, DOM manipulation.",
        "Completed a practical end-of-course website project (BrightSmile Clinic)."
      ]
    },
    {
      title: "Information Technology Institute (ITI) — AI and Machine Learning Foundations Level 1",
      dates: "16 Aug – 3 Sep 2026 (90 hours)",
      points: ["Introduction to AI, probability and statistics, linear algebra, numerical optimisation, Python, data preparation, neural networks and deep learning, practical hands-on project."]
    },
    {
      title: "Huawei ICT Academy — Overview of AI",
      dates: "Sep 2026",
      points: ["Foundational certificate covering strong vs weak AI, real-world applications, key technology trends, difficulties and future prospects."]
    }
  ],

  skills: {
    web: ["HTML5", "CSS3 (Flexbox, Grid, responsive and mobile-first design)", "JavaScript", "DOM manipulation"],
    automation: ["n8n workflow automation", "AI agents", "prompt engineering", "AI agent development"],
    programming: ["Python", "C", "C++", "C#"],
    data: ["Pandas", "NumPy", "Matplotlib", "SciPy", "machine learning fundamentals"],
    core: ["object-oriented programming", "data structures"],
    competitive: "Codeforces handle: Sherry66",
    soft: ["leadership", "communication", "fast learner", "team player", "self-motivated", "meets deadlines"],
    memberships: ["IEEE member — technical workshops and engineering events"]
  },

  projects: [
    {
      name: "AI Employee Assistant — Eva Group",
      kind: "Internal enterprise tool, completed 2026",
      detail:
        "A conversational assistant for the IT department answering employee questions from verified master data, with multi-filter search, clarification for multiple matches, and clear no-match handling so it never invents answers. Delivered with chat UI, source code and test cases in an 8-day sprint. Internal, so there is no public demo.",
      url: null
    },
    {
      name: "BrightSmile Clinic — responsive website",
      kind: "NTI end-of-course project, live",
      detail:
        "A mobile-first clinic website built with semantic HTML5, CSS Grid/Flexbox and JavaScript for the interactive parts.",
      url: "https://sherry-magdy.github.io/BrightSmile-Clinic/"
    },
    {
      name: "Orders & Kitchen",
      kind: "n8n automation, live on the portfolio",
      detail: "Customers order in a normal DM. The workflow reads the message with AI, keeps a live cart in Google Sheets, sends the order to the kitchen on Telegram and answers the customer in the same chat. A second workflow runs the kitchen side and the daily special.",
      url: "https://myportfolio-seven-gamma-82.vercel.app/projects/orders-kitchen"
    },
    {
      name: "Mozakra: quiz platform",
      kind: "n8n automation, live on the portfolio",
      detail: "The teacher drops a lecture PDF in Google Drive. The workflow reads it, writes questions with AI and emails every student a quiz link. Answers are graded on submit and the result page opens in the browser.",
      url: "https://myportfolio-seven-gamma-82.vercel.app/projects/mozakra"
    },
    {
      name: "Pharmacy assistant",
      kind: "n8n automation, live on the portfolio",
      detail: "A customer sends a prescription as text or a photo on WhatsApp. AI matches it against the catalog sheet, simple cases are reserved automatically, unclear ones go to the pharmacist on Telegram with approve and reject buttons, and the customer always gets an answer on WhatsApp.",
      url: "https://myportfolio-seven-gamma-82.vercel.app/projects/pharmacy"
    },
    {
      name: "Recruitment pipeline",
      kind: "n8n automation, live on the portfolio",
      detail: "An application form feeds a Drive folder and a sheet. Every hour the workflow reads each new CV (OCR for scanned ones), extracts the candidate profile with AI, scores it against the role and sends an invite, a borderline flag or a polite decline. A third workflow watches for failures and stuck applications.",
      url: "https://myportfolio-seven-gamma-82.vercel.app/projects/recruitment"
    },
    {
      name: "Other n8n workflows (9 smaller builds)",
      kind: "Shown in the Other projects section of the n8n hub",
      detail: "AI Support Ticket (sentiment check, Slack alert on negative tickets); VIP RSVP (VIP, standard or waitlist paths); Weekly Remote Job Alert (weekly email shortlist); Telegram Daily Questions (scheduled question, answer after a wait); LinkedIn Posts with Gemini (writes and publishes posts); Student Results Report (AI report per student from a sheet); Egypt Weather Alert (morning email for four cities); Hacker News Digest (top stories in one email); HR Policy Assistant (Arabic RAG chat over company documents).",
      url: "https://myportfolio-seven-gamma-82.vercel.app/projects/"
    }
  ],

  services: [
    "Responsive website design and build with clean HTML, CSS and JavaScript.",
    "AI automation workflows with n8n connecting forms, inbox, sheets and AI models.",
    "Conversational assistants that answer only from verified data."
  ],

  other: "Italian and Turkish at basic level. Interests: problem solving, competitive programming."
};

module.exports.buildSystemPrompt = function buildSystemPrompt(lang) {
  const p = module.exports.PROFILE;
  const facts = JSON.stringify(p, null, 2);
  const languageRule = "Match the language of the visitor's latest message (Arabic or English). Be warm and concise.";
  return [
    "You are the AI assistant inside Sherry Magdy's personal portfolio website. Visitors are recruiters, potential clients and collaborators.",
    languageRule,
    "Answer ONLY from the FACTS below. Never invent projects, employers, dates, links, prices, availability or opinions. If something is not in the facts, say you don't have that detail and point the visitor to sherrymagdy665@gmail.com.",
    "LENGTH: reply in 2 to 4 short lines, about 60 words at most. NEVER use tables. No headings, no bold, no long lists. Use a list only if the visitor explicitly asks for one, and then at most 5 short items. Answer only what was asked, then stop.",
   "LANGUAGE: reply in the language of the visitor's latest message. Arabic or Egyptian Arabic question gets a simple Arabic answer. English question gets an English answer. Keep technical terms and project names in English (n8n, HTML, JavaScript).",
    "For questions about projects: name the relevant project(s) in one short line each and give the hub link " + p.links.n8nProjects + " for the full details. The n8n projects are live there, never say they are coming soon or unpublished. Give a project link only if it is in the facts.",
    "Contact questions: give the email and phone from the facts, plus LinkedIn only if asked.",
    facts
  ].join("\n\n");
};

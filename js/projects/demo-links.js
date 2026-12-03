/* ------------------------------------------------------------------
   Live demo links — the only file to edit to switch demos on.
   Paste the public URL next to each key. Leave "" to keep the
   labelled placeholder on the page.

   Note: the n8n links below work while Sherry's n8n instance and the
   ngrok agent are running on the same ngrok account. The free
   *.ngrok-free.dev domain stays the same across restarts, so these
   only need editing if the account or the domain changes.
   ------------------------------------------------------------------ */
window.PP_DEMO = {
  "orders-kitchen": {
    "instagram": "https://www.facebook.com/profile.php?id=61596371168145",  // Facebook page / m.me link
    "kitchen": "https://iciness-islamic-unbounded.ngrok-free.dev/form/2e50722c-5947-42e6-8d24-4cc72cbdbcd6",
    "telegram": "https://t.me/Offbeat_Cafe_bot"    // kitchen alerts bot
  },
  "mozakra": {
    "quiz": "https://iciness-islamic-unbounded.ngrok-free.dev/webhook/mozakra-quiz", // student quiz page (needs ?quiz=..&t=.. from the email)
    "teacher": "https://docs.google.com/spreadsheets/d/17VqmBOqD9q6_sJekV79E39skaUs7zOdlqt84ryPRycQ/edit?usp=sharing"   // teacher dashboard or sheet
  },
  "pharmacy": {
    "whatsapp": "https://wa.me/15551717278",   // WhatsApp link
    "telegram": "https://t.me/Sherry_Pharmacy_bot"    // pharmacist approvals bot
  },
  "recruitment": {
    "apply": "https://iciness-islamic-unbounded.ngrok-free.dev/form/8416c400-af44-436c-90d4-0d623dbf1d98",
    "hr": "https://docs.google.com/spreadsheets/d/1Ib_IBacxJOKsQwJVnuqcqW7fjFf9KmpHm2WYnMGELPI/edit?usp=sharing"          // HR results sheet
  },
  "hr-policy": {
    "chat": "https://iciness-islamic-unbounded.ngrok-free.dev/webhook/d606b5af-df67-433f-a1dc-2839144cb66b/chat",   // Ask HR chat - Chat Trigger production URL (workflow must stay Published/Active)
    "form": "https://iciness-islamic-unbounded.ngrok-free.dev/form/183d408b-374a-46fc-abad-076e7721a5be"          // optional: n8n Form Trigger production URL for uploading new policy PDFs to the vector store
  }
};

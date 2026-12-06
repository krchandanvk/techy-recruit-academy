---
title: Capstone: Lead-to-CRM automation, demo video ke saath
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Ek chhote business (coaching institute, interior designer, gym ya travel agency; aap chuno) ke liye poora Lead-to-CRM system banao jo asli company mein chal sake. Yeh aapke portfolio ka main project hai: interview aur freelance clients ko yahi dikhaoge. Koi bhi ek tool chuno (Zapier, Make ya n8n). Sirf dummy data use karo.

## H – Kya karna hai
1. **Lead aana:** Google Form ya webhook (Hoppscotch se test POST) se lead: naam, email, phone, city, interest, budget, message, source.
2. **Data saaf:** filter (email sahi ho), formatter (naam title case, phone +91, date IST).
3. **AI step:** message se category (Hot / Warm / Cold) aur ek line summary, fixed options aur JSON output ke saath. Unknown output → "Needs review".
4. **CRM:** HubSpot ya Zoho free mein contact upsert (email se) aur deal (stage New, amount = budget, source field ke saath).
5. **Assignment:** router: city ya score ke hisaab se 2 owners; owner ko task ya email alert.
6. **Customer ko:** naye lead ko welcome email (Gmail), duplicate lead ko nahi.
7. **Backup aur report:** har lead ki row sheet mein; roz 9 baje (IST) pichhle din ke leads ka summary email.
8. **Error handling:** CRM step pe retry, error alert email, aur failed lead ki row "Errors" sheet mein.
9. **Testing:** kam se kam 10 test cases: normal, duplicate, khaali email, hot lead, AI ka unknown output, galat API key.
10. **Runbook:** 1 page: workflow kya karta hai, apps, accounts, fail ho to kya karein, owner.
11. **Demo video (3-5 minute):** screen record karo: problem kya thi → form bharo → CRM mein contact + deal aata hai → owner ko alert → welcome email → ek error case aur uska alert. Apni aawaz mein samjhao.

## J – Submit karne se pehle check
- Demo video ka link (unlisted YouTube / Google Drive, "anyone with link").
- Workflow ke screenshots (saare steps), CRM aur sheet ke screenshots.
- 10 test cases ki table: input, expected, actual, pass / fail.
- Runbook (1 page) aur ek short case study: "pehle X minute lagte the, ab Y second".
- Koi API key, password ya asli insaan ka data video ya screenshots mein nahi dikhna chahiye.
- Bonus: workflow ko JSON / blueprint export karke GitHub pe rakho (keys hata ke) aur LinkedIn pe demo video post karo.
===en===
## S – Project goal
Build a complete Lead-to-CRM system for a small business (coaching institute, interior designer, gym or travel agency; your choice) that could run in a real company. This is the main project in your portfolio: it's what you'll show in interviews and to freelance clients. Pick any one tool (Zapier, Make or n8n). Use dummy data only.

## H – What to do
1. **Incoming lead:** a lead from a Google Form or a webhook (a test POST from Hoppscotch): name, email, phone, city, interest, budget, message, source.
2. **Clean the data:** filter (valid email), formatter (name in title case, phone in +91, date in IST).
3. **AI step:** from the message, a category (Hot / Warm / Cold) and a one-line summary, with fixed options and JSON output. Unknown output → "Needs review".
4. **CRM:** in free HubSpot or Zoho, upsert the contact (by email) and create a deal (stage New, amount = budget, with the source field).
5. **Assignment:** a router: 2 owners by city or score; a task or email alert for the owner.
6. **For the customer:** a welcome email (Gmail) for new leads, not for duplicates.
7. **Backup and report:** a sheet row for every lead; a summary email of the previous day's leads every day at 9 (IST).
8. **Error handling:** retry on the CRM step, an error-alert email, and a row for failed leads in an "Errors" sheet.
9. **Testing:** at least 10 test cases: normal, duplicate, empty email, hot lead, unknown AI output, wrong API key.
10. **Runbook:** 1 page: what the workflow does, apps, accounts, what to do if it fails, the owner.
11. **Demo video (3-5 minutes):** record your screen: what the problem was → fill in the form → the contact + deal appear in the CRM → alert to the owner → welcome email → one error case and its alert. Explain in your own voice.

## J – Check before you submit
- The demo video link (unlisted YouTube / Google Drive, "anyone with the link").
- Screenshots of the workflow (all steps), the CRM and the sheet.
- A table of 10 test cases: input, expected, actual, pass / fail.
- The runbook (1 page) and a short case study: "it used to take X minutes, now it takes Y seconds".
- No API key, password or real person's data visible in the video or screenshots.
- Bonus: export the workflow as JSON / a blueprint, put it on GitHub (with keys removed) and post the demo video on LinkedIn.

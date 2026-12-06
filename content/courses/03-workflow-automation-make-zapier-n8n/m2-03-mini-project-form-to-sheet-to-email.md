---
title: Mini project: form → sheet → email workflow
type: task
minutes: 75
free: false
---
===hi===
## S – Project ka goal
Ek coaching institute ke liye enquiry workflow banao, jo ab tak seekhi har cheez use kare: trigger, mapping, filter, formatter, lookup aur Gmail. Koi bhi ek tool chuno: Zapier, Make ya n8n. Sirf dummy data use karo; kisi asli insaan ka phone ya email mat daalo.

## H – Kya karna hai
1. **Form:** Google Form banao: Full Name, Email, Phone, City, Course Interest, Budget.
2. **Trigger:** naya form response.
3. **Filter:** email khaali ho ya "@" na ho to workflow ruk jaaye aur row "Incomplete" sheet mein jaaye.
4. **Formatter:** naam ko title case, phone ko +91 format, date ko "06 Dec 2026" format.
5. **Lookup:** email se main sheet mein dhoondo. Mila → row update (Last enquiry date). Nahi mila → nayi row (Status = New).
6. **Email:** sirf naye lead ko welcome email: naam, chuna hua course, aur "hum 24 ghante mein call karenge".
7. **Alert:** budget 50,000 se zyada ho to aapko "Hot lead" email.
8. **Test:** 6 dummy responses bharo: 1 khaali email, 1 duplicate, 1 hot lead, 3 normal.
9. **Record:** workflow ka screenshot aur har test ka result ek page pe likho.

## J – Submit karne se pehle check
- Workflow ka screenshot (saare steps dikhne chahiye).
- Sheet ka screenshot: koi duplicate row nahi, status column bhara.
- Welcome email ka screenshot (aapke apne inbox mein, dummy lead ke naam se).
- 6 test cases ki table: input, expected, actual.
- Koi asli insaan ka data nahi; tool ka time zone IST.
===en===
## S – Project goal
Build an enquiry workflow for a coaching institute that uses everything so far: trigger, mapping, filter, formatter, lookup and Gmail. Pick any one tool: Zapier, Make or n8n. Use dummy data only; don't enter any real person's phone or email.

## H – What to do
1. **Form:** create a Google Form: Full Name, Email, Phone, City, Course Interest, Budget.
2. **Trigger:** a new form response.
3. **Filter:** if the email is empty or has no "@", stop the workflow and put the row in an "Incomplete" sheet.
4. **Formatter:** name in title case, phone in +91 format, date as "06 Dec 2026".
5. **Lookup:** search the main sheet by email. Found → update the row (last enquiry date). Not found → new row (Status = New).
6. **Email:** a welcome email to new leads only: their name, the chosen course, and "we'll call you within 24 hours".
7. **Alert:** if the budget is above 50,000, a "Hot lead" email to you.
8. **Test:** fill in 6 dummy responses: 1 empty email, 1 duplicate, 1 hot lead, 3 normal.
9. **Record:** a screenshot of the workflow and each test result, written up on one page.

## J – Check before you submit
- A screenshot of the workflow (all steps visible).
- A screenshot of the sheet: no duplicate rows, status column filled.
- A screenshot of the welcome email (in your own inbox, under a dummy lead's name).
- A table of the 6 test cases: input, expected, actual.
- No real person's data; the tool's time zone set to IST.

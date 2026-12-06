---
title: Google Sheets aur Gmail integrations
type: text
minutes: 13
free: false
---
===hi===
## S – Story: Friday ka report jo khud ban gaya
Sana ek D2C brand mein marketing executive hai. Har Friday woh orders ki sheet se total nikaal ke manager ko email karti thi. Ek baar woh chhutti pe thi aur report nahi gaya; manager ka review meeting atak gaya. Usne ek scheduled workflow banaya: har Friday 5 baje → sheet se is hafte ke orders → total → manager ko email. Ab report kabhi miss nahi hota.

**Is lesson ke baad aap Google Sheets ke trigger aur actions, Gmail se email bhejna aur padhna, scheduled workflows, aur in dono ke common galtiyon se bachna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sheets aur Gmail hi kyun pehle?"},
  {"character": "guru", "mood": "explaining", "say": "Kyunki har chhoti company inhi pe chalti hai. 80% automations inse shuru hote hain."},
  {"character": "chintu", "mood": "surprised", "say": "Aur agar sheet mein koi column ka naam badal de?"},
  {"character": "guru", "mood": "happy", "say": "To workflow toot jaata hai. Isliye rules banake chalte hain."}
 ]
}
```

## A – Analogy: register aur dakiya
Google Sheet ek register hai jismein har entry likhi jaati hai. Gmail dakiya hai jo chitthi le jaata hai aur laata hai. Automation woh munshi hai jo register padhta hai aur dakiye ko kaam deta hai.

## M – Chunk 1: Google Sheets: triggers aur actions
| Type | Common options | Kab use karo |
|---|---|---|
| Trigger | New row, new or updated row | Form / team ne sheet mein entry ki |
| Action | Create row, update row | Data save karna |
| Search | Lookup row (kisi value se dhoondo) | Duplicate check, purana record update |
| Action | Get many rows / range | Report ke liye data nikalna |

**Sheet ke rules (taaki workflow na toote):**
- Pehli row mein saaf headers: Name, Email, Phone, Status, Date.
- Column ka naam ya order baad mein mat badlo; badalna ho to workflow bhi update karo.
- Ek "Status" column rakho (New, Contacted, Done) taaki dobara process na ho.
- Merge cells aur blank rows se bacho.

## M – Chunk 2: Gmail: bhejna aur padhna
| Kaam | Gmail module | Tip |
|---|---|---|
| Email bhejna | Send email | Naam aur variables map karo |
| Draft banana | Create draft | Pehle insaan check kare, phir bheje |
| Naye email pe chalna | New email (search / label ke saath) | Label "leads" jaisa filter lagao |
| Attachment save | Email trigger + Drive upload | Folder ka naam date ke saath |

```callout
{
 "kind": "warning",
 "title": "Bulk email ke liye Gmail nahi",
 "body": "Gmail ki daily sending limit hoti hai aur zyada bulk email se account block ho sakta hai. Marketing newsletters ke liye Mailchimp, Brevo jaisa email tool use karo. Gmail automation 1-1 transactional mails (welcome, confirmation, alert) ke liye hai. Logon ko sirf unki permission se marketing email bhejo."
}
```

## M – Chunk 3: Scheduled workflows
Har trigger event nahi hota; kabhi time trigger hota hai.

| Tool | Schedule trigger |
|---|---|
| Zapier | Schedule by Zapier (har din / hafta / mahina) |
| Make | Scenario ka schedule setting (har X minute, roz, specific din) |
| n8n | Schedule Trigger node (cron jaisa) |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Har Friday 5:00 PM", "kind": "start"},
  {"id": "b", "label": "Sheet se is hafte ki rows nikaalo"},
  {"id": "c", "label": "Total orders aur revenue jodo"},
  {"id": "d", "label": "Manager ko summary email bhejo"},
  {"id": "e", "label": "Log sheet mein 'report sent' likho", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Time zone check karo:** tool ki settings mein Asia/Kolkata (IST) set karo, warna email raat 11 baje chala jaayega.

## M – Chunk 4: Duplicate se bachna
Ek hi lead do baar form bhare to sheet mein do row aur do email chale jaate hain. Tareeka:
1. **Lookup row** step: email se sheet mein dhoondo.
2. Mila → row update karo (naya email mat bhejo).
3. Nahi mila → nayi row banao aur welcome email bhejo.

```mindmap
{
 "center": "Sheets + Gmail best practices",
 "branches": [
  {"label": "Sheet", "children": ["Fixed headers", "Status column", "No merged cells"]},
  {"label": "Gmail", "children": ["Transactional mails", "Label se filter", "Draft for review"]},
  {"label": "Schedule", "children": ["IST time zone", "Log row likho"]},
  {"label": "Data safety", "children": ["Sheet sharing limited", "Personal data minimum"]}
 ]
}
```

## H – Haath se karo
**Worked example (Make).** Module 1: Google Forms "Watch responses". Module 2: Google Sheets "Search rows" (email se). Router: Route 1 (mila nahi) → "Add a row" → Gmail "Send an email" (welcome). Route 2 (mila) → "Update a row" (Last enquiry date).

**Aapki baari.**
1. Pichhle lesson ke form ko ek sheet se jodo (Forms ke "Link to Sheets" se ya automation se).
2. Ek workflow banao: nayi row → aapko khud ko "Naya lead: {{Name}}" email.
3. Ek scheduled workflow banao: roz 9 baje aapko "aaj ke leads" ka count email.

## J – Summary
- Sheets: new row trigger, create / update / lookup row actions.
- Sheet rules: fixed headers, status column, no merged cells.
- Gmail: 1-1 transactional mails; bulk marketing ke liye email tool.
- Schedule trigger + IST time zone; lookup se duplicate roko.
## O – Aage kya
Agla lesson: **CRM integration**: leads ko HubSpot / Zoho mein pahunchana.
===en===
## S – Story: the Friday report that made itself
Sana is a marketing executive at a D2C brand. Every Friday she totalled the orders sheet and emailed her manager. Once she was on leave and the report didn't go; the manager's review meeting got stuck. She built a scheduled workflow: every Friday at 5 → this week's orders from the sheet → total → email to the manager. Now the report never misses.

**After this lesson you'll know Google Sheets triggers and actions, sending and reading email with Gmail, scheduled workflows, and how to avoid the common mistakes with both.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Why start with Sheets and Gmail?"},
  {"character": "guru", "mood": "explaining", "say": "Because most small companies run on them. Most automations start here."},
  {"character": "chintu", "mood": "surprised", "say": "And if someone renames a column in the sheet?"},
  {"character": "guru", "mood": "happy", "say": "Then the workflow breaks. That's why we work with rules."}
 ]
}
```

## A – Analogy: a register and a postman
A Google Sheet is a register where every entry is written. Gmail is the postman who carries letters in and out. The automation is the clerk who reads the register and gives the postman his work.

## M – Chunk 1: Google Sheets: triggers and actions
| Type | Common options | When to use |
|---|---|---|
| Trigger | New row, new or updated row | A form or the team added an entry |
| Action | Create row, update row | Saving data |
| Search | Lookup row (find by a value) | Duplicate check, updating an old record |
| Action | Get many rows / range | Pulling data for a report |

**Sheet rules (so the workflow doesn't break):**
- Clear headers in the first row: Name, Email, Phone, Status, Date.
- Don't rename or reorder columns later; if you must, update the workflow too.
- Keep a "Status" column (New, Contacted, Done) so rows aren't processed twice.
- Avoid merged cells and blank rows.

## M – Chunk 2: Gmail: sending and reading
| Task | Gmail module | Tip |
|---|---|---|
| Send an email | Send email | Map the name and variables |
| Create a draft | Create draft | A person checks it first, then sends |
| Run on new emails | New email (with search / label) | Filter with a label like "leads" |
| Save attachments | Email trigger + Drive upload | Name the folder with the date |

```callout
{
 "kind": "warning",
 "title": "Not Gmail for bulk email",
 "body": "Gmail has a daily sending limit, and heavy bulk sending can get the account blocked. Use an email tool like Mailchimp or Brevo for marketing newsletters. Gmail automation is for 1-to-1 transactional mail (welcome, confirmation, alerts). Send marketing email only to people who have given permission."
}
```

## M – Chunk 3: Scheduled workflows
Not every trigger is an event; sometimes it's a time.

| Tool | Schedule trigger |
|---|---|
| Zapier | Schedule by Zapier (daily / weekly / monthly) |
| Make | The scenario's schedule setting (every X minutes, daily, specific days) |
| n8n | Schedule Trigger node (cron-like) |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Every Friday 5:00 PM", "kind": "start"},
  {"id": "b", "label": "Get this week's rows from the sheet"},
  {"id": "c", "label": "Add up total orders and revenue"},
  {"id": "d", "label": "Email the summary to the manager"},
  {"id": "e", "label": "Write 'report sent' in a log sheet", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Check the time zone:** set Asia/Kolkata (IST) in the tool's settings, or the email may go at 11 at night.

## M – Chunk 4: Avoiding duplicates
If the same lead fills the form twice, you get two rows and two emails. The fix:
1. A **lookup row** step: search the sheet by email.
2. Found → update the row (don't send a new email).
3. Not found → create a new row and send the welcome email.

```mindmap
{
 "center": "Sheets + Gmail best practices",
 "branches": [
  {"label": "Sheet", "children": ["Fixed headers", "Status column", "No merged cells"]},
  {"label": "Gmail", "children": ["Transactional mails", "Filter by label", "Draft for review"]},
  {"label": "Schedule", "children": ["IST time zone", "Write a log row"]},
  {"label": "Data safety", "children": ["Limited sheet sharing", "Minimum personal data"]}
 ]
}
```

## H – Hands-on
**Worked example (Make).** Module 1: Google Forms "Watch responses". Module 2: Google Sheets "Search rows" (by email). Router: Route 1 (not found) → "Add a row" → Gmail "Send an email" (welcome). Route 2 (found) → "Update a row" (last enquiry date).

**Your turn.**
1. Connect the form from the last lesson to a sheet (with Forms' "Link to Sheets" or with an automation).
2. Build a workflow: new row → an email to yourself, "New lead: {{Name}}".
3. Build a scheduled workflow: every day at 9, an email to you with the count of today's leads.

## J – Summary
- Sheets: new-row trigger; create / update / lookup row actions.
- Sheet rules: fixed headers, status column, no merged cells.
- Gmail: 1-to-1 transactional mail; use an email tool for bulk marketing.
- Schedule trigger + IST time zone; stop duplicates with a lookup.
## O – What's next
Next lesson: **CRM integration**: getting leads into HubSpot / Zoho.
===cheat-hi===
**Sheets + Gmail**

- Sheets: New row · Create / Update / Lookup row
- Headers fixed · Status column
- Gmail = transactional; bulk = email tool
- Schedule + IST time zone
- Lookup → mila: update · nahi mila: create
===cheat-en===
**Sheets + Gmail**

- Sheets: New row · Create / Update / Lookup row
- Fixed headers · Status column
- Gmail = transactional; bulk = email tool
- Schedule + IST time zone
- Lookup → found: update · not found: create
===questions===
Q: Duplicate lead se bachne ke liye kaunsa step lagate hain? || Which step prevents duplicate leads?
* Lookup / search row (email se) || Lookup / search row (by email)
- Do baar email bhejo || Send the email twice
- Sheet delete karo || Delete the sheet
> Pehle dhoondo; mila to update, nahi mila to nayi row. || Search first; update if found, create if not.

Q: 5,000 logon ko newsletter bhejne ke liye kya sahi hai? || What's right for sending a newsletter to 5,000 people?
- Gmail automation se bhejo || Send it with Gmail automation
* Mailchimp / Brevo jaisa email tool, permission ke saath || An email tool like Mailchimp / Brevo, with permission
- WhatsApp group || A WhatsApp group
> Gmail ki sending limit hoti hai; bulk marketing ke liye email tool aur consent chahiye. || Gmail has sending limits; bulk marketing needs an email tool and consent.

Q: Scheduled report raat 11 baje chala gaya. Sabse sambhav wajah? || A scheduled report went out at 11 p.m. The most likely cause?
- Gmail down tha || Gmail was down
* Tool ka time zone IST pe set nahi tha || The tool's time zone wasn't set to IST
- Sheet khaali thi || The sheet was empty
> Settings mein Asia/Kolkata time zone set karo. || Set the Asia/Kolkata time zone in settings.

---
title: Automation basics: trigger, action aur workflow
type: text
minutes: 12
free: true
---
===hi===
## S – Story: roz ke 2 ghante bach gaye
Riya ek coaching institute mein ops executive hai. Roz website form se 40 enquiries aati thi. Woh har enquiry ko Google Sheet mein copy karti, student ko welcome email bhejti aur counsellor ko WhatsApp karti. Roz 2 ghante. Phir usne ek automation banaya: form bhara → sheet mein row → welcome email → counsellor ko alert. Ab yeh sab 10 second mein, apne aap. Riya ab woh 2 ghante student calls pe lagati hai.

**Is lesson ke baad aap automation ka matlab, trigger aur action ka fark, workflow ka structure, aur Zapier / Make / n8n mein se kab kaunsa tool chunna hai, yeh jaanoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Automation matlab coding seekhni padegi?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Zapier, Make, n8n mein boxes jodte ho: 'jab yeh ho, tab woh karo'."},
  {"character": "chintu", "mood": "surprised", "say": "Bas itna? Phir company kyun pay karegi?"},
  {"character": "guru", "mood": "happy", "say": "Kyunki sahi process sochna aur bina galti chalana hi asli skill hai."}
 ]
}
```

## A – Analogy: ghar ka geyser timer
Timer set kiya: subah 6 baje (trigger) → geyser on ho (action) → 20 minute baad band (doosra action). Aap so rahe ho, kaam ho raha hai. Automation bhi yahi hai: ek event pe kuch steps apne aap chalna.

## M – Chunk 1: Teen basic shabd
| Shabd | Matlab | Example |
|---|---|---|
| Trigger | Woh event jisse workflow shuru hota hai | Naya form submit, naya email, har Monday 9 baje |
| Action | Trigger ke baad hone wala kaam | Sheet mein row add, email bhejo, CRM mein lead banao |
| Workflow | Trigger + actions ki poori chain | Form → Sheet → Email → Slack |
| Run / execution | Workflow ka ek baar chalna | 40 form = 40 runs |
| App / connection | Tool jisse automation baat karta hai (login ke saath) | Gmail, Google Sheets, HubSpot |

Har tool mein naam alag hai: Zapier mein workflow = **Zap**, Make mein = **Scenario**, n8n mein = **Workflow**. Kaam same hai.

## M – Chunk 2: Ek workflow ka structure
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Trigger: website form submit hua", "kind": "start"},
  {"id": "b", "label": "Action 1: Google Sheet mein nayi row"},
  {"id": "c", "label": "Action 2: student ko welcome email"},
  {"id": "d", "label": "Action 3: counsellor ko Slack / email alert", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Trigger ke do tareeke hote hain:
- **Polling:** tool har kuch minute check karta hai "kuch naya aaya?" (aasaan, thoda late).
- **Instant (webhook):** app khud turant batata hai (fast). Module 3 mein detail mein.

## M – Chunk 3: Zapier vs Make vs n8n
| Point | Zapier | Make | n8n |
|---|---|---|---|
| Seekhna | Sabse aasaan | Visual canvas, thoda zyada | Developer-friendly |
| Kab best | Simple, seedhe workflows | Branching, data transform | Complex logic, self-host, code steps |
| Pricing ka base | Tasks (har action) | Operations | Executions; self-host free (community edition) |
| Kaun use karta hai | Marketing, sales, small teams | Agencies, ops teams | Tech teams, AI automation agencies |

```callout
{
 "kind": "tip",
 "title": "Pricing har mahine badalti hai",
 "body": "Teeno tools ke free plans hain, par limits (tasks, operations, runs) badalti rehti hain. Course ke projects free plan mein ho jaate hain. Client ke liye bananey se pehle unki official pricing page check karo."
}
```

## M – Chunk 4: Kya automate karna chahiye?
```mindmap
{
 "center": "Automate karne layak kaam",
 "branches": [
  {"label": "Baar-baar hota hai", "children": ["Roz / har hafte", "Same steps har baar"]},
  {"label": "Rules saaf hain", "children": ["Agar X to Y", "Judgement kam"]},
  {"label": "Copy-paste wala", "children": ["Ek app se doosre app", "Data entry"]},
  {"label": "Galti mehngi hai", "children": ["Lead miss", "Invoice late"]}
 ]
}
```

Jo kaam har baar alag judgement maangta hai (jaise salary negotiation), use automate mat karo. Use support karo: reminder, data ready karna.

## H – Haath se karo
**Worked example.** HR team: "Naya candidate resume email pe aata hai, hum use sheet mein daalte hain aur hiring manager ko batate hain."
- Trigger: Gmail mein naya email jiske subject mein "Resume" ho.
- Action 1: sheet mein naam, email, date ki row.
- Action 2: attachment Google Drive folder mein save.
- Action 3: hiring manager ko email alert.

**Aapki baari.**
1. Apne ghar, college ya kaam ke 3 repetitive kaam likho.
2. Har ek ka trigger aur 2-3 actions likho.
3. Zapier, Make aur n8n teeno pe free account banao (sirf apni email se; card ki zarurat ho to skip karo).

## J – Summary
- Trigger = shuruaat ka event; action = uske baad ka kaam; workflow = poori chain.
- Zap (Zapier) = Scenario (Make) = Workflow (n8n).
- Polling trigger check karta hai; instant trigger (webhook) turant aata hai.
- Repetitive, rule-based, copy-paste wale kaam automate karo.
## O – Aage kya
Agla lesson: **Filters, logic aur data mapping**: workflow ko smart banana.
===en===
## S – Story: two hours saved every day
Riya is an ops executive at a coaching institute. Every day about 40 enquiries came in through the website form. She copied each one into a Google Sheet, sent the student a welcome email and messaged a counsellor. Two hours a day. Then she built an automation: form submitted → row in the sheet → welcome email → alert to the counsellor. Now all of it happens on its own in 10 seconds. Riya spends those two hours on student calls instead.

**After this lesson you'll know what automation means, how triggers and actions differ, how a workflow is structured, and when to pick Zapier, Make or n8n.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Does automation mean I have to learn coding?"},
  {"character": "guru", "mood": "explaining", "say": "No. In Zapier, Make and n8n you connect boxes: 'when this happens, do that'."},
  {"character": "chintu", "mood": "surprised", "say": "That's it? Then why would a company pay for it?"},
  {"character": "guru", "mood": "happy", "say": "Because designing the right process and running it without errors is the real skill."}
 ]
}
```

## A – Analogy: a geyser timer at home
You set a timer: 6 a.m. (trigger) → the geyser turns on (action) → it switches off after 20 minutes (second action). You're asleep and the work still happens. Automation is the same: steps that run on their own when an event occurs.

## M – Chunk 1: Three basic words
| Word | Meaning | Example |
|---|---|---|
| Trigger | The event that starts a workflow | A new form submission, a new email, every Monday at 9 |
| Action | The work done after the trigger | Add a sheet row, send an email, create a CRM lead |
| Workflow | The full chain of trigger + actions | Form → Sheet → Email → Slack |
| Run / execution | One run of the workflow | 40 forms = 40 runs |
| App / connection | A tool the automation talks to (with a login) | Gmail, Google Sheets, HubSpot |

Each tool names it differently: in Zapier a workflow is a **Zap**, in Make a **Scenario**, in n8n a **Workflow**. The idea is the same.

## M – Chunk 2: The structure of a workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Trigger: website form submitted", "kind": "start"},
  {"id": "b", "label": "Action 1: new row in Google Sheet"},
  {"id": "c", "label": "Action 2: welcome email to the student"},
  {"id": "d", "label": "Action 3: Slack / email alert to the counsellor", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Triggers work in two ways:
- **Polling:** the tool checks every few minutes, "anything new?" (simple, a little delayed).
- **Instant (webhook):** the app tells the tool right away (fast). Covered in detail in module 3.

## M – Chunk 3: Zapier vs Make vs n8n
| Point | Zapier | Make | n8n |
|---|---|---|---|
| Learning curve | Easiest | Visual canvas, a bit more | Developer-friendly |
| Best for | Simple, straight workflows | Branching, data transformation | Complex logic, self-hosting, code steps |
| Pricing basis | Tasks (each action) | Operations | Executions; self-hosting free (community edition) |
| Typical users | Marketing, sales, small teams | Agencies, ops teams | Tech teams, AI automation agencies |

```callout
{
 "kind": "tip",
 "title": "Pricing changes often",
 "body": "All three tools have free plans, but the limits (tasks, operations, runs) keep changing. The course projects fit in the free plans. Before building for a client, check the official pricing page."
}
```

## M – Chunk 4: What is worth automating?
```mindmap
{
 "center": "Work worth automating",
 "branches": [
  {"label": "Happens often", "children": ["Daily / weekly", "Same steps every time"]},
  {"label": "Clear rules", "children": ["If X then Y", "Little judgement"]},
  {"label": "Copy-paste work", "children": ["From one app to another", "Data entry"]},
  {"label": "Errors are costly", "children": ["Missed leads", "Late invoices"]}
 ]
}
```

Don't automate work that needs fresh judgement each time (like salary negotiation). Support it instead: reminders, data prepared in advance.

## H – Hands-on
**Worked example.** HR team: "New candidate resumes arrive by email; we add them to a sheet and tell the hiring manager."
- Trigger: a new Gmail email with "Resume" in the subject.
- Action 1: a sheet row with name, email, date.
- Action 2: save the attachment to a Google Drive folder.
- Action 3: an email alert to the hiring manager.

**Your turn.**
1. Write down 3 repetitive tasks from your home, college or work.
2. For each, write the trigger and 2-3 actions.
3. Create free accounts on Zapier, Make and n8n (with your own email only; skip any that need a card).

## J – Summary
- Trigger = the starting event; action = the work after it; workflow = the full chain.
- Zap (Zapier) = Scenario (Make) = Workflow (n8n).
- Polling triggers check; instant triggers (webhooks) arrive right away.
- Automate repetitive, rule-based, copy-paste work.
## O – What's next
Next lesson: **Filters, logic and data mapping**: making workflows smart.
===cheat-hi===
**Automation basics**

- Trigger → Action → Action = Workflow
- Zap = Scenario = Workflow
- Polling (check) · Instant (webhook)
- Zapier: aasaan · Make: visual + transform · n8n: complex + self-host
- Repetitive + rule-based = automate
===cheat-en===
**Automation basics**

- Trigger → Action → Action = Workflow
- Zap = Scenario = Workflow
- Polling (checks) · Instant (webhook)
- Zapier: easiest · Make: visual + transforms · n8n: complex + self-host
- Repetitive + rule-based = automate
===questions===
Q: "Naya form submit hua" workflow mein kya hai? || In a workflow, "a new form was submitted" is a...
* Trigger || Trigger
- Action || Action
- Filter || Filter
> Jis event se workflow shuru ho, woh trigger hai. || The event that starts a workflow is the trigger.

Q: Make mein workflow ko kya kehte hain? || What is a workflow called in Make?
- Zap || Zap
* Scenario || Scenario
- Recipe || Recipe
> Zapier: Zap, Make: Scenario, n8n: Workflow. || Zapier: Zap, Make: Scenario, n8n: Workflow.

Q: Kaunsa kaam automate karne ke liye sabse sahi hai? || Which task is the best fit for automation?
- Har candidate se salary negotiate karna || Negotiating salary with each candidate
* Har form entry ko sheet mein copy karna || Copying each form entry into a sheet
- Naya business plan banana || Writing a new business plan
> Repetitive aur rule-based copy-paste kaam automation ke liye best hai. || Repetitive, rule-based copy-paste work suits automation best.

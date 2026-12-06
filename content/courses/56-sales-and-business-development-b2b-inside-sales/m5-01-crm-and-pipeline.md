---
title: CRM aur pipeline: har lead ka hisaab
type: text
minutes: 12
free: false
---
===hi===
## S – Story: bhula hua follow-up
Vikas ki ek bade client se acchi baat hui: "Agle mahine budget aayega, tab call karna." Vikas bhool gaya. Do mahine baad pata chala client ne competitor se deal kar li. Agar CRM mein follow-up task hota, reminder aa jaata.

**Is lesson ke baad aap CRM ka kaam, pipeline stages, deal record, tasks aur reports samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "CRM matlab bas contacts ki list?"},
  {"character": "guru", "mood": "explaining", "say": "Contacts, companies, deals, har call aur email ka record, aur agle kaam ke reminders."},
  {"character": "chintu", "mood": "surprised", "say": "Har call likhna padega?"},
  {"character": "guru", "mood": "happy", "say": "Haan, 30 second ka note. 'CRM mein nahi to hua hi nahi', yeh sales ka rule hai."}
 ]
}
```

## A – Analogy: doctor ki patient file
Doctor har visit ke baad file mein likhta hai: symptoms, dawai, agli date. Agli baar koi bhi doctor file dekh ke samajh jaata hai. CRM sales ki patient file hai.

## M – Chunk 1: CRM ke objects
```mindmap
{
 "center": "CRM",
 "branches": [
  {"label": "Records", "children": ["Contact (insaan)", "Company (account)", "Deal (opportunity)"]},
  {"label": "Activity", "children": ["Calls, emails, meetings log", "Notes"]},
  {"label": "Tasks", "children": ["Follow-up date aur reminder", "Owner"]},
  {"label": "Tools", "children": ["HubSpot, Zoho, Salesforce, Freshsales", "Chhoti team: Google Sheet"]}
 ]
}
```

## M – Chunk 2: Pipeline stages
| Stage | Matlab | Exit kab |
|---|---|---|
| New lead | List mein aaya | Pehla contact |
| Contacted | Call / email ho gaya | Reply ya baat hui |
| Qualified | BANT pass | Meeting fix |
| Demo done | Product dikhaya | Proposal maanga |
| Proposal sent | Price aur scope bheja | Negotiation |
| Won / Lost | Deal close | Lost reason likho |

```callout
{
 "kind": "tip",
 "title": "Lost reason zaroor likho",
 "body": "Price, timing, competitor, no need: lost reasons se pata chalta hai pitch ya ICP mein kya badalna hai. Mahine ke end mein inka count dekho."
}
```

## M – Chunk 3: Roz ka CRM routine
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Subah: aaj ke tasks aur follow-ups dekho", "kind": "start"},
  {"id": "b", "label": "Calls / emails karo"},
  {"id": "c", "label": "Har activity ke baad 30 sec note"},
  {"id": "d", "label": "Deal stage update + next task date"},
  {"id": "e", "label": "Shaam: pipeline review, kal ka plan", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## H – Hands-on
**Worked example.** Note: "12 Dec, call with Ravi (HR Head). Team 120, payroll Excel mein, 3 din lagte hain. Budget Jan mein. Next: 8 Jan demo, Founder bhi aayenge." Task: 7 Jan reminder, demo prep.

**Aapki baari.**
1. HubSpot ka free CRM account ya Google Sheet mein pipeline banao (6 stages).
2. 5 dummy deals daalo, alag stages mein, har ek ka next task date.
3. 2 deals "Lost" karo aur lost reason likho.

## J – Summary
- CRM: contacts, companies, deals, activities, tasks.
- Pipeline: new → contacted → qualified → demo → proposal → won/lost.
- Har activity ka note, har deal ka next task.
- Lost reasons se seekho.
## O – Aage kya
Agla lesson: **Sales metrics aur daily routine**: target kaise hit karein.
===en===
## S – Story: the forgotten follow-up
Vikas had a good conversation with a big client: "Budget comes next month, call then." Vikas forgot. Two months later he learned the client had signed with a competitor. A follow-up task in the CRM would have sent a reminder.

**After this lesson you'll understand what a CRM does, pipeline stages, deal records, tasks and reports.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "A CRM is just a contact list?"},
  {"character": "guru", "mood": "explaining", "say": "Contacts, companies, deals, a record of every call and email, and reminders for the next task."},
  {"character": "chintu", "mood": "surprised", "say": "I log every call?"},
  {"character": "guru", "mood": "happy", "say": "Yes, a 30-second note. 'If it's not in the CRM, it didn't happen' is a sales rule."}
 ]
}
```

## A – Analogy: a doctor's patient file
After every visit a doctor writes in the file: symptoms, medicine, next date. Next time any doctor can read the file and understand. A CRM is the patient file of sales.

## M – Chunk 1: CRM objects
```mindmap
{
 "center": "CRM",
 "branches": [
  {"label": "Records", "children": ["Contact (person)", "Company (account)", "Deal (opportunity)"]},
  {"label": "Activity", "children": ["Log calls, emails, meetings", "Notes"]},
  {"label": "Tasks", "children": ["Follow-up date and reminder", "Owner"]},
  {"label": "Tools", "children": ["HubSpot, Zoho, Salesforce, Freshsales", "Small teams: Google Sheets"]}
 ]
}
```

## M – Chunk 2: Pipeline stages
| Stage | Meaning | Exit when |
|---|---|---|
| New lead | Added to the list | First contact |
| Contacted | Called / emailed | A reply or conversation |
| Qualified | BANT passed | Meeting fixed |
| Demo done | Product shown | Proposal requested |
| Proposal sent | Price and scope sent | Negotiation |
| Won / Lost | Deal closed | Record the lost reason |

```callout
{
 "kind": "tip",
 "title": "Always record the lost reason",
 "body": "Price, timing, competitor, no need: lost reasons show what to change in your pitch or ICP. Count them at month end."
}
```

## M – Chunk 3: The daily CRM routine
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Morning: check today's tasks and follow-ups", "kind": "start"},
  {"id": "b", "label": "Make calls / send emails"},
  {"id": "c", "label": "A 30-sec note after every activity"},
  {"id": "d", "label": "Update deal stage + next task date"},
  {"id": "e", "label": "Evening: pipeline review, plan tomorrow", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## H – Hands-on
**Worked example.** Note: "12 Dec, call with Ravi (HR Head). Team of 120, payroll in Excel, takes 3 days. Budget in Jan. Next: demo 8 Jan, Founder will join." Task: reminder 7 Jan, demo prep.

**Your turn.**
1. Build a 6-stage pipeline in a free HubSpot CRM account or a Google Sheet.
2. Add 5 dummy deals at different stages, each with a next task date.
3. Mark 2 deals "Lost" and record the lost reasons.

## J – Summary
- CRM: contacts, companies, deals, activities, tasks.
- Pipeline: new → contacted → qualified → demo → proposal → won/lost.
- A note for every activity, a next task for every deal.
- Learn from lost reasons.
## O – What's next
Next lesson: **Sales metrics and a daily routine**: how to hit targets.
===cheat-hi===
**CRM**

- Contact · Company · Deal · Activity · Task
- New → Contacted → Qualified → Demo → Proposal → Won/Lost
- "CRM mein nahi to hua hi nahi"
- Har deal ka next task date
- Lost reason likho
===cheat-en===
**CRM**

- Contact · Company · Deal · Activity · Task
- New → Contacted → Qualified → Demo → Proposal → Won/Lost
- "Not in the CRM, didn't happen"
- Every deal has a next task date
- Record lost reasons
===questions===
Q: CRM mein har deal ke saath kya zaroor ho? || What must every deal in a CRM have?
* Next task aur date || A next task and date
- Customer ka favourite colour || The customer's favourite colour
- Kuch nahi || Nothing
> Next task se follow-up kabhi nahi chhootta. || A next task means no follow-up is missed.

Q: Deal lost ho gayi. Kya karein? || A deal is lost. What do you do?
- Delete kar do || Delete it
* Lost reason likho || Record the lost reason
- Customer ko blame karo || Blame the customer
> Lost reasons se pitch aur ICP sudhaarte hain. || Lost reasons improve the pitch and ICP.

Q: Chhoti team bina paid CRM ke kya use kar sakti hai? || What can a small team use without a paid CRM?
- Kuch nahi || Nothing
- Diary mein yaad rakhna || Memory
* Google Sheet pipeline ya free CRM || A Google Sheets pipeline or a free CRM
> Process zaroori hai, tool chhota bhi chalega. || Process matters; a simple tool works.

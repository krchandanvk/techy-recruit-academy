---
title: Flows: automation bina code ke
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 2 ghante roz ki copy-paste
Ek recruitment team ke coordinator roz 2 ghante kaam karte the: candidate "Interview" stage pe aaye to client ko email, recruiter ko task, aur job pe "interviews scheduled" count update. Admin ne ek record-triggered Flow banaya: stage badalte hi teeno kaam apne aap. Coordinator ab candidates se baat karte hain, copy-paste nahi. Automation logon ko behtar kaam ke liye free karta hai.

**Is lesson ke baad aap Flow types, Flow Builder ke elements, before-save vs after-save, ek record-triggered flow banana, approvals, aur automation best practices seekhoge.**

## A – Analogy: ghar ka automatic geyser
Timer set karo: subah 6 baje on, paani garam hone pe band. Roz yaad nahi rakhna. Flow bhi "jab yeh ho, to yeh karo" ka timer hai.

## M – Chunk 1: Flow types
| Type | Kab chalta hai | Example |
|---|---|---|
| Record-triggered | Record create / update / delete pe | Stage "Interview" → task + email |
| Screen flow | User button / page se | Guided "New candidate" form |
| Scheduled-triggered | Fixed time pe, records ke set pe | Roz 9 baje: 7 din se idle applications ko reminder |
| Autolaunched | Doosre flow / process se | Reusable subflow |
| Platform event-triggered | Event message pe | Integration |
Purane Workflow Rules aur Process Builder retire ho chuke hain: nayi automation sirf **Flow** mein.

## M – Chunk 2: Flow Builder elements
```mindmap
{
 "center": "Flow Builder",
 "branches": [
  {"label": "Interaction", "children": ["Screen", "Action (email, etc.)", "Subflow"]},
  {"label": "Logic", "children": ["Decision", "Assignment", "Loop"]},
  {"label": "Data", "children": ["Get Records", "Create / Update / Delete Records"]},
  {"label": "Resources", "children": ["Variables", "Formulas", "Constants"]}
 ]
}
```

## M – Chunk 3: Record-triggered flow banana
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Trigger: Application updated, Stage = Interview (changed)", "kind": "start"},
  {"id": "b", "label": "Optimize: Actions and Related Records (after-save)"},
  {"id": "c", "label": "Create Records: Task for recruiter"},
  {"id": "d", "label": "Action: Send email to client contact"},
  {"id": "e", "label": "Debug → test → activate", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Before-save (Fast Field Updates):** sirf usi record ke fields badalne ke liye: sabse tez.
- **After-save (Actions and Related Records):** doosre records, emails, tasks.
- Entry condition mein "only when a record is updated to meet the condition": baar baar chalne se bachao.

```callout
{"kind": "warning", "title": "Loop mein DML mat karo", "body": "Loop ke andar Get / Create / Update Records lagaoge to governor limits (jaise ek transaction mein queries ki seema) hit honge. Loop mein sirf collection mein add karo, update loop ke bahar ek baar."}
```

## M – Chunk 4: Approvals aur best practices
- **Approval process:** jaise offer CTC budget se zyada ho to manager approval; ab Flow Orchestration / Flow approvals bhi.
- Har object pe kam flows: ek before-save + kuch after-save, saaf naam aur description.
- Pehle sandbox / Developer org mein, **Debug** se test, phir activate.
- Fault path jodo: error aaye to admin ko email.
- Hard-coded IDs nahi; custom labels / metadata.

## H – Haath se karo
1. Before-save flow: Candidate pe expected CTC se "CTC Band" (Low / Mid / High) set karo.
2. After-save flow: Application stage "Interview" → recruiter ko Task + client contact ko email.
3. Scheduled flow: roz, 7 din se same stage wali applications ke owners ko task.
4. Ek screen flow: "Quick add candidate + application".
5. Har flow ko Debug se test karo aur screenshots lo.

## J – Summary
- Flow types: record-triggered, screen, scheduled, autolaunched, platform event.
- Workflow Rules / Process Builder retired: nayi automation Flow mein.
- Before-save (same record fields) vs after-save (related records, actions).
- Loop mein DML nahi, fault paths, debug, sandbox pehle.

## O – Aage kya
Data ab automatically saaf aur updated hai. Ab use dikhana: reports aur dashboards.
===en===
## S – Story: 2 hours of daily copy-paste
A recruitment team's coordinator spent 2 hours a day on this: when a candidate reached the "Interview" stage, email the client, create a task for the recruiter, and update the "interviews scheduled" count on the job. The admin built a record-triggered Flow: the moment the stage changes, all three happen automatically. The coordinator now talks to candidates instead of copy-pasting. Automation frees people for better work.

**After this lesson you'll learn the Flow types, Flow Builder's elements, before-save vs after-save, building a record-triggered flow, approvals, and automation best practices.**

## A – Analogy: an automatic water heater
Set the timer: on at 6 am, off when the water is hot. You don't have to remember every day. A Flow is a "when this happens, do that" timer too.

## M – Chunk 1: Flow types
| Type | When it runs | Example |
|---|---|---|
| Record-triggered | On record create / update / delete | Stage "Interview" → task + email |
| Screen flow | From a user button / page | A guided "New candidate" form |
| Scheduled-triggered | At a fixed time, on a set of records | Daily at 9: remind about applications idle for 7 days |
| Autolaunched | From another flow / process | A reusable subflow |
| Platform event-triggered | On an event message | Integrations |
The old Workflow Rules and Process Builder have been retired: new automation goes in **Flow** only.

## M – Chunk 2: Flow Builder elements
```mindmap
{
 "center": "Flow Builder",
 "branches": [
  {"label": "Interaction", "children": ["Screen", "Action (email, etc.)", "Subflow"]},
  {"label": "Logic", "children": ["Decision", "Assignment", "Loop"]},
  {"label": "Data", "children": ["Get Records", "Create / Update / Delete Records"]},
  {"label": "Resources", "children": ["Variables", "Formulas", "Constants"]}
 ]
}
```

## M – Chunk 3: Building a record-triggered flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Trigger: Application updated, Stage = Interview (changed)", "kind": "start"},
  {"id": "b", "label": "Optimize: Actions and Related Records (after-save)"},
  {"id": "c", "label": "Create Records: a Task for the recruiter"},
  {"id": "d", "label": "Action: send an email to the client contact"},
  {"id": "e", "label": "Debug → test → activate", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Before-save (Fast Field Updates):** only for changing fields on the same record: the fastest.
- **After-save (Actions and Related Records):** other records, emails, tasks.
- In the entry condition, choose "only when a record is updated to meet the condition": avoid repeated runs.

```callout
{"kind": "warning", "title": "No DML inside loops", "body": "Get / Create / Update Records inside a loop will hit governor limits (such as the cap on queries per transaction). Inside the loop, only add to a collection; update once, outside the loop."}
```

## M – Chunk 4: Approvals and best practices
- **Approval process:** e.g. manager approval when an offer exceeds the CTC budget; Flow Orchestration / Flow approvals too now.
- Few flows per object: one before-save + a few after-save, with clear names and descriptions.
- Build in a sandbox / Developer org first, test with **Debug**, then activate.
- Add fault paths: email the admin on errors.
- No hard-coded IDs; use custom labels / metadata.

## H – Hands-on
1. A before-save flow: set a "CTC Band" (Low / Mid / High) on Candidate from the expected CTC.
2. An after-save flow: Application stage "Interview" → a Task for the recruiter + an email to the client contact.
3. A scheduled flow: daily, a task to the owners of applications stuck at the same stage for 7 days.
4. A screen flow: "Quick add candidate + application".
5. Test every flow with Debug and take screenshots.

## J – Summary
- Flow types: record-triggered, screen, scheduled, autolaunched, platform event.
- Workflow Rules / Process Builder are retired: new automation goes in Flow.
- Before-save (same-record fields) vs after-save (related records, actions).
- No DML in loops, fault paths, debugging, sandbox first.

## O – What's next
The data is now clean and updated automatically. Next, showing it: reports and dashboards.
===cheat-hi===
**Flows**

- Record-triggered · Screen · Scheduled · Autolaunched · Platform event
- Workflow Rules / Process Builder retired → Flow
- Before-save: same record fields (tez) · After-save: related records, email
- Elements: Get / Create / Update · Decision · Assignment · Loop
- Loop mein DML nahi · fault path · Debug
- Sandbox pehle · saaf naam + description
===cheat-en===
**Flows**

- Record-triggered · Screen · Scheduled · Autolaunched · Platform event
- Workflow Rules / Process Builder retired → Flow
- Before-save: same-record fields (fast) · After-save: related records, email
- Elements: Get / Create / Update · Decision · Assignment · Loop
- No DML in loops · fault paths · Debug
- Sandbox first · clear names + descriptions
===questions===
Q: Sirf usi record ka ek field update karna hai save pe. Best option? || You only need to update a field on the same record when it's saved. The best option?
* Before-save (Fast Field Updates) record-triggered flow || A before-save (Fast Field Updates) record-triggered flow
- Scheduled flow || A scheduled flow
- Email alert || An email alert
> Before-save same record ke fields ke liye sabse tez. || Before-save is fastest for same-record fields.

Q: Nayi automation ke liye Salesforce ka recommended tool? || Salesforce's recommended tool for new automation?
- Process Builder || Process Builder
- Workflow Rules || Workflow Rules
* Flow || Flow
> Workflow Rules aur Process Builder retire ho chuke; Flow hi aage. || Workflow Rules and Process Builder are retired; Flow is the way forward.

Q: Loop ke andar Update Records lagane ka risk? || The risk of putting Update Records inside a loop?
- Koi risk nahi || No risk
* Governor limits hit ho sakti hain || Governor limits can be hit
- Flow tez ho jaata hai || The flow gets faster
> Collection mein add karo, update loop ke bahar ek baar. || Add to a collection; update once, outside the loop.

---
title: Jira: board, backlog, sprints aur reports
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 200 tickets, koi nahi jaanta kya chal raha
Ek IT services team ke Jira mein 200 open tickets the: kuch bina assignee, kuch 6 mahine purane, "In Progress" mein 40 kaam ek saath. Client ne poochha "release kab?": koi jawab nahi. Naye Scrum Master ne backlog saaf kiya, epics banaye, WIP limit lagayi, aur har sprint ka goal fix kiya. 3 sprints baad burndown chart se client ko seedha dikhaya: release 14 tareekh ko. Tool wahi; use karne ka tareeka badla.

**Is lesson ke baad aap Jira ke issue types, Scrum aur Kanban boards, backlog grooming, sprint chalana, filters (JQL) aur reports seekhoge.**

## A – Analogy: railway control room
Control room ki badi screen pe har train ki position dikhti hai: kaunsi late, kaunsi platform pe. Jira board team ka control room hai: har kaam kahan hai, ek nazar mein.

## M – Chunk 1: Issue hierarchy
| Type | Kya | Example |
|---|---|---|
| Epic | Bada feature / goal | "Online payments" |
| Story | User ki value | "UPI se pay karna" |
| Task | Technical kaam | "Razorpay SDK setup" |
| Bug | Galti | "Payment success pe page khali" |
| Sub-task | Story ka chhota hissa | "API test likhna" |
Har issue mein: summary, description, acceptance criteria, assignee, priority, story points, labels, sprint.

## M – Chunk 2: Scrum board ka flow
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Backlog (groomed, prioritised)", "kind": "start"},
  {"id": "b", "label": "Sprint start: To Do"},
  {"id": "c", "label": "In Progress (WIP limit)"},
  {"id": "d", "label": "Code Review / QA"},
  {"id": "e", "label": "Done (DoD poora)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Backlog refinement:** har hafte stories saaf, estimate, split.
- **Start sprint:** goal, dates, stories; **Complete sprint:** bache issues backlog / next sprint mein.

## M – Chunk 3: Filters aur JQL
```sql
project = HRP AND sprint in openSprints() AND assignee = currentUser()
project = HRP AND type = Bug AND priority in (Highest, High) AND status != Done
project = HRP AND updated <= -30d AND status = "In Progress"
```
Saved filters se dashboards gadgets banao: "Mere kaam", "High bugs", "Purane atke tickets".

```callout
{"kind": "tip", "title": "Jira hygiene", "body": "Har ticket ka owner, saaf title (verb + kya), acceptance criteria aur sahi status. Hafte mein ek baar purane tickets close / archive. Gande Jira se reports jhooth bolti hain."}
```

## M – Chunk 4: Reports
- **Burndown:** sprint mein bacha kaam; seedhi line se upar = peeche.
- **Velocity chart:** har sprint ke committed vs completed points.
- **Cumulative flow (Kanban):** kahan kaam atak raha (bottleneck).
- **Sprint report:** kya pura hua, kya nahi, scope change.
- Stakeholders ke liye: Jira dashboard ya Confluence page pe 1-page status.

## H – Haath se karo
1. Jira free (10 users tak) pe ek Scrum project banao.
2. 2 epics, 10 stories, 3 bugs banao (mini project ke backlog se) aur points do.
3. 2 hafte ka sprint start karo, issues move karo (simulate).
4. 3 JQL filters save karo aur ek dashboard banao.
5. Sprint complete karke burndown aur sprint report ka screenshot lo.

## J – Summary
- Epic → Story / Task / Bug → Sub-task.
- Backlog refinement, sprint start / complete, WIP limits, DoD.
- JQL filters aur dashboards.
- Burndown, velocity, cumulative flow, sprint report.

## O – Aage kya
Tool aur plan ke baad sabse mushkil hissa: log. Agla lesson stakeholders aur communication.
===en===
## S – Story: 200 tickets, nobody knows what's happening
An IT services team had 200 open tickets in Jira: some with no assignee, some 6 months old, 40 tasks "In Progress" at once. The client asked "when's the release?": no answer. A new Scrum Master cleaned the backlog, created epics, set a WIP limit, and fixed each sprint's goal. Three sprints later, the burndown chart showed the client directly: release on the 14th. Same tool; a different way of using it.

**After this lesson you'll learn Jira issue types, Scrum and Kanban boards, backlog grooming, running sprints, filters (JQL) and reports.**

## A – Analogy: a railway control room
The control room's big screen shows every train's position: which is late, which is at a platform. A Jira board is the team's control room: where every task is, at a glance.

## M – Chunk 1: The issue hierarchy
| Type | What | Example |
|---|---|---|
| Epic | A big feature / goal | "Online payments" |
| Story | User value | "Pay by UPI" |
| Task | Technical work | "Set up the Razorpay SDK" |
| Bug | A defect | "Blank page after payment success" |
| Sub-task | A small part of a story | "Write the API test" |
Every issue has: a summary, description, acceptance criteria, assignee, priority, story points, labels, sprint.

## M – Chunk 2: The Scrum board flow
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Backlog (groomed, prioritised)", "kind": "start"},
  {"id": "b", "label": "Sprint starts: To Do"},
  {"id": "c", "label": "In Progress (WIP limit)"},
  {"id": "d", "label": "Code Review / QA"},
  {"id": "e", "label": "Done (DoD met)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Backlog refinement:** clean up, estimate and split stories every week.
- **Start sprint:** goal, dates, stories; **complete sprint:** leftover issues go to the backlog / next sprint.

## M – Chunk 3: Filters and JQL
```sql
project = HRP AND sprint in openSprints() AND assignee = currentUser()
project = HRP AND type = Bug AND priority in (Highest, High) AND status != Done
project = HRP AND updated <= -30d AND status = "In Progress"
```
Build dashboard gadgets from saved filters: "My work", "High-priority bugs", "Old stuck tickets".

```callout
{"kind": "tip", "title": "Jira hygiene", "body": "Every ticket needs an owner, a clear title (verb + what), acceptance criteria and the right status. Close / archive old tickets once a week. A messy Jira makes the reports lie."}
```

## M – Chunk 4: Reports
- **Burndown:** work remaining in the sprint; above the ideal line = behind.
- **Velocity chart:** committed vs completed points per sprint.
- **Cumulative flow (Kanban):** where work gets stuck (bottlenecks).
- **Sprint report:** what was done, what wasn't, scope changes.
- For stakeholders: a 1-page status on a Jira dashboard or Confluence page.

## H – Hands-on
1. Create a Scrum project on Jira free (up to 10 users).
2. Create 2 epics, 10 stories and 3 bugs (from your mini-project backlog) and add points.
3. Start a 2-week sprint and move the issues (simulate).
4. Save 3 JQL filters and build a dashboard.
5. Complete the sprint and screenshot the burndown and sprint report.

## J – Summary
- Epic → Story / Task / Bug → Sub-task.
- Backlog refinement, sprint start / complete, WIP limits, DoD.
- JQL filters and dashboards.
- Burndown, velocity, cumulative flow, sprint reports.

## O – What's next
After tools and plans comes the hardest part: people. Next lesson: stakeholders and communication.
===cheat-hi===
**Jira**

- Epic → Story / Task / Bug → Sub-task
- Backlog → To Do → In Progress (WIP) → Review / QA → Done
- Refinement har hafte · sprint start / complete
- JQL: project = X AND sprint in openSprints()
- Burndown · velocity · cumulative flow · sprint report
- Hygiene: owner, saaf title, acceptance criteria
===cheat-en===
**Jira**

- Epic → Story / Task / Bug → Sub-task
- Backlog → To Do → In Progress (WIP) → Review / QA → Done
- Weekly refinement · sprint start / complete
- JQL: project = X AND sprint in openSprints()
- Burndown · velocity · cumulative flow · sprint report
- Hygiene: owner, clear title, acceptance criteria
===questions===
Q: Jira mein "Online payments" jaisa bada feature kis type ka issue? || In Jira, what issue type is a big feature like "Online payments"?
* Epic || An epic
- Sub-task || A sub-task
- Bug || A bug
> Epic kai stories / tasks ko group karta hai. || An epic groups many stories / tasks.

Q: Sprint mein bacha kaam roz kaunsa chart dikhata hai? || Which chart shows the work remaining in a sprint each day?
- Pie chart || A pie chart
* Burndown chart || The burndown chart
- Org chart || An org chart
> Burndown ideal line se upar = team peeche. || Above the ideal burndown line = the team is behind.

Q: Kanban board pe kaam kahan atak raha hai, kaunsa report batata hai? || Which report shows where work gets stuck on a Kanban board?
- Velocity || Velocity
* Cumulative flow diagram || The cumulative flow diagram
- Invoice || An invoice
> CFD mein kisi column ki patti chaudi hoti jaaye to wahan bottleneck. || If a column's band keeps widening in the CFD, that's the bottleneck.

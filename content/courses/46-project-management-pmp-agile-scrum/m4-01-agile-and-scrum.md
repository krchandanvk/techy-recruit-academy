---
title: Agile aur Scrum: chhote sprints, jaldi value
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 9 mahine baad pata chala
Ek startup ne waterfall tareeke se 9 mahine mein poora food-delivery app banaya. Launch ke baad pata chala: users ko sabse zaroori feature "order track karna" tha, jo sabse kamzor bana tha, aur 3 bade features koi use hi nahi kar raha tha. Doosri team ne Scrum se 2-2 hafte ke sprints mein kaam kiya: pehle sprint ke baad hi users ko demo, feedback se priority badli. 4 mahine mein product jo log sach mein use karte the.

**Is lesson ke baad aap Agile values, Scrum framework (roles, events, artifacts), user stories, estimation aur Kanban samjhoge.**

## A – Analogy: GPS ka re-route
Purane naksha se poori yatra pehle tay; raasta band to atak gaye. GPS har kuch minute mein position check karke raasta badal deta hai. Agile = har sprint pe check karke re-route.

## M – Chunk 1: Agile Manifesto (4 values)
- Individuals aur interactions > processes aur tools
- Working software / product > bahut saari documentation
- Customer collaboration > contract negotiation
- Responding to change > plan follow karna
(Right wali cheezein bhi zaroori hain, par left wali zyada.)

## M – Chunk 2: Scrum framework (Scrum Guide 2020)
```mindmap
{
 "center": "Scrum",
 "branches": [
  {"label": "Accountabilities", "children": ["Product Owner: value, backlog", "Scrum Master: process, blockers", "Developers: increment banate"]},
  {"label": "Events", "children": ["Sprint (≤1 mahina)", "Sprint Planning", "Daily Scrum (15 min)", "Sprint Review + Retrospective"]},
  {"label": "Artifacts", "children": ["Product Backlog → Product Goal", "Sprint Backlog → Sprint Goal", "Increment → Definition of Done"]}
 ]
}
```
- Scrum Master boss nahi: servant leader; team ki rukawatein hatata hai.
- Daily Scrum status report nahi: Developers Sprint Goal ki taraf plan karte hain.

## M – Chunk 3: User stories aur estimation
- Format: "**As a** [user], **I want** [kya], **so that** [kyun]."
- **Acceptance criteria:** kab "done" maana jaayega (Given / When / Then).
- **INVEST:** Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **Story points:** relative effort (Fibonacci 1, 2, 3, 5, 8, 13); **planning poker** se.
- **Velocity:** ek sprint mein average points: agle sprints ka forecast.

```callout
{"kind": "example", "title": "User story", "body": "As a customer, I want to track my order live, so that I know when to be at the door. Acceptance: Given order dispatched, When I open the app, Then I see rider location and ETA updated every 30 sec."}
```

## M – Chunk 4: Kanban aur metrics
| | Scrum | Kanban |
|---|---|---|
| Cadence | Fixed sprints | Continuous flow |
| Roles | PO, SM, Developers | Zaroori nahi |
| Limit | Sprint scope | WIP limit per column |
| Metric | Velocity, burndown | Lead time, cycle time |
- **Burndown chart:** sprint mein bacha kaam; **burnup:** ho chuka kaam + scope.
- Support / operations teams ke liye Kanban aksar behtar.

## H – Haath se karo
1. Apne project ka Product Goal ek line mein likho.
2. 10 user stories INVEST ke hisaab se likho, 3 pe acceptance criteria.
3. Stories ko story points do (Fibonacci) aur priority order (backlog) banao.
4. 2-week sprint ka Sprint Goal aur Sprint Backlog chuno (velocity 20 maan ke).
5. Ek retrospective format (Start / Stop / Continue) ke 3-3 points likho.

## J – Summary
- Agile: 4 values; chhote cycles, feedback, change ko welcome.
- Scrum: PO, SM, Developers; Sprint, Planning, Daily, Review, Retro; 3 artifacts + commitments.
- User stories, acceptance criteria, INVEST, story points, velocity.
- Kanban: flow, WIP limits, cycle time.

## O – Aage kya
Agle lesson mein yeh sab Jira mein: board, backlog, sprints aur reports.
===en===
## S – Story: found out after 9 months
A startup built a complete food-delivery app the waterfall way over 9 months. After launch it found that users' most important feature, "track my order", was the weakest, and nobody was using 3 big features. Another team worked in Scrum with 2-week sprints: a user demo after the very first sprint, and feedback changed the priorities. In 4 months they had a product people actually used.

**After this lesson you'll understand Agile values, the Scrum framework (roles, events, artifacts), user stories, estimation and Kanban.**

## A – Analogy: GPS re-routing
With an old map the whole journey is fixed in advance; if the road is blocked, you're stuck. GPS checks your position every few minutes and re-routes. Agile = check every sprint and re-route.

## M – Chunk 1: The Agile Manifesto (4 values)
- Individuals and interactions > processes and tools
- Working software / product > comprehensive documentation
- Customer collaboration > contract negotiation
- Responding to change > following a plan
(The things on the right matter too, but the left matters more.)

## M – Chunk 2: The Scrum framework (Scrum Guide 2020)
```mindmap
{
 "center": "Scrum",
 "branches": [
  {"label": "Accountabilities", "children": ["Product Owner: value, backlog", "Scrum Master: process, blockers", "Developers: build the increment"]},
  {"label": "Events", "children": ["Sprint (≤1 month)", "Sprint Planning", "Daily Scrum (15 min)", "Sprint Review + Retrospective"]},
  {"label": "Artifacts", "children": ["Product Backlog → Product Goal", "Sprint Backlog → Sprint Goal", "Increment → Definition of Done"]}
 ]
}
```
- The Scrum Master isn't a boss: a servant leader who removes the team's blockers.
- The Daily Scrum isn't a status report: Developers plan towards the Sprint Goal.

## M – Chunk 3: User stories and estimation
- Format: "**As a** [user], **I want** [what], **so that** [why]."
- **Acceptance criteria:** when it counts as "done" (Given / When / Then).
- **INVEST:** Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **Story points:** relative effort (Fibonacci 1, 2, 3, 5, 8, 13), via **planning poker**.
- **Velocity:** average points per sprint: the forecast for future sprints.

```callout
{"kind": "example", "title": "A user story", "body": "As a customer, I want to track my order live, so that I know when to be at the door. Acceptance: Given the order is dispatched, When I open the app, Then I see the rider's location and an ETA updated every 30 sec."}
```

## M – Chunk 4: Kanban and metrics
| | Scrum | Kanban |
|---|---|---|
| Cadence | Fixed sprints | Continuous flow |
| Roles | PO, SM, Developers | Not required |
| Limit | Sprint scope | A WIP limit per column |
| Metrics | Velocity, burndown | Lead time, cycle time |
- **Burndown chart:** work remaining in the sprint; **burnup:** work done + scope.
- Kanban often suits support / operations teams better.

## H – Hands-on
1. Write your project's Product Goal in one line.
2. Write 10 user stories following INVEST, with acceptance criteria on 3.
3. Give the stories story points (Fibonacci) and order them by priority (the backlog).
4. Choose a Sprint Goal and Sprint Backlog for a 2-week sprint (assume velocity 20).
5. Write 3 points each for a retrospective format (Start / Stop / Continue).

## J – Summary
- Agile: 4 values; short cycles, feedback, welcoming change.
- Scrum: PO, SM, Developers; Sprint, Planning, Daily, Review, Retro; 3 artifacts + commitments.
- User stories, acceptance criteria, INVEST, story points, velocity.
- Kanban: flow, WIP limits, cycle time.

## O – What's next
Next lesson, all of this in Jira: boards, backlogs, sprints and reports.
===cheat-hi===
**Agile aur Scrum**

- 4 values: people · working product · collaboration · change
- Roles: Product Owner · Scrum Master · Developers
- Events: Sprint (≤1 mahina) · Planning · Daily (15 min) · Review · Retro
- Artifacts: Product / Sprint Backlog · Increment (DoD)
- Story: As a / I want / so that · INVEST · Fibonacci points
- Kanban: WIP limit · cycle time
===cheat-en===
**Agile and Scrum**

- 4 values: people · working product · collaboration · change
- Roles: Product Owner · Scrum Master · Developers
- Events: Sprint (≤1 month) · Planning · Daily (15 min) · Review · Retro
- Artifacts: Product / Sprint Backlog · Increment (DoD)
- Story: As a / I want / so that · INVEST · Fibonacci points
- Kanban: WIP limits · cycle time
===questions===
Q: Product Backlog ki priority kaun tay karta hai? || Who orders the Product Backlog?
* Product Owner || The Product Owner
- Scrum Master || The Scrum Master
- HR || HR
> PO value maximise karne ke liye backlog ka zimmedar hai. || The PO is accountable for the backlog, to maximise value.

Q: Daily Scrum ka time-box? || The Daily Scrum's time-box?
- 1 ghanta || 1 hour
* 15 minute || 15 minutes
- Koi limit nahi || No limit
> Scrum Guide: 15 minute, roz, Developers ke liye. || Scrum Guide: 15 minutes, daily, for the Developers.

Q: Team ki velocity 24 points hai. Agle sprint mein kitne points commit karein? || The team's velocity is 24 points. How many points to commit to next sprint?
- 60 || 60
* Lagbhag 24 ke aas paas || Around 24
- 5 || 5
> Velocity pichhle sprints ka average hai: realistic forecast. || Velocity is the past sprints' average: a realistic forecast.

---
title: Admin exam prep aur interviews
type: text
minutes: 13
free: false
---
===hi===
## S – Story: badges bahut, org khaali
Ek fresher ke Trailhead pe 120 badges the, par interview mein jab poochha "OWD Private hai, manager ko team ke records kaise dikhenge?", wo atak gaya: usne kabhi khud setup nahi kiya tha. Doosra candidate 30 badges ke saath aaya, par usne apne org mein recruitment app, flows aur dashboard banaya tha aur screen share karke dikhaya. Job doosre ko mili. Admin exam aur job dono hands-on samajh maangte hain.

**Is lesson ke baad aap Salesforce Platform Administrator exam ka format, domains, study plan, scenario sawaal kaise karein, aur admin interview ki taiyaari samjhoge.**

## A – Analogy: driving licence
Theory test (exam) zaroori hai, par asli imtihaan sadak pe gaadi chalana (org mein kaam). Dono ki taiyaari saath karo.

## M – Chunk 1: Exam basics
- Naam: **Salesforce Certified Platform Administrator** (pehle "Administrator"; Dec 2025 mein rename).
- 60 scored sawaal (+ kuch unscored), **105 minute**, multiple-choice / multiple-select.
- Registration fee lagbhag **US$200**, retake **US$100** (taxes alag).
- Passing score official exam guide mein dekho (alag sources 65-68% batate hain: hamesha Trailhead ka current exam guide check karo).
- Saal mein releases ke saath maintenance module (Trailhead pe free) karna hota hai.
Yeh course training aur prep hai; certificate Salesforce deta hai.

## M – Chunk 2: Domains (broad)
```mindmap
{
 "center": "Admin exam",
 "branches": [
  {"label": "Configuration & setup", "children": ["Company settings", "Users, UI"]},
  {"label": "Security & access", "children": ["Profiles, PS", "Sharing"]},
  {"label": "Objects & apps", "children": ["Fields, relationships", "Record types"]},
  {"label": "Data & analytics", "children": ["Import, quality", "Reports, dashboards"]},
  {"label": "Automation", "children": ["Flows", "Approvals"]},
  {"label": "AI / Agentforce, sales & service", "children": ["Agentforce basics", "Sales / service apps"]}
 ]
}
```
Exact weights Trailhead exam guide mein: Data & Analytics aur Automation bade hisse hain, aur Agentforce (AI) naya domain hai.

## M – Chunk 3: Study plan (6-8 hafte)
| Hafta | Kaam |
|---|---|
| 1-2 | Trailhead "Admin Beginner / Intermediate" trails + is course ke modules 1-3 |
| 3-4 | Security, flows: har topic org mein khud banao |
| 5 | Reports, dashboards, data management, Agentforce basics |
| 6 | Official practice test / Trailhead "Prepare for your Admin credential" trailmix |
| 7-8 | Timed mocks; galat jawabon ka "kyun"; 80%+ aane pe exam book |
Scenario sawaal: "Sabse kam effort / sabse secure / bina code ke" waale shabdon pe dhyaan; aksar declarative (clicks) answer sahi.

```callout
{"kind": "warning", "title": "Dumps se bacho", "body": "Leaked exam 'dumps' use karna Salesforce ki certification policy ke khilaaf hai: certificate cancel aur ban ho sakta hai. Aur dumps se seekha admin interview mein pakda jaata hai."}
```

## M – Chunk 4: Interview prep
- Common sawaal: profile vs permission set vs role; OWD + sharing; lookup vs master-detail; before vs after-save flow; validation rule likho; report type kab custom; data import tools; user deactivate.
- Scenario: "Sales team chahti hai opportunity Closed Won pe finance ko task" → record-triggered flow.
- Portfolio: Trailhead profile link, apna org ka demo video (capstone), 1-page solution document.
- Entry roles: Junior Salesforce Admin, CRM Executive, Salesforce Support Analyst; IT services aur Salesforce partners mein zyada openings.

## H – Hands-on
1. Trailhead pe current exam guide padho aur domains + weights note karo.
2. 8-hafte ka study calendar banao.
3. 30 practice sawaal timed karo; har galat jawab ka "kyun" likho aur org mein try karo.
4. 10 interview sawaalon ke jawab 3-3 line mein likho.
5. Apne recruitment org ka 3-minute demo script likho.

## J – Summary
- Platform Administrator: 60 scored Q, 105 min, ~$200; passing score official guide se.
- Domains: config, security, objects, data / analytics, automation, Agentforce.
- Trailhead + hands-on + mocks; dumps kabhi nahi.
- Interview: concepts + scenarios + apna org demo.

## O – Aage kya
Ab capstone: Recruitment CRM org: custom objects, flow aur dashboard.
===en===
## S – Story: lots of badges, an empty org
A fresher had 120 badges on Trailhead, but in the interview, when asked "The OWD is Private; how will a manager see the team's records?", he froze: he had never set it up himself. Another candidate came with 30 badges, but had built a recruitment app, flows and a dashboard in his own org and showed it over screen share. The second candidate got the job. Both the admin exam and the job need hands-on understanding.

**After this lesson you'll understand the Salesforce Platform Administrator exam's format, domains, a study plan, how to tackle scenario questions, and preparing for admin interviews.**

## A – Analogy: a driving licence
The theory test (the exam) is necessary, but the real test is driving on the road (working in an org). Prepare for both together.

## M – Chunk 1: Exam basics
- Name: **Salesforce Certified Platform Administrator** (formerly "Administrator"; renamed in Dec 2025).
- 60 scored questions (+ a few unscored), **105 minutes**, multiple-choice / multiple-select.
- Registration fee about **US$200**, retake **US$100** (plus taxes).
- Check the passing score in the official exam guide (sources quote 65-68%: always check the current exam guide on Trailhead).
- With each release you complete a maintenance module (free on Trailhead).
This course is training and prep; the certificate is issued by Salesforce.

## M – Chunk 2: Domains (broadly)
```mindmap
{
 "center": "Admin exam",
 "branches": [
  {"label": "Configuration & setup", "children": ["Company settings", "Users, UI"]},
  {"label": "Security & access", "children": ["Profiles, PS", "Sharing"]},
  {"label": "Objects & apps", "children": ["Fields, relationships", "Record types"]},
  {"label": "Data & analytics", "children": ["Import, quality", "Reports, dashboards"]},
  {"label": "Automation", "children": ["Flows", "Approvals"]},
  {"label": "AI / Agentforce, sales & service", "children": ["Agentforce basics", "Sales / service apps"]}
 ]
}
```
Exact weights are in the Trailhead exam guide: Data & Analytics and Automation are big shares, and Agentforce (AI) is a new domain.

## M – Chunk 3: A study plan (6-8 weeks)
| Week | Work |
|---|---|
| 1-2 | Trailhead "Admin Beginner / Intermediate" trails + this course's modules 1-3 |
| 3-4 | Security, flows: build every topic in your own org |
| 5 | Reports, dashboards, data management, Agentforce basics |
| 6 | The official practice test / Trailhead's "Prepare for your Admin credential" trailmix |
| 7-8 | Timed mocks; the "why" of wrong answers; book the exam at 80%+ |
Scenario questions: watch for words like "least effort / most secure / without code"; the declarative (clicks) answer is often right.

```callout
{"kind": "warning", "title": "Avoid dumps", "body": "Using leaked exam 'dumps' breaks Salesforce's certification policy: the certificate can be revoked and you can be banned. And an admin who learned from dumps gets caught out in interviews."}
```

## M – Chunk 4: Interview prep
- Common questions: profile vs permission set vs role; OWD + sharing; lookup vs master-detail; before vs after-save flows; write a validation rule; when to use a custom report type; data import tools; deactivating users.
- Scenario: "Sales wants a task for finance when an opportunity is Closed Won" → a record-triggered flow.
- Portfolio: your Trailhead profile link, a demo video of your org (the capstone), a 1-page solution document.
- Entry roles: Junior Salesforce Admin, CRM Executive, Salesforce Support Analyst; most openings are at IT services firms and Salesforce partners.

## H – Hands-on
1. Read the current exam guide on Trailhead and note the domains + weights.
2. Build an 8-week study calendar.
3. Do 30 practice questions timed; write the "why" of each wrong answer and try it in your org.
4. Write 3-line answers to 10 interview questions.
5. Write a 3-minute demo script for your recruitment org.

## J – Summary
- Platform Administrator: 60 scored Qs, 105 min, ~$200; the passing score from the official guide.
- Domains: config, security, objects, data / analytics, automation, Agentforce.
- Trailhead + hands-on + mocks; never dumps.
- Interviews: concepts + scenarios + a demo of your own org.

## O – What's next
Now the capstone: a Recruitment CRM org: custom objects, flows and a dashboard.
===cheat-hi===
**Admin exam aur interviews**

- Salesforce Certified Platform Administrator (rename Dec 2025)
- 60 scored Q · 105 min · ~$200 (retake $100)
- Passing score: Trailhead ka current exam guide
- Domains: config · security · objects · data & analytics · automation · Agentforce
- Trailhead + org mein khud banao + timed mocks · dumps nahi
- Interview: concepts + scenarios + org demo
===cheat-en===
**Admin exam and interviews**

- Salesforce Certified Platform Administrator (renamed Dec 2025)
- 60 scored Qs · 105 min · ~$200 (retake $100)
- Passing score: the current exam guide on Trailhead
- Domains: config · security · objects · data & analytics · automation · Agentforce
- Trailhead + build it yourself in an org + timed mocks · no dumps
- Interviews: concepts + scenarios + an org demo
===questions===
Q: Salesforce Platform Administrator exam ka time? || How long is the Salesforce Platform Administrator exam?
- 60 minute || 60 minutes
* 105 minute || 105 minutes
- 4 ghante || 4 hours
> 60 scored sawaal, 105 minute. || 60 scored questions, 105 minutes.

Q: Scenario sawaal: "bina code ke, sabse kam effort". Aksar kaunsa jawab sahi? || Scenario question: "without code, least effort". Which answer is usually right?
* Declarative feature (Flow, validation rule, sharing rule) || A declarative feature (Flow, validation rule, sharing rule)
- Apex trigger || An Apex trigger
- Naya org || A new org
> Admin exam clicks-not-code soch ko test karta hai. || The admin exam tests clicks-not-code thinking.

Q: Interview mein sabse strong proof? || The strongest proof in an interview?
- Sirf badges ki ginti || Just a badge count
* Apne org ka demo jo aapne khud banaya || A demo of an org you built yourself
- Exam dumps || Exam dumps
> Hands-on kaam dikhana sabse bharosemand. || Showing hands-on work is most convincing.

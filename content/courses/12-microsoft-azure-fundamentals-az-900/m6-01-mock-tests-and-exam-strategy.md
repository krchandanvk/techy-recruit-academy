---
title: AZ-900 exam strategy aur mock tests
type: text
minutes: 13
free: false
---
===hi===
## S – Story: definitions yaad, scenario mein fail
Ek student ne saare services ke naam yaad kiye par exam mein sawaal aaya: "Company chahti hai ki developers bina servers manage kiye event pe code chalayein, kaunsi service?" Wo VM aur Functions mein uljha. Doosri baar usne har topic ka "kab use karein" table banaya aur 5 mock tests diye: 860 score. AZ-900 naam nahi, situation pehchanna test karta hai.

**Is lesson ke baad aap AZ-900 ka format aur domains, study plan, free resources, question types aur exam ke din ki strategy samjhoge.**

## A – Analogy: driving test ka signal
Signal ka rang yaad hona kaafi nahi; signal dekh ke sahi kaam karna test hota hai. AZ-900 bhi: scenario padho, sahi service chuno.

## M – Chunk 1: Exam basics
- **Microsoft Certified: Azure Fundamentals** ka ek exam: AZ-900.
- Skills measured (Microsoft study guide): **cloud concepts 25-30%**, **Azure architecture and services 35-40%**, **Azure management and governance 30-35%**.
- Passing score: **700** (1-1000 scale).
- Question types: multiple choice, multiple select, drag-and-drop, yes / no statements, scenario.
- Price country ke hisaab se; time aur price Microsoft Learn exam page pe check karo. Fundamentals certification expire nahi hota (current policy check karo).
Yeh course training aur prep hai; certificate Microsoft deta hai.

## M – Chunk 2: Study plan (3 hafte)
| Hafta | Kaam |
|---|---|
| 1 | Cloud concepts + architecture (lesson 1-2), Microsoft Learn modules, portal labs |
| 2 | Identity, governance, cost (lesson 3-5), labs: RBAC, policy, lock, budget |
| 3 | Microsoft Learn **free practice assessment**, 3-4 mocks, weak topics dobara |
Microsoft Virtual Training Days (free) mein kabhi kabhi exam discount voucher milta hai: current offers dekho.

## M – Chunk 3: "Kab kya" table banao
```mindmap
{
 "center": "Scenario → service",
 "branches": [
  {"label": "Compute", "children": ["Poora control → VM", "Web app → App Service", "Event pe code → Functions"]},
  {"label": "Storage", "children": ["Files / images → Blob", "Shared drive → Azure Files"]},
  {"label": "Network", "children": ["Private office link → ExpressRoute"]},
  {"label": "Governance", "children": ["Rok → lock", "Niyam → Policy", "Cost label → tags"]}
 ]
}
```

```callout
{"kind": "tip", "title": "Exam ke din", "body": "Har sawaal dhyaan se: 'NOT', 'least cost', 'without managing servers' jaise shabd. Pehle galat options hatao. Mark for review karke aage badho. Online exam ho to room saaf, ID ready, webcam / internet pehle test."}
```

## M – Chunk 4: AZ-900 ke baad
- Roles: Cloud Support Associate, Azure Support Engineer (L1), IT support with cloud.
- Agla cert: **AZ-104** (Administrator), ya AZ-204 (Developer), SC-900 (security fundamentals), AI-900 / DP-900.
- Resume pe: certification + lab project (capstone) ka GitHub / doc link.

## H – Haath se karo
1. Microsoft Learn ka AZ-900 study guide padho aur skills checklist print karo.
2. "Scenario → service" table 30 rows ki banao.
3. Microsoft Learn free practice assessment do; score aur weak domain note karo.
4. 2 aur mock tests do; har galat jawab ka "kyun" likho.
5. Exam date tay karo aur aakhri 3 din ka revision plan banao.

## J – Summary
- AZ-900: 3 domains (25-30 / 35-40 / 30-35%), passing 700.
- 3-hafte plan: Learn modules + labs + practice assessment + mocks.
- Scenario → service table; keywords dhyaan se.
- Agla: AZ-104 / SC-900 / AI-900; resume pe cert + lab project.

## O – Aage kya
Ab capstone: Azure VM + storage setup, poori documentation ke saath.
===en===
## S – Story: knew the definitions, failed the scenarios
A student memorised every service name, but the exam asked: "A company wants developers to run code on events without managing servers. Which service?" He got stuck between VMs and Functions. The second time he built a "when to use what" table for every topic and took 5 mock tests: a score of 860. AZ-900 tests recognising situations, not names.

**After this lesson you'll understand AZ-900's format and domains, a study plan, free resources, question types and exam-day strategy.**

## A – Analogy: the signal in a driving test
Knowing the signal colours isn't enough; the test is doing the right thing when you see the signal. AZ-900 is the same: read the scenario, pick the right service.

## M – Chunk 1: Exam basics
- One exam for **Microsoft Certified: Azure Fundamentals**: AZ-900.
- Skills measured (Microsoft study guide): **cloud concepts 25-30%**, **Azure architecture and services 35-40%**, **Azure management and governance 30-35%**.
- Passing score: **700** (on a 1-1000 scale).
- Question types: multiple choice, multiple select, drag-and-drop, yes / no statements, scenarios.
- The price depends on the country; check the time and price on the Microsoft Learn exam page. Fundamentals certifications don't expire (check the current policy).
This course is training and prep; the certificate is issued by Microsoft.

## M – Chunk 2: A study plan (3 weeks)
| Week | Work |
|---|---|
| 1 | Cloud concepts + architecture (lessons 1-2), Microsoft Learn modules, portal labs |
| 2 | Identity, governance, cost (lessons 3-5), labs: RBAC, policy, lock, budget |
| 3 | Microsoft Learn's **free practice assessment**, 3-4 mocks, revisit weak topics |
Microsoft Virtual Training Days (free) sometimes come with an exam discount voucher: check current offers.

## M – Chunk 3: Build a "when to use what" table
```mindmap
{
 "center": "Scenario → service",
 "branches": [
  {"label": "Compute", "children": ["Full control → VM", "Web app → App Service", "Code on events → Functions"]},
  {"label": "Storage", "children": ["Files / images → Blob", "Shared drive → Azure Files"]},
  {"label": "Network", "children": ["Private office link → ExpressRoute"]},
  {"label": "Governance", "children": ["Prevent → lock", "Rules → Policy", "Cost labels → tags"]}
 ]
}
```

```callout
{"kind": "tip", "title": "On exam day", "body": "Read every question carefully: words like 'NOT', 'least cost', 'without managing servers'. Eliminate wrong options first. Mark for review and move on. For an online exam: a clear room, ID ready, webcam / internet tested beforehand."}
```

## M – Chunk 4: After AZ-900
- Roles: Cloud Support Associate, Azure Support Engineer (L1), IT support with cloud.
- Next cert: **AZ-104** (Administrator), or AZ-204 (Developer), SC-900 (security fundamentals), AI-900 / DP-900.
- On your resume: the certification + a GitHub / doc link to your lab project (the capstone).

## H – Hands-on
1. Read the AZ-900 study guide on Microsoft Learn and print the skills checklist.
2. Build a 30-row "scenario → service" table.
3. Take the free Microsoft Learn practice assessment; note your score and weakest domain.
4. Take 2 more mock tests; write the "why" for each wrong answer.
5. Set an exam date and plan your last 3 days of revision.

## J – Summary
- AZ-900: 3 domains (25-30 / 35-40 / 30-35%), passing score 700.
- A 3-week plan: Learn modules + labs + the practice assessment + mocks.
- A scenario → service table; read the keywords carefully.
- Next: AZ-104 / SC-900 / AI-900; the cert + a lab project on your resume.

## O – What's next
Now the capstone: an Azure VM + storage setup, fully documented.
===cheat-hi===
**AZ-900 exam**

- Domains: cloud concepts 25-30% · architecture & services 35-40% · management & governance 30-35%
- Passing: 700 / 1000
- Microsoft Learn path + free practice assessment
- Scenario → service table · keywords: NOT, least cost, serverless
- Galat options pehle hatao · mark for review
- Agla: AZ-104 · SC-900 · AI-900
===cheat-en===
**AZ-900 exam**

- Domains: cloud concepts 25-30% · architecture & services 35-40% · management & governance 30-35%
- Passing: 700 / 1000
- Microsoft Learn path + free practice assessment
- Scenario → service table · keywords: NOT, least cost, serverless
- Eliminate wrong options first · mark for review
- Next: AZ-104 · SC-900 · AI-900
===questions===
Q: AZ-900 ka passing score? || AZ-900's passing score?
* 700 (1-1000 scale) || 700 (on a 1-1000 scale)
- 50% || 50%
- 900 || 900
> Microsoft exams 700 scaled score pe pass hote hain. || Microsoft exams pass at a scaled score of 700.

Q: AZ-900 mein sabse zyada weight wala domain? || AZ-900's most heavily weighted domain?
- Cloud concepts || Cloud concepts
* Azure architecture and services (35-40%) || Azure architecture and services (35-40%)
- Pricing only || Pricing only
> Architecture and services 35-40%. || Architecture and services is 35-40%.

Q: AZ-900 ke baad Azure administrator ka next certification? || After AZ-900, the next certification for an Azure administrator?
- AI-900 || AI-900
* AZ-104 || AZ-104
- PL-900 || PL-900
> AZ-104 = Azure Administrator Associate. || AZ-104 = Azure Administrator Associate.

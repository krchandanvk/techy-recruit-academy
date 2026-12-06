---
title: Well-Architected, migration aur exam strategy
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 3 hafte, ek certificate, pehli job
Ankit B.Com fresher tha, IT mein jaana chahta tha. Usne roz 1.5 ghanta AWS padha, har topic ke baad practice sawaal kiye, aur galat jawab ek notebook mein likhe. Exam se pehle 3 full mock test diye. Pass hone ke baad LinkedIn pe certificate daala, S3 website project resume pe likha, aur "Cloud Support Associate" ke interview mein wahi project samjhaya. Certificate ne darwaza khola, project ne job dilayi.

**Is lesson ke baad aap Well-Architected ke 6 pillars, migration ke 7 Rs, aur AWS Cloud Practitioner exam ki taiyaari ka plan bana paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Itni saari services! Exam mein sab yaad kaise rahega?"},
  {"character": "guru", "mood": "explaining", "say": "Ratta nahi. Har service ka ek kaam yaad rakho, aur sawaal mein keyword pakdo."},
  {"character": "chintu", "mood": "surprised", "say": "Keyword?"},
  {"character": "guru", "mood": "happy", "say": "'Audit' dikhe toh CloudTrail, 'DDoS' dikhe toh Shield. Bas aise."}
 ]
}
```

## A – Analogy: ghar ka naksha
Achha architect ghar banate waqt 6 cheezein dekhta hai: rozmarra aasaani se chale, chor na ghuse, bhookamp mein na gire, jagah ka sahi use ho, budget mein bane, aur bijli-paani bache. Well-Architected Framework cloud ke liye wahi checklist hai.

## M – Chunk 1: Well-Architected Framework ke 6 pillars
```mindmap
{
 "center": "Well-Architected",
 "branches": [
  {"label": "Operational Excellence", "children": ["Automation", "Chhote, baar-baar changes", "Galtiyon se seekhna"]},
  {"label": "Security", "children": ["Least privilege", "Encryption", "Traceability"]},
  {"label": "Reliability", "children": ["Failure se recover", "Multi-AZ", "Backups"]},
  {"label": "Performance Efficiency", "children": ["Sahi resource type", "Serverless", "Global reach"]},
  {"label": "Cost Optimization", "children": ["Jitna chahiye utna", "Savings Plans, Spot", "Kharcha naapo"]},
  {"label": "Sustainability", "children": ["Energy kam", "Efficient resources", "Faltu resources band"]}
 ]
}
```

**Well-Architected Tool** (Console mein, free) se apne workload ko in pillars pe review kar sakte ho.

## M – Chunk 2: Cloud adoption aur migration
**AWS CAF (Cloud Adoption Framework)** ke 6 perspectives: Business, People, Governance (business side), Platform, Security, Operations (technical side).

**Migration ke 7 Rs:**
| R | Matlab | Example |
|---|---|---|
| Retire | Band kar do | Purana app jo koi use nahi karta |
| Retain | Abhi wahin rehne do | Jo abhi move nahi ho sakta |
| Rehost | "Lift and shift" jaisa ka taisa | Server EC2 pe |
| Relocate | Platform level pe shift | VMware workloads AWS pe |
| Repurchase | SaaS pe shift | Apna CRM → Salesforce |
| Replatform | Thoda optimize | Apna MySQL → RDS |
| Refactor | Dobara design | Monolith → serverless/microservices |

Migration tools: **AWS Migration Hub, Application Migration Service, Database Migration Service (DMS), Snow family**.

## M – Chunk 3: Exam strategy
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Har lesson ke cheat sheet aur revision cards roz", "kind": "start"},
  {"id": "b", "label": "Galat sawaal notebook: service + keyword"},
  {"id": "c", "label": "AWS Skill Builder ke free practice questions"},
  {"id": "d", "label": "2-3 full mock tests, 80%+ aaye tab book karo"},
  {"id": "e", "label": "Exam: keyword pakdo, galat options pehle hatao", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- Exam (CLF-C02) multiple-choice aur multiple-response sawaalon ka hota hai; online ya test center pe. Sawaalon ki ginti, time, passing score aur fee booking se pehle AWS Certification website pe check karo, kyunki yeh badal sakte hain.
- Domains: Cloud Concepts, Security and Compliance, Cloud Technology and Services, Billing/Pricing/Support. Sabse zyada weight technology aur security pe.

```callout
{
 "kind": "tip",
 "title": "Keyword → service",
 "body": "Audit → CloudTrail · Monitor/alarm → CloudWatch · DDoS → Shield · Web attack → WAF · Keys → KMS · Threats → GuardDuty · Compliance report → Artifact · Cost alert → Budgets · Estimate → Pricing Calculator · Archive → Glacier · CDN → CloudFront · DNS → Route 53."
}
```

## H – Haath se karo
**Worked example.** Sawaal: "Company ko data center band karke turant AWS pe jaana hai, app badle bina." → keyword "app badle bina" = **Rehost**.

**Aapki baari.**
1. Apne liye 3 hafte ka study plan banao: har din ka lesson, revision aur practice.
2. Upar ki keyword list se 15 flashcards banao (ek taraf keyword, doosri taraf service).
3. Apne kisi kaalpanik app ko 6 pillars pe 1-1 line mein review karo.

## J – Summary
- 6 pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability.
- CAF: 6 perspectives; migration ke 7 Rs (Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor).
- Exam: keyword → service, galat options hatao, mock tests 80%+ ke baad book.
- Exam details hamesha AWS website se confirm karo.
## O – Aage kya
Agla lesson: **Capstone**: S3 pe static website + architecture diagram. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 3 weeks, one certificate, a first job
Ankit was a B.Com fresher who wanted to move into IT. He studied AWS for 1.5 hours a day, did practice questions after each topic, and wrote wrong answers in a notebook. Before the exam he took 3 full mock tests. After passing, he posted the certificate on LinkedIn, listed his S3 website project on his resume, and walked through that project in a "Cloud Support Associate" interview. The certificate opened the door; the project got him the job.

**After this lesson you'll know the 6 Well-Architected pillars and the 7 Rs of migration, and be able to plan your AWS Cloud Practitioner exam preparation.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "So many services! How will I remember them all for the exam?"},
  {"character": "guru", "mood": "explaining", "say": "Don't cram. Remember each service's one job, and spot the keyword in the question."},
  {"character": "chintu", "mood": "surprised", "say": "Keyword?"},
  {"character": "guru", "mood": "happy", "say": "See 'audit', think CloudTrail. See 'DDoS', think Shield. Like that."}
 ]
}
```

## A – Analogy: a house plan
A good architect checks 6 things: daily life runs easily, thieves can't get in, it survives an earthquake, space is used well, it's built within budget, and it saves power and water. The Well-Architected Framework is that checklist for the cloud.

## M – Chunk 1: The 6 Well-Architected pillars
```mindmap
{
 "center": "Well-Architected",
 "branches": [
  {"label": "Operational Excellence", "children": ["Automation", "Small, frequent changes", "Learn from failures"]},
  {"label": "Security", "children": ["Least privilege", "Encryption", "Traceability"]},
  {"label": "Reliability", "children": ["Recover from failure", "Multi-AZ", "Backups"]},
  {"label": "Performance Efficiency", "children": ["Right resource types", "Serverless", "Global reach"]},
  {"label": "Cost Optimization", "children": ["Only what you need", "Savings Plans, Spot", "Measure spend"]},
  {"label": "Sustainability", "children": ["Less energy", "Efficient resources", "Turn off waste"]}
 ]
}
```

The **Well-Architected Tool** (free, in the Console) reviews your workload against these pillars.

## M – Chunk 2: Cloud adoption and migration
**AWS CAF (Cloud Adoption Framework)** has 6 perspectives: Business, People, Governance (business side), Platform, Security, Operations (technical side).

**The 7 Rs of migration:**
| R | Meaning | Example |
|---|---|---|
| Retire | Switch it off | An old app nobody uses |
| Retain | Leave it for now | Something that can't move yet |
| Rehost | "Lift and shift" as is | A server onto EC2 |
| Relocate | Move at platform level | VMware workloads onto AWS |
| Repurchase | Move to SaaS | Your own CRM → Salesforce |
| Replatform | Light optimisation | Your MySQL → RDS |
| Refactor | Redesign | Monolith → serverless/microservices |

Migration tools: **AWS Migration Hub, Application Migration Service, Database Migration Service (DMS), the Snow family**.

## M – Chunk 3: Exam strategy
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Each lesson's cheat sheet and revision cards daily", "kind": "start"},
  {"id": "b", "label": "A wrong-answers notebook: service + keyword"},
  {"id": "c", "label": "Free practice questions on AWS Skill Builder"},
  {"id": "d", "label": "2-3 full mock tests; book when you score 80%+"},
  {"id": "e", "label": "In the exam: spot keywords, eliminate wrong options first", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- The exam (CLF-C02) has multiple-choice and multiple-response questions, online or at a test centre. Check the number of questions, time, passing score and fee on the AWS Certification website before booking, as these can change.
- Domains: Cloud Concepts, Security and Compliance, Cloud Technology and Services, Billing/Pricing/Support. Technology and security carry the most weight.

```callout
{
 "kind": "tip",
 "title": "Keyword → service",
 "body": "Audit → CloudTrail · Monitor/alarm → CloudWatch · DDoS → Shield · Web attack → WAF · Keys → KMS · Threats → GuardDuty · Compliance report → Artifact · Cost alert → Budgets · Estimate → Pricing Calculator · Archive → Glacier · CDN → CloudFront · DNS → Route 53."
}
```

## H – Hands-on
**Worked example.** Question: "A company must close its data center and move to AWS quickly without changing its apps." → keyword "without changing" = **Rehost**.

**Your turn.**
1. Make a 3-week study plan: each day's lesson, revision and practice.
2. Make 15 flashcards from the keyword list above (keyword on one side, service on the other).
3. Review an imaginary app against the 6 pillars, one line each.

## J – Summary
- 6 pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability.
- CAF: 6 perspectives; the 7 Rs of migration (Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor).
- Exam: keyword → service, eliminate wrong options, book after 80%+ on mocks.
- Always confirm exam details on the AWS website.
## O – What's next
Next lesson: **Capstone**: a static website on S3 + an architecture diagram. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Well-Architected + exam**

- 6 pillars: OpEx · Security · Reliability · Performance · Cost · Sustainability
- 7 Rs: Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor
- Lift and shift = Rehost · MySQL → RDS = Replatform
- Keyword → service
- Mock 80%+ → exam book
===cheat-en===
**Well-Architected + exam**

- 6 pillars: OpEx · Security · Reliability · Performance · Cost · Sustainability
- 7 Rs: Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor
- Lift and shift = Rehost · MySQL → RDS = Replatform
- Keyword → service
- Book the exam after 80%+ on mocks
===questions===
Q: "Failure se jaldi recover karna aur Multi-AZ" kis pillar mein aata hai? || "Recovering quickly from failure and using Multi-AZ" belongs to which pillar?
- Cost Optimization || Cost Optimization
* Reliability || Reliability
- Sustainability || Sustainability
> Reliability failure ke baad bhi system chalane ke baare mein hai. || Reliability is about keeping systems running through failures.

Q: Apna MySQL server EC2 se Amazon RDS pe le jaana, thode badlav ke saath. Kaunsa R? || Moving your own MySQL server to Amazon RDS with small changes. Which R?
- Rehost || Rehost
* Replatform || Replatform
- Retire || Retire
> Thoda optimize karke managed service pe jaana Replatform hai. || Moving to a managed service with light optimisation is Replatform.

Q: Apna CRM band karke Salesforce (SaaS) use karna kaunsa R hai? || Dropping your own CRM to use Salesforce (SaaS) is which R?
* Repurchase || Repurchase
- Refactor || Refactor
- Retain || Retain
> SaaS product pe shift karna Repurchase kehlata hai. || Switching to a SaaS product is called Repurchase.

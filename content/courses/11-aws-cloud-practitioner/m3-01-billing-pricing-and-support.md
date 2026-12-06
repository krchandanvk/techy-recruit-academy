---
title: Billing, pricing tools aur support plans
type: text
minutes: 14
free: false
---
===hi===
## S – Story: bhool gaya server
Ek student ne practice ke liye ek bada EC2 instance aur ek NAT Gateway banaya, phir exam ki tension mein bhool gaya. Mahine baad card pe hazaron ka charge. Agar usne **AWS Budgets** ka alert lagaya hota, toh pehle hafte hi email aa jaata. Company mein yahi kaam **FinOps** kehlata hai: cloud ka kharcha dekhna, samajhna aur kam karna.

**Is lesson ke baad aap AWS pricing ke 3 basic niyam, billing tools (Pricing Calculator, Budgets, Cost Explorer, Organizations) aur 5 support plans ka farq samjhoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "AWS ka bill pehle se kaise pata chale?"},
  {"character": "guru", "mood": "explaining", "say": "Banane se pehle Pricing Calculator, chalte waqt Budgets alert, baad mein Cost Explorer."},
  {"character": "priya", "mood": "surprised", "say": "Teen alag tools?"},
  {"character": "guru", "mood": "happy", "say": "Pehle andaza, phir chaukidar, phir hisaab-kitaab."}
 ]
}
```

## A – Analogy: ghar ka bijli bill
Naya AC lene se pehle dukaan pe andaza poochte ho ki mahine mein kitni units (Pricing Calculator). Meter pe alert lagao ki 200 units cross ho toh SMS aaye (Budgets). Mahine ke end mein bill ka breakdown dekhte ho ki AC ne kitna khaya, geyser ne kitna (Cost Explorer).

## M – Chunk 1: Pricing ke niyam
- **Pay-as-you-go:** jitna use, utna bill.
- **Commit karo, kam do:** Savings Plans/Reserved (pichhla lesson).
- **Zyada use, kam rate:** S3 jaise services mein volume badhne pe per-GB rate ghatta hai.

Bill banane wali 3 cheezein: **compute** (kitni der chala), **storage** (kitna rakha), **data transfer out** (AWS se bahar internet pe kitna data gaya). Data AWS ke andar aana (inbound) aam taur pe free hai.

## M – Chunk 2: Billing tools
| Tool | Kab use | Kaam |
|---|---|---|
| AWS Pricing Calculator | Banane se pehle | Architecture ka monthly andaza |
| AWS Budgets | Chalte waqt | Limit pe/forecast pe alert (email/SNS) |
| Cost Explorer | Baad mein | Pichhla kharcha, trends, service-wise breakdown |
| Cost and Usage Report | Detailed analysis | Har line item, bade analysis ke liye |
| Cost allocation tags | Hamesha | Project/team ke hisaab se kharcha baantna |
| AWS Organizations | Kai accounts | Consolidated billing, volume discount jodna, SCP se control |

```callout
{
 "kind": "tip",
 "title": "Organizations ka fayda",
 "body": "Consolidated billing mein saare accounts ka usage jud jaata hai, toh volume discount jaldi milta hai, aur sab ka ek hi bill. Service Control Policies (SCPs) se poore account pe limit laga sakte ho (jaise 'yeh Region use nahi kar sakte')."
}
```

## M – Chunk 3: Support plans
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Basic: free, docs, forums, billing support, kuch Trusted Advisor checks", "kind": "start"},
  {"id": "b", "label": "Developer: business hours email, testing/dev ke liye"},
  {"id": "c", "label": "Business: 24x7 phone/chat, production ke liye, poore Trusted Advisor checks"},
  {"id": "d", "label": "Enterprise On-Ramp: business-critical, TAM pool"},
  {"id": "e", "label": "Enterprise: mission-critical, dedicated TAM, sabse tez response", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **TAM (Technical Account Manager):** Enterprise plans mein; aapke architecture pe guide karta hai.
- **AWS Marketplace:** third-party software (firewall, monitoring tools) AWS bill ke through khareedna.
- **AWS Partner Network (APN), Professional Services, re:Post, Knowledge Center, docs:** madad ke aur raaste.

## H – Hands-on
**Worked example.** Startup ka plan:
- Launch se pehle: Pricing Calculator se 2 EC2 + RDS + S3 ka andaza
- Budget: monthly limit, 80% actual aur 100% forecast pe alert
- Tags: Project=website, Env=prod/dev
- Production live → Business support (24x7)

**Aapki baari.**
1. Pricing Calculator (calculator.aws) kholo aur ek chhoti website (1 EC2 + 20 GB S3) ka andaza nikalo, Mumbai Region mein.
2. Apne account mein (mini project ke baad) Cost Explorer kholo aur dekho kya dikhta hai.
3. 3 companies socho (student, startup production app, bada bank) aur har ek ke liye support plan chuno.

## J – Summary
- Pay-as-you-go, commit karke kam, zyada use pe kam rate; data out ka charge.
- Pehle Pricing Calculator, chalte waqt Budgets, baad mein Cost Explorer; tags se baantna.
- Organizations = consolidated billing + volume discount + SCP.
- Support: Basic (free) → Developer → Business (24x7) → Enterprise On-Ramp → Enterprise (dedicated TAM).
## O – Aage kya
Agla module: **Security aur shared responsibility model**: AWS ki zimmedari kya, aapki kya. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the forgotten server
A student created a large EC2 instance and a NAT Gateway for practice, then forgot about them during exam stress. A month later: thousands charged to the card. Had he set an **AWS Budgets** alert, an email would have arrived in the first week. In companies this work is called **FinOps**: tracking, understanding and reducing cloud spend.

**After this lesson you'll understand AWS's 3 basic pricing rules, the billing tools (Pricing Calculator, Budgets, Cost Explorer, Organizations), and the difference between the 5 support plans.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "How do I know the AWS bill in advance?"},
  {"character": "guru", "mood": "explaining", "say": "Pricing Calculator before building, Budgets alerts while running, Cost Explorer afterwards."},
  {"character": "priya", "mood": "surprised", "say": "Three separate tools?"},
  {"character": "guru", "mood": "happy", "say": "Estimate first, then a watchman, then the accounts."}
 ]
}
```

## A – Analogy: the electricity bill
Before buying an AC, you ask the shop how many units it uses a month (Pricing Calculator). You set a meter alert to SMS you past 200 units (Budgets). At month end you see the breakdown: how much the AC used, how much the geyser (Cost Explorer).

## M – Chunk 1: Pricing rules
- **Pay-as-you-go:** pay for what you use.
- **Commit and pay less:** Savings Plans/Reserved (previous lesson).
- **Use more, pay less per unit:** services like S3 lower the per-GB rate as volume grows.

Three things drive the bill: **compute** (how long it ran), **storage** (how much you kept) and **data transfer out** (data leaving AWS to the internet). Data coming into AWS (inbound) is generally free.

## M – Chunk 2: Billing tools
| Tool | When | Job |
|---|---|---|
| AWS Pricing Calculator | Before building | Monthly estimate for an architecture |
| AWS Budgets | While running | Alerts on actual or forecast spend (email/SNS) |
| Cost Explorer | Afterwards | Past spend, trends, breakdown by service |
| Cost and Usage Report | Detailed analysis | Every line item, for deep analysis |
| Cost allocation tags | Always | Split spend by project or team |
| AWS Organizations | Many accounts | Consolidated billing, combined volume discounts, SCP controls |

```callout
{
 "kind": "tip",
 "title": "Why Organizations helps",
 "body": "Consolidated billing combines usage across accounts, so volume discounts arrive sooner, with one bill for all. Service Control Policies (SCPs) set account-wide limits (e.g. 'this Region can't be used')."
}
```

## M – Chunk 3: Support plans
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Basic: free, docs, forums, billing support, some Trusted Advisor checks", "kind": "start"},
  {"id": "b", "label": "Developer: business-hours email, for testing/dev"},
  {"id": "c", "label": "Business: 24x7 phone/chat, for production, full Trusted Advisor checks"},
  {"id": "d", "label": "Enterprise On-Ramp: business-critical, pool of TAMs"},
  {"id": "e", "label": "Enterprise: mission-critical, designated TAM, fastest response", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **TAM (Technical Account Manager):** in Enterprise plans; guides you on your architecture.
- **AWS Marketplace:** buy third-party software (firewalls, monitoring tools) through your AWS bill.
- **AWS Partner Network (APN), Professional Services, re:Post, Knowledge Center, docs:** other ways to get help.

## H – Hands-on
**Worked example.** A startup's plan:
- Before launch: Pricing Calculator estimate for 2 EC2 + RDS + S3
- Budget: a monthly limit with alerts at 80% actual and 100% forecast
- Tags: Project=website, Env=prod/dev
- Production goes live → Business support (24x7)

**Your turn.**
1. Open the Pricing Calculator (calculator.aws) and estimate a small website (1 EC2 + 20 GB S3) in the Mumbai Region.
2. In your account (after the mini project), open Cost Explorer and see what it shows.
3. Pick a support plan for 3 companies (a student, a startup's production app, a large bank).

## J – Summary
- Pay-as-you-go, commit to save, lower rates with volume; data out is charged.
- Pricing Calculator before, Budgets during, Cost Explorer after; split costs with tags.
- Organizations = consolidated billing + volume discounts + SCPs.
- Support: Basic (free) → Developer → Business (24x7) → Enterprise On-Ramp → Enterprise (designated TAM).
## O – What's next
Next module: **Security and the shared responsibility model**: what AWS is responsible for, and what you are. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Billing + support**

- Bill: compute · storage · data transfer OUT
- Pricing Calculator (pehle) · Budgets (alert) · Cost Explorer (baad)
- Tags = project-wise kharcha
- Organizations = consolidated billing + SCP
- Basic → Developer → Business (24x7) → Ent. On-Ramp → Enterprise (TAM)
===cheat-en===
**Billing + support**

- Bill: compute · storage · data transfer OUT
- Pricing Calculator (before) · Budgets (alerts) · Cost Explorer (after)
- Tags = spend by project
- Organizations = consolidated billing + SCPs
- Basic → Developer → Business (24x7) → Ent. On-Ramp → Enterprise (TAM)
===questions===
Q: Kharcha limit cross hone se pehle email alert ke liye kaunsa tool? || Which tool sends an email alert before spend crosses a limit?
- Cost Explorer || Cost Explorer
* AWS Budgets || AWS Budgets
- Pricing Calculator || Pricing Calculator
> Budgets actual ya forecast kharche pe alert bhejta hai. || Budgets alerts on actual or forecast spend.

Q: Production app ke liye 24x7 phone support chahiye, minimum plan? || A production app needs 24x7 phone support. Minimum plan?
- Basic || Basic
- Developer || Developer
* Business || Business
> Business plan se 24x7 phone/chat support milta hai. || The Business plan adds 24x7 phone/chat support.

Q: Kai AWS accounts ka ek bill aur volume discount jodna kaise hota hai? || How do you get one bill and combined volume discounts across many accounts?
* AWS Organizations (consolidated billing) || AWS Organizations (consolidated billing)
- AWS Artifact || AWS Artifact
- Amazon Inspector || Amazon Inspector
> Organizations saare accounts ka usage jodta hai. || Organizations combines usage across accounts.

---
title: Risk management: pehle socho, baad mein mat bhugto
type: text
minutes: 13
free: false
---
===hi===
## S – Story: ek vendor, poora launch ruka
Ek bank ka mobile app launch 1 April ko hona tha. Payment SDK ek hi vendor se aata tha. Launch se 10 din pehle vendor ne bola: "naya version 3 hafte late." Koi backup nahi tha, launch 1 mahina khiska aur marketing ka ₹40 lakh ka kharcha bekaar. Agle project mein PM ne pehle hafte hi risk register banaya: "single vendor dependency": backup vendor ka POC aur contract mein penalty clause. Wahi risk aaya, par launch time pe hua.

**Is lesson ke baad aap risk vs issue, risk identify karna, probability-impact matrix, response strategies, risk register aur opportunities samjhoge.**

## A – Analogy: train journey ka plan
Train late ho sakti hai (risk): aap pehle wali train lete ho, ya buffer rakhte ho. Train late ho gayi (issue): ab aap jugaad karte ho. Achha planner risk pe kaam karta hai taaki issue kam bane.

## M – Chunk 1: Risk vs issue
| Risk | Issue |
|---|---|
| Ho sakta hai (future, uncertain) | Ho chuka hai (abhi) |
| "Vendor late ho sakta hai" | "Vendor late ho gaya" |
| Risk register | Issue log |
| Plan: avoid, mitigate... | Action: abhi solve |
Risk positive bhi ho sakta hai (**opportunity**): jaise naya tool jo kaam jaldi kar de.

## M – Chunk 2: Risk process
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Identify: brainstorming, checklists, past projects", "kind": "start"},
  {"id": "b", "label": "Analyse: probability × impact (1-5)"},
  {"id": "c", "label": "Plan response + owner"},
  {"id": "d", "label": "Implement response"},
  {"id": "e", "label": "Monitor: har hafte review, naye risks", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Risk statement format: "**Kyunki** [cause], **ho sakta hai** [event], **jisse** [effect]."

## M – Chunk 3: Response strategies
| Threat (bura) | Opportunity (achha) |
|---|---|
| **Avoid:** plan badal ke risk hatao | **Exploit:** pakka karo ki ho |
| **Mitigate:** probability / impact kam | **Enhance:** chance badhao |
| **Transfer:** insurance, contract, vendor | **Share:** partner ke saath |
| **Accept:** active (contingency) / passive | **Accept** |
| **Escalate:** PM ke bahar ka risk | **Escalate** |

## M – Chunk 4: Risk register
| ID | Risk statement | P (1-5) | I (1-5) | Score | Response | Owner | Status |
|---|---|---|---|---|---|---|---|
| R1 | Kyunki sirf ek SDK vendor, ho sakta hai delay, jisse launch late | 3 | 5 | 15 | Mitigate: backup vendor POC | Tech lead | Open |
| R2 | Kyunki UAT users busy, ho sakta hai feedback late | 4 | 3 | 12 | Mitigate: dates pehle block | PM | Open |
Score 12+ = high: har hafte review.

```callout
{"kind": "tip", "title": "Risk review ko routine banao", "body": "Weekly status meeting mein 10 minute sirf top 5 risks: kya badla, response chal raha hai, naya risk? Register jo kabhi update nahi hota, wo bekaar hai."}
```

## H – Haath se karo
1. Apne project ke 10 risks likho (cause-event-effect format mein).
2. Har risk ko P aur I (1-5) do aur score nikalo.
3. Top 5 ke liye response strategy aur owner tay karo.
4. 2 opportunities bhi likho aur unki strategy.
5. Risk register Sheet mein banao (upar wale columns) aur 5×5 heat map banao.

## J – Summary
- Risk = future uncertain; issue = abhi ki samasya; opportunity = positive risk.
- Identify → analyse (P×I) → plan → implement → monitor.
- Threats: avoid, mitigate, transfer, accept, escalate.
- Risk register + har hafte review.

## O – Aage kya
Ab Agile aur Scrum: badalte requirements ke saath kaise kaam karein.
===en===
## S – Story: one vendor, a whole launch stalled
A bank's mobile app was due to launch on 1 April. The payment SDK came from a single vendor. Ten days before launch the vendor said: "the new version is 3 weeks late." There was no backup; the launch slipped a month and ₹40 lakh of marketing spend was wasted. On the next project the PM built a risk register in week one: "single-vendor dependency": a proof of concept with a backup vendor and a penalty clause in the contract. The same risk hit, but the launch was on time.

**After this lesson you'll understand risk vs issue, identifying risks, the probability-impact matrix, response strategies, the risk register and opportunities.**

## A – Analogy: planning a train journey
The train may be late (a risk): you take an earlier train, or keep a buffer. The train is late (an issue): now you improvise. A good planner works on risks so fewer become issues.

## M – Chunk 1: Risk vs issue
| Risk | Issue |
|---|---|
| Might happen (future, uncertain) | Has happened (now) |
| "The vendor may be late" | "The vendor is late" |
| Risk register | Issue log |
| Plan: avoid, mitigate... | Action: solve it now |
A risk can be positive too (an **opportunity**): like a new tool that speeds the work up.

## M – Chunk 2: The risk process
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Identify: brainstorming, checklists, past projects", "kind": "start"},
  {"id": "b", "label": "Analyse: probability × impact (1-5)"},
  {"id": "c", "label": "Plan a response + owner"},
  {"id": "d", "label": "Implement the response"},
  {"id": "e", "label": "Monitor: review weekly, add new risks", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Risk statement format: "**Because** [cause], [event] **may happen**, **leading to** [effect]."

## M – Chunk 3: Response strategies
| Threat (bad) | Opportunity (good) |
|---|---|
| **Avoid:** change the plan to remove the risk | **Exploit:** make sure it happens |
| **Mitigate:** lower probability / impact | **Enhance:** raise the chance |
| **Transfer:** insurance, contracts, vendors | **Share:** with a partner |
| **Accept:** active (contingency) / passive | **Accept** |
| **Escalate:** a risk outside the PM's authority | **Escalate** |

## M – Chunk 4: The risk register
| ID | Risk statement | P (1-5) | I (1-5) | Score | Response | Owner | Status |
|---|---|---|---|---|---|---|---|
| R1 | Because there's only one SDK vendor, a delay may happen, leading to a late launch | 3 | 5 | 15 | Mitigate: backup-vendor POC | Tech lead | Open |
| R2 | Because UAT users are busy, feedback may be late | 4 | 3 | 12 | Mitigate: block dates early | PM | Open |
A score of 12+ = high: review weekly.

```callout
{"kind": "tip", "title": "Make risk review a routine", "body": "Spend 10 minutes of the weekly status meeting on just the top 5 risks: what changed, is the response working, any new risk? A register that never gets updated is useless."}
```

## H – Hands-on
1. Write 10 risks for your project (in cause-event-effect format).
2. Give each risk a P and I (1-5) and calculate the score.
3. Decide a response strategy and owner for the top 5.
4. Write 2 opportunities as well, with their strategies.
5. Build the risk register in a Sheet (the columns above) and a 5×5 heat map.

## J – Summary
- Risk = future and uncertain; issue = a problem now; opportunity = a positive risk.
- Identify → analyse (P×I) → plan → implement → monitor.
- Threats: avoid, mitigate, transfer, accept, escalate.
- A risk register + a weekly review.

## O – What's next
Now Agile and Scrum: how to work with changing requirements.
===cheat-hi===
**Risk management**

- Risk = future · issue = abhi · opportunity = positive risk
- "Kyunki [cause], ho sakta hai [event], jisse [effect]"
- Score = probability × impact (1-5 each)
- Threat: avoid · mitigate · transfer · accept · escalate
- Opportunity: exploit · enhance · share · accept
- Register: owner, status, har hafte review
===cheat-en===
**Risk management**

- Risk = future · issue = now · opportunity = positive risk
- "Because [cause], [event] may happen, leading to [effect]"
- Score = probability × impact (1-5 each)
- Threats: avoid · mitigate · transfer · accept · escalate
- Opportunities: exploit · enhance · share · accept
- Register: owner, status, weekly review
===questions===
Q: "Vendor ne delivery 3 hafte late kar di." Yeh kya hai? || "The vendor has delayed delivery by 3 weeks." What is this?
- Risk || A risk
* Issue || An issue
- Opportunity || An opportunity
> Jo ho chuka hai wo issue hai; risk future ki sambhavna. || What has happened is an issue; a risk is a future possibility.

Q: Insurance lena kaunsi risk strategy hai? || Buying insurance is which risk strategy?
* Transfer || Transfer
- Avoid || Avoid
- Exploit || Exploit
> Financial impact kisi aur (insurer) pe chala jaata hai. || The financial impact moves to someone else (the insurer).

Q: Probability 4, impact 5. Risk score? || Probability 4, impact 5. Risk score?
- 9 || 9
* 20 || 20
- 1 || 1
> Score = P × I = 20 (high). || Score = P × I = 20 (high).

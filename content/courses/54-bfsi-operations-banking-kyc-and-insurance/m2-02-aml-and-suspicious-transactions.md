---
title: AML: money laundering pakadna, screening aur STR
type: text
minutes: 12
free: false
---
===hi===
## S – Story: chai wale ke account mein ₹40 lakh
Ek chhote chai stall ke account mein 3 mahine se roz ₹9,000-₹9,500 cash jama ho raha tha, aur har hafte poora paisa alag-alag shehron ke accounts mein transfer. AML analyst Arjun ko yeh pattern ajeeb laga: income ke hisaab se rakam bahut zyada, aur cash jaanboojh kar ₹10,000 se thoda kam. Usne alert escalate kiya. Bank ne FIU-IND ko STR file kiya.

**Is lesson ke baad aap jaanoge money laundering ke 3 stages, red flags, sanctions/PEP screening, aur STR aur CTR kya hain.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Kaala paisa bank mein kaise safed hota hai?"},
  {"character": "guru", "mood": "explaining", "say": "Teen step: andar daalo, ghumao, phir saaf dikhakar bahar nikalo."},
  {"character": "priya", "mood": "surprised", "say": "Aur hum use pakadte hain?"},
  {"character": "guru", "mood": "happy", "say": "Haan, pattern dekh ke. Par customer ko kabhi mat batana ki report gayi hai."}
 ]
}
```

## A – Analogy: ganda paani filter karna
Ganda paani (illegal paisa) ko baar-baar alag pipes mein ghuma ke saaf dikhaya jaata hai. AML team woh sensor hai jo pipe mein ajeeb flow pakadta hai.

## M – Chunk 1: Money laundering ke 3 stages
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Placement: cash system mein daalna", "kind": "start"},
  {"id": "b", "label": "Layering: kai transfers se trail chhupana"},
  {"id": "c", "label": "Integration: saaf paisa jaisa use", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

Law: **PMLA 2002** (Prevention of Money Laundering Act). Reporting agency: **FIU-IND** (Financial Intelligence Unit, India). Records kam se kam **5 saal** rakhne hote hain.

## M – Chunk 2: Red flags
```mindmap
{
 "center": "AML red flags",
 "branches": [
  {"label": "Cash", "children": ["Limit se thoda kam baar-baar (structuring)", "Income se zyada cash"]},
  {"label": "Transfers", "children": ["Paisa aate hi turant bahar", "Bahut saare alag accounts"]},
  {"label": "Customer", "children": ["KYC dene mein aanakaani", "Occupation aur rakam match nahi"]},
  {"label": "Account", "children": ["Dormant account achanak active", "Third party deposits"]}
 ]
}
```

## M – Chunk 3: Screening aur reports
| Cheez | Kya hai |
|---|---|
| Sanctions screening | Naam ko UN / government sanction lists se match karna |
| PEP | Politically Exposed Person: enhanced due diligence (EDD) |
| Adverse media | Customer ke baare mein negative news |
| CTR | Cash Transaction Report: ₹10 lakh se zyada cash (ya ek mahine mein milkar), agle mahine ki 15 tareekh tak |
| STR | Suspicious Transaction Report: shak pakka hone ke 7 din ke andar FIU-IND ko |

```callout
{
 "kind": "warning",
 "title": "Tipping-off mana hai",
 "body": "Customer ko kabhi mat batao ki uske khilaaf STR gaya ya jaanch chal rahi hai. Yeh kanoon ka ulanghan hai. Doubt ho to sirf apne team lead / compliance ko escalate karo."
}
```

**False positive:** screening mein naam milta-julta aaya par DOB, nationality alag. Analyst reason likh kar alert close karta hai. Har close ka reason clear hona chahiye.

## H – Haath se karo
**Worked example.** Alert: "Ramesh Gupta" ka naam sanctions list ke "Ramesh Gupta" se match. List wale ki DOB 1961, nationality alag; customer ki DOB 1995. Faisla: false positive, DOB aur nationality mismatch likh ke close.

**Aapki baari.**
1. Ek student account mein har mahine ₹3 lakh cash. 2 red flags likho.
2. Ek salaried customer ke account mein salary aate hi 10 alag accounts mein ₹4,900-₹4,900 transfer. Kaunsa stage lagta hai?
3. Customer ne poocha, "Mera account check kyun ho raha hai?" Aap kya jawab doge (tipping-off ke bina)?

## J – Summary
- 3 stages: placement, layering, integration; PMLA 2002, FIU-IND.
- Red flags: structuring, income se zyada, turant transfer, dormant active.
- Sanctions, PEP (EDD), adverse media screening; false positive reason ke saath close.
- CTR: ₹10 lakh+ cash, 15 tareekh tak; STR: 7 din mein; tipping-off nahi.
## O – Aage kya
Agla lesson: **Mini project**: 5 practice KYC files review karo aur decision log banao.
===en===
## S – Story: ₹40 lakh in a tea seller's account
For three months a small tea stall's account received ₹9,000-₹9,500 in cash every day, and every week the whole amount moved to accounts in different cities. AML analyst Arjun found the pattern odd: far too much for the income, and cash kept just under ₹10,000 on purpose. He escalated the alert. The bank filed an STR with FIU-IND.

**After this lesson you'll know the 3 stages of money laundering, red flags, sanctions and PEP screening, and what STRs and CTRs are.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "How does black money turn white in a bank?"},
  {"character": "guru", "mood": "explaining", "say": "Three steps: put it in, move it around, then take it out looking clean."},
  {"character": "priya", "mood": "surprised", "say": "And we catch it?"},
  {"character": "guru", "mood": "happy", "say": "Yes, from patterns. But never tell the customer a report was filed."}
 ]
}
```

## A – Analogy: filtering dirty water
Dirty water (illegal money) is run through pipe after pipe until it looks clean. The AML team is the sensor that spots strange flow in the pipes.

## M – Chunk 1: The 3 stages of money laundering
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Placement: cash enters the system", "kind": "start"},
  {"id": "b", "label": "Layering: many transfers hide the trail"},
  {"id": "c", "label": "Integration: used like clean money", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

Law: **PMLA 2002** (Prevention of Money Laundering Act). Reporting agency: **FIU-IND** (Financial Intelligence Unit, India). Records must be kept for at least **5 years**.

## M – Chunk 2: Red flags
```mindmap
{
 "center": "AML red flags",
 "branches": [
  {"label": "Cash", "children": ["Repeatedly just under a limit (structuring)", "Cash above income"]},
  {"label": "Transfers", "children": ["Money out as soon as it arrives", "Many different accounts"]},
  {"label": "Customer", "children": ["Reluctant to give KYC", "Occupation and amounts don't match"]},
  {"label": "Account", "children": ["Dormant account suddenly active", "Third-party deposits"]}
 ]
}
```

## M – Chunk 3: Screening and reports
| Item | What it is |
|---|---|
| Sanctions screening | Matching names against UN / government sanctions lists |
| PEP | Politically Exposed Person: enhanced due diligence (EDD) |
| Adverse media | Negative news about the customer |
| CTR | Cash Transaction Report: cash over ₹10 lakh (or integrated within a month), by the 15th of the next month |
| STR | Suspicious Transaction Report: to FIU-IND within 7 days of concluding suspicion |

```callout
{
 "kind": "warning",
 "title": "No tipping off",
 "body": "Never tell a customer that an STR was filed or an investigation is on. It breaks the law. If in doubt, escalate only to your team lead or compliance."
}
```

**False positive:** a screening hit on a similar name, but the DOB and nationality differ. The analyst closes the alert with a reason. Every closure needs a clear reason.

## H – Hands-on
**Worked example.** Alert: customer "Ramesh Gupta" matches "Ramesh Gupta" on a sanctions list. The listed person's DOB is 1961 with a different nationality; the customer's DOB is 1995. Decision: false positive, close with the DOB and nationality mismatch noted.

**Your turn.**
1. A student account gets ₹3 lakh cash every month. Write 2 red flags.
2. A salaried customer's salary is split into ten ₹4,900 transfers to different accounts as soon as it lands. Which stage does this look like?
3. A customer asks, "Why is my account being checked?" What do you say (without tipping off)?

## J – Summary
- 3 stages: placement, layering, integration; PMLA 2002, FIU-IND.
- Red flags: structuring, above-income activity, instant outflows, dormant turned active.
- Sanctions, PEP (EDD) and adverse media screening; close false positives with a reason.
- CTR: cash over ₹10 lakh, by the 15th; STR: within 7 days; no tipping off.
## O – What's next
Next lesson: **Mini project**: review 5 practice KYC files and build a decision log.
===cheat-hi===
**AML**

- Placement → Layering → Integration
- PMLA 2002 · FIU-IND · records 5 saal
- Red flags: structuring, income se zyada, turant bahar
- CTR ₹10L+ cash (15 tareekh) · STR 7 din
- Tipping-off kabhi nahi
===cheat-en===
**AML**

- Placement → Layering → Integration
- PMLA 2002 · FIU-IND · records 5 years
- Red flags: structuring, above income, instant outflow
- CTR cash over ₹10L (by the 15th) · STR in 7 days
- Never tip off
===questions===
Q: Baar-baar limit se thoda kam cash jama karna kya kehlata hai? || Depositing cash repeatedly just under a limit is called?
* Structuring || Structuring
- Integration || Integration
- Re-KYC || Re-KYC
> Reporting se bachne ke liye rakam todna structuring hai. || Splitting amounts to avoid reporting is structuring.

Q: STR kisko file hota hai? || Who receives an STR?
- Customer ko || The customer
* FIU-IND ko || FIU-IND
- Police station || The police station
> Financial Intelligence Unit India STR leta hai. || The Financial Intelligence Unit India receives STRs.

Q: Kai accounts se paisa ghuma kar trail chhupana kaunsa stage hai? || Moving money through many accounts to hide the trail is which stage?
- Placement || Placement
* Layering || Layering
- Integration || Integration
> Layering mein trail chhupaya jaata hai. || Layering hides the trail.

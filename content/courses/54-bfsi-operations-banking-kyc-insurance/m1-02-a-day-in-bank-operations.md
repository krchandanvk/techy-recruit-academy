---
title: Bank operations ka ek din: maker-checker, TAT aur SLA
type: text
minutes: 11
free: true
---
===hi===
## S – Story: ek galat account number
Amit ne ek customer ka ₹5 lakh ka transfer process kiya, account number ka ek digit galat. Paisa kisi aur ke account mein chala gaya. Wapas laane mein do hafte lage aur customer ne complaint kar di. Agle din manager ne naya rule laagu kiya: **har transaction pe doosra banda check karega**. Isse kehte hain maker-checker.

**Is lesson ke baad aap jaanoge front office aur back office ka fark, maker-checker, TAT, SLA, aur ops ke common roles.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Back office mein customer se milte hi nahi, phir kaam kya hai?"},
  {"character": "guru", "mood": "explaining", "say": "Branch form leti hai. Back office usse verify, process aur system mein update karta hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh asli kaam peeche hota hai!"},
  {"character": "guru", "mood": "happy", "say": "Haan, aur tez plus sahi karna hai. Yahi TAT aur accuracy hai."}
 ]
}
```

## A – Analogy: restaurant ka kitchen
Waiter (front office) order leta hai. Kitchen (back office) khana banata hai, aur head chef (checker) plate bahar jaane se pehle dekhta hai. Khana time pe aur sahi ho, dono zaroori.

## M – Chunk 1: Front office vs back office
| | Front office | Back office / CPC |
|---|---|---|
| Kahan | Branch, call centre, app | Central Processing Centre (CPC), ops hub |
| Kaam | Customer se baat, form, documents lena | Verify, data entry, approval, records |
| Skill | Communication, sales | Accuracy, rules ki samajh, Excel |
| Example roles | RM, teller, CSE | KYC Analyst, Loan Ops, Payments Ops |

## M – Chunk 2: Maker-checker aur audit trail
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Request aaya (form / email / system)", "kind": "start"},
  {"id": "b", "label": "Maker: data entry aur documents check"},
  {"id": "c", "label": "Checker: dobara verify", "kind": "decision"},
  {"id": "d", "label": "Approve: system mein final"},
  {"id": "e", "label": "Reject: reason ke saath wapas maker ko"},
  {"id": "f", "label": "Audit trail: kisne kya kab kiya", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Sahi"},
  {"from": "c", "to": "e", "label": "Galti"},
  {"from": "d", "to": "f"}
 ]
}
```

Maker aur checker **kabhi ek hi banda nahi** ho sakte. System mein har step ka log rehta hai (audit trail), jo audit aur fraud jaanch mein kaam aata hai.

## M – Chunk 3: TAT, SLA aur ops ke numbers
```mindmap
{
 "center": "Ops metrics",
 "branches": [
  {"label": "TAT", "children": ["Request se completion tak ka time", "Jaise account opening 2 din"]},
  {"label": "SLA", "children": ["Promise kiya hua TAT", "Breach = late, escalation"]},
  {"label": "Accuracy", "children": ["Galtiyan per 100 files", "Quality audit score"]},
  {"label": "Productivity", "children": ["Files per din", "Backlog / pending"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Interview line",
 "body": "Ops interview mein bolo: 'Main pehle accuracy, phir speed. Har file checklist se, aur doubt ho to escalate.' Yahi recruiter sunna chahte hain."
}
```

## H – Haath se karo
**Worked example.** SLA: account opening 2 working days. Request Monday 4 PM aaya, Wednesday 11 AM complete. TAT = 2 din se kam: SLA met.

**Aapki baari.**
1. Ek savings account opening ke liye maker kya-kya check karega, 5 points likho.
2. Checker ke liye 3 alag points likho jo maker se chhoot sakte hain.
3. SLA 1 working day: request Friday 5 PM, complete Monday 6 PM (Saturday chhutti). SLA met ya breach?

## J – Summary
- Front office customer se, back office / CPC processing aur records.
- Maker-checker: do alag log; audit trail har step ka.
- TAT = asli time, SLA = promise; accuracy pehle.
- Roles: KYC Analyst, Loan Ops, Payments Ops, Claims Ops.
## O – Aage kya
Agla module: **KYC**: kaun se documents chalte hain aur kaise verify karte hain.
===en===
## S – Story: one wrong account number
Amit processed a customer's ₹5 lakh transfer with one digit of the account number wrong. The money went to someone else's account. Getting it back took two weeks and the customer complained. Next day the manager set a new rule: **a second person checks every transaction**. This is called maker-checker.

**After this lesson you'll know front office vs back office, maker-checker, TAT, SLA and common ops roles.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Back office never meets customers, so what's the work?"},
  {"character": "guru", "mood": "explaining", "say": "The branch takes the form. Back office verifies, processes and updates it in the system."},
  {"character": "priya", "mood": "surprised", "say": "So the real work happens behind the scenes!"},
  {"character": "guru", "mood": "happy", "say": "Yes, and it must be fast and right. That's TAT and accuracy."}
 ]
}
```

## A – Analogy: a restaurant kitchen
The waiter (front office) takes the order. The kitchen (back office) cooks, and the head chef (checker) looks at the plate before it goes out. On time and correct both matter.

## M – Chunk 1: Front office vs back office
| | Front office | Back office / CPC |
|---|---|---|
| Where | Branch, call centre, app | Central Processing Centre (CPC), ops hub |
| Work | Talk to customers, collect forms and documents | Verify, data entry, approval, records |
| Skill | Communication, sales | Accuracy, knowing the rules, Excel |
| Example roles | RM, teller, CSE | KYC Analyst, Loan Ops, Payments Ops |

## M – Chunk 2: Maker-checker and audit trail
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Request arrives (form / email / system)", "kind": "start"},
  {"id": "b", "label": "Maker: data entry and document check"},
  {"id": "c", "label": "Checker: verify again", "kind": "decision"},
  {"id": "d", "label": "Approve: final in the system"},
  {"id": "e", "label": "Reject: back to maker with a reason"},
  {"id": "f", "label": "Audit trail: who did what, when", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Correct"},
  {"from": "c", "to": "e", "label": "Error"},
  {"from": "d", "to": "f"}
 ]
}
```

Maker and checker can **never be the same person**. The system logs every step (audit trail), used in audits and fraud investigations.

## M – Chunk 3: TAT, SLA and ops numbers
```mindmap
{
 "center": "Ops metrics",
 "branches": [
  {"label": "TAT", "children": ["Time from request to completion", "e.g. account opening in 2 days"]},
  {"label": "SLA", "children": ["The promised TAT", "Breach = late, escalation"]},
  {"label": "Accuracy", "children": ["Errors per 100 files", "Quality audit score"]},
  {"label": "Productivity", "children": ["Files per day", "Backlog / pending"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Interview line",
 "body": "In an ops interview say: 'Accuracy first, then speed. Every file against a checklist, and I escalate when in doubt.' That is what recruiters want to hear."
}
```

## H – Hands-on
**Worked example.** SLA: account opening in 2 working days. Request in Monday 4 PM, completed Wednesday 11 AM. TAT under 2 days: SLA met.

**Your turn.**
1. List 5 things a maker checks when opening a savings account.
2. List 3 different things a checker looks for that a maker might miss.
3. SLA 1 working day: request Friday 5 PM, completed Monday 6 PM (Saturday off). SLA met or breached?

## J – Summary
- Front office faces customers; back office / CPC processes and keeps records.
- Maker-checker: two different people; an audit trail of every step.
- TAT = actual time, SLA = the promise; accuracy first.
- Roles: KYC Analyst, Loan Ops, Payments Ops, Claims Ops.
## O – What's next
Next module: **KYC**: which documents are accepted and how they're verified.
===cheat-hi===
**Ops basics**

- Front office: customer · Back office/CPC: processing
- Maker ≠ Checker (hamesha alag)
- Audit trail = har step ka record
- TAT = asli time · SLA = promise
- Accuracy pehle, speed baad
===cheat-en===
**Ops basics**

- Front office: customers · Back office/CPC: processing
- Maker ≠ Checker (always different)
- Audit trail = record of every step
- TAT = actual time · SLA = the promise
- Accuracy first, then speed
===questions===
Q: Maker-checker mein kya zaroori hai? || What is essential in maker-checker?
- Ek hi banda dono kare || The same person does both
* Maker aur checker alag log hon || Maker and checker are different people
- Checker sirf weekend pe || Checker only on weekends
> Doosra banda galti aur fraud pakadta hai. || A second person catches errors and fraud.

Q: SLA kya hai? || What is an SLA?
* Customer ya team se promise kiya hua TAT || The TAT promised to the customer or team
- Loan ka byaaj || A loan's interest rate
- Bank ka naam || The bank's name
> SLA tootne pe breach aur escalation hota hai. || Missing it is a breach and triggers escalation.

Q: CPC ka kaam kya hai? || What does a CPC do?
- Customer se branch pe milna || Meet customers at the branch
- ATM mein cash daalna || Load cash into ATMs
* Applications ko centrally verify aur process karna || Verify and process applications centrally
> Central Processing Centre back office hub hai. || The Central Processing Centre is the back-office hub.

---
title: Claims process: cashless, reimbursement, motor aur death claims
type: text
minutes: 12
free: false
---
===hi===
## S – Story: hospital discharge pe 6 ghante intezaar
Mehta ji ka operation ho gaya, par discharge ke din 6 ghante tak "insurance approval pending" chalta raha. TPA ke paas final bill ke saath discharge summary nahi pahunchi thi. Jab claims ops ne hospital se missing document maanga, 20 minute mein approval aa gaya. Claims ops = **sahi document, sahi time, sahi faisla**.

**Is lesson ke baad aap jaanoge health claims (cashless aur reimbursement), TPA ka role, motor claim aur survey, death claim, aur fraud red flags.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cashless matlab hospital ko kuch bhi nahi dena?"},
  {"character": "guru", "mood": "explaining", "say": "Covered kharcha insurer seedha deta hai. Non-medical cheezein aur co-pay customer deta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur TPA kaun hai?"},
  {"character": "guru", "mood": "happy", "say": "Third Party Administrator: insurer ki taraf se claims process karne wali company."}
 ]
}
```

## A – Analogy: office ka expense claim
Office trip ka kharcha: ya company pehle se ticket book kar de (cashless), ya aap bharo aur bill dekar wapas lo (reimbursement). Health claims bhi aise hi.

## M – Chunk 1: Health claims
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Hospitalisation (planned ya emergency)", "kind": "start"},
  {"id": "b", "label": "Network hospital hai?", "kind": "decision"},
  {"id": "c", "label": "Cashless: pre-auth request TPA / insurer ko"},
  {"id": "d", "label": "Reimbursement: customer bharta, baad mein claim"},
  {"id": "e", "label": "Documents: bills, discharge summary, reports"},
  {"id": "f", "label": "Assessment: covered, deductions, settle", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "b", "to": "d", "label": "Nahi"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Motor aur death claims
| Claim | Steps | Zaroori documents |
|---|---|---|
| Motor (own damage) | Intimation → surveyor inspection → repair estimate → approval → settlement | Policy, RC, driving licence, photos, FIR (chori / third-party mein) |
| Death (life) | Intimation → documents → verification (early claim mein investigation) → settlement nominee ko | Death certificate, claim form, nominee KYC, bank details, medical records |

## M – Chunk 3: Claims ops aur fraud red flags
```mindmap
{
 "center": "Claims ops",
 "branches": [
  {"label": "Checks", "children": ["Policy active tha?", "Waiting period, exclusions", "Sum insured bacha hai?"]},
  {"label": "Calculation", "children": ["Deductible, co-pay", "Room rent limit"]},
  {"label": "Red flags", "children": ["Policy lene ke turant baad bada claim", "Bills mein overwriting", "Wahi documents doosre claims mein"]},
  {"label": "Communication", "children": ["Missing document jaldi maango", "Reject ho to clear reason"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Reject karna ho to",
 "body": "Har rejection ya deduction ka reason policy clause ke saath likho. Customer ko grievance aur Insurance Ombudsman ka raasta bhi batana hota hai."
}
```

## H – Hands-on
**Worked example.** Bill ₹1,20,000. Non-medical items ₹5,000 (cover nahi). Co-pay 10% baaki pe. Payable = (1,20,000 − 5,000) × 90% = ₹1,03,500.

**Aapki baari.**
1. Bill ₹80,000, non-medical ₹3,000, co-pay nahi, sum insured bacha ₹60,000. Insurer kitna dega?
2. Policy 20 din purani, claim ₹4 lakh. Kaunsa red flag, aur kya check karoge?
3. Motor chori claim ke liye 5 documents ki checklist banao.

## J – Summary
- Health: cashless (network hospital, pre-auth) ya reimbursement; TPA process karta hai.
- Motor: intimation → survey → repair → settlement; death: nominee ko, documents ke saath.
- Checks: policy active, waiting period, exclusions, sum insured, deductions.
- Red flags: naye policy pe bada claim, overwriting; reject ka clear reason.
## O – Aage kya
Agla module: **RBI / IRDAI compliance**: grievance, ombudsman, data privacy.
===en===
## S – Story: a 6-hour wait at discharge
Mr Mehta's surgery was done, but on discharge day "insurance approval pending" dragged on for 6 hours. The discharge summary hadn't reached the TPA with the final bill. When claims ops asked the hospital for the missing document, approval came in 20 minutes. Claims ops = **right document, right time, right decision**.

**After this lesson you'll know health claims (cashless and reimbursement), the TPA's role, motor claims and surveys, death claims and fraud red flags.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cashless means paying the hospital nothing?"},
  {"character": "guru", "mood": "explaining", "say": "The insurer pays covered costs directly. Non-medical items and co-pay are on the customer."},
  {"character": "chintu", "mood": "surprised", "say": "And who's the TPA?"},
  {"character": "guru", "mood": "happy", "say": "Third Party Administrator: a company that processes claims for the insurer."}
 ]
}
```

## A – Analogy: an office expense claim
For a work trip, either the company books the ticket upfront (cashless), or you pay and claim it back with the bill (reimbursement). Health claims work the same way.

## M – Chunk 1: Health claims
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Hospitalisation (planned or emergency)", "kind": "start"},
  {"id": "b", "label": "Network hospital?", "kind": "decision"},
  {"id": "c", "label": "Cashless: pre-auth request to TPA / insurer"},
  {"id": "d", "label": "Reimbursement: customer pays, claims later"},
  {"id": "e", "label": "Documents: bills, discharge summary, reports"},
  {"id": "f", "label": "Assessment: covered, deductions, settle", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "b", "to": "d", "label": "No"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Motor and death claims
| Claim | Steps | Documents needed |
|---|---|---|
| Motor (own damage) | Intimation → surveyor inspection → repair estimate → approval → settlement | Policy, RC, driving licence, photos, FIR (theft / third-party) |
| Death (life) | Intimation → documents → verification (investigation for early claims) → settlement to nominee | Death certificate, claim form, nominee KYC, bank details, medical records |

## M – Chunk 3: Claims ops and fraud red flags
```mindmap
{
 "center": "Claims ops",
 "branches": [
  {"label": "Checks", "children": ["Was the policy active?", "Waiting period, exclusions", "Sum insured left?"]},
  {"label": "Calculation", "children": ["Deductible, co-pay", "Room rent limit"]},
  {"label": "Red flags", "children": ["Big claim right after buying", "Overwriting on bills", "Same documents in other claims"]},
  {"label": "Communication", "children": ["Ask for missing documents fast", "Clear reason if rejected"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "If you must reject",
 "body": "Write the reason for every rejection or deduction with the policy clause. Customers must also be told about the grievance route and the Insurance Ombudsman."
}
```

## H – Hands-on
**Worked example.** Bill ₹1,20,000. Non-medical items ₹5,000 (not covered). 10% co-pay on the rest. Payable = (1,20,000 − 5,000) × 90% = ₹1,03,500.

**Your turn.**
1. Bill ₹80,000, non-medical ₹3,000, no co-pay, sum insured left ₹60,000. How much does the insurer pay?
2. A 20-day-old policy with a ₹4 lakh claim. Which red flag, and what do you check?
3. Make a 5-document checklist for a motor theft claim.

## J – Summary
- Health: cashless (network hospital, pre-auth) or reimbursement; the TPA processes.
- Motor: intimation → survey → repair → settlement; death: to the nominee, with documents.
- Checks: policy active, waiting period, exclusions, sum insured, deductions.
- Red flags: big claims on new policies, overwriting; give clear reasons for rejections.
## O – What's next
Next module: **RBI / IRDAI compliance**: grievances, ombudsman, data privacy.
===cheat-hi===
**Claims**

- Cashless: network hospital, pre-auth
- Reimbursement: pehle bharo, baad mein claim
- TPA = claims processor
- Motor: intimation → survey → settle
- Red flag: nayi policy, bada claim
===cheat-en===
**Claims**

- Cashless: network hospital, pre-auth
- Reimbursement: pay first, claim later
- TPA = claims processor
- Motor: intimation → survey → settle
- Red flag: new policy, big claim
===questions===
Q: Cashless claim ke liye kya zaroori hai? || What does a cashless claim need?
* Network hospital aur pre-authorisation || A network hospital and pre-authorisation
- Sirf customer ka phone call || Just a call from the customer
- Koi document nahi || No documents
> Network hospital TPA / insurer se pre-auth leta hai. || The network hospital gets pre-auth from the TPA / insurer.

Q: Motor own-damage claim mein nuksaan kaun inspect karta hai? || Who inspects damage in a motor own-damage claim?
- Customer ka dost || The customer's friend
* Surveyor || A surveyor
- Bank manager || A bank manager
> Surveyor nuksaan ka assessment karta hai. || A surveyor assesses the damage.

Q: Bill ₹50,000, non-medical ₹2,000, co-pay 10%. Payable? || Bill ₹50,000, non-medical ₹2,000, co-pay 10%. Payable?
- ₹45,000 || ₹45,000
* ₹43,200 || ₹43,200
- ₹48,000 || ₹48,000
> (50,000 − 2,000) × 90% = 43,200. || (50,000 − 2,000) × 90% = 43,200.

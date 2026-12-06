---
title: Loans aur credit basics: application se disbursement tak
type: text
minutes: 13
free: false
---
===hi===
## S – Story: ek loan jo 3 din mein atak gaya
Suresh ne ₹5 lakh ka personal loan apply kiya. App pe "approved in minutes" likha tha, par 3 din se status "under process". Loan ops mein file dekhi to salary slip ka mahina purana tha aur bank statement mein 2 EMI bounce. Credit team ne naya slip aur clarification maanga. Ops ka kaam yahi hai: **file complete aur sahi ho, tabhi paisa jaaye**.

**Is lesson ke baad aap jaanoge loan ke types, loan lifecycle, credit score, aur FOIR, LTV jaise basic credit checks.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Loan approve kaun karta hai, computer?"},
  {"character": "guru", "mood": "explaining", "say": "Rules engine aur credit officer. Ops file ready aur verify karta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Toh ops ki galti se galat loan ja sakta hai?"},
  {"character": "guru", "mood": "happy", "say": "Haan, isliye har document checklist se aur maker-checker ke saath."}
 ]
}
```

## A – Analogy: dost ko udhaar
Dost ko ₹10,000 udhaar doge to sochoge: kamata kitna hai, pehle lauta chuka hai kya, kuch giravi rakhega kya. Bank bhi wahi poochhta hai, bas formula aur documents ke saath.

## M – Chunk 1: Loan ke types
| Type | Example | Ops mein khaas |
|---|---|---|
| Secured | Home, vehicle, gold, loan against property | Property / asset documents, valuation |
| Unsecured | Personal loan, credit card, education (kuch) | Income proof, credit score |
| Business / MSME | Working capital, term loan | GST returns, ITR, bank statements |

## M – Chunk 2: Loan lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Lead aur application", "kind": "start"},
  {"id": "b", "label": "KYC aur documents collect"},
  {"id": "c", "label": "Verification: income, employer, address"},
  {"id": "d", "label": "Credit appraisal: score, FOIR, LTV", "kind": "decision"},
  {"id": "e", "label": "Sanction letter aur agreement"},
  {"id": "f", "label": "Disbursement aur NACH mandate"},
  {"id": "g", "label": "Servicing: EMI, statements"},
  {"id": "h", "label": "Closure aur NOC", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Pass"},
  {"from": "e", "to": "f"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

## M – Chunk 3: Credit checks
```mindmap
{
 "center": "Credit checks",
 "branches": [
  {"label": "Credit score", "children": ["CIBIL jaisa bureau, 300-900", "Payment history sabse important"]},
  {"label": "FOIR", "children": ["Saari EMI / monthly income", "Kam = behtar"]},
  {"label": "LTV", "children": ["Loan / asset value", "Secured loans mein"]},
  {"label": "5 Cs", "children": ["Character, Capacity, Capital", "Collateral, Conditions"]}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "FOIR nikalna",
 "body": "Salary ₹50,000. Purani EMI ₹8,000, naye loan ki EMI ₹12,000. FOIR = (8,000 + 12,000) / 50,000 = 40%. Bank ki limit 50% ho to pass."
}
```

## H – Haath se karo
**Worked example.** Ghar ki value ₹50 lakh, loan maanga ₹42 lakh. LTV = 42/50 = 84%. Agar policy limit 80% hai to loan ₹40 lakh tak hi.

**Aapki baari.**
1. Income ₹40,000, existing EMI ₹6,000, nayi EMI ₹10,000. FOIR nikalo.
2. Car ₹8 lakh, loan ₹7.2 lakh. LTV kitna?
3. Personal loan file mein kaun se 5 documents check karoge? List banao.

## J – Summary
- Secured (asset ke against) vs unsecured (income aur score pe).
- Lifecycle: application → KYC → verification → appraisal → sanction → disbursement → servicing → closure.
- Credit score 300-900; FOIR = EMIs / income; LTV = loan / asset value.
- 5 Cs of credit; ops ka kaam complete aur sahi file.
## O – Aage kya
Agla lesson: **EMI, overdue aur NPA**: DPD buckets aur collections ke rules.
===en===
## S – Story: a loan stuck for 3 days
Suresh applied for a ₹5 lakh personal loan. The app said "approved in minutes", but the status had been "under process" for 3 days. Loan ops found the salary slip was an old month and the bank statement showed 2 bounced EMIs. The credit team asked for a new slip and a clarification. That is ops' job: **money goes out only when the file is complete and correct**.

**After this lesson you'll know loan types, the loan lifecycle, credit scores and basic checks like FOIR and LTV.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Who approves a loan, a computer?"},
  {"character": "guru", "mood": "explaining", "say": "A rules engine and a credit officer. Ops prepares and verifies the file."},
  {"character": "chintu", "mood": "surprised", "say": "So an ops mistake can send out a wrong loan?"},
  {"character": "guru", "mood": "happy", "say": "Yes, so every document goes through a checklist and maker-checker."}
 ]
}
```

## A – Analogy: lending to a friend
Before lending a friend ₹10,000 you'd think: how much do they earn, have they repaid before, will they leave something as security? A bank asks the same, with formulas and documents.

## M – Chunk 1: Types of loans
| Type | Example | Ops focus |
|---|---|---|
| Secured | Home, vehicle, gold, loan against property | Property / asset documents, valuation |
| Unsecured | Personal loan, credit card, some education loans | Income proof, credit score |
| Business / MSME | Working capital, term loan | GST returns, ITR, bank statements |

## M – Chunk 2: The loan lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Lead and application", "kind": "start"},
  {"id": "b", "label": "Collect KYC and documents"},
  {"id": "c", "label": "Verification: income, employer, address"},
  {"id": "d", "label": "Credit appraisal: score, FOIR, LTV", "kind": "decision"},
  {"id": "e", "label": "Sanction letter and agreement"},
  {"id": "f", "label": "Disbursement and NACH mandate"},
  {"id": "g", "label": "Servicing: EMIs, statements"},
  {"id": "h", "label": "Closure and NOC", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Pass"},
  {"from": "e", "to": "f"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

## M – Chunk 3: Credit checks
```mindmap
{
 "center": "Credit checks",
 "branches": [
  {"label": "Credit score", "children": ["Bureau such as CIBIL, 300-900", "Payment history matters most"]},
  {"label": "FOIR", "children": ["All EMIs / monthly income", "Lower is better"]},
  {"label": "LTV", "children": ["Loan / asset value", "For secured loans"]},
  {"label": "5 Cs", "children": ["Character, Capacity, Capital", "Collateral, Conditions"]}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Working out FOIR",
 "body": "Salary ₹50,000. Existing EMI ₹8,000, new loan EMI ₹12,000. FOIR = (8,000 + 12,000) / 50,000 = 40%. With a bank limit of 50%, it passes."
}
```

## H – Hands-on
**Worked example.** House value ₹50 lakh, loan asked ₹42 lakh. LTV = 42/50 = 84%. If the policy limit is 80%, the loan goes up to ₹40 lakh only.

**Your turn.**
1. Income ₹40,000, existing EMI ₹6,000, new EMI ₹10,000. Work out FOIR.
2. Car ₹8 lakh, loan ₹7.2 lakh. What is the LTV?
3. List 5 documents you'd check in a personal loan file.

## J – Summary
- Secured (against an asset) vs unsecured (on income and score).
- Lifecycle: application → KYC → verification → appraisal → sanction → disbursement → servicing → closure.
- Credit score 300-900; FOIR = EMIs / income; LTV = loan / asset value.
- The 5 Cs of credit; ops makes sure the file is complete and correct.
## O – What's next
Next lesson: **EMIs, overdues and NPAs**: DPD buckets and collection rules.
===cheat-hi===
**Loans**

- Secured vs Unsecured
- Lifecycle: App → KYC → Verify → Appraisal → Sanction → Disburse → EMI → NOC
- Score 300-900
- FOIR = EMIs / income
- LTV = loan / asset value
===cheat-en===
**Loans**

- Secured vs unsecured
- Lifecycle: App → KYC → Verify → Appraisal → Sanction → Disburse → EMI → NOC
- Score 300-900
- FOIR = EMIs / income
- LTV = loan / asset value
===questions===
Q: Income ₹60,000, saari EMI ₹18,000. FOIR? || Income ₹60,000, all EMIs ₹18,000. FOIR?
- 18% || 18%
* 30% || 30%
- 60% || 60%
> 18,000 / 60,000 = 30%. || 18,000 / 60,000 = 30%.

Q: LTV kya batata hai? || What does LTV show?
* Loan rakam aur asset value ka ratio || The ratio of loan amount to asset value
- Customer ki umar || The customer's age
- Bank ki branches || The bank's branches
> LTV = loan / asset value. || LTV = loan / asset value.

Q: Kaunsa loan secured hai? || Which loan is secured?
- Personal loan || Personal loan
- Credit card || Credit card
* Home loan || Home loan
> Home loan property ke against hota hai. || A home loan is backed by the property.

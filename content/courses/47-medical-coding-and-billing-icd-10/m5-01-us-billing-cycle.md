---
title: US healthcare billing cycle (RCM)
type: text
minutes: 14
free: false
---
===hi===
## S – Story: insurance hi galat tha
Ek US clinic ke patient ka claim 45 din baad deny hua: "patient not eligible". Front desk ne purana insurance card scan kiya tha; patient ne naukri badli thi. Agar visit se pehle eligibility check hota, claim pehli baar mein pass hota. Revenue cycle ki zyada tar galtiyan coding se pehle hi ho jaati hain.

**Is lesson ke baad aap revenue cycle management (RCM) ke steps, payers ke type, claim forms (CMS-1500, UB-04), clearinghouse, EOB / ERA aur India mein RCM jobs samjhoge.**

## A – Analogy: courier ka parcel
Parcel (claim) bhejne se pehle sahi address (patient + insurance details), sahi packing (codes), courier company (clearinghouse), delivery (payer) aur receipt (EOB). Kahin bhi galti, parcel wapas.

## M – Chunk 1: Revenue cycle ke steps
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Scheduling + registration + eligibility check", "kind": "start"},
  {"id": "b", "label": "Visit + documentation"},
  {"id": "c", "label": "Coding (ICD-10-CM + CPT / HCPCS)"},
  {"id": "d", "label": "Charge entry + claim scrubbing"},
  {"id": "e", "label": "Claim submit → clearinghouse → payer"},
  {"id": "f", "label": "Adjudication → ERA / EOB"},
  {"id": "g", "label": "Payment posting"},
  {"id": "h", "label": "Denials / AR follow-up → patient billing", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

## M – Chunk 2: Payers aur terms
| Term | Matlab |
|---|---|
| Medicare | 65+ aur kuch disabilities (federal) |
| Medicaid | Kam income wale (state + federal) |
| Commercial | Private insurance (UnitedHealthcare, Aetna...) |
| Deductible | Saal mein patient pehle khud kitna dega |
| Copay / coinsurance | Har visit fixed amount / percentage |
| Allowed amount | Payer kitna maanta hai (contract ke hisaab se) |
| Write-off / adjustment | Billed − allowed jo patient se nahi le sakte |

## M – Chunk 3: Claims
- **CMS-1500** (paper) / **837P** (electronic): professional claims (doctor, clinic).
- **UB-04** / **837I**: institutional claims (hospital).
- **Clearinghouse:** claim ko scrub (errors check) karke payers tak bhejta hai.
- **Clean claim:** pehli baar mein bina error ke paid; **first-pass rate** ek important KPI.
- **ERA (835)** electronic remittance / **EOB**: kya paid, kya adjust, kyun (reason codes).

```callout
{"kind": "tip", "title": "Timely filing", "body": "Har payer ki claim submit karne ki deadline hoti hai (jaise Medicare ke liye service date se 12 mahine). Deadline ke baad claim deny hota hai aur aksar recover nahi hota. AR team ka pehla kaam: deadline ke paas wale claims."}
```

## M – Chunk 4: India mein RCM jobs
- Roles: Medical Coder, Charge Entry, Payment Posting, AR Caller (payer ko call karke claim status), Denial Analyst, Prior Authorization.
- Night shift aam (US time); voice (AR caller) aur non-voice (coder) dono.
- Bade employers: Optum, Omega Healthcare, AGS Health, CorroHealth, Access Healthcare, GeBBS.
- KPIs: accuracy, productivity (charts / hour), AR days, denial rate.

## H – Haath se karo
1. Revenue cycle ke 8 steps ka apna flowchart banao, har step ki ek common galti ke saath.
2. Deductible / copay / coinsurance ka example calculate karo (billed $200, allowed $150, deductible met, 20% coinsurance).
3. CMS-1500 form ke 10 important boxes ki list banao (CMS website ka sample).
4. Ek sample EOB padho aur paid, adjustment, patient responsibility nikalo.
5. 3 RCM companies ke job descriptions padh ke common skills list karo.

## J – Summary
- RCM: eligibility → coding → charge → claim → adjudication → posting → denials / AR.
- Medicare, Medicaid, commercial; deductible, copay, coinsurance, allowed amount.
- CMS-1500 / 837P, UB-04 / 837I, clearinghouse, ERA / EOB, timely filing.
- India: coder, AR caller, posting, denial roles; night shifts; accuracy KPIs.

## O – Aage kya
Kuch claims phir bhi deny honge. Agla lesson: claims aur denials management.
===en===
## S – Story: the insurance itself was wrong
A US clinic patient's claim was denied after 45 days: "patient not eligible". The front desk had scanned an old insurance card; the patient had changed jobs. Had eligibility been checked before the visit, the claim would have passed the first time. Most revenue-cycle mistakes happen before coding even starts.

**After this lesson you'll understand the steps of revenue cycle management (RCM), payer types, claim forms (CMS-1500, UB-04), clearinghouses, EOBs / ERAs, and RCM jobs in India.**

## A – Analogy: a courier parcel
Before sending a parcel (the claim) you need the right address (patient + insurance details), the right packing (the codes), the courier company (the clearinghouse), delivery (the payer) and a receipt (the EOB). A mistake anywhere and the parcel comes back.

## M – Chunk 1: The steps of the revenue cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Scheduling + registration + eligibility check", "kind": "start"},
  {"id": "b", "label": "Visit + documentation"},
  {"id": "c", "label": "Coding (ICD-10-CM + CPT / HCPCS)"},
  {"id": "d", "label": "Charge entry + claim scrubbing"},
  {"id": "e", "label": "Claim submitted → clearinghouse → payer"},
  {"id": "f", "label": "Adjudication → ERA / EOB"},
  {"id": "g", "label": "Payment posting"},
  {"id": "h", "label": "Denials / AR follow-up → patient billing", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

## M – Chunk 2: Payers and terms
| Term | Meaning |
|---|---|
| Medicare | 65+ and some disabilities (federal) |
| Medicaid | Low-income (state + federal) |
| Commercial | Private insurance (UnitedHealthcare, Aetna...) |
| Deductible | What the patient pays first each year |
| Copay / coinsurance | A fixed amount / percentage per visit |
| Allowed amount | What the payer accepts (per the contract) |
| Write-off / adjustment | Billed − allowed that can't be collected from the patient |

## M – Chunk 3: Claims
- **CMS-1500** (paper) / **837P** (electronic): professional claims (doctors, clinics).
- **UB-04** / **837I**: institutional claims (hospitals).
- **Clearinghouse:** scrubs the claim (checks for errors) and sends it to payers.
- **Clean claim:** paid first time without errors; the **first-pass rate** is a key KPI.
- **ERA (835)** electronic remittance / **EOB**: what was paid, adjusted, and why (reason codes).

```callout
{"kind": "tip", "title": "Timely filing", "body": "Every payer has a deadline for submitting claims (e.g. 12 months from the service date for Medicare). After the deadline the claim is denied and often can't be recovered. The AR team's first job: claims close to their deadline."}
```

## M – Chunk 4: RCM jobs in India
- Roles: Medical Coder, Charge Entry, Payment Posting, AR Caller (calls payers about claim status), Denial Analyst, Prior Authorization.
- Night shifts are common (US time); both voice (AR caller) and non-voice (coder) roles.
- Big employers: Optum, Omega Healthcare, AGS Health, CorroHealth, Access Healthcare, GeBBS.
- KPIs: accuracy, productivity (charts / hour), AR days, denial rate.

## H – Hands-on
1. Draw your own flowchart of the 8 revenue-cycle steps, with a common mistake at each step.
2. Calculate a deductible / copay / coinsurance example (billed $200, allowed $150, deductible met, 20% coinsurance).
3. List 10 important boxes on the CMS-1500 form (from the CMS website sample).
4. Read a sample EOB and work out paid, adjustment and patient responsibility.
5. Read job descriptions from 3 RCM companies and list the common skills.

## J – Summary
- RCM: eligibility → coding → charge → claim → adjudication → posting → denials / AR.
- Medicare, Medicaid, commercial; deductible, copay, coinsurance, allowed amount.
- CMS-1500 / 837P, UB-04 / 837I, clearinghouses, ERA / EOB, timely filing.
- India: coder, AR caller, posting and denial roles; night shifts; accuracy KPIs.

## O – What's next
Some claims will still be denied. Next lesson: claims and denials management.
===cheat-hi===
**US billing cycle (RCM)**

- Eligibility → coding → charge → claim → adjudication → posting → AR
- Medicare (65+) · Medicaid (kam income) · Commercial
- Deductible · copay · coinsurance · allowed amount · write-off
- CMS-1500 / 837P professional · UB-04 / 837I institutional
- Clearinghouse · ERA (835) / EOB · clean claim
- Timely filing deadline · India: coder, AR caller, posting
===cheat-en===
**US billing cycle (RCM)**

- Eligibility → coding → charge → claim → adjudication → posting → AR
- Medicare (65+) · Medicaid (low income) · Commercial
- Deductible · copay · coinsurance · allowed amount · write-off
- CMS-1500 / 837P professional · UB-04 / 837I institutional
- Clearinghouse · ERA (835) / EOB · clean claim
- Timely-filing deadlines · India: coder, AR caller, posting
===questions===
Q: Doctor / clinic ke professional claim ka form? || The form for a doctor / clinic's professional claim?
* CMS-1500 (electronic 837P) || CMS-1500 (electronic 837P)
- UB-04 || UB-04
- GSTR-1 || GSTR-1
> UB-04 / 837I hospitals (institutional) ke liye. || UB-04 / 837I is for hospitals (institutional).

Q: "Patient not eligible" denial se bachne ka sabse achha tareeka? || The best way to prevent a "patient not eligible" denial?
- Claim dobara bhejte raho || Keep resending the claim
* Visit se pehle eligibility verification || Verify eligibility before the visit
- Code badal do || Change the code
> Front-end galtiyan coding se pehle hi rokni padti hain. || Front-end mistakes must be stopped before coding.

Q: Billed $200, allowed $150, deductible poora, coinsurance 20%. Patient kitna dega? || Billed $200, allowed $150, deductible met, 20% coinsurance. What does the patient pay?
- $40 || $40
* $30 || $30
- $150 || $150
> 20% of allowed $150 = $30; payer $120; $50 write-off (in-network). || 20% of the $150 allowed = $30; the payer pays $120; $50 is written off (in network).

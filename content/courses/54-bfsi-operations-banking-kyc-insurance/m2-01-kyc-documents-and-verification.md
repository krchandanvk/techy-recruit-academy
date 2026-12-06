---
title: KYC: kaun se documents chalte hain aur kaise verify karein
type: text
minutes: 13
free: false
---
===hi===
## S – Story: ek photo jo match nahi hui
KYC Analyst Neha ke paas ek savings account file aayi. Driving licence pe naam "Rahul Kumar", PAN pe "Rahul Kumar Singh", aur selfie licence ki photo se bilkul alag. Neha ne file **discrepancy** mein daali aur branch se clarification maanga. Baad mein pata chala licence kisi aur ka tha. Ek sahi "hold" ne fraud account khulne se roka.

**Is lesson ke baad aap jaanoge KYC kyun hota hai, Officially Valid Documents (OVD), PAN ka role, CKYC, Video KYC, aur re-KYC.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "KYC matlab bas Aadhaar ki photocopy?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Pehchaan, pata aur photo teeno verify karna, aur customer ka risk samajhna."},
  {"character": "chintu", "mood": "surprised", "say": "Risk bhi?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Low, medium, high risk customer ke hisaab se checks aur re-KYC badalte hain."}
 ]
}
```

## A – Analogy: society ka gatekeeper
Naya kirayedaar aaye to guard pehchaan patra dekhta hai, photo milata hai, aur register mein likhta hai. KYC bank ka gatekeeper hai: andar kaun aa raha hai, yeh pakka karna.

## M – Chunk 1: KYC ke teen hisse
```mindmap
{
 "center": "KYC",
 "branches": [
  {"label": "Identity", "children": ["Naam, photo, date of birth", "OVD se proof"]},
  {"label": "Address", "children": ["Current aur permanent pata", "OVD ya allowed deemed proof"]},
  {"label": "Risk profile", "children": ["Occupation, income source", "Low / medium / high risk"]},
  {"label": "Rules", "children": ["RBI KYC Master Direction", "PMLA 2002"]}
 ]
}
```

## M – Chunk 2: Documents (OVD) aur PAN
| Document | Kya dekhna |
|---|---|
| Passport | Validity date, photo, naam spelling |
| Driving licence | Validity, photo, address |
| Voter ID | Photo, naam, address |
| Aadhaar (proof of possession) | Masked number, photo; offline XML / e-KYC customer ki consent se |
| NREGA job card | State officer ka sign |
| NPR letter | Naam aur address details |

**PAN** (ya PAN na ho to **Form 60**) zyada tar accounts mein zaroori hai. Naam, DOB sab documents mein **match** hone chahiye; chhota fark ho to branch se clarification ya declaration.

```callout
{
 "kind": "warning",
 "title": "Aadhaar number ko safe rakho",
 "body": "Aadhaar ka poora number kahin bhi save ya share mat karo. File mein masked copy (sirf aakhri 4 digit) rakhi jaati hai. Customer data bahar bhejna gambhir galti hai."
}
```

## M – Chunk 3: CKYC, Video KYC aur re-KYC
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Application aur documents aaye", "kind": "start"},
  {"id": "b", "label": "CKYC registry mein record hai?", "kind": "decision"},
  {"id": "c", "label": "Haan: CKYC record download, match karo"},
  {"id": "d", "label": "Nahi: OVD verify, ya Video KYC (V-CIP)"},
  {"id": "e", "label": "Name, DOB, photo, address match"},
  {"id": "f", "label": "Risk category set, CKYC upload", "kind": "end"}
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

- **CKYC:** CERSAI ki central registry; customer ko 14-digit KYC identifier milta hai, taaki har bank mein dobara documents na dene padein.
- **Video KYC (V-CIP):** bank ka official live video pe customer se baat, document aur face match, location check.
- **Re-KYC (periodic updation):** high risk customer kam se kam har 2 saal, medium har 8 saal, low har 10 saal.

## H – Haath se karo
**Worked example.** File: passport naam "Sneha Patil", PAN naam "Sneha R Patil", DOB dono mein same, photo match. Faisla: middle initial ka fark minor hai; bank policy ke hisaab se declaration ke saath approve, note likho.

**Aapki baari.**
1. File A: driving licence 2 mahine pehle expire. Kya karoge?
2. File B: PAN aur voter ID mein DOB alag (1998 vs 1996). Approve, hold ya reject? Reason likho.
3. Ek high-risk customer ka KYC 2023 mein hua. Agla re-KYC kab tak?

## J – Summary
- KYC = identity + address + risk profile; RBI Master Direction aur PMLA ke under.
- OVD: passport, DL, voter ID, Aadhaar (possession), NREGA card, NPR letter; PAN ya Form 60.
- Mismatch = discrepancy, clarification maango; Aadhaar masked rakho.
- CKYC (14-digit ID), Video KYC, re-KYC 2/8/10 saal.
## O – Aage kya
Agla lesson: **AML**: money laundering kaise pakadte hain aur STR kya hai.
===en===
## S – Story: a photo that didn't match
KYC Analyst Neha got a savings account file. The driving licence said "Rahul Kumar", the PAN said "Rahul Kumar Singh", and the selfie looked nothing like the licence photo. Neha put the file in **discrepancy** and asked the branch for clarification. It turned out the licence belonged to someone else. One correct "hold" stopped a fraud account.

**After this lesson you'll know why KYC exists, the Officially Valid Documents (OVD), the role of PAN, CKYC, Video KYC and re-KYC.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "KYC is just an Aadhaar photocopy?"},
  {"character": "guru", "mood": "explaining", "say": "No. Verify identity, address and photo, and understand the customer's risk."},
  {"character": "chintu", "mood": "surprised", "say": "Risk too?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Checks and re-KYC change with low, medium or high risk."}
 ]
}
```

## A – Analogy: the society gatekeeper
When a new tenant arrives, the guard checks their ID, matches the photo and writes it in the register. KYC is the bank's gatekeeper: making sure who is coming in.

## M – Chunk 1: The three parts of KYC
```mindmap
{
 "center": "KYC",
 "branches": [
  {"label": "Identity", "children": ["Name, photo, date of birth", "Proof via OVD"]},
  {"label": "Address", "children": ["Current and permanent address", "OVD or allowed deemed proof"]},
  {"label": "Risk profile", "children": ["Occupation, source of income", "Low / medium / high risk"]},
  {"label": "Rules", "children": ["RBI KYC Master Direction", "PMLA 2002"]}
 ]
}
```

## M – Chunk 2: Documents (OVD) and PAN
| Document | What to check |
|---|---|
| Passport | Validity date, photo, name spelling |
| Driving licence | Validity, photo, address |
| Voter ID | Photo, name, address |
| Aadhaar (proof of possession) | Masked number, photo; offline XML / e-KYC with the customer's consent |
| NREGA job card | Signed by a state officer |
| NPR letter | Name and address details |

**PAN** (or **Form 60** if there's no PAN) is needed for most accounts. Name and DOB must **match** across documents; for small differences ask the branch for clarification or a declaration.

```callout
{
 "kind": "warning",
 "title": "Keep Aadhaar numbers safe",
 "body": "Never store or share a full Aadhaar number. Files keep a masked copy (last 4 digits only). Sending customer data outside is a serious breach."
}
```

## M – Chunk 3: CKYC, Video KYC and re-KYC
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Application and documents arrive", "kind": "start"},
  {"id": "b", "label": "Record in the CKYC registry?", "kind": "decision"},
  {"id": "c", "label": "Yes: download CKYC record, match it"},
  {"id": "d", "label": "No: verify OVD, or Video KYC (V-CIP)"},
  {"id": "e", "label": "Match name, DOB, photo, address"},
  {"id": "f", "label": "Set risk category, upload to CKYC", "kind": "end"}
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

- **CKYC:** CERSAI's central registry; customers get a 14-digit KYC identifier so they needn't resubmit documents at every bank.
- **Video KYC (V-CIP):** a bank official talks to the customer on live video, matches document and face, checks location.
- **Re-KYC (periodic updation):** at least every 2 years for high-risk customers, 8 years for medium, 10 years for low.

## H – Hands-on
**Worked example.** File: passport name "Sneha Patil", PAN name "Sneha R Patil", same DOB in both, photo matches. Decision: the middle initial is a minor difference; approve with a declaration per bank policy and add a note.

**Your turn.**
1. File A: driving licence expired 2 months ago. What do you do?
2. File B: PAN and voter ID show different DOBs (1998 vs 1996). Approve, hold or reject? Give the reason.
3. A high-risk customer's KYC was done in 2023. When is the next re-KYC due at the latest?

## J – Summary
- KYC = identity + address + risk profile, under the RBI Master Direction and PMLA.
- OVDs: passport, DL, voter ID, Aadhaar (possession), NREGA card, NPR letter; PAN or Form 60.
- Mismatch = discrepancy, ask for clarification; keep Aadhaar masked.
- CKYC (14-digit ID), Video KYC, re-KYC every 2/8/10 years.
## O – What's next
Next lesson: **AML**: how money laundering is caught and what an STR is.
===cheat-hi===
**KYC**

- Identity + Address + Risk
- OVD: Passport, DL, Voter ID, Aadhaar (possession), NREGA, NPR
- PAN ya Form 60
- Mismatch → discrepancy / clarification
- CKYC 14-digit · V-CIP · Re-KYC 2/8/10 saal
===cheat-en===
**KYC**

- Identity + Address + Risk
- OVD: Passport, DL, Voter ID, Aadhaar (possession), NREGA, NPR
- PAN or Form 60
- Mismatch → discrepancy / clarification
- CKYC 14-digit · V-CIP · Re-KYC 2/8/10 years
===questions===
Q: High-risk customer ka re-KYC kam se kam kitne saal mein? || How often, at least, is a high-risk customer re-KYC'd?
* Har 2 saal || Every 2 years
- Har 8 saal || Every 8 years
- Kabhi nahi || Never
> RBI: high 2, medium 8, low 10 saal. || RBI: high 2, medium 8, low 10 years.

Q: PAN na ho to customer kya deta hai? || What does a customer give if they have no PAN?
- Bijli ka bill || An electricity bill
* Form 60 || Form 60
- Kuch nahi || Nothing
> Form 60 PAN ke badle declaration hai. || Form 60 is a declaration in place of PAN.

Q: File mein Aadhaar kaise rakhna chahiye? || How should Aadhaar be kept in a file?
- Poora number aur copy WhatsApp pe || Full number and copy on WhatsApp
* Masked (sirf aakhri 4 digit) || Masked (last 4 digits only)
- Kisi bhi format mein || In any format
> Poora Aadhaar number store ya share nahi karte. || Full Aadhaar numbers are never stored or shared.

---
title: RBI / IRDAI compliance: grievance, ombudsman aur data privacy
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek Excel file jo galat email pe gayi
Ops executive Rohit ne 500 customers ki KYC details wali Excel file galti se ek bahar ke vendor ko email kar di. Bank ko incident report karna pada, Rohit ki job chali gayi, aur bank pe penalty ka khatra aaya. Compliance koi alag department ka kaam nahi: **har ops banda compliance ka hissa hai**.

**Is lesson ke baad aap jaanoge BFSI ke regulators, customer grievance ka raasta, ombudsman, data privacy, aur roz ke compliance habits.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Compliance toh legal team ka kaam hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Rules legal banata hai, par roz follow ops karta hai: data, process, time."},
  {"character": "priya", "mood": "surprised", "say": "Ek galti se itna bada nuksaan?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Isliye checklist, masking aur doubt ho to escalate."}
 ]
}
```

## A – Analogy: traffic rules
Gaadi chalana aapka kaam, par signal, speed limit aur helmet ke rules sabke liye. Traffic police (regulator) check karti hai, aur galti pe challan (penalty).

## M – Chunk 1: Regulators
```mindmap
{
 "center": "BFSI regulators",
 "branches": [
  {"label": "RBI", "children": ["Banks, NBFCs, payments", "KYC, fair practices, ombudsman"]},
  {"label": "IRDAI", "children": ["Insurance companies, agents", "Claims rules, Bima Bharosa"]},
  {"label": "SEBI", "children": ["Stock market, mutual funds", "Brokers aur investors"]},
  {"label": "PFRDA", "children": ["Pension: NPS", "Pension funds"]}
 ]
}
```

## M – Chunk 2: Customer grievance ka raasta
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Customer complaint (branch, app, email, call)", "kind": "start"},
  {"id": "b", "label": "Complaint number do, TAT ke andar resolve"},
  {"id": "c", "label": "Resolve hua?", "kind": "decision"},
  {"id": "d", "label": "Close, customer ko jawab"},
  {"id": "e", "label": "Escalation: nodal / grievance officer"},
  {"id": "f", "label": "30 din mein hal nahi: Ombudsman", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Haan"},
  {"from": "c", "to": "e", "label": "Nahi"},
  {"from": "e", "to": "f"}
 ]
}
```

| Sector | Ombudsman |
|---|---|
| Banks, NBFCs, payments | RBI Integrated Ombudsman Scheme 2021 (cms.rbi.org.in); pehle entity ko complaint, 30 din mein hal nahi to |
| Insurance | Insurance Ombudsman; IRDAI ka Bima Bharosa portal grievance track ke liye |

## M – Chunk 3: Data privacy aur roz ke habits
```callout
{
 "kind": "warning",
 "title": "Kabhi mat karo",
 "body": "Customer data personal email, WhatsApp ya pen drive mein mat bhejo. Customer se OTP, PIN, CVV ya password kabhi mat maango. Bank ka koi bhi asli kaam inke bina hota hai."
}
```

- **DPDP Act 2023** (Digital Personal Data Protection): personal data sirf zaroori kaam ke liye, consent ke saath, safe rakho.
- **Need-to-know:** jitna kaam ke liye zaroori, utna hi data dekho.
- **Clean desk:** documents khule mat chhodo, screen lock karo.
- **Audit trail:** har change system mein, apne login se.
- **Escalation:** fraud, data leak ya rule ka doubt turant team lead / compliance ko.

## H – Haath se karo
**Worked example.** Customer email karta hai: "Mera refund 45 din se pending hai, bank jawab nahi deta." Ops: complaint number, TAT check, escalate; aur customer ko batao ki 30 din se zyada ho gaye to woh RBI Ombudsman ke paas bhi jaa sakta hai.

**Aapki baari.**
1. Ek caller khud ko "bank auditor" batakar ek customer ka balance maangta hai. Aap kya karoge?
2. Team lead kehta hai report personal Gmail pe bhej do, ghar se dekhenge. Sahi jawab likho.
3. Health insurance claim complaint 30 din se zyada pending. Customer ke 2 options likho.

## J – Summary
- Regulators: RBI (banks, NBFC, payments), IRDAI (insurance), SEBI (markets), PFRDA (pension).
- Grievance: complaint → TAT → escalation → ombudsman (RBI IOS 2021, Insurance Ombudsman).
- DPDP Act 2023; OTP / PIN kabhi nahi; data sirf official channel.
- Need-to-know, clean desk, audit trail, turant escalation.
## O – Aage kya
Agla module: **Excel for operations**: tracker, TAT aur MIS report.
===en===
## S – Story: an Excel file sent to the wrong email
Ops executive Rohit accidentally emailed an Excel file with 500 customers' KYC details to an outside vendor. The bank had to report the incident, Rohit lost his job and the bank faced a penalty risk. Compliance isn't another department's job: **every ops person is part of compliance**.

**After this lesson you'll know BFSI regulators, the customer grievance route, ombudsmen, data privacy and daily compliance habits.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Isn't compliance the legal team's job?"},
  {"character": "guru", "mood": "explaining", "say": "Legal sets the rules, but ops follows them daily: data, process, timelines."},
  {"character": "priya", "mood": "surprised", "say": "One mistake causes that much damage?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Hence checklists, masking and escalating when in doubt."}
 ]
}
```

## A – Analogy: traffic rules
Driving is your job, but signals, speed limits and helmets apply to everyone. The traffic police (regulator) checks, and mistakes bring a fine (penalty).

## M – Chunk 1: Regulators
```mindmap
{
 "center": "BFSI regulators",
 "branches": [
  {"label": "RBI", "children": ["Banks, NBFCs, payments", "KYC, fair practices, ombudsman"]},
  {"label": "IRDAI", "children": ["Insurers, agents", "Claims rules, Bima Bharosa"]},
  {"label": "SEBI", "children": ["Stock market, mutual funds", "Brokers and investors"]},
  {"label": "PFRDA", "children": ["Pensions: NPS", "Pension funds"]}
 ]
}
```

## M – Chunk 2: The customer grievance route
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Customer complaint (branch, app, email, call)", "kind": "start"},
  {"id": "b", "label": "Give a complaint number, resolve within TAT"},
  {"id": "c", "label": "Resolved?", "kind": "decision"},
  {"id": "d", "label": "Close, reply to the customer"},
  {"id": "e", "label": "Escalation: nodal / grievance officer"},
  {"id": "f", "label": "Not solved in 30 days: Ombudsman", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Yes"},
  {"from": "c", "to": "e", "label": "No"},
  {"from": "e", "to": "f"}
 ]
}
```

| Sector | Ombudsman |
|---|---|
| Banks, NBFCs, payments | RBI Integrated Ombudsman Scheme 2021 (cms.rbi.org.in); complain to the entity first, then if unresolved in 30 days |
| Insurance | Insurance Ombudsman; IRDAI's Bima Bharosa portal to track grievances |

## M – Chunk 3: Data privacy and daily habits
```callout
{
 "kind": "warning",
 "title": "Never do this",
 "body": "Never send customer data to personal email, WhatsApp or a pen drive. Never ask a customer for an OTP, PIN, CVV or password. No genuine bank task needs them."
}
```

- **DPDP Act 2023** (Digital Personal Data Protection): use personal data only for the needed purpose, with consent, and keep it safe.
- **Need-to-know:** see only the data your task requires.
- **Clean desk:** don't leave documents out; lock your screen.
- **Audit trail:** every change in the system, under your own login.
- **Escalation:** report fraud, data leaks or rule doubts to your team lead or compliance at once.

## H – Hands-on
**Worked example.** A customer emails: "My refund has been pending 45 days and the bank won't reply." Ops: log a complaint number, check the TAT, escalate; and tell the customer that after 30 days they can also approach the RBI Ombudsman.

**Your turn.**
1. A caller says they're a "bank auditor" and asks for a customer's balance. What do you do?
2. Your team lead says to send a report to personal Gmail to check from home. Write the right reply.
3. A health insurance claim complaint has been pending over 30 days. List 2 options for the customer.

## J – Summary
- Regulators: RBI (banks, NBFCs, payments), IRDAI (insurance), SEBI (markets), PFRDA (pensions).
- Grievances: complaint → TAT → escalation → ombudsman (RBI IOS 2021, Insurance Ombudsman).
- DPDP Act 2023; never ask for OTP / PIN; data only through official channels.
- Need-to-know, clean desk, audit trail, prompt escalation.
## O – What's next
Next module: **Excel for operations**: trackers, TAT and MIS reports.
===cheat-hi===
**Compliance**

- RBI · IRDAI · SEBI · PFRDA
- Complaint → TAT → Escalation → Ombudsman (30 din)
- RBI Integrated Ombudsman 2021 · Bima Bharosa
- DPDP Act 2023
- OTP / PIN / CVV kabhi mat maango
===cheat-en===
**Compliance**

- RBI · IRDAI · SEBI · PFRDA
- Complaint → TAT → Escalation → Ombudsman (30 days)
- RBI Integrated Ombudsman 2021 · Bima Bharosa
- DPDP Act 2023
- Never ask for OTP / PIN / CVV
===questions===
Q: Bank complaint 30 din mein hal na ho to customer kahan jaa sakta hai? || If a bank complaint isn't solved in 30 days, where can the customer go?
* RBI Ombudsman || The RBI Ombudsman
- SEBI || SEBI
- Kahin nahi || Nowhere
> RBI Integrated Ombudsman Scheme 2021. || The RBI Integrated Ombudsman Scheme 2021.

Q: Insurance companies ka regulator? || Who regulates insurance companies?
- RBI || RBI
* IRDAI || IRDAI
- PFRDA || PFRDA
> IRDAI insurance regulate karta hai. || IRDAI regulates insurance.

Q: Customer data bhejne ka sahi tareeka? || The right way to send customer data?
- Personal Gmail || Personal Gmail
- WhatsApp group || A WhatsApp group
* Sirf official, approved channel || Only official, approved channels
> Data leak gambhir compliance breach hai. || A data leak is a serious compliance breach.

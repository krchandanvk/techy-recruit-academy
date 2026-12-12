---
title: Claims aur denials management
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 30% denials, ek pattern
Ek RCM team ke ek client ke 30% claims deny ho rahe the. Har claim ko alag-alag theek kiya ja raha tha. Naye denial analyst ne 3 mahine ke denials Excel pivot mein daale: 60% ek hi reason, "diagnosis inconsistent with procedure", aur zyada tar ek hi doctor ke ek procedure pe. Doctor ko documentation training aur coders ko ek checklist: denial rate 9%. Denials ek-ek nahi, pattern mein solve hote hain.

**Is lesson ke baad aap rejection vs denial, common denial reasons (CARC), appeal process, AR follow-up aur prevention samjhoge.**

## A – Analogy: exam ki copy wapas
Teacher copy wapas deti hai, laal nishaan ke saath "kyun number kate". Aap har baar ek sawaal theek karte ho, ya dekhte ho ki har baar ek hi tarah ki galti ho rahi hai? Denial management = galti ka pattern pakadna.

## M – Chunk 1: Rejection vs denial
| Rejection | Denial |
|---|---|
| Clearinghouse / payer ne process hi nahi kiya (format, missing data) | Process kiya, paisa nahi diya |
| Theek karke dobara bhejo (new claim) | Corrected claim ya appeal |
| Jaise: galat member ID format | Jaise: medical necessity nahi |

## M – Chunk 2: Common denial reasons
| CARC (example) | Matlab | Aam fix |
|---|---|---|
| CO-16 | Information missing / invalid | Data poora karke corrected claim |
| CO-11 | Diagnosis procedure se match nahi | Coding / documentation review |
| CO-50 | Medical necessity nahi | Records ke saath appeal, LCD / NCD check |
| CO-97 | Bundled (alag payment nahi) | NCCI / modifier check |
| CO-29 | Timely filing khatam | Proof of timely submission ho to appeal |
| CO-197 / 15 | Prior authorization nahi | Auth lo / retro-auth try |
(CARC = Claim Adjustment Reason Code; CO = contractual obligation, PR = patient responsibility.)

```callout
{"kind": "remember", "title": "Prevention > appeal", "body": "Har appeal mein samay aur paisa lagta hai. Denials ka pattern dhoondh ke front-end (eligibility, auth), coding aur documentation ko theek karna sabse sasta ilaaj hai."}
```

## M – Chunk 3: Appeal aur AR follow-up
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Denial / ERA padho: reason code", "kind": "start"},
  {"id": "b", "label": "Fix ho sakta hai data / coding mein?", "kind": "decision"},
  {"id": "c", "label": "Corrected claim bhejo"},
  {"id": "d", "label": "Appeal letter + records, deadline ke andar"},
  {"id": "e", "label": "Follow-up (portal / AR call), notes update", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "b", "to": "d", "label": "Nahi"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"}
 ]
}
```
- **AR aging buckets:** 0-30, 31-60, 61-90, 90+ din; purane aur bade claims pehle.
- **AR caller** payer se: claim status, deny reason, kya chahiye, reference number, call notes.

## M – Chunk 4: Metrics aur analysis
- **Denial rate** = denied ÷ submitted; **first-pass rate**; **days in AR**.
- Excel pivot: reason × payer × provider × procedure.
- Root cause → fix owner (front desk, coder, doctor, billing) → recheck agle mahine.

## H – Haath se karo
1. 6 CARC codes ka matlab aur fix apne shabdon mein likho.
2. 30 sample denials ka dataset banao (date, payer, reason, amount, provider).
3. Pivot table se top 3 reasons aur payers nikalo.
4. Ek medical necessity appeal letter ka template likho (dummy data).
5. Ek AR call script likho: payer ko claim status poochhne ke liye.

## J – Summary
- Rejection (process hi nahi) vs denial (paise nahi).
- CARC: CO-16, 11, 50, 97, 29, 197; fix ya appeal.
- AR aging, follow-up calls, notes; deadlines.
- Pattern analysis → root cause → prevention.

## O – Aage kya
Aakhri module: CPC / CCS exam prep aur coder interviews.
===en===
## S – Story: 30% denials, one pattern
One RCM client had 30% of its claims denied. Each claim was being fixed one by one. A new denial analyst put 3 months of denials into an Excel pivot: 60% had the same reason, "diagnosis inconsistent with procedure", mostly for one procedure by one doctor. Documentation training for the doctor and a checklist for the coders: the denial rate fell to 9%. Denials are solved in patterns, not one at a time.

**After this lesson you'll understand rejection vs denial, common denial reasons (CARCs), the appeal process, AR follow-up and prevention.**

## A – Analogy: the marked exam paper
The teacher returns your paper with red marks showing "why you lost marks". Do you fix one question each time, or notice that you keep making the same kind of mistake? Denial management = spotting the pattern.

## M – Chunk 1: Rejection vs denial
| Rejection | Denial |
|---|---|
| The clearinghouse / payer didn't process it (format, missing data) | Processed, but not paid |
| Fix and resend (a new claim) | A corrected claim or an appeal |
| e.g. a wrong member ID format | e.g. no medical necessity |

## M – Chunk 2: Common denial reasons
| CARC (example) | Meaning | Usual fix |
|---|---|---|
| CO-16 | Information missing / invalid | Complete the data and send a corrected claim |
| CO-11 | Diagnosis doesn't match the procedure | Coding / documentation review |
| CO-50 | Not medically necessary | Appeal with records, check the LCD / NCD |
| CO-97 | Bundled (no separate payment) | Check NCCI / modifiers |
| CO-29 | Timely filing expired | Appeal if you have proof of timely submission |
| CO-197 / 15 | No prior authorization | Get the auth / try retro-auth |
(CARC = Claim Adjustment Reason Code; CO = contractual obligation, PR = patient responsibility.)

```callout
{"kind": "remember", "title": "Prevention > appeal", "body": "Every appeal costs time and money. Finding the denial pattern and fixing the front end (eligibility, auth), coding and documentation is the cheapest cure."}
```

## M – Chunk 3: Appeals and AR follow-up
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Read the denial / ERA: reason code", "kind": "start"},
  {"id": "b", "label": "Can it be fixed in the data / coding?", "kind": "decision"},
  {"id": "c", "label": "Send a corrected claim"},
  {"id": "d", "label": "Appeal letter + records, within the deadline"},
  {"id": "e", "label": "Follow up (portal / AR call), update notes", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "b", "to": "d", "label": "No"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"}
 ]
}
```
- **AR aging buckets:** 0-30, 31-60, 61-90, 90+ days; older and bigger claims first.
- The **AR caller** asks the payer: claim status, denial reason, what's needed, a reference number; writes call notes.

## M – Chunk 4: Metrics and analysis
- **Denial rate** = denied ÷ submitted; **first-pass rate**; **days in AR**.
- An Excel pivot: reason × payer × provider × procedure.
- Root cause → a fix owner (front desk, coder, doctor, billing) → recheck next month.

## H – Hands-on
1. Write the meaning and fix of 6 CARC codes in your own words.
2. Build a dataset of 30 sample denials (date, payer, reason, amount, provider).
3. Find the top 3 reasons and payers with a pivot table.
4. Write a template for a medical-necessity appeal letter (dummy data).
5. Write an AR call script for asking a payer about claim status.

## J – Summary
- Rejection (not processed) vs denial (not paid).
- CARCs: CO-16, 11, 50, 97, 29, 197; fix or appeal.
- AR aging, follow-up calls, notes; deadlines.
- Pattern analysis → root cause → prevention.

## O – What's next
The last module: CPC / CCS exam prep and coder interviews.
===cheat-hi===
**Claims aur denials**

- Rejection: process nahi → fix + resend · Denial: paise nahi → corrected / appeal
- CO-16 info missing · CO-11 dx-procedure mismatch · CO-50 medical necessity
- CO-97 bundled · CO-29 timely filing · CO-197 prior auth
- AR aging: 0-30 · 31-60 · 61-90 · 90+
- Denial rate · first-pass rate · days in AR
- Pivot → root cause → prevention
===cheat-en===
**Claims and denials**

- Rejection: not processed → fix + resend · Denial: not paid → corrected / appeal
- CO-16 info missing · CO-11 dx-procedure mismatch · CO-50 medical necessity
- CO-97 bundled · CO-29 timely filing · CO-197 prior auth
- AR aging: 0-30 · 31-60 · 61-90 · 90+
- Denial rate · first-pass rate · days in AR
- Pivot → root cause → prevention
===questions===
Q: Claim payer tak format error ki wajah se process hi nahi hua. Yeh kya hai? || A claim wasn't processed at all because of a format error. What is this?
* Rejection || A rejection
- Denial || A denial
- Payment || A payment
> Rejection theek karke naye claim ki tarah bhejte hain. || A rejection is fixed and resent as a new claim.

Q: CARC CO-50 ka matlab aam taur pe? || What does CARC CO-50 usually mean?
- Information missing || Information missing
* Medical necessity nahi mani gayi || Not deemed medically necessary
- Duplicate claim || A duplicate claim
> Records ke saath appeal ya documentation sudhaar. || Appeal with records or improve the documentation.

Q: Denials kam karne ka sabse prabhavi tareeka? || The most effective way to reduce denials?
- Har denial ka alag appeal || A separate appeal for every denial
* Pattern analysis se root cause theek karna || Fixing root causes through pattern analysis
- Claims kam bhejna || Sending fewer claims
> Prevention appeal se sasta aur tez hai. || Prevention is cheaper and faster than appeals.

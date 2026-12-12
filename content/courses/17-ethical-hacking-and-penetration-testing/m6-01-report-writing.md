---
title: Report writing: finding ko fix tak pahunchana
type: text
minutes: 13
free: false
---
===hi===
## S – Story: shaandaar hack, bekaar report
Ek tester ne ek web app mein 4 serious kamzoriyan dhoondhi, par report mein sirf tool screenshots aur jargon tha. Developers ko samajh nahi aaya kya fix karna hai, management ko risk samajh nahi aaya: 3 mahine tak kuch fix nahi hua. Doosri baar usne har finding ko "kya, kahan, impact, kaise reproduce, kaise fix" format mein likha: 2 hafte mein sab fix. Client report hi khareedta hai.

**Is lesson ke baad aap pentest report ka structure, executive summary, finding template, severity rating, evidence aur retest samjhoge.**

## A – Analogy: doctor ki report
Doctor patient ko sirf X-ray nahi deta. Diagnosis, kitna serious, kya dawa, kab dobara aana: yahi report hai.

## M – Chunk 1: Report structure
```mindmap
{
 "center": "Pentest report",
 "branches": [
  {"label": "Executive summary", "children": ["Overall risk", "Top 3 issues, business bhasha"]},
  {"label": "Scope & method", "children": ["Targets, dates", "Approach, limits"]},
  {"label": "Findings", "children": ["Severity se sorted", "Detailed template"]},
  {"label": "Appendix", "children": ["Tools, raw output", "Cleanup notes"]}
 ]
}
```

## M – Chunk 2: Finding template
| Field | Kya likhna |
|---|---|
| Title | "IDOR in /api/orders lets users view other users' orders" |
| Severity | Critical / High / Medium / Low (+ CVSS) |
| Affected asset | URL / IP / endpoint |
| Description | Kya galat hai, simple bhasha |
| Impact | Business ko kya nuksaan ho sakta |
| Steps to reproduce | Numbered, test accounts ke saath |
| Evidence | Request / response, screenshot (sensitive data mask) |
| Recommendation | Specific fix + reference (OWASP cheat sheet) |

## M – Chunk 3: Executive summary
- 1 page, non-technical: overall posture, kitne Critical / High / Medium / Low.
- Top 3 risks aur unka business impact (data leak, fraud, downtime).
- Priority roadmap: abhi fix, 30 din, 90 din.

## M – Chunk 4: Retest aur closure
- Client fix ke baad **retest**: har finding status (fixed / partially / open).
- Report confidential: encrypted share, limited recipients.
- Evidence aur data engagement ke baad agreed time pe delete.

```callout
{"kind": "tip", "title": "Likhne ka niyam", "body": "Har finding aise likho ki ek developer bina aapse baat kiye reproduce aur fix kar sake, aur ek manager 30 second mein risk samajh le."}
```

## H – Haath se karo
1. Apne mini project ke 3 findings ko upar ke template mein likho.
2. CVSS calculator (FIRST) se har ek ka score banao.
3. 1-page executive summary likho.
4. Ek finding ki screenshots mein sensitive data mask karo.
5. Retest section ka format banao.

## J – Summary
- Executive summary, scope & method, findings, appendix.
- Finding: title, severity, asset, description, impact, steps, evidence, fix.
- Business bhasha, priority roadmap.
- Retest, confidentiality, data deletion.

## O – Aage kya
Capstone: poora practice-lab pentest aur professional report.
===en===
## S – Story: a brilliant hack, a useless report
A tester found 4 serious weaknesses in a web app, but the report had only tool screenshots and jargon. Developers didn't understand what to fix, management didn't understand the risk: nothing was fixed for 3 months. The second time he wrote every finding in a "what, where, impact, how to reproduce, how to fix" format: everything was fixed in 2 weeks. The client is really buying the report.

**After this lesson you'll understand the structure of a pentest report, the executive summary, the finding template, severity ratings, evidence and retesting.**

## A – Analogy: a doctor's report
A doctor doesn't just hand the patient an X-ray. The diagnosis, how serious it is, which medicine, when to come back: that's the report.

## M – Chunk 1: Report structure
```mindmap
{
 "center": "Pentest report",
 "branches": [
  {"label": "Executive summary", "children": ["Overall risk", "Top 3 issues in business language"]},
  {"label": "Scope & method", "children": ["Targets, dates", "Approach, limitations"]},
  {"label": "Findings", "children": ["Sorted by severity", "Detailed template"]},
  {"label": "Appendix", "children": ["Tools, raw output", "Clean-up notes"]}
 ]
}
```

## M – Chunk 2: The finding template
| Field | What to write |
|---|---|
| Title | "IDOR in /api/orders lets users view other users' orders" |
| Severity | Critical / High / Medium / Low (+ CVSS) |
| Affected asset | URL / IP / endpoint |
| Description | What's wrong, in plain language |
| Impact | What harm it could do the business |
| Steps to reproduce | Numbered, with test accounts |
| Evidence | Request / response, screenshots (sensitive data masked) |
| Recommendation | A specific fix + reference (OWASP cheat sheet) |

## M – Chunk 3: The executive summary
- 1 page, non-technical: overall posture, how many Critical / High / Medium / Low.
- The top 3 risks and their business impact (data leaks, fraud, downtime).
- A priority roadmap: fix now, in 30 days, in 90 days.

## M – Chunk 4: Retest and closure
- **Retest** after the client fixes: a status for each finding (fixed / partially / open).
- The report is confidential: encrypted sharing, limited recipients.
- Delete evidence and data at the agreed time after the engagement.

```callout
{"kind": "tip", "title": "The writing rule", "body": "Write every finding so a developer can reproduce and fix it without talking to you, and a manager can grasp the risk in 30 seconds."}
```

## H – Hands-on
1. Write 3 findings from your mini project in the template above.
2. Score each with the CVSS calculator (FIRST).
3. Write a 1-page executive summary.
4. Mask the sensitive data in one finding's screenshots.
5. Build the format for a retest section.

## J – Summary
- Executive summary, scope & method, findings, appendix.
- Finding: title, severity, asset, description, impact, steps, evidence, fix.
- Business language, a priority roadmap.
- Retest, confidentiality, data deletion.

## O – What's next
The capstone: a full practice-lab pentest and a professional report.
===cheat-hi===
**Report writing**

- Executive summary · scope & method · findings · appendix
- Finding: title · severity (CVSS) · asset · description · impact · steps · evidence · fix
- Business bhasha · top 3 risks · roadmap (abhi / 30 / 90 din)
- Sensitive data mask
- Retest · confidential share · data delete
===cheat-en===
**Report writing**

- Executive summary · scope & method · findings · appendix
- Finding: title · severity (CVSS) · asset · description · impact · steps · evidence · fix
- Business language · top 3 risks · roadmap (now / 30 / 90 days)
- Mask sensitive data
- Retest · confidential sharing · data deletion
===questions===
Q: Executive summary kiske liye likha jaata hai? || Who is the executive summary written for?
- Sirf developers || Only developers
* Management / non-technical decision makers || Management / non-technical decision makers
- Attackers || Attackers
> Business bhasha mein risk aur priority. || Risk and priority in business language.

Q: Finding mein "steps to reproduce" kyun zaroori? || Why are "steps to reproduce" important in a finding?
* Developer khud issue dekh ke fix verify kar sake || So a developer can see the issue and verify the fix themselves
- Report lamba dikhe || To make the report look long
- Zaroori nahi || They aren't needed
> Reproduce na ho to fix mushkil. || Without reproduction, fixing is hard.

Q: Client ke fix ke baad kya karna chahiye? || What should happen after the client's fixes?
- Kuch nahi || Nothing
* Retest aur har finding ka status update || A retest and a status update for each finding
- Nayi company dhoondo || Find a new company
> Retest se confirm hota hai ki fix kaam kar raha. || A retest confirms the fix works.

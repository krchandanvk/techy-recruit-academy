---
title: ATS aur submission tracker: har candidate ka hisaab
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek candidate do baar submit
Recruiter Imran aur uske colleague ne ek hi candidate alag-alag din client ko bhej diya. Client ne poocha "aapki team mein coordination hai?" Uske baad team ne rule banaya: har candidate pehle ATS / tracker mein, duplicate check ke baad hi submission.

**Is lesson ke baad aap ATS ka kaam, submission tracker ke columns, candidate stages, aur ek professional submission email likhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "ATS kya hai, Excel?"},
  {"character": "guru", "mood": "explaining", "say": "Applicant Tracking System: candidates, jobs, stages aur notes ek jagah. Chhoti teams Excel / Sheet se bhi chalati hain."},
  {"character": "chintu", "mood": "surprised", "say": "Toh tool se zyada process important?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Har update usi din, har candidate ek baar."}
 ]
}
```

## A – Analogy: courier tracking
Parcel kahan hai, har step pe scan hota hai: picked, in transit, delivered. ATS mein candidate bhi har stage pe "scan" hota hai.

## M – Chunk 1: Candidate stages
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Sourced", "kind": "start"},
  {"id": "b", "label": "Screened"},
  {"id": "c", "label": "Submitted"},
  {"id": "d", "label": "Interview (L1 / L2 / HR)"},
  {"id": "e", "label": "Offered"},
  {"id": "f", "label": "Joined / Dropped / Rejected", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Submission tracker ke columns
| Column | Kyun |
|---|---|
| Candidate naam, phone / email | Contact (sirf team ke andar) |
| Job ID / client | Kis requirement ke liye |
| Total / relevant experience | Fit dikhana |
| CTC, ECTC, notice | Offer planning |
| Location | Relocation |
| Source | Naukri / LinkedIn / referral |
| Stage + date | Pipeline status |
| Recruiter | Ownership, duplicate check |
| Feedback / next step | Follow-up |

## M – Chunk 3: Submission email
```callout
{
 "kind": "example",
 "title": "Submission format",
 "body": "Subject: Data Analyst (JD-104): Rohit S., 3.5 yrs. Body: Hi Anita, please find Rohit's profile. Highlights: SQL (window functions), Power BI dashboards for a BFSI client, 3.5 yrs. CTC 6.5 L, ECTC 8.5 L, notice 30 days, Bengaluru hybrid OK. Available for interview Tue-Thu. CV attached."
}
```

```mindmap
{
 "center": "Accha submission",
 "branches": [
  {"label": "Fit", "children": ["Must-have skills top pe", "Ek-do line kyun fit"]},
  {"label": "Facts", "children": ["CTC, ECTC, notice, location", "Interview availability"]},
  {"label": "CV", "children": ["Updated, saaf naam se", "Candidate ki consent se share"]},
  {"label": "Rules", "children": ["Duplicate check pehle", "Ek candidate ek client ko ek baar"]}
 ]
}
```

## H – Hands-on
**Worked example.** Naya candidate aaya. Tracker mein phone / email se search: pehle se "Submitted, Client A, 12 Nov" hai. Matlab Client A ko dobara nahi bhejna.

**Aapki baari.**
1. Google Sheet mein 10 columns ka submission tracker banao.
2. 5 dummy candidates daalo, alag stages mein.
3. Ek candidate ka submission email likho (subject + 5 line).

## J – Summary
- ATS / tracker: candidates, jobs, stages, notes ek jagah.
- Stages: sourced → screened → submitted → interview → offered → joined / dropped.
- Columns: contact, job, experience, CTC/ECTC/notice, location, source, stage, recruiter.
- Submission: clear subject, highlights, facts, consent ke saath CV; duplicate check.
## O – Aage kya
Agla lesson: **Mini project**: ek job ke 5 profiles source aur screen karo.
===en===
## S – Story: one candidate submitted twice
Recruiter Imran and a colleague sent the same candidate to a client on different days. The client asked, "Does your team coordinate?" After that the team set a rule: every candidate goes into the ATS / tracker first, and is submitted only after a duplicate check.

**After this lesson you'll know what an ATS does, the submission tracker columns, candidate stages, and how to write a professional submission email.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "What's an ATS, Excel?"},
  {"character": "guru", "mood": "explaining", "say": "Applicant Tracking System: candidates, jobs, stages and notes in one place. Small teams use Excel or Sheets too."},
  {"character": "chintu", "mood": "surprised", "say": "So process matters more than the tool?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. Update the same day, each candidate once."}
 ]
}
```

## A – Analogy: courier tracking
A parcel is scanned at every step: picked, in transit, delivered. In an ATS, a candidate is "scanned" at every stage too.

## M – Chunk 1: Candidate stages
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Sourced", "kind": "start"},
  {"id": "b", "label": "Screened"},
  {"id": "c", "label": "Submitted"},
  {"id": "d", "label": "Interview (L1 / L2 / HR)"},
  {"id": "e", "label": "Offered"},
  {"id": "f", "label": "Joined / Dropped / Rejected", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Submission tracker columns
| Column | Why |
|---|---|
| Candidate name, phone / email | Contact (within the team only) |
| Job ID / client | Which requirement |
| Total / relevant experience | Show fit |
| CTC, ECTC, notice | Offer planning |
| Location | Relocation |
| Source | Naukri / LinkedIn / referral |
| Stage + date | Pipeline status |
| Recruiter | Ownership, duplicate check |
| Feedback / next step | Follow-up |

## M – Chunk 3: The submission email
```callout
{
 "kind": "example",
 "title": "Submission format",
 "body": "Subject: Data Analyst (JD-104): Rohit S., 3.5 yrs. Body: Hi Anita, please find Rohit's profile. Highlights: SQL (window functions), Power BI dashboards for a BFSI client, 3.5 yrs. CTC 6.5 L, ECTC 8.5 L, notice 30 days, Bengaluru hybrid OK. Available for interview Tue-Thu. CV attached."
}
```

```mindmap
{
 "center": "A good submission",
 "branches": [
  {"label": "Fit", "children": ["Must-have skills at the top", "A line or two on why they fit"]},
  {"label": "Facts", "children": ["CTC, ECTC, notice, location", "Interview availability"]},
  {"label": "CV", "children": ["Updated, clearly named", "Shared with the candidate's consent"]},
  {"label": "Rules", "children": ["Duplicate check first", "One candidate, one client, once"]}
 ]
}
```

## H – Hands-on
**Worked example.** A new candidate comes in. Searching the tracker by phone / email shows "Submitted, Client A, 12 Nov". So don't send them to Client A again.

**Your turn.**
1. Build a 10-column submission tracker in Google Sheets.
2. Add 5 dummy candidates at different stages.
3. Write a submission email for one candidate (subject + 5 lines).

## J – Summary
- ATS / tracker: candidates, jobs, stages and notes in one place.
- Stages: sourced → screened → submitted → interview → offered → joined / dropped.
- Columns: contact, job, experience, CTC/ECTC/notice, location, source, stage, recruiter.
- Submission: clear subject, highlights, facts, CV with consent; check duplicates.
## O – What's next
Next lesson: **Mini project**: source and screen 5 profiles for one job.
===cheat-hi===
**ATS aur tracker**

- Sourced → Screened → Submitted → Interview → Offered → Joined
- Columns: contact, job, exp, CTC/ECTC/notice, source, stage
- Duplicate check pehle
- Subject: Role (JD-ID): Naam, exp
- Consent ke saath CV share
===cheat-en===
**ATS and tracker**

- Sourced → Screened → Submitted → Interview → Offered → Joined
- Columns: contact, job, exp, CTC/ECTC/notice, source, stage
- Duplicate check first
- Subject: Role (JD-ID): Name, exp
- Share CVs with consent
===questions===
Q: Submission se pehle tracker mein kya check karna? || What to check in the tracker before submitting?
* Duplicate: pehle kisi ne submit to nahi kiya || Duplicates: hasn't someone submitted already
- Candidate ka favourite colour || The candidate's favourite colour
- Kuch nahi || Nothing
> Ek candidate ek client ko ek hi baar. || One candidate, one client, once.

Q: ATS ka full form? || What does ATS stand for?
- Automatic Test System || Automatic Test System
* Applicant Tracking System || Applicant Tracking System
- All Talent Search || All Talent Search
> Candidates aur stages track karne ka system. || A system to track candidates and stages.

Q: Submission email mein kya zaroor ho? || What must a submission email include?
- Sirf CV attach, koi text nahi || Just the CV, no text
- Candidate ka poora salary slip || The candidate's full salary slip
* Highlights, CTC/ECTC, notice, location, availability || Highlights, CTC/ECTC, notice, location, availability
> Hiring manager ko ek nazar mein fit dikhna chahiye. || The hiring manager should see the fit at a glance.

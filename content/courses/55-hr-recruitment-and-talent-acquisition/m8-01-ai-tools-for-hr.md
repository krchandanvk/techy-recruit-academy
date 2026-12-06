---
title: AI tools for HR: JD, Boolean, outreach aur screening mein AI
type: text
minutes: 12
free: false
---
===hi===
## S – Story: 2 ghante ka kaam 20 minute mein
Recruiter Sneha ko ek din mein 3 naye roles mile. Pehle JD samajhne aur strings banane mein aadha din jaata. Is baar usne AI assistant se har JD ka must-have summary, 3 Boolean strings aur 2 outreach drafts banwaye, phir khud check karke sudhaare. Dopahar tak sourcing shuru. AI ne kaam tez kiya, faisla Sneha ne liya.

**Is lesson ke baad aap recruitment mein AI ke kaam ke use cases, achhe prompts, aur AI ki limits aur safety rules jaanoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "AI recruiter ki job le lega?"},
  {"character": "guru", "mood": "explaining", "say": "AI drafting aur summary tez karta hai. Rishta, judgement aur closing insaan karta hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh AI se resume screen karwa doon?"},
  {"character": "guru", "mood": "happy", "say": "Help le sakte ho, par final decision aur bias check aapka. Aur candidate data AI mein soch-samajh ke."}
 ]
}
```

## A – Analogy: calculator
Calculator hisaab tez karta hai, par kya jodna hai yeh aap decide karte ho. AI recruiter ka calculator hai.

## M – Chunk 1: Use cases
```mindmap
{
 "center": "AI in recruiting",
 "branches": [
  {"label": "JD", "children": ["Must-have summary", "Inclusive JD rewrite"]},
  {"label": "Sourcing", "children": ["Boolean strings, synonyms", "Target company list ideas"]},
  {"label": "Outreach", "children": ["Personalised message drafts", "Follow-up variations"]},
  {"label": "Screening", "children": ["Role-wise screening sawaal", "Notes ko format mein badalna"]}
 ]
}
```

## M – Chunk 2: Achhe prompts
| Kaam | Prompt example |
|---|---|
| JD summary | "Is JD ke must-have aur good-to-have alag karo, 5 bullet mein: [JD]" |
| Boolean | "Naukri ke liye Boolean string banao: role Data Analyst, skills SQL, Power BI; synonyms include karo; interns exclude." |
| Outreach | "Is candidate summary ke liye 60 shabd ka LinkedIn message likho, friendly, salary range 8-10 LPA mention: [summary bina naam / contact]" |
| Screening | "Inside Sales role ke liye 8 screening sawaal do, 2 red-flag sawaal ke saath." |

```callout
{
 "kind": "tip",
 "title": "Prompt formula",
 "body": "Role + kaam + format + limit + context. Jaise: 'Tum ek IT recruiter ho. Is JD se 3 Boolean strings banao, ek line har string, Naukri ke liye.'"
}
```

## M – Chunk 3: Limits aur safety
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "AI se draft lo", "kind": "start"},
  {"id": "b", "label": "Facts check: skills, salary, company details"},
  {"id": "c", "label": "Bias check: umar, gender, college pe judgement nahi"},
  {"id": "d", "label": "Data check: candidate ka personal data share kiya?", "kind": "decision"},
  {"id": "e", "label": "Apni bhasha mein final, phir use karo", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Safe"}
 ]
}
```

- AI galat facts bana sakta hai: salary, company info hamesha verify karo.
- Candidate ka phone, email, address public AI tools mein mat daalo; company ki policy follow karo.
- Final shortlist / reject ka faisla insaan ka, reason ke saath.

## H – Hands-on
**Worked example.** Prompt: "Is JD se 3 Boolean strings (Naukri, LinkedIn, Google X-ray) banao: [JD]". Output mein ek string mein bracket galat tha; recruiter ne sudhaar ke test kiya.

**Aapki baari.**
1. Ek JD pe AI se must-have summary aur 2 Boolean strings banwao; dono test karke sudhaaro.
2. Bina naam / contact ke ek candidate summary se outreach draft banwao, apni bhasha mein edit karo.
3. AI ke 3 galat ya biased output ke examples socho aur kaise pakadoge, likho.

## J – Summary
- Use: JD summary, Boolean, outreach drafts, screening sawaal, notes format.
- Prompt: role + kaam + format + limit + context.
- Hamesha facts aur bias check; personal data AI mein nahi.
- AI draft karta hai, recruiter decide karta hai.
## O – Aage kya
Agla lesson: **Capstone**: ek job ka full sourcing, 25 profiles aur submission tracker.
===en===
## S – Story: 2 hours of work in 20 minutes
Recruiter Sneha got 3 new roles in one day. Understanding JDs and building strings used to take half a day. This time she had an AI assistant produce a must-have summary, 3 Boolean strings and 2 outreach drafts for each JD, then checked and fixed them herself. Sourcing began by afternoon. AI made the work faster; Sneha made the decisions.

**After this lesson you'll know useful AI use cases in recruiting, good prompts, and AI's limits and safety rules.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Will AI take recruiters' jobs?"},
  {"character": "guru", "mood": "explaining", "say": "AI speeds up drafting and summaries. Relationships, judgement and closing are human."},
  {"character": "priya", "mood": "surprised", "say": "So let AI screen resumes?"},
  {"character": "guru", "mood": "happy", "say": "Use its help, but the final decision and bias check are yours. And think before putting candidate data into AI."}
 ]
}
```

## A – Analogy: a calculator
A calculator speeds up arithmetic, but you decide what to add. AI is a recruiter's calculator.

## M – Chunk 1: Use cases
```mindmap
{
 "center": "AI in recruiting",
 "branches": [
  {"label": "JD", "children": ["Must-have summary", "Inclusive JD rewrite"]},
  {"label": "Sourcing", "children": ["Boolean strings, synonyms", "Target company list ideas"]},
  {"label": "Outreach", "children": ["Personalised message drafts", "Follow-up variations"]},
  {"label": "Screening", "children": ["Role-specific screening questions", "Turn notes into a format"]}
 ]
}
```

## M – Chunk 2: Good prompts
| Task | Prompt example |
|---|---|
| JD summary | "Separate the must-haves and good-to-haves in this JD, in 5 bullets: [JD]" |
| Boolean | "Build a Naukri Boolean string: role Data Analyst, skills SQL, Power BI; include synonyms; exclude interns." |
| Outreach | "Write a 60-word friendly LinkedIn message for this candidate summary, mentioning a range of 8-10 LPA: [summary without name / contact]" |
| Screening | "Give 8 screening questions for an Inside Sales role, including 2 red-flag questions." |

```callout
{
 "kind": "tip",
 "title": "Prompt formula",
 "body": "Role + task + format + limit + context. For example: 'You are an IT recruiter. From this JD build 3 Boolean strings for Naukri, one line each.'"
}
```

## M – Chunk 3: Limits and safety
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Get a draft from AI", "kind": "start"},
  {"id": "b", "label": "Fact check: skills, salary, company details"},
  {"id": "c", "label": "Bias check: no judging on age, gender, college"},
  {"id": "d", "label": "Data check: was personal data shared?", "kind": "decision"},
  {"id": "e", "label": "Finalise in your words, then use", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Safe"}
 ]
}
```

- AI can invent facts: always verify salary and company information.
- Don't put candidates' phone, email or address into public AI tools; follow company policy.
- The final shortlist or reject decision is human, with a reason.

## H – Hands-on
**Worked example.** Prompt: "From this JD build 3 Boolean strings (Naukri, LinkedIn, Google X-ray): [JD]". One string in the output had a wrong bracket; the recruiter fixed and tested it.

**Your turn.**
1. Have AI make a must-have summary and 2 Boolean strings for a JD; test and fix both.
2. Have AI draft outreach from a candidate summary without name / contact; edit it into your own words.
3. Think of 3 examples of wrong or biased AI output and write how you'd catch them.

## J – Summary
- Uses: JD summaries, Boolean, outreach drafts, screening questions, note formatting.
- Prompt: role + task + format + limit + context.
- Always check facts and bias; no personal data into AI.
- AI drafts, the recruiter decides.
## O – What's next
Next lesson: **Capstone**: full sourcing for one job, 25 profiles and a submission tracker.
===cheat-hi===
**AI for HR**

- JD summary · Boolean · Outreach · Screening sawaal
- Prompt: role + kaam + format + limit + context
- Facts verify karo
- Bias check
- Personal data AI mein nahi
===cheat-en===
**AI for HR**

- JD summary · Boolean · Outreach · Screening questions
- Prompt: role + task + format + limit + context
- Verify facts
- Check for bias
- No personal data into AI
===questions===
Q: AI se bani Boolean string ke saath kya karein? || What should you do with an AI-made Boolean string?
- Bina dekhe use karo || Use it unchecked
* Test karo aur galti sudhaaro || Test it and fix errors
- Delete kar do || Delete it
> AI galti kar sakta hai; recruiter verify kare. || AI can err; the recruiter verifies.

Q: Public AI tool mein kya nahi daalna chahiye? || What shouldn't go into a public AI tool?
* Candidate ka phone, email, address || A candidate's phone, email, address
- Generic JD text || Generic JD text
- Skill ke synonyms || Skill synonyms
> Personal data privacy aur company policy ka maamla hai. || Personal data is a privacy and policy matter.

Q: Final shortlist ka faisla kaun le? || Who makes the final shortlist decision?
- AI || AI
* Recruiter / hiring manager || The recruiter / hiring manager
- Candidate || The candidate
> AI madad karta hai, decision insaan ka. || AI helps; the decision is human.

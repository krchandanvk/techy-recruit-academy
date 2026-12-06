---
title: AI testing tools aur QA career
type: text
minutes: 15
free: false
---
===hi===
## S – Story: AI ne 80 test cases likhe, 12 galat
Ek QA lead ne ChatGPT se ek naye "refund" feature ke 80 test cases likhwaye: 10 minute mein. Review mein pata chala ki 12 test cases ek aise rule pe the jo requirement mein tha hi nahi, aur 2 zaroori edge cases (partial refund, 30 din ki limit) gayab the. Usne AI ka draft rakha, galat hataye, missing jode. Kaam 2 din se 3 ghante ka hua. AI tester ki speed badhata hai, **requirement ki samajh aur judgement tester ka hi rehta hai**.

**Is lesson ke baad aap testing mein AI kahan use karein samjhoge, achhe testing prompts likh paoge, aur QA career path aur interview ki taiyaari kar paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "AI test likh dega toh testers ki zaroorat khatam?"},
  {"character": "guru", "mood": "explaining", "say": "AI draft deta hai. Kya test karna zaroori hai, kya galat hai, kya missing hai: yeh tester tay karta hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh AI seekhna padega?"},
  {"character": "guru", "mood": "happy", "say": "Haan. AI use karne wala tester zyada kaam, zyada achha karta hai."}
 ]
}
```

## A – Analogy: calculator aur accountant
Calculator hisaab tez karta hai, par kaunsa number kahan lagana hai, accountant jaanta hai. AI tester ka calculator hai.

## M – Chunk 1: Testing mein AI kahan
```mindmap
{
 "center": "AI in testing",
 "branches": [
  {"label": "Test design", "children": ["Requirement se test case draft", "Edge cases ke ideas", "Test data (fake naam, address)"]},
  {"label": "Automation", "children": ["Playwright code draft", "Locator/error samjhana", "Copilot jaise code assistants"]},
  {"label": "Reports", "children": ["Bug report ka saaf language", "Test summary"]},
  {"label": "AI tools in products", "children": ["Self-healing locators", "Visual testing", "Codegen + AI suggestions"]}
 ]
}
```

## M – Chunk 2: Achha testing prompt
**Role + feature + rules + format + kya avoid**

```callout
{
 "kind": "example",
 "title": "Prompt",
 "body": "Aap ek senior QA engineer ho. Feature: login, email + password; password 8-16 characters, 5 galat try ke baad account 15 minute lock. 15 test cases banao: positive, negative, boundary, security. Table format: ID, title, steps, test data, expected result, priority. Sirf yahi rules use karo jo maine diye; koi naya rule mat banao."
}
```

**Phir check karo:** har test requirement se match? Boundary (7, 8, 16, 17 characters; 5th aur 6th try) hain? Duplicate? Security (SQL injection input, password visible nahi)?

**AI ke saath kabhi nahi:** company ka confidential code, asli customer data, passwords ya API keys public AI tools mein paste karna. Company ki AI policy follow karo.

## M – Chunk 3: QA career aur interview
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "0-2 saal: QA / Manual Test Engineer (test cases, bugs, API, SQL)", "kind": "start"},
  {"id": "b", "label": "2-4 saal: Automation Tester / SDET (Playwright/Selenium, CI)"},
  {"id": "c", "label": "4-7 saal: Senior QA, Test Lead (strategy, team)"},
  {"id": "d", "label": "Aage: QA Manager, Performance/Security testing, DevOps", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

**Interview ke common sawaal (taiyaar rakho):**
- STLC ke steps; smoke vs sanity vs regression; severity vs priority (example ke saath)
- Login page ke 10 test cases bolo
- Bug life cycle; "Cannot reproduce" bug pe kya karoge
- Postman: status codes, ek assertion likho
- SQL: duplicate dhoondho, JOIN
- Playwright: locators, auto-wait, POM kyun
- "Developer bug maanne se mana kare toh?" (saboot, requirement, shaant baat)

**Certification (optional):** ISTQB Foundation Level QA jobs mein jaana-maana hai; current fees aur format ISTQB/board ki website pe dekho.

## H – Haath se karo
**Worked example.** Feature "Forgot password": AI se 12 test cases draft → review: 2 galat (requirement mein SMS nahi, sirf email), 1 duplicate hataya, 3 jode (link expiry, purana link dobara, naya password = purana). Final 12, sab requirement se traced.

**Aapki baari.**
1. Formula se ek prompt likho "Checkout coupon" feature ke liye, 10 test cases ke liye.
2. AI output review karo: 3 sudhaar likho (galat, duplicate, missing).
3. Upar ke 8 interview sawaalon ke apne jawab 2-3 line mein likho.

## J – Summary
- AI: test case draft, edge ideas, test data, automation code, report language.
- Prompt: role + feature + rules + format + "naya rule mat banao"; phir review.
- Confidential data/code public AI mein nahi.
- Career: QA → Automation/SDET → Lead → Manager/specialist; interview topics taiyaar.
## O – Aage kya
Agla lesson: **Capstone**: e-commerce site ka poora test suite. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: AI wrote 80 test cases, 12 were wrong
A QA lead had ChatGPT write 80 test cases for a new "refund" feature in 10 minutes. Review showed 12 test cases were based on a rule that wasn't in the requirement, and 2 important edge cases (partial refunds, the 30-day limit) were missing. She kept the AI draft, removed the wrong ones and added the missing ones. Two days of work took 3 hours. AI speeds up testers; **understanding the requirement and judgement stay with the tester**.

**After this lesson you'll understand where to use AI in testing, write good testing prompts, and prepare for the QA career path and interviews.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "If AI writes tests, will testers still be needed?"},
  {"character": "guru", "mood": "explaining", "say": "AI writes a draft. What must be tested, what's wrong, what's missing: the tester decides that."},
  {"character": "priya", "mood": "surprised", "say": "So I should learn AI?"},
  {"character": "guru", "mood": "happy", "say": "Yes. A tester who uses AI does more, and does it better."}
 ]
}
```

## A – Analogy: the calculator and the accountant
A calculator speeds up arithmetic, but the accountant knows which number goes where. AI is the tester's calculator.

## M – Chunk 1: Where AI helps in testing
```mindmap
{
 "center": "AI in testing",
 "branches": [
  {"label": "Test design", "children": ["Draft test cases from requirements", "Edge case ideas", "Test data (fake names, addresses)"]},
  {"label": "Automation", "children": ["Draft Playwright code", "Explain locators/errors", "Code assistants like Copilot"]},
  {"label": "Reports", "children": ["Clearer bug report language", "Test summaries"]},
  {"label": "AI in tools", "children": ["Self-healing locators", "Visual testing", "Codegen + AI suggestions"]}
 ]
}
```

## M – Chunk 2: A good testing prompt
**Role + feature + rules + format + what to avoid**

```callout
{
 "kind": "example",
 "title": "Prompt",
 "body": "You are a senior QA engineer. Feature: login with email + password; passwords 8-16 characters; the account locks for 15 minutes after 5 wrong tries. Write 15 test cases: positive, negative, boundary, security. Table format: ID, title, steps, test data, expected result, priority. Use only the rules I gave; don't invent new ones."
}
```

**Then check:** does each test match the requirement? Are the boundaries there (7, 8, 16, 17 characters; the 5th and 6th tries)? Duplicates? Security (SQL injection input, password not shown)?

**Never with AI:** pasting company-confidential code, real customer data, passwords or API keys into public AI tools. Follow your company's AI policy.

## M – Chunk 3: The QA career and interviews
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "0-2 yrs: QA / Manual Test Engineer (test cases, bugs, API, SQL)", "kind": "start"},
  {"id": "b", "label": "2-4 yrs: Automation Tester / SDET (Playwright/Selenium, CI)"},
  {"id": "c", "label": "4-7 yrs: Senior QA, Test Lead (strategy, team)"},
  {"id": "d", "label": "Beyond: QA Manager, performance/security testing, DevOps", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

**Common interview questions (prepare these):**
- STLC steps; smoke vs sanity vs regression; severity vs priority (with examples)
- Give 10 test cases for a login page
- The bug life cycle; what you do with a "Cannot reproduce" bug
- Postman: status codes, write one assertion
- SQL: find duplicates, a JOIN
- Playwright: locators, auto-wait, why POM
- "What if a developer refuses to accept a bug?" (evidence, the requirement, a calm conversation)

**Certification (optional):** ISTQB Foundation Level is well known in QA hiring; check current fees and format on the ISTQB/board website.

## H – Hands-on
**Worked example.** Feature "Forgot password": 12 AI-drafted test cases → review: 2 wrong (the requirement has no SMS, only email), 1 duplicate removed, 3 added (link expiry, reusing an old link, new password = old password). Final 12, all traced to the requirement.

**Your turn.**
1. Using the formula, write a prompt for 10 test cases for a "checkout coupon" feature.
2. Review the AI output: list 3 fixes (wrong, duplicate, missing).
3. Write your own 2-3 line answers to the 8 interview questions above.

## J – Summary
- AI: draft test cases, edge ideas, test data, automation code, report language.
- Prompt: role + feature + rules + format + "don't invent rules"; then review.
- No confidential data/code in public AI tools.
- Career: QA → Automation/SDET → Lead → Manager/specialist; prepare interview topics.
## O – What's next
Next lesson: **Capstone**: a complete test suite for an e-commerce site. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**AI + career**

- AI: test case draft · edge ideas · test data · code · reports
- Prompt: role + feature + rules + format + "naya rule nahi"
- Review: requirement match · boundaries · duplicate · security
- Confidential data AI mein nahi
- QA → Automation/SDET → Lead → Manager
- ISTQB Foundation (optional)
===cheat-en===
**AI + career**

- AI: test case drafts · edge ideas · test data · code · reports
- Prompt: role + feature + rules + format + "no new rules"
- Review: requirement match · boundaries · duplicates · security
- No confidential data in AI tools
- QA → Automation/SDET → Lead → Manager
- ISTQB Foundation (optional)
===questions===
Q: AI ne test cases likhe. Use karne se pehle kya karna zaroori hai? || AI wrote test cases. What must you do before using them?
- Seedha chala do || Run them as is
* Requirement se match, missing aur galat cases ke liye review || Review against the requirement for missing and wrong cases
- Delete kar do || Delete them
> AI aise rules bana sakta hai jo requirement mein nahi. || AI can invent rules that aren't in the requirement.

Q: Public AI tool mein kya paste nahi karna chahiye? || What should you not paste into a public AI tool?
* Asli customer data aur confidential code || Real customer data and confidential code
- Public requirement ka summary || A summary of a public requirement
- Practice site ka naam || A practice site's name
> Privacy aur company policy ka dhyan. || Mind privacy and company policy.

Q: Manual tester ke baad aam agla career step? || The usual next career step after manual tester?
- HR Manager || HR Manager
* Automation Tester / SDET || Automation Tester / SDET
- Graphic Designer || Graphic Designer
> Automation skills se growth aur salary dono badhte hain. || Automation skills boost both growth and pay.

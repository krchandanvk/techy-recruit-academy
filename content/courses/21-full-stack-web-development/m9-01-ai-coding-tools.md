---
title: AI coding tools: tez, par samajh ke
type: text
minutes: 14
free: false
---
===hi===
## S – Story: AI se project bana, interview mein fail
Rohit ne AI tool se 2 din mein poora project banwa liya. Interview mein poochha: "Yeh middleware kya karta hai? Isme bug hai, theek karo." Woh code samajh hi nahi paaya. Uski dost Ananya ne bhi AI use kiya, par har suggestion padh ke, test karke aur samajh ke. Interview mein usne apna code confidently samjhaya aur job mili. AI tool se speed milti hai; samajh aapki honi chahiye.

**Is lesson ke baad aap AI coding tools ke types, achhe prompts, AI se debug / test / refactor karwana, AI code review karna, aur security / honesty ke rules seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "AI sab code likh dega, mujhe seekhne ki zarurat nahi!"},
  {"character": "guru", "mood": "explaining", "say": "AI tez junior jaisa hai: madad karta hai, par galti bhi karta hai."},
  {"character": "chintu", "mood": "thinking", "say": "To use kaise karun?"},
  {"character": "guru", "mood": "happy", "say": "Aap driver, AI co-pilot. Har line padho, test karo, samjho."}
 ]
}
```

## A – Analogy: GPS vs raasta jaanna
GPS se tez pahunchte ho, par agar network gaya aur raasta pata nahi to fas gaye. AI coding tool GPS hai: use karo, par raasta (fundamentals) khud jaano.

## M – Chunk 1: Tools ke types
| Type | Kya karta hai | Examples |
|---|---|---|
| Editor autocomplete / chat | Line / function suggest, code samjhana | GitHub Copilot, Cursor, Codeium |
| Chat assistants | Concept samjhana, debug, design | Claude, ChatGPT, Gemini |
| Coding agents | Kai files mein badlav, commands chalana | Claude Code, Cursor agent mode |
| UI generators | Design se component | v0 jaise tools |

Company mein kaunsa tool allowed hai, policy dekho; kai jagah client code bahar ke tools mein daalna mana hota hai.

## M – Chunk 2: Achhe prompts
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Context: stack, file, kya ban raha hai", "kind": "start"},
  {"id": "b", "label": "Task: exactly kya chahiye"},
  {"id": "c", "label": "Constraints: libraries, style, security"},
  {"id": "d", "label": "Example input / output"},
  {"id": "e", "label": "'Pehle plan batao, phir code' / 'tests bhi likho'", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Prompt ka example",
 "body": "Main Express + Mongoose job portal bana raha hoon. GET /api/jobs mein city aur minSalary query filters aur pagination (page, limit, max 50) jodo. Mongoose use karo, input validate karo, aur galat page pe 400 do. Pehle approach 3 lines mein batao, phir code, phir 3 test cases."
}
```

## M – Chunk 3: AI se kya-kya karwayein
- **Samjhana:** "Is function ko line by line samjhao, jaise main beginner hoon."
- **Debug:** error message + related code + kya try kiya → "possible causes aur kaise check karun".
- **Tests:** "Is function ke liye edge cases ke saath Jest tests."
- **Refactor:** "Isko chhote functions mein todo, behaviour same rakho."
- **Docs:** README, comments, API docs.

```mindmap
{
 "center": "AI code review checklist",
 "branches": [
  {"label": "Sahi hai?", "children": ["Chala ke test karo", "Edge cases"]},
  {"label": "Safe hai?", "children": ["Validation", "Injection / XSS", "Secrets hardcode nahi"]},
  {"label": "Samjha?", "children": ["Har line explain kar sako", "Naye packages check"]},
  {"label": "Fit hai?", "children": ["Project style", "Purana / deprecated API nahi"]}
 ]
}
```

## M – Chunk 4: Rules: security aur honesty
- AI kabhi-kabhi aisi library ya function bata deta hai jo exist hi nahi karta, ya purana version. Docs se verify karo.
- Kabhi API keys, passwords, company ka private code ya customer data public AI tools mein paste mat karo.
- AI ka code bhi aapki zimmedari hai: license aur security dono.
- Assignment / test mein AI allowed na ho to use mat karo; portfolio mein honest raho ki kya aapne banaya.

```callout
{
 "kind": "warning",
 "title": "Pehle seekho, phir speed",
 "body": "Shuruaat mein har concept khud likho; AI se sirf samjho. Jab basics pakke ho jaayein, tab AI se speed lo. Interview mein aapse bina AI ke code likhwaya ja sakta hai."
}
```

## H – Hands-on
**Worked example.** Job portal ka pagination: prompt (upar wala) → AI ka code padho → ek bug dhoondo (limit pe max check missing tha) → khud theek karo → AI se tests likhwao → tests chalao → commit message mein likho kya badla.

**Aapki baari.**
1. Apne project ke ek function ko AI se line-by-line samjhao aur apne shabdon mein comment likho.
2. Ek bug ka error AI ko context ke saath do aur fix verify karo.
3. AI se 5 tests likhwao, chalao, aur ek galat test pakdo.
4. AI review checklist apne README mein "How I used AI" section ke saath likho.

## J – Summary
- Tools: autocomplete, chat, agents, UI generators; company policy follow karo.
- Prompt: context + task + constraints + example + "plan pehle".
- Samjhana, debug, tests, refactor, docs; har output review karo.
- Secrets / private code paste nahi; galat libraries verify; honesty.
## O – Aage kya
Agla lesson: **Mini project**: frontend + API jodo, phir **Capstone**: live job portal.
===en===
## S – Story: built with AI, failed the interview
Rohit had an AI tool build his entire project in 2 days. In the interview he was asked: "What does this middleware do? There's a bug here, fix it." He couldn't understand the code at all. His friend Ananya used AI too, but she read every suggestion, tested it and understood it. In her interview she explained her code confidently and got the job. AI tools give you speed; the understanding must be yours.

**After this lesson you'll know the types of AI coding tools, good prompts, using AI to debug / test / refactor, reviewing AI code, and the rules on security and honesty.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "AI will write all the code, I don't need to learn!"},
  {"character": "guru", "mood": "explaining", "say": "AI is like a fast junior: it helps, but it makes mistakes too."},
  {"character": "chintu", "mood": "thinking", "say": "So how should I use it?"},
  {"character": "guru", "mood": "happy", "say": "You're the driver, AI is the co-pilot. Read every line, test it, understand it."}
 ]
}
```

## A – Analogy: GPS vs knowing the way
GPS gets you there faster, but if the network drops and you don't know the way, you're stuck. An AI coding tool is GPS: use it, but know the way (the fundamentals) yourself.

## M – Chunk 1: Types of tools
| Type | What it does | Examples |
|---|---|---|
| Editor autocomplete / chat | Suggests lines / functions, explains code | GitHub Copilot, Cursor, Codeium |
| Chat assistants | Explains concepts, debugs, designs | Claude, ChatGPT, Gemini |
| Coding agents | Changes several files, runs commands | Claude Code, Cursor agent mode |
| UI generators | Components from designs | Tools like v0 |

Check which tools your company allows; many places forbid putting client code into outside tools.

## M – Chunk 2: Good prompts
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Context: stack, file, what's being built", "kind": "start"},
  {"id": "b", "label": "Task: exactly what you need"},
  {"id": "c", "label": "Constraints: libraries, style, security"},
  {"id": "d", "label": "Example input / output"},
  {"id": "e", "label": "'Explain the plan first, then code' / 'write tests too'", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "An example prompt",
 "body": "I'm building an Express + Mongoose job portal. Add city and minSalary query filters and pagination (page, limit, max 50) to GET /api/jobs. Use Mongoose, validate input, and return 400 for an invalid page. First explain the approach in 3 lines, then the code, then 3 test cases."
}
```

## M – Chunk 3: What to use AI for
- **Explaining:** "Explain this function line by line, as if I'm a beginner."
- **Debugging:** the error message + related code + what you tried → "possible causes and how to check".
- **Tests:** "Jest tests for this function, with edge cases."
- **Refactoring:** "Break this into small functions, keeping the behaviour the same."
- **Docs:** READMEs, comments, API docs.

```mindmap
{
 "center": "AI code review checklist",
 "branches": [
  {"label": "Is it right?", "children": ["Run and test it", "Edge cases"]},
  {"label": "Is it safe?", "children": ["Validation", "Injection / XSS", "No hardcoded secrets"]},
  {"label": "Do I understand it?", "children": ["Can explain every line", "Check new packages"]},
  {"label": "Does it fit?", "children": ["Project style", "No old / deprecated APIs"]}
 ]
}
```

## M – Chunk 4: Rules: security and honesty
- AI sometimes suggests a library or function that doesn't exist, or an old version. Verify against the docs.
- Never paste API keys, passwords, a company's private code or customer data into public AI tools.
- AI-written code is still your responsibility: both licence and security.
- If AI isn't allowed in an assignment / test, don't use it; be honest in your portfolio about what you built.

```callout
{
 "kind": "warning",
 "title": "Learn first, then speed up",
 "body": "At the start, write every concept yourself; use AI only to understand. Once the basics are solid, use AI for speed. Interviews may ask you to code without AI."
}
```

## H – Hands-on
**Worked example.** Job-portal pagination: the prompt above → read the AI's code → find a bug (the max check on limit was missing) → fix it yourself → have the AI write tests → run the tests → write what changed in the commit message.

**Your turn.**
1. Have AI explain one function from your project line by line, and write a comment in your own words.
2. Give AI a bug's error with context and verify the fix.
3. Have AI write 5 tests, run them, and catch one wrong test.
4. Write the AI review checklist in your README with a "How I used AI" section.

## J – Summary
- Tools: autocomplete, chat, agents, UI generators; follow company policy.
- Prompts: context + task + constraints + example + "plan first".
- Explaining, debugging, tests, refactoring, docs; review every output.
- No pasting secrets / private code; verify suspicious libraries; honesty.
## O – What's next
Next lesson: **Mini project**: connect the frontend + API, then the **Capstone**: a live job portal.
===cheat-hi===
**AI coding tools**

- Aap driver, AI co-pilot
- Prompt: context + task + constraints + example + plan pehle
- Explain · debug · tests · refactor · docs
- Review: sahi? safe? samjha? fit?
- Secrets / private code paste nahi · docs se verify
===cheat-en===
**AI coding tools**

- You drive, AI is co-pilot
- Prompt: context + task + constraints + example + plan first
- Explain · debug · tests · refactor · docs
- Review: right? safe? understood? fits?
- No secrets / private code · verify with docs
===questions===
Q: AI ne ek library suggest ki jo npm pe nahi mili. Kya karein? || AI suggested a library you can't find on npm. What do you do?
* Docs / npm se verify karo; na mile to use mat karo || Verify with docs / npm; if it's not there, don't use it
- Jaise bhi ho install karo || Install it anyway
- Doosra AI se poochh ke maan lo || Ask another AI and accept it
> AI kabhi-kabhi non-existent packages bata deta hai. || AI sometimes suggests packages that don't exist.

Q: Kaunsi cheez public AI tool mein paste nahi karni chahiye? || What should never be pasted into a public AI tool?
- Ek generic sorting function || A generic sorting function
* API keys aur company ka private code || API keys and a company's private code
- Public documentation ka link || A link to public documentation
> Secrets aur confidential code leak ho sakte hain. || Secrets and confidential code can leak.

Q: AI ka code merge karne se pehle? || Before merging AI-written code?
- Seedha merge || Merge it straight away
* Padho, test chalao, security check, samjho || Read it, run tests, check security, understand it
- Sirf formatting dekho || Check only the formatting
> AI ka code bhi aapki zimmedari hai. || AI-written code is still your responsibility.

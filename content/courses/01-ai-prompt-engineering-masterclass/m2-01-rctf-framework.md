---
title: RCTF framework: Role, Context, Task, Format
type: text
minutes: 12
free: false
---
===hi===
## S – Story: har baar naya prompt sochna thakaata hai
Neha ek startup mein operations dekhti hai. Roz 10-15 kaam AI se karwati hai, aur har baar sochti hai "kaise likhun?". Kabhi achha jawab, kabhi bekaar. Phir usne ek simple dhaancha seekha: **R-C-T-F**. Ab woh har prompt 30 second mein likhti hai, aur jawab lagbhag hamesha kaam ka hota hai.

**Is lesson ke baad aapke paas ek yaad rakhne layak formula hoga jisse aap kisi bhi kaam ka prompt jaldi aur sahi likh paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "5 sawaal yaad rakhna mushkil hai. Koi chhota formula nahi hai?"},
  {"character": "guru", "mood": "explaining", "say": "Hai! **RCTF**: Role, Context, Task, Format. Bas ye chaar."},
  {"character": "chintu", "mood": "surprised", "say": "Itna simple? Har kaam pe chalega?"},
  {"character": "guru", "mood": "happy", "say": "Email, report, code, poster, sab pe. Aaj karke dekhte hain."}
 ]
}
```

## A – Analogy: chai ka order
Tapri pe sirf "chai" bologe toh jo bani hai wahi milegi. "Kam cheeni, adrak wali, kulhad mein, 2 cup, jaldi" bologe toh wahi milegi jo chahiye. RCTF prompt ka "poora order" hai.

## M – Chunk 1: Chaar hisse
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "r", "label": "R: Role (AI kaun bane)", "kind": "start"},
  {"id": "c", "label": "C: Context (situation, padhne wala)"},
  {"id": "t", "label": "T: Task (exact kaam)"},
  {"id": "f", "label": "F: Format (shape, length, tone)", "kind": "end"}
 ],
 "edges": [
  {"from": "r", "to": "c"},
  {"from": "c", "to": "t"},
  {"from": "t", "to": "f"}
 ]
}
```

- **Role:** "Tum ek experienced HR recruiter ho" ya "Tum ek CA ho jo freshers ko samjhata hai". Role se AI ki bhasha aur gehraai badalti hai.
- **Context:** situation kya hai, padhne wala kaun hai, kya pehle se pata hai. Jitna zaroori ho utna, zyada nahi.
- **Task:** ek saaf verb ke saath: likho, summarise karo, compare karo, galtiyan dhoondho, 5 idea do.
- **Format:** bullets ya table, kitne shabd, kaunsi bhasha, tone (formal, friendly), aur kya **nahi** chahiye.

## M – Chunk 2: Ek poora example
| Hissa | Example |
|---|---|
| Role | Tum ek senior customer support trainer ho. |
| Context | Hamari team e-commerce returns sambhalti hai. Naye agents gusse wale customers se ghabra jaate hain. |
| Task | Gusse wale customer ko jawab dene ke 5 steps likho, har step ka ek example sentence. |
| Format | Numbered list, Hinglish, simple shabd, kul 150 shabd se kam. Koi jhootha promise mat likhna. |

Ek saath likhne pe yeh ek paragraph ka prompt banta hai, aur jawab training sheet ki tarah use ho sakta hai.

## M – Chunk 3: Constraints, yaani "kya nahi chahiye"
Format mein limits likhna sabse kam use hota hai par bahut kaam ka hai:
- "Jargon mat use karo."
- "Koi naya fact mat ghadna; jo nahi pata, '[check karo]' likho."
- "Maximum 5 bullets."
- "Price ya discount ka zikr mat karo."

```callout
{
 "kind": "tip",
 "title": "Role galat na chuno",
 "body": "Role kaam se match hona chahiye. Legal agreement ke liye 'funny copywriter' role galat hoga. Role = jo insaan asli zindagi mein yeh kaam karta."
}
```

## H – Haath se karo
**Worked example.**
"Tum ek career counsellor ho (R). Main 12th pass hoon, commerce se, aur Bangalore mein kaam ke saath padhna chahta hoon (C). Mere liye 3 career options suggest karo jinke liye 6 mahine ka course kaafi ho (T). Table mein: option, kaam kya hai, shuru ki salary range, kya seekhna padega. Simple Hinglish (F)."

**Aapki baari.**
1. Apne kaam ka ek prompt RCTF mein likho, chaaron hisse alag line mein.
2. AI ko do. Phir sirf Role badlo (jaise "senior manager" se "fresher dost") aur farak dekho.
3. Ek constraint jodo ("150 shabd se kam") aur dekho jawab kaise badla.

## J – Summary
- RCTF: Role, Context, Task, Format.
- Format mein constraints (kya nahi chahiye) jodo, ye bahut kaam aate hain.
- Role kaam se match karo: jo insaan yeh kaam asli mein karta.
## O – Aage kya
Agla: **Examples dena (few-shot) aur tone, length control**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: inventing a new prompt every time is tiring
Neha runs operations at a startup. She gets 10-15 tasks a day done with AI, and each time wonders "how do I write this?". Sometimes the answer is good, sometimes useless. Then she learned a simple structure: **R-C-T-F**. Now she writes any prompt in 30 seconds, and the answer is almost always usable.

**After this lesson you'll have an easy-to-remember formula for writing a good prompt for any task, quickly.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "5 questions are hard to remember. Isn't there a shorter formula?"},
  {"character": "guru", "mood": "explaining", "say": "There is! **RCTF**: Role, Context, Task, Format. Just these four."},
  {"character": "chintu", "mood": "surprised", "say": "That simple? Does it work for every task?"},
  {"character": "guru", "mood": "happy", "say": "Emails, reports, code, posters, all of them. Let's try it today."}
 ]
}
```

## A – Analogy: ordering tea
Say just "tea" at a stall and you get whatever's brewing. Say "less sugar, ginger, in a kulhad, 2 cups, quickly" and you get exactly what you want. RCTF is the prompt's "full order".

## M – Chunk 1: The four parts
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "r", "label": "R: Role (who the AI is)", "kind": "start"},
  {"id": "c", "label": "C: Context (situation, reader)"},
  {"id": "t", "label": "T: Task (the exact job)"},
  {"id": "f", "label": "F: Format (shape, length, tone)", "kind": "end"}
 ],
 "edges": [
  {"from": "r", "to": "c"},
  {"from": "c", "to": "t"},
  {"from": "t", "to": "f"}
 ]
}
```

- **Role:** "You are an experienced HR recruiter" or "You are a CA who explains things to freshers". The role changes the AI's language and depth.
- **Context:** the situation, who the reader is, what's already known. As much as needed, no more.
- **Task:** with one clear verb: write, summarise, compare, find mistakes, give 5 ideas.
- **Format:** bullets or table, word count, language, tone (formal, friendly), and what you **don't** want.

## M – Chunk 2: A full example
| Part | Example |
|---|---|
| Role | You are a senior customer support trainer. |
| Context | Our team handles e-commerce returns. New agents panic with angry customers. |
| Task | Write 5 steps for replying to an angry customer, with one example sentence per step. |
| Format | Numbered list, simple words, under 150 words in total. Don't write any false promises. |

Written together it becomes a one-paragraph prompt, and the answer can be used as a training sheet.

## M – Chunk 3: Constraints, or "what I don't want"
Limits in the format are the least used part, and one of the most useful:
- "Don't use jargon."
- "Don't invent new facts; where you don't know, write '[check]'."
- "Maximum 5 bullets."
- "Don't mention price or discounts."

```callout
{
 "kind": "tip",
 "title": "Don't pick the wrong role",
 "body": "The role should match the task. A 'funny copywriter' role is wrong for a legal agreement. Role = the person who'd do this job in real life."
}
```

## H – Hands-on
**Worked example.**
"You are a career counsellor (R). I've passed 12th in commerce and want to study while working in Bangalore (C). Suggest 3 career options where a 6-month course is enough (T). In a table: option, what the work is, starting salary range, what I'd need to learn. Simple language (F)."

**Your turn.**
1. Write a prompt for your work in RCTF, each part on its own line.
2. Give it to the AI. Then change only the Role (say from "senior manager" to "friendly fresher") and see the difference.
3. Add a constraint ("under 150 words") and see how the answer changes.

## J – Summary
- RCTF: Role, Context, Task, Format.
- Add constraints (what you don't want) to the format; they're very useful.
- Match the role to the task: the person who'd really do this work.
## O – What's next
Next: **Giving examples (few-shot) and controlling tone and length**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**RCTF:** Role → Context → Task → Format

- **R:** AI kaun bane (kaam se match)
- **C:** situation + padhne wala, jitna zaroori
- **T:** ek saaf verb: likho, summarise, compare, galti dhoondho
- **F:** bullets/table, length, bhasha, tone + kya nahi chahiye
- Constraint example: "jo nahi pata, '[check karo]' likho"
===cheat-en===
**RCTF:** Role → Context → Task → Format

- **R:** who the AI is (matches the task)
- **C:** situation + reader, as much as needed
- **T:** one clear verb: write, summarise, compare, find mistakes
- **F:** bullets/table, length, language, tone + what you don't want
- Constraint example: "where you don't know, write '[check]'"
===questions===
Q: RCTF mein "C" ka matlab kya hai? || What does "C" stand for in RCTF?
- Creativity || Creativity
* Context: situation aur padhne wala || Context: the situation and the reader
- Check || Check
> Context AI ko batata hai ki situation kya hai aur jawab kiske liye hai. || Context tells the AI the situation and who the answer is for.

Q: "Koi naya fact mat ghadna" jaisi line prompt ke kis hisse mein aati hai? || A line like "don't invent new facts" belongs in which part of the prompt?
- Role || Role
- Task || Task
* Format (constraints) || Format (constraints)
> Kya nahi chahiye, yeh limits Format ke andar constraints ke roop mein likhte hain. || What you don't want goes into the Format as constraints.

Q: Legal agreement ke draft ke liye kaunsa role sahi hai? || Which role suits drafting a legal agreement?
- Funny social media copywriter || Funny social media copywriter
* Contracts ka experienced lawyer || An experienced contracts lawyer
- School teacher || School teacher
> Role woh chuno jo insaan asli zindagi mein yeh kaam karta. || Pick the role of the person who'd do this work in real life.

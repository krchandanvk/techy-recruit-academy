---
title: Design thinking: user se shuru karo
type: text
minutes: 13
free: true
---
===hi===
## S – Story: sundar app jo kisi ne use nahi kiya
Ek startup ne kisano ke liye sundar app banaya: gradients, animations, 12 features. 3 mahine mein 200 downloads, roz ke users 15. Phir team gaon gayi aur kisano ke saath baithi. Pata chala: unhe sirf mandi ka aaj ka bhaav chahiye tha, bade font mein, Hindi mein, kam data mein. Naya app ek screen ka tha, aur 50,000 log use karne lage. UX ka matlab sundar dikhna nahi, user ki problem solve karna hai.

**Is lesson ke baad aap UI vs UX ka fark, design thinking ke 5 steps, problem statement aur "How might we" sawaal, aur UX designer ka roz ka kaam samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "UX matlab sundar screens banana, na?"},
  {"character": "guru", "mood": "explaining", "say": "Sundar UI hai. UX hai: user aasaani se apna kaam kar paaye ya nahi."},
  {"character": "chintu", "mood": "thinking", "say": "To shuruaat Figma se nahi?"},
  {"character": "guru", "mood": "happy", "say": "Shuruaat user se. Figma baad mein."}
 ]
}
```

## A – Analogy: darzi ka naap
Achha darzi kapda kaatne se pehle naap leta hai, poochhta hai kahan pehnoge. Bina naap ka designer suit sundar ho sakta hai par fit nahi hoga. UX = naap lena; UI = kapda aur design.

## M – Chunk 1: UI vs UX
| UI (User Interface) | UX (User Experience) |
|---|---|
| Kaisa dikhta hai: rang, font, buttons | Kaisa lagta hai: aasaan, tez, bharosemand |
| Screens aur components | Poora safar: problem se solution tak |
| Visual design, design system | Research, flows, testing |
| "Button sundar hai" | "User ko button mila aur kaam hua" |

## M – Chunk 2: Design thinking ke 5 steps
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Empathize: users ko samjho", "kind": "start"},
  {"id": "b", "label": "Define: asli problem likho"},
  {"id": "c", "label": "Ideate: kai solutions socho"},
  {"id": "d", "label": "Prototype: jaldi, sasta model"},
  {"id": "e", "label": "Test: users se feedback, phir dohrao", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Yeh seedhi line nahi: test se seekh ke wapas define ya ideate pe jaate ho.

## M – Chunk 3: Problem statement aur "How might we"
- **Problem statement:** "[User] ko [need] chahiye kyunki [insight]."
  Example: "Chhote kisan ko roz subah mandi ka bhaav chahiye kyunki galat bhaav pe bechne se har fasal pe nuksaan hota hai."
- **How Might We (HMW):** problem ko mauke mein badlo: "Hum kaise kam data aur kam padhai wale kisano tak bhaav 10 second mein pahuncha sakte hain?"
- **Ideate:** pehle quantity (Crazy 8s: 8 minute mein 8 sketch), phir best chuno.

## M – Chunk 4: UX designer ka kaam aur tools
```mindmap
{
 "center": "UX designer",
 "branches": [
  {"label": "Research", "children": ["Interviews", "Surveys, analytics"]},
  {"label": "Structure", "children": ["User flows", "Information architecture"]},
  {"label": "Design", "children": ["Wireframes", "UI in Figma", "Prototypes"]},
  {"label": "Validate", "children": ["Usability tests", "Iterate"]}
 ]
}
```
Tools: **Figma** (design + prototype, free plan), FigJam (whiteboard), Google Forms (survey), Maze / Lyssna (testing). Kaam devs, product manager aur business ke saath milke hota hai.

```callout
{
 "kind": "remember",
 "title": "Aap user nahi ho",
 "body": "Designer ki sabse badi galti: 'mujhe aasaan lagta hai, to sabko lagega'. Aapka user alag umar, phone, language aur internet wala ho sakta hai. Har decision user research ya test se check karo, apni pasand se nahi."
}
```

## H – Haath se karo
**Worked example.** Problem: "College students canteen ki line mein 15 minute khade rehte hain." Empathize: 5 students se baat. Define: "Students ko 5 minute mein khana chahiye kyunki break sirf 20 minute ka hai." HMW: "Hum kaise order pehle se le sakte hain?" Ideas: pre-order app, WhatsApp order, token system. Prototype: paper pe 3 screens. Test: 3 students.

**Aapki baari.**
1. Roz ki ek problem chuno (bus pass, hostel complaint, doctor appointment).
2. 3 logon se 10 minute baat karo aur notes likho.
3. Problem statement aur 3 HMW sawaal likho.
4. Crazy 8s: 8 minute mein 8 solution sketch.

## J – Summary
- UI = dikhna, UX = aasaani aur poora safar.
- Design thinking: empathize → define → ideate → prototype → test (aur dohrao).
- Problem statement + HMW; pehle zyada ideas, phir chuno.
- UX = research, structure, design, validate; aap user nahi ho.
## O – Aage kya
Agla module: **User research**.
===en===
## S – Story: the beautiful app nobody used
A startup built a beautiful app for farmers: gradients, animations, 12 features. In 3 months: 200 downloads, 15 daily users. Then the team went to villages and sat with farmers. They learned that farmers just wanted today's mandi price, in a big font, in Hindi, using little data. The new app was one screen, and 50,000 people started using it. UX isn't about looking good; it's about solving the user's problem.

**After this lesson you'll understand the difference between UI and UX, the 5 steps of design thinking, problem statements and "How might we" questions, and a UX designer's day-to-day work.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "UX means making pretty screens, right?"},
  {"character": "guru", "mood": "explaining", "say": "Pretty is UI. UX is whether the user can get their job done easily."},
  {"character": "chintu", "mood": "thinking", "say": "So we don't start with Figma?"},
  {"character": "guru", "mood": "happy", "say": "Start with the user. Figma comes later."}
 ]
}
```

## A – Analogy: a tailor's measurements
A good tailor takes measurements and asks where you'll wear it before cutting the cloth. A designer suit without measurements may look good but won't fit. UX = taking the measurements; UI = the cloth and the design.

## M – Chunk 1: UI vs UX
| UI (User Interface) | UX (User Experience) |
|---|---|
| How it looks: colours, fonts, buttons | How it feels: easy, fast, trustworthy |
| Screens and components | The whole journey: from problem to solution |
| Visual design, design systems | Research, flows, testing |
| "The button looks good" | "The user found the button and got the job done" |

## M – Chunk 2: The 5 steps of design thinking
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Empathize: understand the users", "kind": "start"},
  {"id": "b", "label": "Define: write the real problem"},
  {"id": "c", "label": "Ideate: think of many solutions"},
  {"id": "d", "label": "Prototype: a quick, cheap model"},
  {"id": "e", "label": "Test: feedback from users, then repeat", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
It isn't a straight line: what you learn in testing takes you back to define or ideate.

## M – Chunk 3: Problem statements and "How might we"
- **Problem statement:** "[User] needs [need] because [insight]."
  Example: "A small farmer needs the mandi price every morning because selling at the wrong price loses money on every crop."
- **How Might We (HMW):** turn the problem into an opportunity: "How might we get prices to farmers with little data and little literacy within 10 seconds?"
- **Ideate:** quantity first (Crazy 8s: 8 sketches in 8 minutes), then pick the best.

## M – Chunk 4: A UX designer's work and tools
```mindmap
{
 "center": "UX designer",
 "branches": [
  {"label": "Research", "children": ["Interviews", "Surveys, analytics"]},
  {"label": "Structure", "children": ["User flows", "Information architecture"]},
  {"label": "Design", "children": ["Wireframes", "UI in Figma", "Prototypes"]},
  {"label": "Validate", "children": ["Usability tests", "Iterate"]}
 ]
}
```
Tools: **Figma** (design + prototyping, free plan), FigJam (whiteboard), Google Forms (surveys), Maze / Lyssna (testing). The work is done together with devs, product managers and the business.

```callout
{
 "kind": "remember",
 "title": "You are not the user",
 "body": "A designer's biggest mistake: 'it's easy for me, so it'll be easy for everyone'. Your user may differ in age, phone, language and internet. Check every decision with user research or testing, not your own taste."
}
```

## H – Hands-on
**Worked example.** Problem: "College students stand in the canteen queue for 15 minutes." Empathize: talk to 5 students. Define: "Students need food within 5 minutes because the break is only 20 minutes." HMW: "How might we take orders in advance?" Ideas: a pre-order app, WhatsApp orders, a token system. Prototype: 3 screens on paper. Test: 3 students.

**Your turn.**
1. Pick an everyday problem (bus pass, hostel complaint, doctor appointment).
2. Talk to 3 people for 10 minutes each and take notes.
3. Write a problem statement and 3 HMW questions.
4. Crazy 8s: sketch 8 solutions in 8 minutes.

## J – Summary
- UI = how it looks, UX = ease and the whole journey.
- Design thinking: empathize → define → ideate → prototype → test (and repeat).
- Problem statement + HMW; many ideas first, then choose.
- UX = research, structure, design, validate; you are not the user.
## O – What's next
Next module: **User research**.
===cheat-hi===
**Design thinking**

- UI = dikhna · UX = aasaani + poora safar
- Empathize → Define → Ideate → Prototype → Test
- "[User] ko [need] chahiye kyunki [insight]"
- HMW: "Hum kaise…?" · Crazy 8s
- Aap user nahi ho
===cheat-en===
**Design thinking**

- UI = how it looks · UX = ease + the whole journey
- Empathize → Define → Ideate → Prototype → Test
- "[User] needs [need] because [insight]"
- HMW: "How might we…?" · Crazy 8s
- You are not the user
===questions===
Q: UX ka sabse sahi matlab? || The best description of UX?
- Sirf rang aur font || Just colours and fonts
* User kitni aasaani se apna kaam kar paata hai, poora experience || How easily users get their job done; the whole experience
- Sirf animations || Just animations
> UI dikhne ka hissa hai; UX poora anubhav. || UI is the visual part; UX is the whole experience.

Q: Design thinking ka pehla step? || The first step of design thinking?
* Empathize: users ko samjhna || Empathize: understanding users
- Prototype || Prototype
- Launch || Launch
> User ko samjhe bina sahi problem nahi milti. || Without understanding users you won't find the right problem.

Q: "Hum kaise kisano tak bhaav 10 second mein pahuncha sakte hain?" kya hai? || "How might we get prices to farmers in 10 seconds?" is what?
- Usability test || A usability test
* How Might We (HMW) sawaal || A How Might We (HMW) question
- Wireframe || A wireframe
> HMW problem ko solution ke mauke mein badalta hai. || HMW turns a problem into a solution opportunity.

---
title: User research: andaze ki jagah sabut
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "users ko dark mode chahiye"
Ek team 2 mahine se dark mode bana rahi thi kyunki CEO ko pasand tha. Ek UX researcher ne 8 users se baat ki: kisi ne dark mode nahi maanga. Sabki shikayat thi ki "payment ke baad receipt nahi milti". 2 din ke kaam se receipt feature aaya aur support calls 40% kam. Research se pata chalta hai asli dard kahan hai.

**Is lesson ke baad aap research methods (interview, survey, analytics, competitor review), achhe interview sawaal, personas, empathy map aur user journey map banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Users se poochh lo 'kya chahiye', wahi bana do."},
  {"character": "guru", "mood": "explaining", "say": "Log aksar solution batate hain, problem nahi. Unke kaam aur pareshani ke baare mein poochho."},
  {"character": "chintu", "mood": "surprised", "say": "Kitne log kaafi?"},
  {"character": "guru", "mood": "happy", "say": "Interviews ke liye 5-8 se bade patterns dikh jaate hain."}
 ]
}
```

## A – Analogy: doctor ka check-up
Doctor mareez se poochhta hai, test karata hai, history dekhta hai: tab diagnosis. Sirf "kaunsi dawai chahiye?" nahi poochhta. Research product ka check-up hai.

## M – Chunk 1: Research methods
| Method | Kya milta hai | Kab |
|---|---|---|
| User interview (1-1) | Kyun, dard, context (qualitative) | Shuruaat, gehri samajh |
| Survey | Kitne log, patterns (quantitative) | Bade group se confirm |
| Analytics | Log asal mein kya karte hain | Existing product |
| Competitor review | Kya chal raha hai, kya kami hai | Shuruaat |
| Contextual inquiry | User ko unki jagah kaam karte dekhna | Field / B2B tools |

## M – Chunk 2: Achhe interview sawaal
| Bura sawaal | Achha sawaal |
|---|---|
| "Kya aap yeh app use karoge?" (haan hi bolega) | "Pichhli baar aapne doctor ka appointment kaise liya? Step by step batao." |
| "Kya chat feature achha rahega?" (leading) | "Appointment lete waqt sabse mushkil kya laga?" |
| "Aapko kya chahiye?" | "Us waqt aapne kya kiya? Kaisa laga?" |

Tips: open sawaal, "kyun?" 2-3 baar, chup reh ke sunna, past behaviour pe focus, permission lekar record / notes, aur personal data kam se kam.

## M – Chunk 3: Persona aur empathy map
```mindmap
{
 "center": "Persona: Priya, 22",
 "branches": [
  {"label": "Kaun", "children": ["Final-year student, Indore", "Budget Android phone"]},
  {"label": "Goals", "children": ["Pehli job jaldi", "Interview prep"]},
  {"label": "Pain points", "children": ["Fake job posts", "Lambe forms"]},
  {"label": "Behaviour", "children": ["Raat ko apply", "WhatsApp pe updates"]}
 ]
}
```
Persona asli research se banta hai, kalpana se nahi. **Empathy map:** user kya kehta, sochta, karta, mehsoos karta hai.

## M – Chunk 4: User journey map
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Job dhoondhna (excited)", "kind": "start"},
  {"id": "b", "label": "Job post padhna (confused: salary nahi)"},
  {"id": "c", "label": "Apply form (frustrated: 15 fields)"},
  {"id": "d", "label": "Intezaar (anxious: koi update nahi)"},
  {"id": "e", "label": "Interview call (relieved)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Har step pe: action, soch, emotion, pain point, aur **opportunity** ("salary range dikhao", "1-click apply", "status update").

```callout
{
 "kind": "warning",
 "title": "Research ki ethics",
 "body": "Interview se pehle bata do kyun baat kar rahe ho, record karne ki permission lo, aur zarurat se zyada personal jaankari mat lo. Notes mein naam ki jagah 'P1, P2' likho. Logon ke time ki izzat karo; chhota thank-you (voucher / shukriya message) achha lagta hai."
}
```

## H – Hands-on
**Worked example.** Topic: "Freshers job kaise dhoondhte hain." 5 interviews → sticky notes pe har quote → **affinity mapping** (milte-julte notes ek group mein) → 4 themes: fake posts, lambe forms, salary chhupi, koi update nahi → 1 persona + 1 journey map.

**Aapki baari.**
1. Apni pichhle lesson wali problem pe 8 interview sawaal likho (open, non-leading).
2. 5 logon se interview karo (permission ke saath).
3. FigJam mein affinity map banao aur 3-4 themes nikaalo.
4. Ek persona aur ek journey map (5 steps) banao.

## J – Summary
- Methods: interviews (kyun), surveys (kitne), analytics (kya karte), competitor review.
- Achhe sawaal: open, past behaviour, non-leading, "kyun?".
- Persona (asli data se), empathy map.
- Journey map: steps, emotions, pain points, opportunities; research ethics.
## O – Aage kya
Agla module: **Wireframes**.
===en===
## S – Story: "users want dark mode"
A team spent 2 months building dark mode because the CEO liked it. A UX researcher talked to 8 users: nobody asked for dark mode. Everyone complained that "you don't get a receipt after paying". Two days of work produced a receipt feature, and support calls fell 40%. Research shows where the real pain is.

**After this lesson you'll know research methods (interviews, surveys, analytics, competitor review), good interview questions, and how to build personas, empathy maps and user journey maps.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Just ask users 'what do you want' and build that."},
  {"character": "guru", "mood": "explaining", "say": "People usually describe solutions, not problems. Ask about their tasks and frustrations."},
  {"character": "chintu", "mood": "surprised", "say": "How many people is enough?"},
  {"character": "guru", "mood": "happy", "say": "For interviews, 5-8 reveal the big patterns."}
 ]
}
```

## A – Analogy: a doctor's check-up
A doctor asks the patient questions, runs tests and checks history: then the diagnosis. They don't just ask "which medicine do you want?". Research is the product's check-up.

## M – Chunk 1: Research methods
| Method | What you get | When |
|---|---|---|
| User interview (1-1) | Why, pain, context (qualitative) | Early on, deep understanding |
| Survey | How many, patterns (quantitative) | Confirming with a larger group |
| Analytics | What people actually do | An existing product |
| Competitor review | What works, what's missing | Early on |
| Contextual inquiry | Watching users work in their own setting | Field / B2B tools |

## M – Chunk 2: Good interview questions
| Bad question | Good question |
|---|---|
| "Would you use this app?" (they'll say yes) | "How did you book your last doctor's appointment? Walk me through it step by step." |
| "Would a chat feature be good?" (leading) | "What was hardest when booking the appointment?" |
| "What do you want?" | "What did you do then? How did it feel?" |

Tips: open questions, ask "why?" 2-3 times, stay quiet and listen, focus on past behaviour, record / take notes with permission, and collect as little personal data as possible.

## M – Chunk 3: Personas and empathy maps
```mindmap
{
 "center": "Persona: Priya, 22",
 "branches": [
  {"label": "Who", "children": ["Final-year student, Indore", "Budget Android phone"]},
  {"label": "Goals", "children": ["First job soon", "Interview prep"]},
  {"label": "Pain points", "children": ["Fake job posts", "Long forms"]},
  {"label": "Behaviour", "children": ["Applies at night", "Updates on WhatsApp"]}
 ]
}
```
A persona is built from real research, not imagination. **Empathy map:** what the user says, thinks, does and feels.

## M – Chunk 4: The user journey map
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Searching for jobs (excited)", "kind": "start"},
  {"id": "b", "label": "Reading a job post (confused: no salary)"},
  {"id": "c", "label": "Apply form (frustrated: 15 fields)"},
  {"id": "d", "label": "Waiting (anxious: no update)"},
  {"id": "e", "label": "Interview call (relieved)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
At each step: action, thoughts, emotion, pain point, and the **opportunity** ("show the salary range", "1-click apply", "status updates").

```callout
{
 "kind": "warning",
 "title": "Research ethics",
 "body": "Before an interview, explain why you're talking to them, ask permission to record, and don't collect more personal information than needed. Write 'P1, P2' in notes instead of names. Respect people's time; a small thank-you (a voucher / a thank-you message) is appreciated."
}
```

## H – Hands-on
**Worked example.** Topic: "How freshers look for jobs." 5 interviews → each quote on a sticky note → **affinity mapping** (similar notes grouped together) → 4 themes: fake posts, long forms, hidden salaries, no updates → 1 persona + 1 journey map.

**Your turn.**
1. Write 8 interview questions (open, non-leading) for your problem from the last lesson.
2. Interview 5 people (with permission).
3. Build an affinity map in FigJam and pull out 3-4 themes.
4. Build a persona and a journey map (5 steps).

## J – Summary
- Methods: interviews (why), surveys (how many), analytics (what they do), competitor review.
- Good questions: open, about past behaviour, non-leading, "why?".
- Personas (from real data), empathy maps.
- Journey maps: steps, emotions, pain points, opportunities; research ethics.
## O – What's next
Next module: **Wireframes**.
===cheat-hi===
**User research**

- Interview (kyun) · Survey (kitne) · Analytics (kya) · Competitors
- Open sawaal · past behaviour · "kyun?" · leading nahi
- 5-8 interviews → affinity map → themes
- Persona (asli data) · Empathy map
- Journey: step → emotion → pain → opportunity
===cheat-en===
**User research**

- Interview (why) · Survey (how many) · Analytics (what) · Competitors
- Open questions · past behaviour · "why?" · not leading
- 5-8 interviews → affinity map → themes
- Persona (real data) · Empathy map
- Journey: step → emotion → pain → opportunity
===questions===
Q: Kaunsa sawaal leading hai? || Which question is leading?
* "Kya aapko chat feature pasand aayega?" || "Would you like a chat feature?"
- "Pichhli baar aapne kaise apply kiya?" || "How did you apply last time?"
- "Sabse mushkil kya laga?" || "What was hardest?"
> Leading sawaal jawab ki taraf dhakelta hai. || A leading question pushes towards an answer.

Q: Bade group mein "kitne log" jaanne ke liye best method? || The best method to learn "how many people" in a large group?
- 1-1 interview || A 1-1 interview
* Survey || A survey
- Persona || A persona
> Survey quantitative data deta hai. || A survey gives quantitative data.

Q: Persona kis par aadharit hona chahiye? || What should a persona be based on?
- Designer ki kalpana || The designer's imagination
* Asli user research || Real user research
- CEO ki pasand || The CEO's preference
> Bina research ka persona galat decisions karwata hai. || A persona without research leads to wrong decisions.

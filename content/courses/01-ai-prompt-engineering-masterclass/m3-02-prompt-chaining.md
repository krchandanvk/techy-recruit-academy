---
title: Bade kaam ko tukdon mein: prompt chaining
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek prompt mein poora project
Meera ne AI se ek hi prompt mein kaha: "Hamare naye cafe ka poora marketing plan banao: target customer, naam ke ideas, menu ka description, 30 din ke posts aur budget." Jawab lamba tha par har hissa adhoora. Phir usne ek-ek kaam alag prompt mein karwaya, aur har agle prompt mein pichhla jawab use kiya. Result kahin behtar tha.

**Is lesson ke baad aap bade kaam ko chhote steps mein todkar, ek prompt ka output agle mein daalkar, achha final result bana paoge.**

## A – Analogy: ghar banana
Koi ek din mein poora ghar nahi banata. Pehle naksha, phir neev, phir deewarein, phir chhat, phir paint. Har kaam pichhle pe tika hai. Prompt chaining bhi aise hi kaam karta hai.

## M – Chunk 1: Prompt chaining kya hai
Bade kaam ko 3-5 chhote steps mein todo. Har step ka ek alag prompt ho, aur **pichhle step ka output agle step ka input** bane.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "a", "label": "Prompt 1: research / idea", "kind": "start"},
  {"id": "b", "label": "Prompt 2: outline (1 ka output use karke)"},
  {"id": "c", "label": "Prompt 3: draft likho"},
  {"id": "d", "label": "Prompt 4: check + polish", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Fayde:
- Har step pe aap check kar sakte ho; galti aage nahi badhti.
- AI ka dhyaan ek kaam pe rehta hai, toh quality behtar.
- Kisi ek step ko dobara chala sakte ho bina sab dobara kiye.

## M – Chunk 2: Ek job-seeker ki chain
| Step | Prompt | Output |
|---|---|---|
| 1 | "Ye job description padho aur top 8 skills aur 5 keywords nikalo." | Skills + keywords list |
| 2 | "Ye mera resume hai. Upar ki list se compare karo: kya match hai, kya missing." | Gap list |
| 3 | "Match hone wale skills se mere experience ke 4 naye resume bullets likho, numbers ke saath. Jo sach nahi, mat likho." | Naye bullets |
| 4 | "In bullets aur JD se 120 shabd ka cover note likho." | Cover note |
| 5 | "Ek recruiter ki tarah cover note ki 3 kamiyan batao aur theek karo." | Final |

```callout
{
 "kind": "example",
 "title": "Output ko agle prompt mein kaise daalein",
 "body": "Usi chat mein: 'Upar wali list use karke...' likho. Naye chat mein: pichhla output copy karke prompt ke andar '---' ke beech paste karo."
}
```

## M – Chunk 3: Self-check prompts
Chain ke end mein ek **check step** zaroor rakho:
- "Is final draft ko original requirement se compare karo. Kya kuch chhoot gaya?"
- "Is mein koi bhi baat jo maine nahi batayi aur tumne apne se jodi, use highlight karo."
- "Checklist banao: har requirement, haan ya na."

Doosri wali line bahut kaam ki hai: isse AI ki ghadi hui baatein (hallucination) pakad mein aati hain.

## H – Haath se karo
**Worked example (cafe).**
1. "Patna mein college ke paas naya cafe. Target customer ke 3 types batao, har ek ki zaroorat."
2. "Type 1 (students) ke liye cafe ke 5 naam ideas, har ek ka ek line mein reason."
3. "Naam 'Chai Adda' chuna. Students ke liye 7 din ke Instagram post ideas, har din ek line."
4. "In 7 ideas ko check karo: koi idea students ke budget ke khilaf to nahi? Theek karo."

**Aapki baari.**
1. Apne kaam ka ek bada kaam chuno (report, presentation, plan).
2. Use 4 steps mein todo aur har step ka prompt likho.
3. Chain chalao aur end mein ek self-check step jodo.

## J – Summary
- Prompt chaining: bada kaam → 3-5 steps → har step ka output agle ka input.
- Har step pe check karo; galti aage na badhe.
- End mein self-check: kya chhoota, aur kya AI ne apne se joda?
## O – Aage kya
Agla: **Mini project: job application ki prompt chain**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: a whole project in one prompt
Meera asked AI in a single prompt: "Make a full marketing plan for our new cafe: target customers, name ideas, menu descriptions, 30 days of posts and a budget." The answer was long but every part was half-done. Then she did each task in a separate prompt, using the previous answer in the next one. The result was far better.

**After this lesson you'll be able to break a big task into small steps, feed one prompt's output into the next, and build a good final result.**

## A – Analogy: building a house
Nobody builds a whole house in a day. First the plan, then the foundation, the walls, the roof, the paint. Each job rests on the one before. Prompt chaining works the same way.

## M – Chunk 1: What prompt chaining is
Break a big task into 3-5 small steps. Each step gets its own prompt, and **the output of one step becomes the input of the next**.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "a", "label": "Prompt 1: research / ideas", "kind": "start"},
  {"id": "b", "label": "Prompt 2: outline (using 1's output)"},
  {"id": "c", "label": "Prompt 3: write the draft"},
  {"id": "d", "label": "Prompt 4: check + polish", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Benefits:
- You can check at every step; a mistake doesn't carry forward.
- The AI focuses on one job, so quality improves.
- You can rerun one step without redoing everything.

## M – Chunk 2: A job-seeker's chain
| Step | Prompt | Output |
|---|---|---|
| 1 | "Read this job description and pull out the top 8 skills and 5 keywords." | Skills + keyword list |
| 2 | "Here is my resume. Compare it with the list above: what matches, what's missing." | Gap list |
| 3 | "Using the matching skills, write 4 new resume bullets from my experience, with numbers. Don't write anything untrue." | New bullets |
| 4 | "From these bullets and the JD, write a 120-word cover note." | Cover note |
| 5 | "As a recruiter, list 3 weaknesses in the cover note and fix them." | Final |

```callout
{
 "kind": "example",
 "title": "How to feed output into the next prompt",
 "body": "In the same chat: write 'Using the list above...'. In a new chat: copy the previous output and paste it inside the prompt between '---' lines."
}
```

## M – Chunk 3: Self-check prompts
Always end a chain with a **check step**:
- "Compare this final draft with the original requirement. Did anything get missed?"
- "Highlight anything in this that I didn't tell you and you added yourself."
- "Make a checklist: each requirement, yes or no."

The second line is very useful: it catches things the AI made up (hallucinations).

## H – Hands-on
**Worked example (cafe).**
1. "New cafe near a college in Patna. List 3 types of target customers and what each needs."
2. "For type 1 (students), give 5 cafe name ideas, each with a one-line reason."
3. "We picked 'Chai Adda'. Give 7 days of Instagram post ideas for students, one line per day."
4. "Check these 7 ideas: is any against a student budget? Fix it."

**Your turn.**
1. Pick a big task from your work (a report, presentation, plan).
2. Break it into 4 steps and write a prompt for each.
3. Run the chain and add a self-check step at the end.

## J – Summary
- Prompt chaining: big task → 3-5 steps → each step's output is the next one's input.
- Check at every step so mistakes don't carry forward.
- End with a self-check: what got missed, and what did the AI add on its own?
## O – What's next
Next: **Mini project: a job-application prompt chain**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Prompt chaining:** bada kaam → 3-5 steps → output → agla input

- Fayde: har step check, focused quality, ek step dobara chala sakte ho
- Naye chat mein: pichhla output "---" ke beech paste karo
- **End mein self-check:** "kya chhoota?" · "kya tumne apne se joda?" · requirement checklist
===cheat-en===
**Prompt chaining:** big task → 3-5 steps → output → next input

- Benefits: check each step, focused quality, rerun one step
- In a new chat: paste the previous output between "---" lines
- **End with a self-check:** "what got missed?" · "what did you add yourself?" · requirement checklist
===questions===
Q: Prompt chaining mein agle step ka input kya hota hai? || In prompt chaining, what is the input to the next step?
- Hamesha ek naya sawaal || Always a brand-new question
* Pichhle step ka output || The previous step's output
- Kuch nahi || Nothing
> Har step pichhle ke output pe banta hai, jaise ghar ki deewar neev pe. || Each step builds on the previous output, like walls on a foundation.

Q: Chain ke end mein self-check kyun rakhna chahiye? || Why end a chain with a self-check?
- Jawab lamba karne ke liye || To make the answer longer
* Chhooti requirements aur AI ki ghadi hui baatein pakadne ke liye || To catch missed requirements and things the AI made up
- AI ko thakane ke liye || To tire out the AI
> "Kya tumne apne se joda?" jaisa sawaal hallucination pakadta hai. || A question like "what did you add yourself?" catches hallucinations.

Q: Ek hi prompt mein poora bada project maangne ki dikkat kya hai? || What's the problem with asking for a whole big project in one prompt?
* Har hissa adhoora ya kamzor reh jaata hai || Every part ends up half-done or weak
- AI mana kar deta hai || The AI refuses
- Jawab bahut jaldi aata hai || The answer comes too fast
> Ek baar mein sab maangne se AI ka dhyaan bant jaata hai. || Asking for everything at once splits the AI's focus.

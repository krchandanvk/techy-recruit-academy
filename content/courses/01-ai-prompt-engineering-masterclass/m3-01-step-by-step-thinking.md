---
title: Step-by-step sochwana (chain-of-thought)
type: text
minutes: 12
free: false
---
===hi===
## S – Story: seedha jawab, galat jawab
Ankit ne AI se poochha: "Ek product ₹1,200 ka hai, 15% discount, phir 18% GST. Final price kya?" AI ne turant ek number diya, jo galat tha. Phir Ankit ne likha: "Step by step calculate karo, har step dikhao, phir final price." Is baar har step saamne tha, aur jawab sahi aaya.

**Is lesson ke baad aap jaanoge ki maths, logic, planning aur decision wale kaam mein AI ko "soch ke" jawab dene ko kaise bolein, aur uske steps check kaise karein.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "AI ne calculation galat kar di! Itna simple sawaal tha."},
  {"character": "guru", "mood": "explaining", "say": "Jaldi mein insaan bhi galti karta hai. AI ko **step by step** sochne do."},
  {"character": "priya", "mood": "thinking", "say": "Steps dikhenge toh main bhi check kar paungi?"},
  {"character": "guru", "mood": "happy", "say": "Wahi toh fayda hai. Galti kahan hui, turant dikhegi."}
 ]
}
```

## A – Analogy: school mein "working dikhao"
Maths teacher kehte the "sirf answer nahi, working dikhao." Working likhne se galti kam hoti hai, aur galti ho toh pata chalta hai kahan. AI ke liye bhi yahi rule hai.

## M – Chunk 1: Chain-of-thought kya hai
Chain-of-thought (CoT) matlab AI ko jawab se pehle **beech ke steps** likhne dena. Jab AI steps likhta hai, toh har agla step pichhle pe tika hota hai, aur galti ka chance kam ho jaata hai.

Kab use karein:
- Calculation (discount, GST, EMI, percentage)
- Logic aur puzzle
- Planning (project steps, study plan)
- Decision (2-3 options mein se chunna)

Kab zaroorat nahi: simple likhai, translation, ek line ka fact.

## M – Chunk 2: CoT prompt ke 3 tareeke
| Tareeka | Prompt mein kya likhein |
|---|---|
| Simple | "Step by step socho aur har step dikhao, phir final jawab." |
| Structure do | "Pehle diye gaye numbers list karo, phir formula, phir calculation, phir final jawab ek line mein." |
| Decision ke liye | "Har option ke fayde aur nuksaan likho, phir mere goal ke hisaab se ek chuno aur kyun." |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "q", "label": "Sawaal", "kind": "start"},
  {"id": "g", "label": "Step 1: diya kya hai?"},
  {"id": "m", "label": "Step 2: kaunsa tareeka / formula"},
  {"id": "c", "label": "Step 3: hisaab, ek-ek karke"},
  {"id": "v", "label": "Step 4: jawab check karo"},
  {"id": "a", "label": "Final jawab", "kind": "end"}
 ],
 "edges": [
  {"from": "q", "to": "g"},
  {"from": "g", "to": "m"},
  {"from": "m", "to": "c"},
  {"from": "c", "to": "v"},
  {"from": "v", "to": "a"}
 ]
}
```

## M – Chunk 3: Steps ko check karna
Steps dikhne ka asli fayda: **aap check kar sakte ho**.
- Har step mein number sahi copy hua?
- Order sahi hai? (discount pehle, GST baad mein)
- Final jawab "common sense" se theek lagta hai?

Upar ke example ka sahi hisaab: ₹1,200 pe 15% discount = ₹180, toh ₹1,020. Us pe 18% GST = ₹183.60. Final = **₹1,203.60**.

```callout
{
 "kind": "warning",
 "title": "Bade numbers khud bhi check karo",
 "body": "Salary, tax, invoice ya client ke paison wale hisaab mein AI ke steps ko calculator ya Excel se ek baar **zaroor** match karo."
}
```

## H – Haath se karo
**Worked example.** "Mujhe 2 job offers mile hain. Offer A: ₹4.2 LPA, office 5 km. Offer B: ₹4.8 LPA, office 25 km, roz ₹150 travel. Step by step monthly in-hand fayda compare karo (22 working days), phir batao paise ke hisaab se kaunsa behtar, aur kaunsi baat paison ke alawa sochni chahiye."

**Aapki baari.**
1. Apne kaam ka ek calculation ya decision wala sawaal chuno.
2. Ek baar bina CoT poochho, ek baar "step by step, har step dikhao" ke saath.
3. Steps ko khud check karo. Koi galti mili?

## J – Summary
- Chain-of-thought = jawab se pehle steps likhwana; maths, logic, planning, decision ke liye.
- Structure do: diya kya hai → tareeka → hisaab → check → jawab.
- Steps ka fayda: aap check kar sakte ho; paise wale hisaab calculator se bhi match karo.
## O – Aage kya
Agla: **Bade kaam ko tukdon mein: prompt chaining**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: a quick answer, a wrong answer
Ankit asked AI: "A product costs ₹1,200, 15% discount, then 18% GST. What's the final price?" The AI instantly gave a number, which was wrong. Then Ankit wrote: "Calculate step by step, show each step, then the final price." This time every step was visible, and the answer was right.

**After this lesson you'll know how to make AI "think" before answering on maths, logic, planning and decision tasks, and how to check its steps.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "The AI got the calculation wrong! It was such a simple question."},
  {"character": "guru", "mood": "explaining", "say": "People make mistakes in a rush too. Let the AI think **step by step**."},
  {"character": "priya", "mood": "thinking", "say": "If I can see the steps, I can check them too?"},
  {"character": "guru", "mood": "happy", "say": "That's the benefit. You'll see right away where it went wrong."}
 ]
}
```

## A – Analogy: "show your working" at school
Maths teachers used to say "not just the answer, show your working." Writing the working reduces mistakes, and when there is one, you can see where. The same rule applies to AI.

## M – Chunk 1: What chain-of-thought is
Chain-of-thought (CoT) means letting the AI write the **in-between steps** before the answer. When it writes steps, each one builds on the last, and the chance of a mistake drops.

When to use it:
- Calculations (discount, GST, EMI, percentages)
- Logic and puzzles
- Planning (project steps, study plans)
- Decisions (choosing between 2-3 options)

When it's not needed: simple writing, translation, a one-line fact.

## M – Chunk 2: 3 ways to write a CoT prompt
| Way | What to write in the prompt |
|---|---|
| Simple | "Think step by step and show each step, then the final answer." |
| Give a structure | "First list the numbers given, then the formula, then the calculation, then the final answer in one line." |
| For decisions | "Write the pros and cons of each option, then pick one for my goal and say why." |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "q", "label": "Question", "kind": "start"},
  {"id": "g", "label": "Step 1: what's given?"},
  {"id": "m", "label": "Step 2: which method / formula"},
  {"id": "c", "label": "Step 3: calculate, one at a time"},
  {"id": "v", "label": "Step 4: check the answer"},
  {"id": "a", "label": "Final answer", "kind": "end"}
 ],
 "edges": [
  {"from": "q", "to": "g"},
  {"from": "g", "to": "m"},
  {"from": "m", "to": "c"},
  {"from": "c", "to": "v"},
  {"from": "v", "to": "a"}
 ]
}
```

## M – Chunk 3: Checking the steps
The real benefit of visible steps: **you can check them**.
- Was each number copied correctly?
- Is the order right? (discount first, GST after)
- Does the final answer make common sense?

The correct working for the example above: 15% discount on ₹1,200 = ₹180, so ₹1,020. 18% GST on that = ₹183.60. Final = **₹1,203.60**.

```callout
{
 "kind": "warning",
 "title": "Check big numbers yourself too",
 "body": "For salary, tax, invoices or a client's money, **always** match the AI's steps once with a calculator or Excel."
}
```

## H – Hands-on
**Worked example.** "I have 2 job offers. Offer A: ₹4.2 LPA, office 5 km away. Offer B: ₹4.8 LPA, office 25 km away, ₹150 travel a day. Compare the monthly in-hand benefit step by step (22 working days), then say which is better on money, and what I should think about besides money."

**Your turn.**
1. Pick a calculation or decision question from your work.
2. Ask once without CoT, and once with "step by step, show each step".
3. Check the steps yourself. Did you find a mistake?

## J – Summary
- Chain-of-thought = asking for steps before the answer; for maths, logic, planning, decisions.
- Give a structure: what's given → method → calculation → check → answer.
- The benefit of steps: you can check them; match money calculations with a calculator too.
## O – What's next
Next: **Breaking big tasks up: prompt chaining**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Chain-of-thought:** jawab se pehle steps likhwao

**Kab:** calculation · logic · planning · decision · **Kab nahi:** simple likhai, translation

- Prompt: "Step by step socho, har step dikhao, phir final jawab"
- Structure: diya kya → formula → hisaab → check → jawab
- Decision: har option ke fayde-nuksaan → goal ke hisaab se ek chuno
- Paise wale hisaab calculator/Excel se match karo
===cheat-en===
**Chain-of-thought:** ask for steps before the answer

**When:** calculations · logic · planning · decisions · **Not needed:** simple writing, translation

- Prompt: "Think step by step, show each step, then the final answer"
- Structure: given → formula → calculation → check → answer
- Decisions: pros and cons of each option → pick one for the goal
- Match money calculations with a calculator/Excel
===questions===
Q: Chain-of-thought sabse zyada kis kaam mein madad karta hai? || Chain-of-thought helps most with which task?
- Ek line ka translation || A one-line translation
* Discount aur GST ka calculation || A discount and GST calculation
- Ek emoji chunna || Picking an emoji
> Multi-step calculation mein steps likhne se galti kam hoti hai. || Writing steps reduces mistakes in multi-step calculations.

Q: ₹1,200 pe 15% discount ke baad 18% GST lagaya. Final price kya hai? || ₹1,200 gets a 15% discount, then 18% GST. What's the final price?
- ₹1,236.00 || ₹1,236.00
* ₹1,203.60 || ₹1,203.60
- ₹1,020.00 || ₹1,020.00
> ₹1,200 − ₹180 = ₹1,020; ₹1,020 + 18% (₹183.60) = ₹1,203.60. || ₹1,200 − ₹180 = ₹1,020; ₹1,020 + 18% (₹183.60) = ₹1,203.60.

Q: AI ke steps dikhne ka sabse bada fayda kya hai? || What's the biggest benefit of seeing the AI's steps?
- Jawab lamba lagta hai || The answer looks longer
* Aap khud check kar sakte ho ki galti kahan hui || You can check where a mistake happened
- AI tez chalta hai || The AI runs faster
> Steps saamne hon toh galat step turant pakda ja sakta hai. || With steps visible, a wrong step can be caught right away.

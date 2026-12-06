---
title: Insight se recommendation: decision tak pahunchana
type: text
minutes: 14
free: false
---
===hi===
## S – Story: achha analysis, koi action nahi
Arjun ka churn analysis shaandaar tha: 12 charts, 3 models. Management ne kaha: "Interesting. To hum karein kya?" Usne recommendation nahi di thi. Agle mahine usne 3 options diye, har ek ka kharcha, faayda aur risk, aur ek ko recommend kiya. Usi meeting mein budget mila.

**Is lesson ke baad aap insight ko recommendation banana, options compare karna (impact vs effort, cost-benefit), risks aur assumptions likhna, aur management deck / one-pager banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Maine sab data dikha diya, ab manager decide karein."},
  {"character": "guru", "mood": "explaining", "say": "Analyst ka kaam recommend karna bhi hai. Options aur aapki pasand saaf."},
  {"character": "chintu", "mood": "thinking", "say": "Agar meri recommendation galat hui?"},
  {"character": "guru", "mood": "happy", "say": "Assumptions aur risks likho, aur chhote pilot se shuru karo."}
 ]
}
```

## A – Analogy: GPS
GPS sirf "traffic hai" nahi kehta (insight); kehta hai "left lo, 12 minute bachenge" (recommendation), aur doosre raaste bhi dikhata hai (options). Achha analyst GPS jaisa hai.

## M – Chunk 1: Insight → recommendation
| Insight | Recommendation |
|---|---|
| "70% churners ne pehle 30 din mein feature X use nahi kiya." | "Naye users ke liye 7-din ka onboarding flow banao jo feature X sikhaye; pilot 20% naye users pe, goal churn 6% → 4.5%." |
| "South region mein delivery time 2 din zyada." | "Bengaluru mein ek naya warehouse partner, 3 mahine ka trial; anumaan: South repeat rate +5 points." |

Achhi recommendation: **specific action + owner + timeline + expected impact + kaise measure karenge**.

## M – Chunk 2: Options compare karna
```mindmap
{
 "center": "Impact vs effort",
 "branches": [
  {"label": "Quick wins", "children": ["High impact, low effort", "Pehle karo"]},
  {"label": "Big bets", "children": ["High impact, high effort", "Plan ke saath"]},
  {"label": "Fill-ins", "children": ["Low impact, low effort", "Jab time ho"]},
  {"label": "Avoid", "children": ["Low impact, high effort"]}
 ]
}
```

| Option | Kharcha | Anumaanit faayda (saal) | Risk | Time |
|---|---|---|---|---|
| A: Onboarding flow | ₹4 L | ₹30 L (churn −1.5 pts) | Low | 6 hafte |
| B: Sab users ko 20% discount | ₹40 L | ₹25 L | Margin girega | 1 hafta |
| C: Naya loyalty program | ₹15 L | ₹35 L | Medium | 4 mahine |

Recommendation: **A pehle (quick win), C ka plan saath mein**; B nahi.

## M – Chunk 3: Risks, assumptions aur pilot
- **Assumptions:** "Onboarding se churn 1.5 points ghatega (A/B test ke result pe aadharit)."
- **Risks:** tech team ki capacity; users onboarding skip karein.
- **Mitigation:** pehle 20% users pe pilot, 4 hafte, success = churn 1 point+ kam.
- **Sensitivity:** agar asar aadha ho to bhi faayda ₹15 L > kharcha ₹4 L.

## M – Chunk 4: Management deck / one-pager
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Slide 1: Recommendation + 3 key numbers", "kind": "start"},
  {"id": "b", "label": "Slide 2: Problem aur kyun zaroori (SCQ)"},
  {"id": "c", "label": "Slide 3: Analysis: root cause (1-2 charts)"},
  {"id": "d", "label": "Slide 4: Options table (cost, benefit, risk)"},
  {"id": "e", "label": "Slide 5: Plan: pilot, owner, timeline, metrics"},
  {"id": "f", "label": "Appendix: method, data, assumptions", "kind": "end"}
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

```callout
{
 "kind": "tip",
 "title": "Ask clearly",
 "body": "Deck ke end mein saaf 'ask' likho: 'Humein ₹4 L aur 2 developers 6 hafte ke liye chahiye; pilot results 15 March tak.' Management ko pata ho ki aaj kya approve karna hai. Numbers ke saath honest raho: anumaan ko anumaan hi kaho."
}
```

## H – Haath se karo
**Worked example (one-pager headline).** "Recommendation: naye users ke liye onboarding flow (₹4 L, 6 hafte) se churn 6% → 4.5% aur ₹30 L saalana bachat anumaanit. Pilot 20% users pe; decision 15 March ko results ke baad."

**Aapki baari.**
1. Pichhle lesson ke kisi case se 3 options banao aur cost / benefit / risk table bharo.
2. Impact-effort matrix pe options rakho.
3. Ek recommendation likho: action, owner, timeline, impact, measure.
4. 5-slide management deck ka outline (har slide ka title ek vaakya) aur ek clear "ask".

## J – Summary
- Recommendation = action + owner + timeline + impact + measurement.
- Options: impact vs effort, cost-benefit table.
- Assumptions, risks, mitigation, pilot, sensitivity.
- Deck: recommendation pehle, options, plan, appendix; saaf "ask".
## O – Aage kya
Agla lesson: **Capstone**: business case analysis + management deck.
===en===
## S – Story: a great analysis and no action
Arjun's churn analysis was brilliant: 12 charts, 3 models. Management said: "Interesting. So what should we do?" He hadn't given a recommendation. The next month he presented 3 options, each with cost, benefit and risk, and recommended one. He got the budget in that same meeting.

**After this lesson you'll be able to turn insights into recommendations, compare options (impact vs effort, cost-benefit), write down risks and assumptions, and build a management deck / one-pager.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I've shown all the data; now the manager can decide."},
  {"character": "guru", "mood": "explaining", "say": "An analyst's job includes recommending. Clear options and your choice."},
  {"character": "chintu", "mood": "thinking", "say": "What if my recommendation is wrong?"},
  {"character": "guru", "mood": "happy", "say": "Write down assumptions and risks, and start with a small pilot."}
 ]
}
```

## A – Analogy: a GPS
A GPS doesn't just say "there's traffic" (an insight); it says "turn left, you'll save 12 minutes" (a recommendation), and shows other routes too (options). A good analyst is like a GPS.

## M – Chunk 1: Insight → recommendation
| Insight | Recommendation |
|---|---|
| "70% of churners didn't use feature X in their first 30 days." | "Build a 7-day onboarding flow that teaches feature X to new users; pilot on 20% of new users, goal churn 6% → 4.5%." |
| "Delivery in the South region takes 2 days longer." | "A new warehouse partner in Bengaluru, a 3-month trial; estimate: South repeat rate +5 points." |

A good recommendation: **a specific action + owner + timeline + expected impact + how it will be measured**.

## M – Chunk 2: Comparing options
```mindmap
{
 "center": "Impact vs effort",
 "branches": [
  {"label": "Quick wins", "children": ["High impact, low effort", "Do these first"]},
  {"label": "Big bets", "children": ["High impact, high effort", "With a plan"]},
  {"label": "Fill-ins", "children": ["Low impact, low effort", "When there's time"]},
  {"label": "Avoid", "children": ["Low impact, high effort"]}
 ]
}
```

| Option | Cost | Estimated benefit (per year) | Risk | Time |
|---|---|---|---|---|
| A: Onboarding flow | ₹4 L | ₹30 L (churn −1.5 pts) | Low | 6 weeks |
| B: 20% discount for all users | ₹40 L | ₹25 L | Margin falls | 1 week |
| C: A new loyalty programme | ₹15 L | ₹35 L | Medium | 4 months |

Recommendation: **A first (a quick win), with a plan for C alongside**; not B.

## M – Chunk 3: Risks, assumptions and pilots
- **Assumptions:** "Onboarding will cut churn by 1.5 points (based on an A/B test result)."
- **Risks:** the tech team's capacity; users skipping onboarding.
- **Mitigation:** a pilot on 20% of users first, 4 weeks, success = churn down by 1+ point.
- **Sensitivity:** even if the effect is half, the benefit of ₹15 L > the cost of ₹4 L.

## M – Chunk 4: The management deck / one-pager
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Slide 1: Recommendation + 3 key numbers", "kind": "start"},
  {"id": "b", "label": "Slide 2: The problem and why it matters (SCQ)"},
  {"id": "c", "label": "Slide 3: Analysis: the root cause (1-2 charts)"},
  {"id": "d", "label": "Slide 4: Options table (cost, benefit, risk)"},
  {"id": "e", "label": "Slide 5: Plan: pilot, owner, timeline, metrics"},
  {"id": "f", "label": "Appendix: method, data, assumptions", "kind": "end"}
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

```callout
{
 "kind": "tip",
 "title": "Ask clearly",
 "body": "End the deck with a clear 'ask': 'We need ₹4 L and 2 developers for 6 weeks; pilot results by 15 March.' Management should know what they're approving today. Be honest with numbers: call an estimate an estimate."
}
```

## H – Hands-on
**Worked example (a one-pager headline).** "Recommendation: an onboarding flow for new users (₹4 L, 6 weeks) is estimated to cut churn from 6% to 4.5% and save ₹30 L a year. Pilot on 20% of users; decision on 15 March after the results."

**Your turn.**
1. Build 3 options for one of the last lesson's cases and fill in the cost / benefit / risk table.
2. Place the options on an impact-effort matrix.
3. Write a recommendation: action, owner, timeline, impact, measurement.
4. Outline a 5-slide management deck (each slide title a sentence) and a clear "ask".

## J – Summary
- Recommendation = action + owner + timeline + impact + measurement.
- Options: impact vs effort, a cost-benefit table.
- Assumptions, risks, mitigation, pilots, sensitivity.
- Deck: recommendation first, options, plan, appendix; a clear "ask".
## O – What's next
Next lesson: **Capstone**: a business case analysis + a management deck.
===cheat-hi===
**Recommendation**

- Action + owner + timeline + impact + measure
- Impact vs effort: quick wins pehle
- Options table: cost, benefit, risk, time
- Assumptions · risks · pilot · sensitivity
- Slide 1 = recommendation · end = "ask"
===cheat-en===
**Recommendation**

- Action + owner + timeline + impact + measure
- Impact vs effort: quick wins first
- Options table: cost, benefit, risk, time
- Assumptions · risks · pilot · sensitivity
- Slide 1 = recommendation · end = the "ask"
===questions===
Q: Achhi recommendation mein kya hona chahiye? || What should a good recommendation include?
* Action, owner, timeline, impact aur measurement || Action, owner, timeline, impact and measurement
- Sirf charts || Only charts
- Sirf problem ka description || Only a description of the problem
> Saaf action aur measurable goal se decision lena aasaan. || A clear action and measurable goal make the decision easy.

Q: High impact, low effort option? || A high-impact, low-effort option?
- Avoid || Avoid
* Quick win: pehle karo || A quick win: do it first
- Big bet || A big bet
> Kam mehnat mein zyada faayda pehle lo. || Take the big benefit for little effort first.

Q: Recommendation pe bharosa kam ho to? || If confidence in a recommendation is low?
- Recommend hi mat karo || Don't recommend at all
* Assumptions likho aur chhota pilot propose karo || Write down assumptions and propose a small pilot
- Numbers badha-chadha ke dikhao || Exaggerate the numbers
> Pilot se kam risk mein seekh milti hai. || A pilot gives learning at low risk.

---
title: Data storytelling: insight se action tak
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 30 slides, koi decision nahi
Analyst Rohit ne quarterly review mein 30 slides dikhayi, har slide pe chart. Meeting khatam, koi decision nahi. Agle quarter usne 5 slides banayi: "Kya hua → kyun hua → kya karein." Pehli slide pe hi recommendation. Budget 20 minute mein approve. Data tabhi kaam ka hai jab woh decision tak le jaaye.

**Is lesson ke baad aap story ka structure (context → insight → action), "so what" test, audience ke hisaab se message, annotation aur highlight, aur 5-slide insight deck banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Maine saare charts daal diye, sab dekh lenge."},
  {"character": "guru", "mood": "explaining", "say": "Manager ke paas 10 minute hain. Unhe kya karna hai, yeh batao."},
  {"character": "chintu", "mood": "thinking", "say": "To charts kam?"},
  {"character": "guru", "mood": "happy", "say": "Charts kam, message saaf. Har slide ka title ek poora vaakya."}
 ]
}
```

## A – Analogy: doctor ki report
Achha doctor test ki 20 values nahi padhta. Kehta hai: "Sugar badha hua hai (insight), meetha kam karo aur 3 mahine baad test (action)." Data story bhi yahi hai.

## M – Chunk 1: Story ka structure
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Context: kya sawaal tha, kyun zaroori", "kind": "start"},
  {"id": "b", "label": "Insight: data ne kya dikhaya (number ke saath)"},
  {"id": "c", "label": "Why: wajah ya driver"},
  {"id": "d", "label": "Action: kya karein, kaun, kab"},
  {"id": "e", "label": "Impact: kitna faayda / risk", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Seniors ke liye **pehle answer** (recommendation), phir saboot: isse "pyramid principle" kehte hain.

## M – Chunk 2: "So what?" test
| Observation (kamzor) | Insight (strong) |
|---|---|
| "Pune ki sales ₹42 L thi." | "Pune ki sales 32% badhi, jab ki baaki cities flat; naye store ki wajah se." |
| "Churn 6% hai." | "Churn 6% hai, aur 70% churners ne pehle 30 din mein app nahi khola: onboarding theek karo." |

Har finding ke baad khud se poochho: "To kya? Isse kya decision badlega?"

## M – Chunk 3: Chart ko kahani banana
```mindmap
{
 "center": "Story wala chart",
 "branches": [
  {"label": "Title", "children": ["Poora vaakya, takeaway"]},
  {"label": "Highlight", "children": ["Ek rang main baat pe", "Baaki grey"]},
  {"label": "Annotation", "children": ["'Diwali sale' marker", "Seedha number"]},
  {"label": "Kam data", "children": ["Sirf zaroori period", "Top 5 + others"]}
 ]
}
```

## M – Chunk 4: Audience ke hisaab se
| Audience | Kya chahiye | Format |
|---|---|---|
| CXO / leadership | Answer, impact, decision | 3-5 slides, 1 page summary |
| Manager | Kya karna hai, kis team ko | Dashboard + action list |
| Analyst / tech | Method, data, assumptions | Notebook / appendix |

**5-slide insight deck:**
1. Executive summary: 3 findings + recommendation.
2. Kya hua: main trend (ek chart).
3. Kyun hua: driver / breakdown (ek chart).
4. Kya karein: 2-3 actions, owner, timeline, expected impact.
5. Next steps aur risks / assumptions.

```callout
{
 "kind": "warning",
 "title": "Data ko tod-marod ke kahani mat banao",
 "body": "Sirf woh data chunna jo aapki baat saabit kare (cherry-picking), ya axis kaat ke farak bada dikhana galat hai. Limitations aur assumptions saaf likho. Bharosa ek baar toota to dobara nahi banta."
}
```

## H – Haath se karo
**Worked example.** Observation: "Q3 revenue ₹1.2 Cr." Story: "Q3 revenue target se 8% kam (₹1.2 Cr vs ₹1.3 Cr) kyunki South region ki conversion 3.1% se 2.2% giri. Recommendation: South ke liye checkout ka issue theek karo aur 2 hafte A/B test; anumaan +₹9 L per quarter."

**Aapki baari.**
1. Apne mini project dashboard se 5 observations likho aur har ek ko "so what" se insight banao.
2. 3 charts ke titles takeaway vaakya mein likho aur ek annotation jodo.
3. 5-slide deck ka outline banao (har slide ka title ek vaakya).

## J – Summary
- Context → insight → why → action → impact; seniors ke liye pehle answer.
- "So what?" test: observation ko insight banao.
- Takeaway title, highlight, annotation, kam data.
- Audience ke hisaab se format; 5-slide deck; cherry-picking nahi.
## O – Aage kya
Agla lesson: **Capstone**: executive dashboard + 5-slide insight deck.
===en===
## S – Story: 30 slides and no decision
At the quarterly review, analyst Rohit showed 30 slides, each with a chart. The meeting ended with no decision. Next quarter he made 5 slides: "What happened → why it happened → what to do." The recommendation was on the very first slide. The budget was approved in 20 minutes. Data is only useful when it leads to a decision.

**After this lesson you'll know the structure of a story (context → insight → action), the "so what" test, tailoring the message to the audience, annotation and highlighting, and how to build a 5-slide insight deck.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I put in all the charts; everyone can look."},
  {"character": "guru", "mood": "explaining", "say": "The manager has 10 minutes. Tell them what to do."},
  {"character": "chintu", "mood": "thinking", "say": "So fewer charts?"},
  {"character": "guru", "mood": "happy", "say": "Fewer charts, a clear message. Each slide title is a full sentence."}
 ]
}
```

## A – Analogy: a doctor's report
A good doctor doesn't read out 20 test values. They say: "Your sugar is high (insight), cut down on sweets and test again in 3 months (action)." A data story is the same.

## M – Chunk 1: The structure of a story
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Context: what the question was and why it matters", "kind": "start"},
  {"id": "b", "label": "Insight: what the data showed (with a number)"},
  {"id": "c", "label": "Why: the cause or driver"},
  {"id": "d", "label": "Action: what to do, who, by when"},
  {"id": "e", "label": "Impact: how much benefit / risk", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
For seniors, give the **answer first** (the recommendation), then the evidence: this is called the "pyramid principle".

## M – Chunk 2: The "so what?" test
| Observation (weak) | Insight (strong) |
|---|---|
| "Pune's sales were ₹42 L." | "Pune's sales grew 32% while other cities were flat, thanks to the new store." |
| "Churn is 6%." | "Churn is 6%, and 70% of churners never opened the app in their first 30 days: fix onboarding." |

After every finding, ask yourself: "So what? What decision does this change?"

## M – Chunk 3: Turning a chart into a story
```mindmap
{
 "center": "A story chart",
 "branches": [
  {"label": "Title", "children": ["A full sentence, the takeaway"]},
  {"label": "Highlight", "children": ["One colour on the main point", "The rest grey"]},
  {"label": "Annotation", "children": ["A 'Diwali sale' marker", "Direct numbers"]},
  {"label": "Less data", "children": ["Only the period that matters", "Top 5 + others"]}
 ]
}
```

## M – Chunk 4: By audience
| Audience | What they need | Format |
|---|---|---|
| CXOs / leadership | The answer, impact, decision | 3-5 slides, a 1-page summary |
| Managers | What to do, which team | Dashboard + action list |
| Analysts / tech | Method, data, assumptions | Notebook / appendix |

**The 5-slide insight deck:**
1. Executive summary: 3 findings + a recommendation.
2. What happened: the main trend (one chart).
3. Why it happened: the driver / breakdown (one chart).
4. What to do: 2-3 actions, owner, timeline, expected impact.
5. Next steps and risks / assumptions.

```callout
{
 "kind": "warning",
 "title": "Don't twist data into a story",
 "body": "Choosing only the data that proves your point (cherry-picking) or cutting the axis to exaggerate a difference is wrong. State limitations and assumptions clearly. Once trust is broken, it doesn't come back."
}
```

## H – Hands-on
**Worked example.** Observation: "Q3 revenue was ₹1.2 Cr." Story: "Q3 revenue was 8% below target (₹1.2 Cr vs ₹1.3 Cr) because South region conversion fell from 3.1% to 2.2%. Recommendation: fix the checkout issue for the South and run a 2-week A/B test; estimated +₹9 L per quarter."

**Your turn.**
1. Write 5 observations from your mini-project dashboard and turn each into an insight with "so what".
2. Rewrite 3 chart titles as takeaway sentences and add one annotation.
3. Outline the 5-slide deck (each slide title is a sentence).

## J – Summary
- Context → insight → why → action → impact; answer first for seniors.
- The "so what?" test turns observations into insights.
- Takeaway titles, highlights, annotations, less data.
- Format by audience; the 5-slide deck; no cherry-picking.
## O – What's next
Next lesson: **Capstone**: an executive dashboard + a 5-slide insight deck.
===cheat-hi===
**Data storytelling**

- Context → Insight → Why → Action → Impact
- Seniors: pehle answer (pyramid)
- "So what?" test
- Title = vaakya · highlight · annotation
- 5 slides: summary, kya, kyun, kya karein, next steps
===cheat-en===
**Data storytelling**

- Context → Insight → Why → Action → Impact
- Seniors: answer first (pyramid)
- The "so what?" test
- Title = sentence · highlight · annotation
- 5 slides: summary, what, why, what to do, next steps
===questions===
Q: CXO presentation ki pehli slide pe kya? || What goes on the first slide of a CXO presentation?
* Recommendation aur 3 main findings || The recommendation and 3 main findings
- Data ka poora method || The full data method
- Saare 30 charts || All 30 charts
> Pyramid principle: pehle answer, phir saboot. || The pyramid principle: answer first, then evidence.

Q: Kaunsa insight hai, sirf observation nahi? || Which is an insight, not just an observation?
- "Churn 6% hai." || "Churn is 6%."
* "Churn 6%; 70% churners ne pehle 30 din app nahi khola: onboarding theek karo." || "Churn is 6%; 70% of churners didn't open the app in their first 30 days: fix onboarding."
- "Humare paas churn data hai." || "We have churn data."
> Insight mein wajah aur action hota hai. || An insight includes the cause and an action.

Q: Sirf apni baat saabit karne wala data chunna kya kehlata hai? || What is it called to pick only the data that proves your point?
- Storytelling || Storytelling
* Cherry-picking (galat) || Cherry-picking (wrong)
- KPI design || KPI design
> Limitations saaf likho, poora sach dikhao. || State limitations clearly and show the whole truth.

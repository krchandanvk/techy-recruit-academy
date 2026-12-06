---
title: KPI design: sahi number, sahi context
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "Revenue ₹48 lakh" achha hai ya bura?
Dashboard pe bada card: "Revenue ₹48 L". CEO ne poochha: "Achha hai ya bura?" Kisi ke paas jawab nahi tha. Target ₹55 L tha aur pichhle mahine ₹52 L. Akela number kuch nahi batata; target aur tulna ke saath woh KPI banta hai.

**Is lesson ke baad aap metric aur KPI ka fark, SMART KPI, leading vs lagging, har role ke liye KPI tree, aur KPI card ka sahi design seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Dashboard pe 40 numbers daal diye!"},
  {"character": "guru", "mood": "explaining", "say": "40 numbers = koi focus nahi. 4-6 KPIs jo decision badlein."},
  {"character": "chintu", "mood": "thinking", "say": "Aur ek number achha hai ya bura, kaise pata?"},
  {"character": "guru", "mood": "happy", "say": "Target, pichhla period aur trend saath dikhao."}
 ]
}
```

## A – Analogy: car ka dashboard
Car ke dashboard pe speed, fuel aur engine warning hain: 3-4 cheezein jo driving decision badalti hain. Engine ka har sensor wahan nahi dikhta. Business dashboard bhi aisa hi ho.

## M – Chunk 1: Metric vs KPI
| Metric | KPI |
|---|---|
| Koi bhi number (page views) | Goal se juda number (monthly qualified leads vs target) |
| Bahut saare | 4-6 per dashboard |
| "Jaankari" | "Decision" |

**SMART KPI:** Specific, Measurable, Achievable, Relevant, Time-bound. "Q4 mein repeat customer rate 25% se 30%."

## M – Chunk 2: Leading vs lagging
| Type | Matlab | Example |
|---|---|---|
| Lagging | Result, baad mein pata chalta hai | Revenue, profit, churn |
| Leading | Pehle ka signal, jo result ko aage le jaata hai | Demos booked, website visits, NPS |

Achhe dashboard mein dono hote hain: lagging se "kya hua", leading se "aage kya hoga".

## M – Chunk 3: KPI tree
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Revenue", "kind": "start"},
  {"id": "b", "label": "= Orders × AOV"},
  {"id": "c", "label": "Orders = Visitors × Conversion %"},
  {"id": "d", "label": "AOV = Items per order × Price"},
  {"id": "e", "label": "Har node ka owner aur action", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "b", "to": "d"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"}
 ]
}
```
Revenue gira? Tree se dhoondho: visitors kam hue, conversion gira, ya AOV?

```mindmap
{
 "center": "Role-wise KPIs",
 "branches": [
  {"label": "Sales", "children": ["Revenue vs target", "Win rate", "Pipeline value"]},
  {"label": "Marketing", "children": ["Leads, CPL", "Conversion %", "ROAS"]},
  {"label": "HR", "children": ["Time to hire", "Attrition %", "Offer acceptance"]},
  {"label": "Support", "children": ["CSAT", "First response time", "Backlog"]}
 ]
}
```

## M – Chunk 4: KPI card ka design
- **Bada number** (current value) + **label** + **unit**.
- **Tulna:** vs target (% achieved) aur vs pichhla period (▲ / ▼ %).
- **Sparkline:** chhota trend.
- **Rang ka rule:** target se neeche laal, upar hara (plus ▲ / ▼ icon, color-blind ke liye).
- **Definition** tooltip mein: "Revenue = Delivered orders, GST ke bina".

```callout
{
 "kind": "remember",
 "title": "Har KPI ki definition likho",
 "body": "Ek 'KPI dictionary' banao: naam, formula, data source, refresh, owner, target. Jab do team 'revenue' ke alag number laati hain, problem aksar definition hoti hai, data nahi."
}
```

## H – Haath se karo
**Worked example.** Card: "Revenue ₹48 L | Target ₹55 L (87%) | ▼ 7.7% vs Oct" + sparkline. Ab CEO turant samjhta hai: target se 13% peeche aur pichhle mahine se kam.

**Aapki baari.**
1. Ek business chuno (online store, coaching, gym) aur 5 KPIs likho: 3 lagging, 2 leading.
2. Revenue ka KPI tree banao (3 level).
3. 3 KPIs ki dictionary banao: formula, source, target, owner.
4. Apne mini project dashboard ke cards ko target aur pichhle period ke saath update karo.

## J – Summary
- Metric = number; KPI = goal se juda number; 4-6 per dashboard; SMART.
- Lagging (result) + leading (signal) dono.
- KPI tree se root cause; role-wise KPIs.
- Card: value + target % + pichhla period + sparkline + definition.
## O – Aage kya
Agla module: **Data storytelling**.
===en===
## S – Story: is "Revenue ₹48 lakh" good or bad?
A big card on the dashboard: "Revenue ₹48 L". The CEO asked: "Is that good or bad?" Nobody had an answer. The target was ₹55 L and last month was ₹52 L. A number alone says nothing; with a target and a comparison it becomes a KPI.

**After this lesson you'll understand the difference between metrics and KPIs, SMART KPIs, leading vs lagging indicators, KPI trees for each role, and how to design KPI cards properly.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I put 40 numbers on the dashboard!"},
  {"character": "guru", "mood": "explaining", "say": "40 numbers = no focus. 4-6 KPIs that change decisions."},
  {"character": "chintu", "mood": "thinking", "say": "And how do you know if a number is good or bad?"},
  {"character": "guru", "mood": "happy", "say": "Show the target, the previous period and the trend alongside it."}
 ]
}
```

## A – Analogy: a car's dashboard
A car's dashboard shows speed, fuel and an engine warning: 3-4 things that change driving decisions. Not every engine sensor is shown there. A business dashboard should be the same.

## M – Chunk 1: Metric vs KPI
| Metric | KPI |
|---|---|
| Any number (page views) | A number tied to a goal (monthly qualified leads vs target) |
| Lots of them | 4-6 per dashboard |
| "Information" | "Decision" |

**SMART KPIs:** Specific, Measurable, Achievable, Relevant, Time-bound. "Raise the repeat customer rate from 25% to 30% in Q4."

## M – Chunk 2: Leading vs lagging
| Type | Meaning | Example |
|---|---|---|
| Lagging | A result you learn about afterwards | Revenue, profit, churn |
| Leading | An early signal that drives the result | Demos booked, website visits, NPS |

A good dashboard has both: lagging for "what happened", leading for "what will happen next".

## M – Chunk 3: The KPI tree
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Revenue", "kind": "start"},
  {"id": "b", "label": "= Orders × AOV"},
  {"id": "c", "label": "Orders = Visitors × Conversion %"},
  {"id": "d", "label": "AOV = Items per order × Price"},
  {"id": "e", "label": "An owner and an action for each node", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "b", "to": "d"},
  {"from": "c", "to": "e"},
  {"from": "d", "to": "e"}
 ]
}
```
Revenue fell? Use the tree to find out: fewer visitors, lower conversion, or a lower AOV?

```mindmap
{
 "center": "KPIs by role",
 "branches": [
  {"label": "Sales", "children": ["Revenue vs target", "Win rate", "Pipeline value"]},
  {"label": "Marketing", "children": ["Leads, CPL", "Conversion %", "ROAS"]},
  {"label": "HR", "children": ["Time to hire", "Attrition %", "Offer acceptance"]},
  {"label": "Support", "children": ["CSAT", "First response time", "Backlog"]}
 ]
}
```

## M – Chunk 4: Designing a KPI card
- A **big number** (current value) + **label** + **unit**.
- **Comparison:** vs target (% achieved) and vs the previous period (▲ / ▼ %).
- **Sparkline:** a small trend.
- **Colour rule:** red below target, green above (plus a ▲ / ▼ icon for colour-blind users).
- The **definition** in a tooltip: "Revenue = Delivered orders, excluding GST".

```callout
{
 "kind": "remember",
 "title": "Write a definition for every KPI",
 "body": "Build a 'KPI dictionary': name, formula, data source, refresh, owner, target. When two teams bring different 'revenue' numbers, the problem is usually the definition, not the data."
}
```

## H – Hands-on
**Worked example.** Card: "Revenue ₹48 L | Target ₹55 L (87%) | ▼ 7.7% vs Oct" + a sparkline. Now the CEO sees at once: 13% behind target and down on last month.

**Your turn.**
1. Pick a business (online store, coaching, gym) and write 5 KPIs: 3 lagging, 2 leading.
2. Build a revenue KPI tree (3 levels).
3. Write a dictionary for 3 KPIs: formula, source, target, owner.
4. Update the cards on your mini-project dashboard with a target and the previous period.

## J – Summary
- Metric = a number; KPI = a number tied to a goal; 4-6 per dashboard; SMART.
- Both lagging (results) and leading (signals).
- KPI trees for root causes; KPIs by role.
- Card: value + target % + previous period + sparkline + definition.
## O – What's next
Next module: **Data storytelling**.
===cheat-hi===
**KPI design**

- KPI = goal se juda number · 4-6 per dashboard
- SMART · Lagging (result) + Leading (signal)
- Revenue = Orders × AOV (KPI tree)
- Card: value + vs target + vs last period + sparkline
- KPI dictionary: formula, source, owner
===cheat-en===
**KPI design**

- KPI = a number tied to a goal · 4-6 per dashboard
- SMART · Lagging (result) + Leading (signal)
- Revenue = Orders × AOV (KPI tree)
- Card: value + vs target + vs last period + sparkline
- KPI dictionary: formula, source, owner
===questions===
Q: "Revenue ₹48 L" ko KPI banane ke liye kya jodna chahiye? || What should be added to make "Revenue ₹48 L" a KPI?
- Bada font || A bigger font
* Target aur pichhle period se tulna || A comparison with the target and the previous period
- Company logo || The company logo
> Context ke bina number achha ya bura, pata nahi chalta. || Without context, you can't tell whether a number is good or bad.

Q: Kaunsa leading indicator hai? || Which is a leading indicator?
- Pichhle quarter ka profit || Last quarter's profit
* Is hafte book hue demos || Demos booked this week
- Saal ka churn || Annual churn
> Demos future sales ka pehle ka signal hain. || Demos are an early signal of future sales.

Q: Revenue gira. KPI tree kaise madad karta hai? || Revenue fell. How does a KPI tree help?
* Toot ke dikhata hai: visitors, conversion ya AOV mein kya gira || It breaks it down: whether visitors, conversion or AOV fell
- Revenue apne aap badha deta hai || It raises revenue automatically
- Chart ko rangeen banata hai || It makes the chart colourful
> Tree se root cause aur owner milta hai. || The tree reveals the root cause and the owner.

---
title: Dashboard storytelling: sahi chart, saaf kahani
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 14 charts, 0 faisle
Sanya ne apne pehle dashboard mein 14 charts daale: pie, donut, gauge, map, sab. Manager ne 10 second dekha aur poocha: "Toh mujhe kya karna chahiye?" Agle version mein sirf 5 visuals the, upar ek line: "South ki sale 18% giri, kyunki Electronics ka stock khatam tha." Manager ne usi din purchase order approve kiya.

**Is lesson ke baad aap sawaal ke hisaab se sahi chart chunoge, dashboard ka layout banaoge, aur report ko ek kahani (insight → reason → action) mein badloge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Maine 3D pie chart aur 5 gauges lagaye, mast dikh raha hai!"},
  {"character": "guru", "mood": "explaining", "say": "Dashboard sundar dikhne ke liye nahi, faisla karwane ke liye hota hai."},
  {"character": "chintu", "mood": "thinking", "say": "Toh kaun sa chart kab?"},
  {"character": "guru", "mood": "happy", "say": "Sawaal se shuru karo. Chart sawaal ka jawab hai."}
 ]
}
```

## A – Analogy: news ki headline
Akhbaar pehle headline deta hai, phir details. Koi bhi pehle paragraph mein table nahi chhaapta. Dashboard bhi aise: upar headline (insight), neeche saboot (charts).

## M – Chunk 1: Sawaal → chart
| Sawaal | Chart |
|---|---|
| Ek number kitna? | Card / KPI |
| Kaun aage, kaun peeche? | Bar chart (sorted) |
| Samay ke saath kya hua? | Line chart |
| Poore mein hissa (2-4 parts)? | Stacked bar ya 100% bar (pie sirf 2-3 hisson ke liye) |
| Do numbers ka rishta? | Scatter |
| Exact numbers chahiye? | Table / Matrix |
| Jagah ke hisaab se? | Map (sirf jab location sach mein matter kare) |

**Bachna:** 3D charts, 6+ slices wala pie, bina zaroorat gauge.

## M – Chunk 2: Layout: Z pattern
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "h", "label": "Upar: title + 1 line insight", "kind": "start"},
  {"id": "k", "label": "KPI cards: Revenue, Orders, Margin, Growth"},
  {"id": "m", "label": "Beech: trend (line) + comparison (bar)"},
  {"id": "d", "label": "Neeche: detail table / matrix"},
  {"id": "s", "label": "Side ya upar: slicers", "kind": "end"}
 ],
 "edges": [
  {"from": "h", "to": "k"},
  {"from": "k", "to": "m"},
  {"from": "m", "to": "d"},
  {"from": "d", "to": "s"}
 ]
}
```

- Aankh upar-left se shuru karti hai, isliye sabse zaroori cheez wahan.
- Ek hi color sab bars ka; **highlight color** sirf us cheez pe jis pe dhyan chahiye (jaise giraavat wala region laal).
- Labels seedhe bars pe; legend aur gridlines kam.

## M – Chunk 3: Insight → Reason → Action
Har dashboard page ka ek "headline" likho:
- **Insight (kya hua):** "Q3 mein South ki revenue 18% giri."
- **Reason (kyun):** "Electronics mein 3 hafte stock-out."
- **Action (kya karein):** "Electronics ka safety stock 2 hafte badhao."

```callout
{
 "kind": "tip",
 "title": "Tooltips aur drill-down",
 "body": "Details ko alag charts mein bharne ki jagah tooltip (hover pe) ya drill-down (Year → Quarter → Month) use karo. Page saaf rehta hai, details zaroorat pe milti hain."
}
```

## H – Haath se karo
**Worked example.** Pehle: 9 visuals, pie with 8 slices. Baad mein: title "Revenue 12% upar, par South neeche", 4 KPI cards, This Year vs LY line, region bar (South laal), category matrix, Year + Region slicers.

**Aapki baari.**
1. Apni Power BI report ke har visual ke liye likho: yeh kaunse sawaal ka jawab hai? Jiska jawab na mile, hatao.
2. Z pattern mein layout dobara lagao, ek highlight color ke saath.
3. Upar Insight → Reason → Action wali headline likho.

## J – Summary
- Chart sawaal se chuno: card, bar, line, table sabse kaam ke.
- Z pattern: insight → KPIs → trend/compare → details.
- Ek main color, ek highlight color; 3D aur bade pie se bacho.
- Har page pe Insight → Reason → Action.
## O – Aage kya
Agla: **Publish aur share**: report Power BI Service pe, refresh aur safe sharing. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: 14 charts, 0 decisions
Sanya put 14 charts on her first dashboard: pie, donut, gauge, map, everything. Her manager looked for 10 seconds and asked: "So what should I do?" The next version had only 5 visuals and one line at the top: "South sales fell 18% because Electronics was out of stock." The manager approved a purchase order that day.

**After this lesson you'll choose the right chart for each question, lay out a dashboard, and turn a report into a story (insight → reason → action).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I added a 3D pie chart and 5 gauges, it looks great!"},
  {"character": "guru", "mood": "explaining", "say": "A dashboard isn't for looking pretty, it's for getting decisions made."},
  {"character": "chintu", "mood": "thinking", "say": "So which chart when?"},
  {"character": "guru", "mood": "happy", "say": "Start with the question. The chart is the answer."}
 ]
}
```

## A – Analogy: a news headline
A newspaper gives the headline first, then the details. Nobody prints a table in the first paragraph. Dashboards work the same way: headline (insight) on top, evidence (charts) below.

## M – Chunk 1: Question → chart
| Question | Chart |
|---|---|
| How much is one number? | Card / KPI |
| Who's ahead, who's behind? | Bar chart (sorted) |
| What happened over time? | Line chart |
| Share of a whole (2-4 parts)? | Stacked or 100% bar (pie only for 2-3 parts) |
| Relationship between two numbers? | Scatter |
| Need exact numbers? | Table / Matrix |
| By place? | Map (only when location truly matters) |

**Avoid:** 3D charts, pies with 6+ slices, gauges without a reason.

## M – Chunk 2: Layout: the Z pattern
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "h", "label": "Top: title + 1-line insight", "kind": "start"},
  {"id": "k", "label": "KPI cards: Revenue, Orders, Margin, Growth"},
  {"id": "m", "label": "Middle: trend (line) + comparison (bar)"},
  {"id": "d", "label": "Bottom: detail table / matrix"},
  {"id": "s", "label": "Side or top: slicers", "kind": "end"}
 ],
 "edges": [
  {"from": "h", "to": "k"},
  {"from": "k", "to": "m"},
  {"from": "m", "to": "d"},
  {"from": "d", "to": "s"}
 ]
}
```

- The eye starts top left, so put the most important thing there.
- One colour for all bars; a **highlight colour** only on what needs attention (e.g. the falling region in red).
- Labels directly on bars; fewer legends and gridlines.

## M – Chunk 3: Insight → Reason → Action
Write a "headline" for every dashboard page:
- **Insight (what happened):** "South revenue fell 18% in Q3."
- **Reason (why):** "Electronics was out of stock for 3 weeks."
- **Action (what to do):** "Raise Electronics safety stock by 2 weeks."

```callout
{
 "kind": "tip",
 "title": "Tooltips and drill-down",
 "body": "Instead of stuffing details into extra charts, use tooltips (on hover) or drill-down (Year → Quarter → Month). The page stays clean and details appear when needed."
}
```

## H – Hands-on
**Worked example.** Before: 9 visuals, a pie with 8 slices. After: title "Revenue up 12%, but South is down", 4 KPI cards, a This Year vs LY line, a region bar (South in red), a category matrix, Year + Region slicers.

**Your turn.**
1. For each visual in your Power BI report, write which question it answers. Remove any that don't answer one.
2. Re-lay it out in a Z pattern with one highlight colour.
3. Write an Insight → Reason → Action headline at the top.

## J – Summary
- Choose charts by question: card, bar, line and table do most of the work.
- Z pattern: insight → KPIs → trend/compare → details.
- One main colour, one highlight colour; avoid 3D and big pies.
- Insight → Reason → Action on every page.
## O – What's next
Next: **Publish and share**: the report on Power BI Service, refresh and safe sharing. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Storytelling**

- Card = number · Bar = compare · Line = trend · Table = exact
- Pie sirf 2-3 hisse; 3D nahi
- Z pattern: headline → KPIs → trend/compare → details
- Ek main color + ek highlight
- Headline: Insight → Reason → Action
===cheat-en===
**Storytelling**

- Card = number · Bar = compare · Line = trend · Table = exact
- Pie only for 2-3 parts; no 3D
- Z pattern: headline → KPIs → trend/compare → details
- One main colour + one highlight
- Headline: Insight → Reason → Action
===questions===
Q: 10 regions ki revenue compare karni hai. Sabse sahi chart? || You need to compare revenue for 10 regions. The best chart?
- 10 slices wala pie || A pie with 10 slices
* Sorted bar chart || A sorted bar chart
- Gauge || A gauge
> Bar chart mein lambai compare karna aankh ke liye sabse aasaan. || Comparing bar lengths is easiest for the eye.

Q: Dashboard mein sabse zaroori number kahan rakhein? || Where should the most important number go on a dashboard?
* Upar-left || Top left
- Neeche-right || Bottom right
- Beech mein chhota || Small in the middle
> Aankh upar-left se padhna shuru karti hai (Z pattern). || The eye starts reading at the top left (Z pattern).

Q: "Insight → Reason → Action" mein "Action" kya hai? || In "Insight → Reason → Action", what is "Action"?
- Kya hua || What happened
- Kyun hua || Why it happened
* Ab kya karna chahiye || What to do now
> Achha dashboard faisla karwaata hai, isliye action zaroori hai. || A good dashboard drives a decision, so the action matters.

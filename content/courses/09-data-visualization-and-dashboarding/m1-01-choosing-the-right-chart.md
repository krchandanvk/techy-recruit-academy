---
title: Sahi chart kaise chunein
type: text
minutes: 12
free: true
---
===hi===
## S – Story: pie chart jismein 14 slices the
Marketing manager Kavya ne 14 channels ka budget ek pie chart mein dikhaya. Board meeting mein koi nahi bata paaya ki Instagram bada hai ya YouTube; slices lagbhag barabar dikh rahe the. Agli meeting mein usne sorted bar chart lagaya: 5 second mein sabko top 3 channel samajh aa gaye. Chart ka kaam data ko jaldi samjhana hai, sajana nahi.

**Is lesson ke baad aap sawaal ke hisaab se chart chunna, common charts ke sahi aur galat use, aur "chart chooser" ka simple tareeka seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Pie chart sabse sundar lagta hai!"},
  {"character": "guru", "mood": "explaining", "say": "Sundar se zyada zaroori: dekhne wala 5 second mein baat samjhe."},
  {"character": "chintu", "mood": "thinking", "say": "To pie kabhi nahi?"},
  {"character": "guru", "mood": "happy", "say": "2-3 hisse ho aur 'poore ka hissa' dikhana ho, tab theek. Warna bar."}
 ]
}
```

## A – Analogy: sahi auzaar
Kil ke liye hathoda, screw ke liye screwdriver. Galat auzaar se kaam ho jaata hai par bigad ke. Chart bhi auzaar hai: sawaal dekh ke chuno.

## M – Chunk 1: Sawaal → chart
| Sawaal | Chart | Dhyan rakho |
|---|---|---|
| Time ke saath kaise badla? | Line | X-axis pe time, barabar gap |
| Kaun bada, kaun chhota? | Bar (sorted) | 0 se axis; lambe naam → horizontal |
| Poore mein hissa? | Stacked bar / 100% bar; 2-3 hisse ho to pie / donut | 5 se zyada slice nahi |
| Values kaise faili hain? | Histogram, box plot | Bins sahi chuno |
| Do cheezon ka rishta? | Scatter | Trend line optional |
| Ek number, ek target | KPI card, bullet / gauge | Target aur pichhla period saath |
| Location ke hisaab se? | Map (filled / bubble) | Sirf jab location matter kare |
| Do dimension ki tulna | Heatmap / matrix | Rang ka scale saaf |

```mindmap
{
 "center": "Kya dikhana hai?",
 "branches": [
  {"label": "Tulna", "children": ["Bar", "Column"]},
  {"label": "Trend", "children": ["Line", "Area"]},
  {"label": "Hissa", "children": ["100% bar", "Donut (2-3 parts)"]},
  {"label": "Distribution / rishta", "children": ["Histogram, box", "Scatter, heatmap"]}
 ]
}
```

## M – Chunk 2: Chart chooser ka tareeka
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Ek line mein message likho", "kind": "start"},
  {"id": "b", "label": "Time hai?", "kind": "decision"},
  {"id": "c", "label": "Line chart", "kind": "end"},
  {"id": "d", "label": "Categories ki tulna?", "kind": "decision"},
  {"id": "e", "label": "Sorted bar chart", "kind": "end"},
  {"id": "f", "label": "Hissa / distribution / rishta: upar ki table dekho", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "b", "to": "d", "label": "Nahi"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Nahi"}
 ]
}
```

## M – Chunk 3: Common galtiyan
- **3D charts:** perspective se size galat dikhta hai.
- **Bahut saari lines** (10+): spaghetti chart; top 3 highlight karo, baaki grey.
- **Dual axis** bina samjhaye: do alag scale se jhootha rishta dikh sakta hai.
- **Bar chart ka axis 0 se nahi:** chhota farak bada dikhta hai.
- **Table jab number exact chahiye:** kabhi-kabhi table hi best hai (jaise top 10 SKU ki list).

```callout
{
 "kind": "tip",
 "title": "5-second test",
 "body": "Chart kisi dost ko 5 second dikhao aur poochho: 'Kya samjha?' Agar woh aapka message na bata paaye, to chart badlo: type, title ya highlight."
}
```

## H – Haath se karo
**Worked example.** Message: "Q3 mein Pune ki sales sabse zyada badhi."
- Kaunsa chart? City-wise growth % ka sorted bar, Pune ka bar highlight rang mein, baaki grey.
- Title: "Q3 mein Pune ki sales 32% badhi, sabse zyada."

**Aapki baari.**
1. Apne kaam ya news ke 3 charts dhoondo aur batao: sahi chart tha ya nahi, kyun.
2. Neeche ke har sawaal ke liye chart chuno: (a) 2 saal ka monthly revenue, (b) 8 products ki sales, (c) employees ki age distribution, (d) ad spend vs leads.
3. Ek bura chart (3D pie) ko sorted bar mein badal ke sketch karo.

## J – Summary
- Pehle message, phir chart.
- Trend → line, tulna → sorted bar, hissa → 100% bar / chhota donut, distribution → histogram / box, rishta → scatter.
- 3D, spaghetti, bina-0 axis aur bina samjhaye dual axis se bacho.
- 5-second test.
## O – Aage kya
Agla module: **Design principles**: saaf aur samajhne layak visuals.
===en===
## S – Story: a pie chart with 14 slices
Marketing manager Kavya showed the budget for 14 channels in one pie chart. In the board meeting nobody could tell whether Instagram or YouTube was bigger; the slices looked almost equal. At the next meeting she used a sorted bar chart: everyone saw the top 3 channels in 5 seconds. A chart's job is to make data quick to understand, not to decorate.

**After this lesson you'll be able to choose a chart based on the question, know the right and wrong uses of common charts, and use a simple "chart chooser" approach.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Pie charts look the prettiest!"},
  {"character": "guru", "mood": "explaining", "say": "More important than pretty: the viewer gets the point in 5 seconds."},
  {"character": "chintu", "mood": "thinking", "say": "So never a pie?"},
  {"character": "guru", "mood": "happy", "say": "Fine for 2-3 parts when you're showing 'share of a whole'. Otherwise, bars."}
 ]
}
```

## A – Analogy: the right tool
A hammer for nails, a screwdriver for screws. The wrong tool gets the job done, badly. A chart is a tool too: choose it by the question.

## M – Chunk 1: Question → chart
| Question | Chart | Watch out |
|---|---|---|
| How did it change over time? | Line | Time on the x-axis, even spacing |
| Which is bigger or smaller? | Bar (sorted) | Axis from 0; long names → horizontal |
| Share of the whole? | Stacked / 100% bar; pie / donut for 2-3 parts | No more than 5 slices |
| How are values spread? | Histogram, box plot | Choose sensible bins |
| How are two things related? | Scatter | Trend line optional |
| One number vs a target | KPI card, bullet / gauge | Show the target and previous period too |
| By location? | Map (filled / bubble) | Only when location matters |
| Comparing two dimensions | Heatmap / matrix | A clear colour scale |

```mindmap
{
 "center": "What are you showing?",
 "branches": [
  {"label": "Comparison", "children": ["Bar", "Column"]},
  {"label": "Trend", "children": ["Line", "Area"]},
  {"label": "Share", "children": ["100% bar", "Donut (2-3 parts)"]},
  {"label": "Distribution / relationship", "children": ["Histogram, box", "Scatter, heatmap"]}
 ]
}
```

## M – Chunk 2: The chart-chooser method
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Write the message in one line", "kind": "start"},
  {"id": "b", "label": "Is there time?", "kind": "decision"},
  {"id": "c", "label": "Line chart", "kind": "end"},
  {"id": "d", "label": "Comparing categories?", "kind": "decision"},
  {"id": "e", "label": "Sorted bar chart", "kind": "end"},
  {"id": "f", "label": "Share / distribution / relationship: see the table above", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "b", "to": "d", "label": "No"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "No"}
 ]
}
```

## M – Chunk 3: Common mistakes
- **3D charts:** perspective distorts size.
- **Too many lines** (10+): a spaghetti chart; highlight the top 3, grey the rest.
- **Dual axes** without explanation: two different scales can suggest a false relationship.
- **A bar chart axis not starting at 0:** small differences look big.
- **A table when exact numbers matter:** sometimes a table is best (like a list of the top 10 SKUs).

```callout
{
 "kind": "tip",
 "title": "The 5-second test",
 "body": "Show the chart to a friend for 5 seconds and ask: 'What did you get?' If they can't tell you your message, change the chart: the type, the title or the highlight."
}
```

## H – Hands-on
**Worked example.** Message: "Pune's sales grew the most in Q3."
- Which chart? A sorted bar of growth % by city, Pune's bar in a highlight colour, the rest grey.
- Title: "Pune's sales grew 32% in Q3, the most of any city."

**Your turn.**
1. Find 3 charts from your work or the news and say whether the chart type was right, and why.
2. Choose a chart for each question: (a) 2 years of monthly revenue, (b) sales of 8 products, (c) the age distribution of employees, (d) ad spend vs leads.
3. Sketch a bad chart (a 3D pie) redone as a sorted bar.

## J – Summary
- Message first, then the chart.
- Trend → line, comparison → sorted bar, share → 100% bar / small donut, distribution → histogram / box, relationship → scatter.
- Avoid 3D, spaghetti, axes not starting at 0 and unexplained dual axes.
- The 5-second test.
## O – What's next
Next module: **Design principles**: clean, understandable visuals.
===cheat-hi===
**Chart chuno**

- Message pehle
- Trend → line · Tulna → sorted bar
- Hissa → 100% bar / donut (2-3)
- Distribution → histogram / box · Rishta → scatter
- No 3D · axis 0 se · 5-second test
===cheat-en===
**Choose a chart**

- Message first
- Trend → line · Comparison → sorted bar
- Share → 100% bar / donut (2-3)
- Distribution → histogram / box · Relationship → scatter
- No 3D · axis from 0 · 5-second test
===questions===
Q: 12 channels ka budget compare karne ke liye best chart? || The best chart to compare budgets across 12 channels?
- 12 slices wala pie chart || A 12-slice pie chart
* Sorted bar chart || A sorted bar chart
- Line chart || A line chart
> Bars ki lambai compare karna aasaan hai; sorting se ranking saaf. || Bar lengths are easy to compare; sorting makes the ranking clear.

Q: 24 mahine ka revenue trend? || A 24-month revenue trend?
* Line chart || Line chart
- Scatter plot || Scatter plot
- Donut chart || Donut chart
> Time ke saath badlav line mein sabse saaf. || Change over time is clearest in a line.

Q: "5-second test" kya check karta hai? || What does the "5-second test" check?
- Chart kitna rangeen hai || How colourful the chart is
* Dekhne wala 5 second mein message samjha ya nahi || Whether a viewer gets the message in 5 seconds
- Chart kitni jaldi load hota hai || How fast the chart loads
> Message na samajh aaye to chart badlo. || If the message doesn't land, change the chart.

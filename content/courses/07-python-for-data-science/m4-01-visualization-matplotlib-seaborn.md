---
title: Visualization: Matplotlib aur Seaborn
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ek chart ne meeting jeet li
Sneha ne 12 mahine ki sales ki 30 rows ki table slide pe lagayi; manager ne kuch nahi samjha. Phir usne ek line chart banaya jismein October mein achanak gir aur Diwali pe uchaal saaf dikhta tha. Manager ne turant poochha: "October mein kya hua?" Sahi chart sawaal paida karta hai, table nahi.

**Is lesson ke baad aap sahi chart chunna, Matplotlib aur Seaborn se line, bar, histogram, box, scatter aur heatmap banana, aur chart ko saaf aur samajhne layak banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Main 3D pie chart banaunga, rangeen!"},
  {"character": "guru", "mood": "explaining", "say": "3D pie aankhon ko dhokha deta hai. Tulna ke liye simple bar chart."},
  {"character": "chintu", "mood": "thinking", "say": "To chart kaise chunun?"},
  {"character": "guru", "mood": "happy", "say": "Pehle poochho: kya dikhana hai? Trend, tulna, distribution ya rishta?"}
 ]
}
```

## A – Analogy: sahi bartan
Chai cup mein, daal katori mein. Galat bartan mein bhi khana mil jaata hai, par mazaa nahi. Har data ke liye sahi chart hota hai.

## M – Chunk 1: Sawaal se chart
| Kya dikhana hai | Chart | Seaborn / Matplotlib |
|---|---|---|
| Time ke saath trend | Line | sns.lineplot / plt.plot |
| Categories ki tulna | Bar (horizontal agar naam lambe) | sns.barplot / plt.bar |
| Ek number ka distribution | Histogram | sns.histplot |
| Distribution + outliers, groups mein | Box plot | sns.boxplot |
| Do numbers ka rishta | Scatter | sns.scatterplot |
| Kai numbers ka correlation | Heatmap | sns.heatmap |

```mindmap
{
 "center": "Chart chuno",
 "branches": [
  {"label": "Trend", "children": ["Line chart"]},
  {"label": "Tulna", "children": ["Bar chart", "Sorted"]},
  {"label": "Distribution", "children": ["Histogram", "Box plot"]},
  {"label": "Rishta", "children": ["Scatter", "Heatmap (corr)"]}
 ]
}
```

## M – Chunk 2: Matplotlib basics
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 135, 128, 160]

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(months, sales, marker="o")
ax.set_title("Monthly sales (₹ thousand)")
ax.set_xlabel("Month")
ax.set_ylabel("Sales")
plt.tight_layout()
plt.savefig("sales.png", dpi=150)
plt.show()
```

## M – Chunk 3: Seaborn se EDA charts
```python
import seaborn as sns
tips = sns.load_dataset("tips")

sns.histplot(data=tips, x="total_bill", bins=20)
plt.show()

sns.boxplot(data=tips, x="day", y="total_bill")
plt.show()

sns.scatterplot(data=tips, x="total_bill", y="tip", hue="time")
plt.show()

corr = tips[["total_bill", "tip", "size"]].corr()
sns.heatmap(corr, annot=True, cmap="Blues")
plt.show()
```

## M – Chunk 4: Saaf chart ke rules
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Title: chart kya kehta hai (sirf naam nahi)", "kind": "start"},
  {"id": "b", "label": "Axis labels aur units (₹, %, mahina)"},
  {"id": "c", "label": "Bars sorted; zaroori ho to 0 se axis"},
  {"id": "d", "label": "Kam rang; highlight sirf main baat"},
  {"id": "e", "label": "Ek chart = ek message", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Chart se jhooth mat bolo",
 "body": "Bar chart ka y-axis 0 se shuru karo, warna chhota farak bada dikhega. 3D aur bahut saare slices wala pie chart mat banao. Har chart ke neeche ek line likho: 'Takeaway: Diwali ke mahine mein sales 25% badhi.'"
}
```

## H – Haath se karo
**Worked example.** "Har din ka average bill, sorted bar chart."
```python
avg = tips.groupby("day", observed=True)["total_bill"].mean().sort_values()
fig, ax = plt.subplots(figsize=(6, 3))
avg.plot(kind="barh", ax=ax, color="#1E2148")
ax.set_title("Weekend pe average bill sabse zyada")
ax.set_xlabel("Average bill ($)")
plt.tight_layout(); plt.show()
```

**Aapki baari.**
1. Mini project wale dataset pe 6 charts banao: line, bar, histogram, box, scatter, heatmap.
2. Har chart ka title "takeaway" wala ho, sirf naam nahi.
3. Ek chart jaan-boojh ke "bura" banao (3D / galat axis) aur phir use theek karo.
4. Best 3 charts PNG mein save karo.

## J – Summary
- Sawaal pehle: trend → line, tulna → bar, distribution → hist / box, rishta → scatter / heatmap.
- Matplotlib: fig, ax; title, labels, savefig.
- Seaborn: histplot, boxplot, scatterplot (hue), heatmap(corr, annot=True).
- Rules: takeaway title, units, sorted bars, kam rang, ek chart = ek message.
## O – Aage kya
Agla module: **Data science ke liye statistics**.
===en===
## S – Story: one chart won the meeting
Sneha put a 30-row table of 12 months' sales on a slide; the manager understood nothing. Then she made a line chart where the sudden drop in October and the spike at Diwali were obvious. The manager immediately asked: "What happened in October?" The right chart sparks questions; a table doesn't.

**After this lesson you'll be able to choose the right chart, build line, bar, histogram, box, scatter and heatmap charts with Matplotlib and Seaborn, and make charts clean and easy to understand.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I'll make a colourful 3D pie chart!"},
  {"character": "guru", "mood": "explaining", "say": "3D pies fool the eye. For comparisons, a simple bar chart."},
  {"character": "chintu", "mood": "thinking", "say": "So how do I choose a chart?"},
  {"character": "guru", "mood": "happy", "say": "First ask: what are you showing? A trend, a comparison, a distribution or a relationship?"}
 ]
}
```

## A – Analogy: the right dish
Tea goes in a cup, dal in a bowl. You can eat from the wrong dish, but it's not the same. Every kind of data has the right chart.

## M – Chunk 1: From question to chart
| What you're showing | Chart | Seaborn / Matplotlib |
|---|---|---|
| A trend over time | Line | sns.lineplot / plt.plot |
| Comparing categories | Bar (horizontal if names are long) | sns.barplot / plt.bar |
| The distribution of one number | Histogram | sns.histplot |
| Distribution + outliers, by group | Box plot | sns.boxplot |
| The relationship between two numbers | Scatter | sns.scatterplot |
| Correlations among several numbers | Heatmap | sns.heatmap |

```mindmap
{
 "center": "Choose a chart",
 "branches": [
  {"label": "Trend", "children": ["Line chart"]},
  {"label": "Comparison", "children": ["Bar chart", "Sorted"]},
  {"label": "Distribution", "children": ["Histogram", "Box plot"]},
  {"label": "Relationship", "children": ["Scatter", "Heatmap (corr)"]}
 ]
}
```

## M – Chunk 2: Matplotlib basics
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 135, 128, 160]

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(months, sales, marker="o")
ax.set_title("Monthly sales (₹ thousand)")
ax.set_xlabel("Month")
ax.set_ylabel("Sales")
plt.tight_layout()
plt.savefig("sales.png", dpi=150)
plt.show()
```

## M – Chunk 3: EDA charts with Seaborn
```python
import seaborn as sns
tips = sns.load_dataset("tips")

sns.histplot(data=tips, x="total_bill", bins=20)
plt.show()

sns.boxplot(data=tips, x="day", y="total_bill")
plt.show()

sns.scatterplot(data=tips, x="total_bill", y="tip", hue="time")
plt.show()

corr = tips[["total_bill", "tip", "size"]].corr()
sns.heatmap(corr, annot=True, cmap="Blues")
plt.show()
```

## M – Chunk 4: Rules for clean charts
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Title: what the chart says (not just a name)", "kind": "start"},
  {"id": "b", "label": "Axis labels and units (₹, %, month)"},
  {"id": "c", "label": "Sorted bars; axis from 0 where needed"},
  {"id": "d", "label": "Few colours; highlight only the main point"},
  {"id": "e", "label": "One chart = one message", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Don't lie with charts",
 "body": "Start a bar chart's y-axis at 0, or a small difference will look big. Don't make 3D pies or pies with lots of slices. Write one line under each chart: 'Takeaway: sales rose 25% in the Diwali month.'"
}
```

## H – Hands-on
**Worked example.** "The average bill for each day, as a sorted bar chart."
```python
avg = tips.groupby("day", observed=True)["total_bill"].mean().sort_values()
fig, ax = plt.subplots(figsize=(6, 3))
avg.plot(kind="barh", ax=ax, color="#1E2148")
ax.set_title("The average bill is highest at weekends")
ax.set_xlabel("Average bill ($)")
plt.tight_layout(); plt.show()
```

**Your turn.**
1. Make 6 charts on your mini-project dataset: line, bar, histogram, box, scatter, heatmap.
2. Give each chart a "takeaway" title, not just a name.
3. Make one chart deliberately "bad" (3D / wrong axis) and then fix it.
4. Save your best 3 charts as PNGs.

## J – Summary
- Question first: trend → line, comparison → bar, distribution → hist / box, relationship → scatter / heatmap.
- Matplotlib: fig, ax; title, labels, savefig.
- Seaborn: histplot, boxplot, scatterplot (hue), heatmap(corr, annot=True).
- Rules: takeaway titles, units, sorted bars, few colours, one chart = one message.
## O – What's next
Next module: **Statistics for data science**.
===cheat-hi===
**Visualization**

- Trend → line · Tulna → bar · Distribution → hist / box · Rishta → scatter / heatmap
- fig, ax = plt.subplots() · set_title · set_xlabel · savefig
- sns.histplot · boxplot · scatterplot(hue=) · heatmap(annot=True)
- Bar axis 0 se · no 3D pie
- Title = takeaway
===cheat-en===
**Visualization**

- Trend → line · Comparison → bar · Distribution → hist / box · Relationship → scatter / heatmap
- fig, ax = plt.subplots() · set_title · set_xlabel · savefig
- sns.histplot · boxplot · scatterplot(hue=) · heatmap(annot=True)
- Bar axis from 0 · no 3D pie
- Title = takeaway
===questions===
Q: 12 mahine ki sales ka trend dikhane ke liye? || To show the trend of 12 months' sales?
* Line chart || Line chart
- Pie chart || Pie chart
- Heatmap || Heatmap
> Time ke saath badlav line chart mein sabse saaf dikhta hai. || Change over time shows most clearly in a line chart.

Q: Salary ka distribution aur outliers, department-wise? || Salary distribution and outliers by department?
- Line chart || Line chart
* Box plot || Box plot
- Scatter plot || Scatter plot
> Box plot median, spread aur outliers ek saath dikhata hai. || A box plot shows the median, spread and outliers together.

Q: Bar chart ka y-axis 0 se kyun shuru karein? || Why start a bar chart's y-axis at 0?
- Sundar dikhta hai || It looks nicer
* Chhota farak bada na dikhe (misleading na ho) || So small differences don't look big (not misleading)
- Python ka rule hai || It's a Python rule
> Bar ki lambai hi value hai; axis kaatne se tulna galat dikhti hai. || A bar's length is the value; cutting the axis distorts the comparison.

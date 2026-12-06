---
title: Design principles: saaf aur samajhne layak visuals
type: text
minutes: 13
free: false
---
===hi===
## S – Story: dashboard jo kisi ne nahi khola
Ek company ne ₹3 lakh laga ke sales dashboard banwaya: 22 charts, 9 rang, har kone mein logo. Do hafte baad usage 0. Sales head ne kaha: "Mujhe bas pata karna hai target se kitne peeche hain." Naya dashboard: upar 4 KPI cards, ek trend, ek region bar, ek table. Ab roz khulta hai.

**Is lesson ke baad aap visual hierarchy, rang ka sahi use, clutter hatana, layout (Z / F pattern), alignment aur accessibility ke principles seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Jitne zyada charts, utna achha dashboard!"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Har extra cheez dhyan khaati hai. Kam aur saaf."},
  {"character": "chintu", "mood": "thinking", "say": "Rang to bahut daalne chahiye na?"},
  {"character": "guru", "mood": "happy", "say": "Rang ek hathiyaar hai: sirf jahan dhyan chahiye."}
 ]
}
```

## A – Analogy: achhi dukaan ki shelf
Achhi dukaan mein sabse bikne wala saamaan aankh ki seedh mein, saaf lines mein, aur sale wala laal tag sirf kuch cheezon pe. Agar har cheez pe laal tag ho, to koi tag kaam nahi karta.

## M – Chunk 1: Visual hierarchy aur layout
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Upar-left: sabse zaroori KPI cards", "kind": "start"},
  {"id": "b", "label": "Beech: trend aur main tulna"},
  {"id": "c", "label": "Neeche: detail table / breakdown"},
  {"id": "d", "label": "Side / upar: filters (date, region)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
Log screen ko **Z ya F pattern** mein padhte hain: upar-left se shuru. Isliye sabse zaroori number wahan.

## M – Chunk 2: Rang ka sahi use
| Rule | Example |
|---|---|
| Default grey / ek neutral rang | Saare bars grey |
| Highlight sirf main baat | Pune ka bar brand colour mein |
| Matlab wale rang consistent | Laal = target se neeche, hara = upar (har chart mein same) |
| Sequential scale | Kam → zyada ek hi rang ke shades (heatmap) |
| Diverging scale | Negative ↔ positive do rang, beech mein neutral |
| Color-blind safe | Sirf laal-hara pe nirbhar mat raho; icon / label bhi do |

## M – Chunk 3: Clutter hatao (data-ink)
```mindmap
{
 "center": "Kya hatayein",
 "branches": [
  {"label": "Gridlines", "children": ["Halki ya hatao"]},
  {"label": "Borders, shadows", "children": ["Zarurat nahi"]},
  {"label": "Legend", "children": ["Seedha line pe label"]},
  {"label": "Decimals", "children": ["₹12.4L, na ki 12,43,567.89"]}
 ]
}
```
- Numbers ko short karo: 1.2M / ₹12.4 L.
- Har chart pe saaf title (takeaway) aur units.
- Alignment: charts ek grid pe, barabar gap.

## M – Chunk 4: Accessibility aur consistency
- Font kam se kam 11-12 pt; contrast achha.
- Ek dashboard mein 2-3 rang aur ek font family.
- Same metric har jagah same naam aur same format (Revenue = ₹, 1 decimal).
- Mobile pe khulega? Layout check karo.

```callout
{
 "kind": "remember",
 "title": "Ek screen, ek kahani",
 "body": "Ek dashboard page pe 5-7 visuals kaafi hain. Zyada detail chahiye to drill-through ya alag page banao. Har visual ko poochho: 'Agar yeh hata doon to kya kuch kho jaayega?' Nahi, to hatao."
}
```

## H – Haath se karo
**Worked example.** Pehle: 8 rang ki bar chart, 3D, legend neeche, gridlines bhaari. Baad mein: sab bars grey, sirf top bar brand colour mein, labels seedha bars pe, gridlines hataye, title "Pune top pe: ₹42 L (28%)".

**Aapki baari.**
1. Koi public dashboard (Tableau Public / Power BI gallery) dekho aur 5 design achhaiyan aur 3 kamiyan likho.
2. Ek clutter wala Excel chart lo aur upar ke rules se "before / after" banao.
3. Apna dashboard ka paper sketch banao: KPI cards, trend, breakdown, filters kahan.

## J – Summary
- Hierarchy: upar-left zaroori KPI, phir trend, phir detail; Z / F pattern.
- Rang: default grey, highlight sirf message; consistent matlab; color-blind safe.
- Clutter hatao: gridlines, borders, extra decimals; seedha labels.
- 5-7 visuals per page; consistent naam, format, font.
## O – Aage kya
Agla module: **Tableau / Power BI / Looker Studio**.
===en===
## S – Story: the dashboard nobody opened
A company spent ₹3 lakh on a sales dashboard: 22 charts, 9 colours, a logo in every corner. Two weeks later usage was 0. The sales head said: "I just need to know how far behind target we are." The new dashboard: 4 KPI cards at the top, one trend, one region bar, one table. Now it's opened every day.

**After this lesson you'll know the principles of visual hierarchy, using colour well, removing clutter, layout (Z / F pattern), alignment and accessibility.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "The more charts, the better the dashboard!"},
  {"character": "guru", "mood": "explaining", "say": "No. Every extra element eats attention. Less, and clearer."},
  {"character": "chintu", "mood": "thinking", "say": "But we should use lots of colour, right?"},
  {"character": "guru", "mood": "happy", "say": "Colour is a weapon: use it only where you need attention."}
 ]
}
```

## A – Analogy: a good shop shelf
In a good shop the best-selling goods are at eye level, in neat rows, and red sale tags are on only a few items. If every item had a red tag, no tag would work.

## M – Chunk 1: Visual hierarchy and layout
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Top-left: the most important KPI cards", "kind": "start"},
  {"id": "b", "label": "Middle: the trend and the main comparison"},
  {"id": "c", "label": "Bottom: detail table / breakdown"},
  {"id": "d", "label": "Side / top: filters (date, region)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
People read a screen in a **Z or F pattern**, starting top-left. So the most important number goes there.

## M – Chunk 2: Using colour well
| Rule | Example |
|---|---|
| Grey / one neutral colour by default | All bars grey |
| Highlight only the main point | Pune's bar in the brand colour |
| Consistent colour meanings | Red = below target, green = above (the same in every chart) |
| Sequential scale | Low → high in shades of one colour (heatmaps) |
| Diverging scale | Negative ↔ positive in two colours, neutral in the middle |
| Colour-blind safe | Don't rely on red-green alone; add icons / labels |

## M – Chunk 3: Remove clutter (data-ink)
```mindmap
{
 "center": "What to remove",
 "branches": [
  {"label": "Gridlines", "children": ["Lighten or remove"]},
  {"label": "Borders, shadows", "children": ["Not needed"]},
  {"label": "Legend", "children": ["Label lines directly"]},
  {"label": "Decimals", "children": ["₹12.4L, not 12,43,567.89"]}
 ]
}
```
- Shorten numbers: 1.2M / ₹12.4 L.
- A clear title (the takeaway) and units on every chart.
- Alignment: charts on a grid, with even spacing.

## M – Chunk 4: Accessibility and consistency
- Fonts at least 11-12 pt; good contrast.
- 2-3 colours and one font family per dashboard.
- The same metric has the same name and format everywhere (Revenue = ₹, 1 decimal).
- Will it open on mobile? Check the layout.

```callout
{
 "kind": "remember",
 "title": "One screen, one story",
 "body": "5-7 visuals per dashboard page is enough. If more detail is needed, use drill-through or a separate page. Ask of every visual: 'If I removed this, would anything be lost?' If not, remove it."
}
```

## H – Hands-on
**Worked example.** Before: a bar chart in 8 colours, 3D, legend at the bottom, heavy gridlines. After: all bars grey, only the top bar in the brand colour, labels directly on the bars, gridlines removed, title "Pune is on top: ₹42 L (28%)".

**Your turn.**
1. Look at a public dashboard (Tableau Public / Power BI gallery) and write 5 design strengths and 3 weaknesses.
2. Take a cluttered Excel chart and make a "before / after" using the rules above.
3. Sketch your dashboard on paper: where the KPI cards, trend, breakdown and filters go.

## J – Summary
- Hierarchy: key KPIs top-left, then the trend, then detail; Z / F pattern.
- Colour: grey by default, highlight only the message; consistent meanings; colour-blind safe.
- Remove clutter: gridlines, borders, extra decimals; label directly.
- 5-7 visuals per page; consistent names, formats and fonts.
## O – What's next
Next module: **Tableau / Power BI / Looker Studio**.
===cheat-hi===
**Design principles**

- Upar-left = sabse zaroori KPI
- Default grey · highlight sirf message
- Laal / hara consistent + label
- Gridlines, 3D, borders hatao · seedha labels
- 5-7 visuals per page
===cheat-en===
**Design principles**

- Top-left = most important KPI
- Grey by default · highlight only the message
- Consistent red / green + labels
- Remove gridlines, 3D, borders · label directly
- 5-7 visuals per page
===questions===
Q: Dashboard pe sabse zaroori KPI kahan rakhein? || Where should the most important KPI go on a dashboard?
* Upar-left || Top-left
- Neeche-right || Bottom-right
- Beech mein chhota || Small in the middle
> Log screen upar-left se padhna shuru karte hain. || People start reading a screen from the top-left.

Q: Bar chart mein ek city pe dhyan dilana hai. Behtar tareeka? || You want to draw attention to one city in a bar chart. The better way?
- Har bar alag rang || A different colour for every bar
* Saare bars grey, sirf us city ka highlight rang || All bars grey, only that city's in a highlight colour
- 3D effect || A 3D effect
> Highlight tabhi kaam karta hai jab baaki shant ho. || A highlight only works when the rest is quiet.

Q: Color-blind users ke liye kya karein? || What should you do for colour-blind users?
- Sirf laal aur hara || Use only red and green
* Rang ke saath label / icon bhi do || Add labels / icons alongside colour
- Sab kuch kaala || Make everything black
> Matlab sirf rang pe nirbhar na ho. || Meaning shouldn't depend on colour alone.

---
title: Power BI basics: data se dashboard
type: text
minutes: 15
free: false
---
===hi===
## S – Story: har Monday ka Excel report band
Ankit har Monday 3 ghante laga ke 5 Excel sheets se region-wise report banata tha. Usne Power BI Desktop (free) mein data connect kiya, Power Query se saaf kiya, ek baar dashboard banaya. Ab data update hota hai, refresh dabate hi report ready. Power BI India ki jobs mein sabse zyada maanga jaane wala BI tool hai.

**Is lesson ke baad aap Power BI ka workflow (Get Data → Power Query → Model → Visuals → Publish), basic DAX measures, aur ek simple sales dashboard banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Power BI paid hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Power BI Desktop free hai, Windows pe. Share karne ke liye service ka license lagta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur DAX kya hai?"},
  {"character": "guru", "mood": "happy", "say": "Excel formulas jaisa: SUM, CALCULATE. Measures banane ke liye."}
 ]
}
```

## A – Analogy: factory line
Kachcha maal aaya (Get Data), saaf aur kaata gaya (Power Query), parts jode gaye (data model), product ready (visuals), aur dukaan pe bheja (publish). Power BI ek data factory hai.

## M – Chunk 1: Power BI ka workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Get Data: Excel, CSV, SQL, SharePoint", "kind": "start"},
  {"id": "b", "label": "Power Query: clean, types, merge (Transform data)"},
  {"id": "c", "label": "Model view: tables ke relationships"},
  {"id": "d", "label": "DAX measures: Total Sales, Growth %"},
  {"id": "e", "label": "Report view: visuals, slicers"},
  {"id": "f", "label": "Publish / export PDF, PowerPoint", "kind": "end"}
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

## M – Chunk 2: Power Query aur data model
- **Power Query:** headers promote, types set (date, number), blank rows hatao, columns split / merge, tables append / merge. Har step record hota hai aur refresh pe dobara chalta hai.
- **Star schema:** beech mein ek **fact table** (Sales: date, product_id, region_id, amount) aur charo taraf **dimension tables** (Date, Product, Region). Relationships ID se, one-to-many.
- **Date table** alag banao: month, quarter, year ke saath; time intelligence ke liye zaroori.

## M – Chunk 3: DAX basics
```text
Total Sales = SUM(Sales[Amount])
Orders = DISTINCTCOUNT(Sales[OrderID])
AOV = DIVIDE([Total Sales], [Orders])
Pune Sales = CALCULATE([Total Sales], Region[City] = "Pune")
Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))
YoY % = DIVIDE([Total Sales] - [Sales LY], [Sales LY])
```

| Cheez | Matlab |
|---|---|
| Measure | Calculation jo filter ke hisaab se badalta hai (Total Sales) |
| Calculated column | Har row ke liye fixed value (Profit = Revenue - Cost) |
| CALCULATE | Filter badal ke measure chalao |
| DIVIDE | 0 se divide pe error nahi |

## M – Chunk 4: Visuals aur interactivity
```mindmap
{
 "center": "Power BI report",
 "branches": [
  {"label": "Cards", "children": ["Total Sales", "YoY %"]},
  {"label": "Charts", "children": ["Line (trend)", "Bar (region / product)"]},
  {"label": "Slicers", "children": ["Date, region filter"]},
  {"label": "Interactivity", "children": ["Cross-filter", "Drill-through, tooltips"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Measures banao, implicit sum nahi",
 "body": "Field ko seedha visual mein khinchne se Power BI apne aap sum karta hai (implicit). Kaam mein hamesha explicit measure banao (Total Sales = SUM(...)) taaki naam, format aur logic ek jagah rahe. PL-300 (Power BI Data Analyst) certification job mein madad karta hai."
}
```

## H – Haath se karo
**Worked example.** Microsoft ka free "Financial Sample" Excel ya Kaggle ka superstore dataset Power BI Desktop mein load karo → Power Query mein Order Date ko Date type → Total Sales, Profit, Profit % measures → upar 3 cards, beech mein month-wise line, side mein Region bar, ek Category slicer.

**Aapki baari.**
1. Power BI Desktop install karo (Windows) ya Mac pe Power BI ki jagah Looker Studio use karo (agla lesson).
2. Ek sales dataset load karke Power Query mein 3 cleaning steps karo.
3. 5 measures banao: Total Sales, Orders, AOV, Sales LY, YoY %.
4. Ek page ka dashboard: 3 cards, 1 line, 1 bar, 1 slicer.

## J – Summary
- Workflow: Get Data → Power Query → Model → DAX → Visuals → Publish.
- Star schema: fact + dimensions; alag Date table.
- DAX: SUM, DISTINCTCOUNT, DIVIDE, CALCULATE, SAMEPERIODLASTYEAR; measures > implicit sums.
- Cards, line, bar, slicers, cross-filter, drill-through.
## O – Aage kya
Agla lesson: **Tableau aur Looker Studio**.
===en===
## S – Story: the end of the Monday Excel report
Every Monday Ankit spent 3 hours building a region-wise report from 5 Excel sheets. He connected the data in Power BI Desktop (free), cleaned it with Power Query and built the dashboard once. Now when the data updates, one refresh and the report is ready. Power BI is the most requested BI tool in Indian job listings.

**After this lesson you'll know the Power BI workflow (Get Data → Power Query → Model → Visuals → Publish), basic DAX measures, and how to build a simple sales dashboard.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Power BI is paid, isn't it?"},
  {"character": "guru", "mood": "explaining", "say": "Power BI Desktop is free, on Windows. Sharing through the service needs a licence."},
  {"character": "chintu", "mood": "surprised", "say": "And what's DAX?"},
  {"character": "guru", "mood": "happy", "say": "Like Excel formulas: SUM, CALCULATE. For building measures."}
 ]
}
```

## A – Analogy: a factory line
Raw material arrives (Get Data), is cleaned and cut (Power Query), parts are assembled (the data model), the product is ready (visuals), and it's shipped to the shop (publish). Power BI is a data factory.

## M – Chunk 1: The Power BI workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Get Data: Excel, CSV, SQL, SharePoint", "kind": "start"},
  {"id": "b", "label": "Power Query: clean, types, merge (Transform data)"},
  {"id": "c", "label": "Model view: relationships between tables"},
  {"id": "d", "label": "DAX measures: Total Sales, Growth %"},
  {"id": "e", "label": "Report view: visuals, slicers"},
  {"id": "f", "label": "Publish / export to PDF, PowerPoint", "kind": "end"}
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

## M – Chunk 2: Power Query and the data model
- **Power Query:** promote headers, set types (date, number), remove blank rows, split / merge columns, append / merge tables. Every step is recorded and reruns on refresh.
- **Star schema:** one **fact table** in the middle (Sales: date, product_id, region_id, amount) and **dimension tables** around it (Date, Product, Region). Relationships by ID, one-to-many.
- Build a separate **Date table** with month, quarter and year; it's essential for time intelligence.

## M – Chunk 3: DAX basics
```text
Total Sales = SUM(Sales[Amount])
Orders = DISTINCTCOUNT(Sales[OrderID])
AOV = DIVIDE([Total Sales], [Orders])
Pune Sales = CALCULATE([Total Sales], Region[City] = "Pune")
Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))
YoY % = DIVIDE([Total Sales] - [Sales LY], [Sales LY])
```

| Item | Meaning |
|---|---|
| Measure | A calculation that changes with filters (Total Sales) |
| Calculated column | A fixed value per row (Profit = Revenue - Cost) |
| CALCULATE | Run a measure with changed filters |
| DIVIDE | No error when dividing by 0 |

## M – Chunk 4: Visuals and interactivity
```mindmap
{
 "center": "A Power BI report",
 "branches": [
  {"label": "Cards", "children": ["Total Sales", "YoY %"]},
  {"label": "Charts", "children": ["Line (trend)", "Bar (region / product)"]},
  {"label": "Slicers", "children": ["Date, region filters"]},
  {"label": "Interactivity", "children": ["Cross-filtering", "Drill-through, tooltips"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Build measures, not implicit sums",
 "body": "Dragging a field straight into a visual makes Power BI sum it automatically (implicit). At work, always create explicit measures (Total Sales = SUM(...)) so the name, format and logic live in one place. The PL-300 (Power BI Data Analyst) certification helps in jobs."
}
```

## H – Hands-on
**Worked example.** Load Microsoft's free "Financial Sample" Excel or Kaggle's superstore dataset into Power BI Desktop → set Order Date to the Date type in Power Query → measures for Total Sales, Profit, Profit % → 3 cards at the top, a month-wise line in the middle, a Region bar at the side, a Category slicer.

**Your turn.**
1. Install Power BI Desktop (Windows), or on a Mac use Looker Studio instead (next lesson).
2. Load a sales dataset and do 3 cleaning steps in Power Query.
3. Create 5 measures: Total Sales, Orders, AOV, Sales LY, YoY %.
4. A one-page dashboard: 3 cards, 1 line, 1 bar, 1 slicer.

## J – Summary
- Workflow: Get Data → Power Query → Model → DAX → Visuals → Publish.
- Star schema: fact + dimensions; a separate Date table.
- DAX: SUM, DISTINCTCOUNT, DIVIDE, CALCULATE, SAMEPERIODLASTYEAR; measures > implicit sums.
- Cards, line, bar, slicers, cross-filtering, drill-through.
## O – What's next
Next lesson: **Tableau and Looker Studio**.
===cheat-hi===
**Power BI**

- Get Data → Power Query → Model → DAX → Visuals → Publish
- Star schema: fact + dimension · Date table
- SUM · DISTINCTCOUNT · DIVIDE · CALCULATE · SAMEPERIODLASTYEAR
- Explicit measures banao
- Desktop free (Windows) · PL-300
===cheat-en===
**Power BI**

- Get Data → Power Query → Model → DAX → Visuals → Publish
- Star schema: fact + dimension · Date table
- SUM · DISTINCTCOUNT · DIVIDE · CALCULATE · SAMEPERIODLASTYEAR
- Build explicit measures
- Desktop free (Windows) · PL-300
===questions===
Q: Power BI mein data saaf karne ka tool? || Power BI's data cleaning tool?
* Power Query || Power Query
- DAX || DAX
- Slicer || Slicer
> Power Query mein steps record hote hain aur refresh pe dobara chalte hain. || Power Query records steps and reruns them on refresh.

Q: "Filter badal ke measure chalao" ke liye DAX function? || The DAX function to "run a measure with changed filters"?
- SUM || SUM
* CALCULATE || CALCULATE
- DIVIDE || DIVIDE
> CALCULATE DAX ka sabse important function hai. || CALCULATE is DAX's most important function.

Q: Star schema mein beech ki table? || The central table in a star schema?
* Fact table (jaise Sales) || The fact table (like Sales)
- Date table || The Date table
- Slicer table || A slicer table
> Fact mein transactions, dimensions mein details (product, region, date). || The fact holds transactions; dimensions hold details (product, region, date).

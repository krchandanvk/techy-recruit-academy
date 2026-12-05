---
title: Power BI Desktop: data load aur pehli report
type: text
minutes: 15
free: false
---
===hi===
## S – Story: Excel se ek kadam aage
Neha ki Excel report achhi thi, par manager chahte the ki woh phone pe dekh sakein, filter kar sakein, aur har subah update ho. Neha ne wahi data Power BI Desktop mein load kiya, 4 visuals banaye, aur pehli interactive report 1 ghante mein taiyaar thi.

**Is lesson ke baad aap Power BI Desktop ke 3 views samjhoge, data load karoge, aur card, bar, line aur slicer se pehli report banaoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Power BI mushkil lagta hai. Excel hi theek nahi?"},
  {"character": "guru", "mood": "explaining", "say": "Jo aapne Power Query mein seekha, wahi yahan hai. Bas charts zyada smart hain."},
  {"character": "priya", "mood": "surprised", "say": "Ek chart pe click karun toh baaki bhi filter?"},
  {"character": "guru", "mood": "happy", "say": "Haan, isse cross-filtering kehte hain. Wahi iska jaadu hai."}
 ]
}
```

## A – Analogy: car ka dashboard
Car ke dashboard pe speed, fuel, temperature ek nazar mein dikhte hain, aur sab asli time mein badalte hain. Power BI report business ka dashboard hai.

## M – Chunk 1: Install aur 3 views
- **Power BI Desktop** Microsoft se free hai aur Windows pe chalta hai (Microsoft Store ya Microsoft ki site se). Mac pe Windows chahiye (jaise virtual machine).
- Left side 3 views:

```mindmap
{
 "center": "Power BI Desktop",
 "branches": [
  {"label": "Report view", "children": ["Canvas pe visuals", "Yahan report banti hai"]},
  {"label": "Table view", "children": ["Data rows dekho", "Columns check karo"]},
  {"label": "Model view", "children": ["Tables ke rishte", "Agle lesson mein"]}
 ]
}
```

**Data load:** Home → Get Data → Excel workbook → tables chuno → **Transform Data** (wahi Power Query!) → cleaning → Close & Apply.

## M – Chunk 2: Pehle 4 visuals
| Visual | Kab use karein | Example |
|---|---|---|
| Card | Ek bada number | Total Revenue |
| Bar / Column chart | Categories compare | Region-wise revenue |
| Line chart | Samay ke saath trend | Month-wise revenue |
| Slicer | Report filter karna | Year, Region |

Banane ka tareeka: Visualizations pane mein visual chuno → Data pane se fields ko **X-axis / Y-axis / Values** wells mein kheecho.

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "v", "label": "Visual chuno", "kind": "start"},
  {"id": "f", "label": "Fields wells mein daalo"},
  {"id": "fm", "label": "Format: title, labels"},
  {"id": "x", "label": "Doosre visual pe click = cross-filter", "kind": "end"}
 ],
 "edges": [
  {"from": "v", "to": "f"},
  {"from": "f", "to": "fm"},
  {"from": "fm", "to": "x"}
 ]
}
```

## M – Chunk 3: Saaf report ke niyam
- Upar left mein sabse zaroori number (cards), kyunki aankh wahan pehle jaati hai.
- Har visual ka **saaf title**: "Revenue by Region", na ki "Sum of Amount by Region".
- Ek page pe 4-6 visuals, zyada nahi.
- Colors kam: ek main color, ek highlight color.
- File save karo (.pbix) aur source file ki jagah na badlo, warna Refresh pe error aayega.

```callout
{
 "kind": "warning",
 "title": "Auto 'Sum' se saavdhaan",
 "body": "Power BI number columns ko apne aap Sum karta hai, chahe woh Year ya Customer ID ho. Year ko Sum mat hone do: column select karke Summarization → Don't summarize."
}
```

## H – Haath se karo
**Worked example.** Sales data load kiya. Card: Revenue. Column chart: Revenue by Region. Line chart: Revenue by Date (Month). Slicer: Category. "South" bar pe click kiya: line chart sirf South ka trend dikhane laga.

**Aapki baari.**
1. Power BI Desktop install karo aur Module 3 wala clean data load karo.
2. 4 visuals banao: 2 cards, 1 bar chart, 1 line chart, aur ek slicer.
3. Titles saaf karo aur cross-filtering try karo. File save karo.

## J – Summary
- Power BI Desktop free, Windows pe; 3 views: Report, Table, Model.
- Data load = Get Data + Power Query.
- Card, bar, line, slicer se pehli report.
- Saaf titles, kam visuals, kam colors; Year jaise columns ko summarize mat karo.
## O – Aage kya
Agla: **Data model**: kai tables ko star schema mein jodna, taaki report sahi aur tez ho. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: one step beyond Excel
Neha's Excel report was good, but her manager wanted to view it on his phone, filter it and have it update every morning. Neha loaded the same data into Power BI Desktop, built 4 visuals, and had her first interactive report ready in an hour.

**After this lesson you'll understand Power BI Desktop's 3 views, load data, and build your first report with a card, bar chart, line chart and slicer.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Power BI looks hard. Isn't Excel enough?"},
  {"character": "guru", "mood": "explaining", "say": "What you learned in Power Query is right here. The charts are just smarter."},
  {"character": "priya", "mood": "surprised", "say": "If I click one chart, the others filter too?"},
  {"character": "guru", "mood": "happy", "say": "Yes, that's cross-filtering. That's its magic."}
 ]
}
```

## A – Analogy: a car dashboard
A car dashboard shows speed, fuel and temperature at a glance, all changing in real time. A Power BI report is the business's dashboard.

## M – Chunk 1: Install and the 3 views
- **Power BI Desktop** is free from Microsoft and runs on Windows (Microsoft Store or Microsoft's site). On a Mac you need Windows (e.g. a virtual machine).
- 3 views on the left:

```mindmap
{
 "center": "Power BI Desktop",
 "branches": [
  {"label": "Report view", "children": ["Visuals on a canvas", "Where reports are built"]},
  {"label": "Table view", "children": ["See data rows", "Check columns"]},
  {"label": "Model view", "children": ["Relationships between tables", "Next lesson"]}
 ]
}
```

**Loading data:** Home → Get Data → Excel workbook → choose tables → **Transform Data** (the same Power Query!) → clean → Close & Apply.

## M – Chunk 2: The first 4 visuals
| Visual | When to use | Example |
|---|---|---|
| Card | One big number | Total Revenue |
| Bar / Column chart | Compare categories | Revenue by region |
| Line chart | Trend over time | Revenue by month |
| Slicer | Filter the report | Year, Region |

How: pick a visual in the Visualizations pane → drag fields from the Data pane into the **X-axis / Y-axis / Values** wells.

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "v", "label": "Pick a visual", "kind": "start"},
  {"id": "f", "label": "Drop fields into wells"},
  {"id": "fm", "label": "Format: title, labels"},
  {"id": "x", "label": "Click another visual = cross-filter", "kind": "end"}
 ],
 "edges": [
  {"from": "v", "to": "f"},
  {"from": "f", "to": "fm"},
  {"from": "fm", "to": "x"}
 ]
}
```

## M – Chunk 3: Rules for a clean report
- Put the most important numbers (cards) top left, where the eye goes first.
- Give every visual a **clear title**: "Revenue by Region", not "Sum of Amount by Region".
- 4-6 visuals per page, no more.
- Few colours: one main colour, one highlight colour.
- Save the file (.pbix) and don't move the source file, or Refresh will fail.

```callout
{
 "kind": "warning",
 "title": "Watch out for auto 'Sum'",
 "body": "Power BI automatically sums number columns, even Year or Customer ID. Don't let Year be summed: select the column and set Summarization → Don't summarize."
}
```

## H – Hands-on
**Worked example.** Loaded sales data. Card: Revenue. Column chart: Revenue by Region. Line chart: Revenue by Date (Month). Slicer: Category. Clicking the "South" bar made the line chart show only South's trend.

**Your turn.**
1. Install Power BI Desktop and load your clean data from Module 3.
2. Build 4 visuals: 2 cards, 1 bar chart, 1 line chart, plus a slicer.
3. Clean up the titles and try cross-filtering. Save the file.

## J – Summary
- Power BI Desktop is free, on Windows; 3 views: Report, Table, Model.
- Loading data = Get Data + Power Query.
- First report with a card, bar, line and slicer.
- Clear titles, few visuals, few colours; don't summarize columns like Year.
## O – What's next
Next: **The data model**: joining several tables in a star schema so reports are correct and fast. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Power BI Desktop**

- Free, Windows; views: Report · Table · Model
- Get Data → Transform Data (Power Query) → Close & Apply
- Card = ek number · Bar = compare · Line = trend · Slicer = filter
- Visual pe click = baaki visuals cross-filter
- Year/ID → Don't summarize
===cheat-en===
**Power BI Desktop**

- Free, Windows; views: Report · Table · Model
- Get Data → Transform Data (Power Query) → Close & Apply
- Card = one number · Bar = compare · Line = trend · Slicer = filter
- Click a visual = other visuals cross-filter
- Year/ID → Don't summarize
===questions===
Q: Month-wise revenue ka trend dikhane ke liye kaunsa visual sabse sahi? || Which visual best shows the month-wise revenue trend?
- Card || Card
* Line chart || Line chart
- Slicer || Slicer
> Samay ke saath badlaav line chart sabse saaf dikhata hai. || A line chart shows change over time most clearly.

Q: Power BI mein data load karke cleaning kahan hoti hai? || Where does cleaning happen after loading data in Power BI?
* Transform Data (Power Query Editor) || Transform Data (Power Query Editor)
- Model view || Model view
- Card visual || Card visual
> Power BI ke andar wahi Power Query hai jo Excel mein seekha. || Power BI contains the same Power Query you learned in Excel.

Q: Power BI ne "Year" column ko jod (Sum) diya. Kya karein? || Power BI summed the "Year" column. What should you do?
- Year column delete karo || Delete the Year column
* Summarization → Don't summarize || Summarization → Don't summarize
- Line chart use karo || Use a line chart
> Year, ID jaise number columns ko jodna bematlab hai. || Summing number columns like Year or ID is meaningless.

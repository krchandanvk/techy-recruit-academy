---
title: Pivot tables: 1 minute mein summary report
type: text
minutes: 14
free: false
---
===hi===
## S – Story: Monday morning ka report
Har Monday Sameer ko region-wise, product-wise sales report bhejni hoti thi. 20 SUMIFS likhe the, aur jab naya product aata toh formula tootte. Phir usne Pivot Table banaya: rows mein Region, columns mein Product, values mein Amount. Naya data aaya, **Refresh** dabaya, report taiyaar.

**Is lesson ke baad aap Pivot Table se summary, percentage, month-wise grouping aur filter wali report bana paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Pivot table naam sunke hi dar lagta hai."},
  {"character": "guru", "mood": "explaining", "say": "Bas 4 dabbe hain: Rows, Columns, Values, Filters. Fields ko kheecho aur chhodo."},
  {"character": "chintu", "mood": "surprised", "say": "Koi formula nahi?"},
  {"character": "guru", "mood": "happy", "say": "Ek bhi nahi. Excel khud jodta hai."}
 ]
}
```

## A – Analogy: almirah mein kapde chhaantna
Dher se kapde nikaalke aap unhe "shirt / pant" (rows) aur "office / ghar" (columns) mein rakhte ho, phir har khaane mein ginti karte ho. Pivot Table wahi chhaantai data ke saath karta hai.

## M – Chunk 1: Pivot banana aur 4 dabbe
1. Sales Table ke andar click karo → **Insert → PivotTable** → New Worksheet.
2. Right side PivotTable Fields mein:

```mindmap
{
 "center": "PivotTable Fields",
 "branches": [
  {"label": "Rows", "children": ["Jinke hisaab se todna", "Jaise: Region"]},
  {"label": "Columns", "children": ["Upar ki category", "Jaise: Product"]},
  {"label": "Values", "children": ["Kya ginna/jodna", "Jaise: Sum of Amount"]},
  {"label": "Filters", "children": ["Poori report pe filter", "Jaise: Year"]}
 ]
}
```

Source Table hone ka faayda: naya data jodo, Pivot pe right-click → **Refresh**, sab update.

## M – Chunk 2: Values ko sahi dikhana
- **Sum vs Count:** Values pe click → Value Field Settings → Sum, Count, Average.
- **% of total:** Value Field Settings → Show Values As → % of Grand Total (ya % of Column Total). "Kaunsa region kitna hissa" turant dikhta hai.
- **Number format:** Value Field Settings → Number Format → comma aur 0 decimal. Report saaf dikhti hai.
- **Sort:** sabse badi value upar: row pe right-click → Sort → Largest to Smallest.

## M – Chunk 3: Dates ko month/quarter mein group karna
Date field ko Rows mein daalo. Excel aksar khud Months/Quarters/Years bana deta hai. Na bane toh date pe right-click → **Group** → Months aur Years chuno.

**Slicer:** PivotTable Analyze → Insert Slicer → Region. Button dabake filter, manager ke liye bahut aasaan.

```callout
{
 "kind": "tip",
 "title": "Blank ya galat totals?",
 "body": "Agar Amount column mein kuch values text hain (jaise '1,200' text ke roop mein), Pivot unhe Count karega, Sum nahi. Pehle data saaf karo: number column mein sirf number."
}
```

## H – Haath se karo
**Worked example.** Rows: Region. Columns: Category. Values: Sum of Revenue (% of Grand Total). Filters: Year. Slicer: Product. Nateeja: ek nazar mein dikhta hai ki South ka Electronics sabse bada hissa hai.

**Aapki baari.**
1. Apni Sales Table se Pivot banao: Rows = Region, Values = Sum of Amount, sorted badi se chhoti.
2. Date ko Rows mein daalke Months mein group karo.
3. Ek Slicer jodo aur ek copy mein Values ko % of Grand Total dikhao.

## J – Summary
- Pivot ke 4 dabbe: Rows, Columns, Values, Filters.
- Source Table ho toh naya data = sirf Refresh.
- Show Values As se % of total; Group se months/quarters.
- Number column mein text ho toh totals galat aate hain.
## O – Aage kya
Agla: **Mini project**, jismein aap ek asli sales data se summary report banaoge. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: the Monday morning report
Every Monday Sameer had to send a region-wise, product-wise sales report. He had 20 SUMIFS, and whenever a new product came in the formulas broke. Then he built a Pivot Table: Region in rows, Product in columns, Amount in values. New data comes in, he presses **Refresh**, the report is ready.

**After this lesson you'll be able to build Pivot Table reports with summaries, percentages, month-wise grouping and filters.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Just hearing 'pivot table' scares me."},
  {"character": "guru", "mood": "explaining", "say": "There are just 4 boxes: Rows, Columns, Values, Filters. Drag and drop fields."},
  {"character": "chintu", "mood": "surprised", "say": "No formulas?"},
  {"character": "guru", "mood": "happy", "say": "Not one. Excel adds it up for you."}
 ]
}
```

## A – Analogy: sorting clothes into a cupboard
You take a heap of clothes and sort them into "shirt / trousers" (rows) and "office / home" (columns), then count each shelf. A Pivot Table does that sorting with data.

## M – Chunk 1: Building a pivot and the 4 boxes
1. Click inside the Sales Table → **Insert → PivotTable** → New Worksheet.
2. In the PivotTable Fields pane on the right:

```mindmap
{
 "center": "PivotTable Fields",
 "branches": [
  {"label": "Rows", "children": ["What to break down by", "E.g. Region"]},
  {"label": "Columns", "children": ["Categories across the top", "E.g. Product"]},
  {"label": "Values", "children": ["What to count/add", "E.g. Sum of Amount"]},
  {"label": "Filters", "children": ["Filter for the whole report", "E.g. Year"]}
 ]
}
```

Benefit of a Table as the source: add new data, right-click the pivot → **Refresh**, and everything updates.

## M – Chunk 2: Showing values properly
- **Sum vs Count:** click the value → Value Field Settings → Sum, Count, Average.
- **% of total:** Value Field Settings → Show Values As → % of Grand Total (or % of Column Total). "Which region is what share" shows instantly.
- **Number format:** Value Field Settings → Number Format → comma and 0 decimals. The report looks clean.
- **Sort:** largest on top: right-click a row → Sort → Largest to Smallest.

## M – Chunk 3: Grouping dates by month/quarter
Put the Date field in Rows. Excel often creates Months/Quarters/Years for you. If not, right-click a date → **Group** → choose Months and Years.

**Slicer:** PivotTable Analyze → Insert Slicer → Region. Click buttons to filter, very easy for managers.

```callout
{
 "kind": "tip",
 "title": "Blank or wrong totals?",
 "body": "If some Amount values are text (like '1,200' stored as text), the pivot will Count them, not Sum them. Clean the data first: only numbers in a number column."
}
```

## H – Hands-on
**Worked example.** Rows: Region. Columns: Category. Values: Sum of Revenue (% of Grand Total). Filters: Year. Slicer: Product. Result: at a glance you see South's Electronics is the biggest share.

**Your turn.**
1. Build a pivot from your Sales Table: Rows = Region, Values = Sum of Amount, sorted largest first.
2. Put Date in Rows and group it by Months.
3. Add a Slicer, and in a copy show Values as % of Grand Total.

## J – Summary
- A pivot's 4 boxes: Rows, Columns, Values, Filters.
- With a Table as source, new data = just Refresh.
- Show Values As for % of total; Group for months/quarters.
- Text in a number column gives wrong totals.
## O – What's next
Next: **Mini project**, where you'll build a summary report from real sales data. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Pivot Table**

- Insert → PivotTable (source = Table)
- Rows · Columns · Values · Filters
- Naya data → Right-click → Refresh
- Show Values As → % of Grand Total
- Date → Group → Months/Years; Slicer se filter
- Number column mein text = galat total
===cheat-en===
**Pivot Table**

- Insert → PivotTable (source = Table)
- Rows · Columns · Values · Filters
- New data → right-click → Refresh
- Show Values As → % of Grand Total
- Date → Group → Months/Years; filter with a Slicer
- Text in a number column = wrong totals
===questions===
Q: Har region ki sale ka total chahiye. Region ko kis dabbe mein daalein? || You want total sales per region. Which box does Region go in?
* Rows || Rows
- Values || Values
- Filters || Filters
> Jinke hisaab se todna hai woh Rows mein, jo jodna hai woh Values mein. || What you break down by goes in Rows; what you add up goes in Values.

Q: Source data mein nayi rows jodi. Pivot ko update kaise karein? || You added new rows to the source data. How do you update the pivot?
- Naya pivot banao || Build a new pivot
* Pivot pe right-click → Refresh || Right-click the pivot → Refresh
- File band karke kholo || Close and reopen the file
> Table source hone pe Refresh se nayi rows apne aap aa jaati hain. || With a Table source, Refresh brings in new rows automatically.

Q: "Kaunsa region kul sale ka kitna hissa hai" dikhane ke liye kya karein? || How do you show "what share of total sales each region has"?
- Count use karo || Use Count
* Show Values As → % of Grand Total || Show Values As → % of Grand Total
- Date ko group karo || Group the dates
> % of Grand Total har value ko poore total ka hissa dikhata hai. || % of Grand Total shows each value as a share of the whole.

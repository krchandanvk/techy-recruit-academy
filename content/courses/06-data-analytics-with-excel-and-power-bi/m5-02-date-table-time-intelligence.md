---
title: Date table aur time intelligence: MTD, YTD, pichhla saal
type: text
minutes: 15
free: false
---
===hi===
## S – Story: "pichhle saal se kitna badhe?"
Review meeting mein CEO ka pehla sawaal hamesha yahi: "Pichhle saal isi mahine se hum kitna aage hain?" Rohan har baar do filters lagake calculator chalata tha. Phir usne Date table aur do DAX measures banaye: ab har chart mein "This Year vs Last Year" aur growth % apne aap dikhta hai.

**Is lesson ke baad aap DAX se Date table banaoge, use mark karoge, aur YTD, MTD, pichhle saal ki sale aur growth % ke measures likhoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Sales table mein date toh hai hi. Alag Date table kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Sales mein sirf woh din hain jab sale hui. Time functions ko har din chahiye, bina gap ke."},
  {"character": "priya", "mood": "surprised", "say": "Aur phir pichhla saal ek formula se?"},
  {"character": "guru", "mood": "happy", "say": "Haan, SAMEPERIODLASTYEAR. Ek line."}
 ]
}
```

## A – Analogy: calendar deewar pe
Deewar ka calendar har din dikhata hai, chahe us din kuch hua ho ya nahi. Isi se aap "pichhle saal aaj ke din" dhoondh paate ho. Date table aapki report ka calendar hai.

## M – Chunk 1: Date table banana
Modeling → **New table**:
```
Date =
ADDCOLUMNS(
    CALENDAR(DATE(2024,1,1), DATE(2026,12,31)),
    "Year", YEAR([Date]),
    "Month No", MONTH([Date]),
    "Month", FORMAT([Date], "MMM"),
    "Quarter", "Q" & QUARTER([Date])
)
```
Phir:
1. Table select karo → Table tools → **Mark as date table** → Date column chuno.
2. Model view: Date[Date] 1→* Sales[Date].
3. Month column ko Month No se sort karo (Column tools → **Sort by column**), warna Apr, Aug, Dec... alphabetical aayenge.
4. Charts mein date hamesha **Date table se** lo.

```callout
{
 "kind": "tip",
 "title": "Range poori rakho",
 "body": "CALENDAR ki start aur end date aapke data ke pehle aur aakhri saal ko poora cover kare (1 Jan se 31 Dec). Beech mein koi din chhoota toh time functions galat jawab denge."
}
```

## M – Chunk 2: Time intelligence measures
```
Revenue YTD = TOTALYTD([Total Revenue], 'Date'[Date])
Revenue MTD = TOTALMTD([Total Revenue], 'Date'[Date])
Revenue LY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
Growth % = DIVIDE([Total Revenue] - [Revenue LY], [Revenue LY])
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "d", "label": "Date table (har din)", "kind": "start"},
  {"id": "r", "label": "Relationship: Date → Sales"},
  {"id": "m", "label": "TOTALYTD / SAMEPERIODLASTYEAR"},
  {"id": "g", "label": "Growth % = DIVIDE(abhi − LY, LY)", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "r"},
  {"from": "r", "to": "m"},
  {"from": "m", "to": "g"}
 ]
}
```

## M – Chunk 3: India ka financial year
India mein FY 1 April se 31 March. YTD ko FY ke hisaab se:
`Revenue FYTD = TOTALYTD([Total Revenue], 'Date'[Date], "03-31")`
Teesra argument = saal kis din khatam hota hai. Date table mein FY column bhi jodo:
`"FY", IF(MONTH([Date]) >= 4, "FY" & YEAR([Date]) & "-" & RIGHT(YEAR([Date]) + 1, 2), "FY" & YEAR([Date]) - 1 & "-" & RIGHT(YEAR([Date]), 2))` → "FY2026-27".

## H – Haath se karo
**Worked example.** Line chart: X = Date[Month], Y = [Total Revenue] aur [Revenue LY]. Do lines, ek nazar mein dikhta hai ki is saal kaunse mahine aage hain. Card: [Growth %] = 12.4%. Slicer: Date[Year].

**Aapki baari.**
1. Apne data ke hisaab se Date table banao, mark karo, relationship jodo, Month sort karo.
2. YTD, LY aur Growth % measures banao; ek FYTD bhi.
3. Ek line chart (This Year vs Last Year) aur ek Growth % card banao.

## J – Summary
- Alag Date table: har din, mark as date table, Date → Sales rishta.
- Month ko Month No se sort karo.
- TOTALYTD, TOTALMTD, SAMEPERIODLASTYEAR; growth = DIVIDE(abhi − LY, LY).
- India FY: TOTALYTD ka teesra argument "03-31".
## O – Aage kya
Agla module: **Dashboard storytelling**: sahi visual chunna aur report se kahani kehna. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: "how much did we grow over last year?"
In every review meeting the CEO's first question was: "How far ahead are we compared with this month last year?" Rohan used to set two filters and use a calculator each time. Then he built a Date table and two DAX measures: now every chart shows "This Year vs Last Year" and growth % automatically.

**After this lesson you'll create a Date table with DAX, mark it, and write measures for YTD, MTD, last year's sales and growth %.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "The Sales table already has dates. Why a separate Date table?"},
  {"character": "guru", "mood": "explaining", "say": "Sales only has days when something sold. Time functions need every day, with no gaps."},
  {"character": "priya", "mood": "surprised", "say": "And then last year with one formula?"},
  {"character": "guru", "mood": "happy", "say": "Yes, SAMEPERIODLASTYEAR. One line."}
 ]
}
```

## A – Analogy: the wall calendar
A wall calendar shows every day, whether anything happened or not. That's how you find "this day last year". A Date table is your report's calendar.

## M – Chunk 1: Building a Date table
Modeling → **New table**:
```
Date =
ADDCOLUMNS(
    CALENDAR(DATE(2024,1,1), DATE(2026,12,31)),
    "Year", YEAR([Date]),
    "Month No", MONTH([Date]),
    "Month", FORMAT([Date], "MMM"),
    "Quarter", "Q" & QUARTER([Date])
)
```
Then:
1. Select the table → Table tools → **Mark as date table** → choose the Date column.
2. Model view: Date[Date] 1→* Sales[Date].
3. Sort the Month column by Month No (Column tools → **Sort by column**), or you'll get Apr, Aug, Dec... alphabetically.
4. In charts, always take dates **from the Date table**.

```callout
{
 "kind": "tip",
 "title": "Cover the full range",
 "body": "CALENDAR's start and end should fully cover the first and last year of your data (1 Jan to 31 Dec). If any day is missing, time functions give wrong answers."
}
```

## M – Chunk 2: Time intelligence measures
```
Revenue YTD = TOTALYTD([Total Revenue], 'Date'[Date])
Revenue MTD = TOTALMTD([Total Revenue], 'Date'[Date])
Revenue LY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
Growth % = DIVIDE([Total Revenue] - [Revenue LY], [Revenue LY])
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "d", "label": "Date table (every day)", "kind": "start"},
  {"id": "r", "label": "Relationship: Date → Sales"},
  {"id": "m", "label": "TOTALYTD / SAMEPERIODLASTYEAR"},
  {"id": "g", "label": "Growth % = DIVIDE(now − LY, LY)", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "r"},
  {"from": "r", "to": "m"},
  {"from": "m", "to": "g"}
 ]
}
```

## M – Chunk 3: India's financial year
India's FY runs 1 April to 31 March. YTD by financial year:
`Revenue FYTD = TOTALYTD([Total Revenue], 'Date'[Date], "03-31")`
The third argument = the day the year ends. Add an FY column to the Date table too:
`"FY", IF(MONTH([Date]) >= 4, "FY" & YEAR([Date]) & "-" & RIGHT(YEAR([Date]) + 1, 2), "FY" & YEAR([Date]) - 1 & "-" & RIGHT(YEAR([Date]), 2))` → "FY2026-27".

## H – Hands-on
**Worked example.** Line chart: X = Date[Month], Y = [Total Revenue] and [Revenue LY]. Two lines show at a glance which months are ahead this year. Card: [Growth %] = 12.4%. Slicer: Date[Year].

**Your turn.**
1. Build a Date table for your data, mark it, add the relationship and sort Month.
2. Create YTD, LY and Growth % measures, plus an FYTD.
3. Build a line chart (This Year vs Last Year) and a Growth % card.

## J – Summary
- A separate Date table: every day, marked as a date table, related Date → Sales.
- Sort Month by Month No.
- TOTALYTD, TOTALMTD, SAMEPERIODLASTYEAR; growth = DIVIDE(now − LY, LY).
- India FY: TOTALYTD's third argument "03-31".
## O – What's next
Next module: **Dashboard storytelling**: choosing the right visual and telling a story with a report. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Date table + time intelligence**

- `CALENDAR(start, end)` + Year, Month No, Month, Quarter
- Mark as date table · Date[Date] 1→* Sales[Date] · Month sort by Month No
- `TOTALYTD([m], 'Date'[Date])` · `TOTALMTD(...)`
- `CALCULATE([m], SAMEPERIODLASTYEAR('Date'[Date]))`
- Growth % = `DIVIDE([m] - [LY], [LY])`
- India FY: `TOTALYTD([m], 'Date'[Date], "03-31")`
===cheat-en===
**Date table + time intelligence**

- `CALENDAR(start, end)` + Year, Month No, Month, Quarter
- Mark as date table · Date[Date] 1→* Sales[Date] · sort Month by Month No
- `TOTALYTD([m], 'Date'[Date])` · `TOTALMTD(...)`
- `CALCULATE([m], SAMEPERIODLASTYEAR('Date'[Date]))`
- Growth % = `DIVIDE([m] - [LY], [LY])`
- India FY: `TOTALYTD([m], 'Date'[Date], "03-31")`
===questions===
Q: Alag Date table kyun chahiye? || Why do you need a separate Date table?
- Sales table chhoti ho jaati hai || The Sales table gets smaller
* Time functions ko har din chahiye, bina gap ke || Time functions need every day, with no gaps
- Charts colorful bante hain || Charts become colourful
> Sales mein sirf sale wale din hote hain; Date table poora calendar deta hai. || Sales only has days with sales; a Date table gives the full calendar.

Q: Chart mein mahine Apr, Aug, Dec... is order mein aa rahe hain. Kya karein? || Months show as Apr, Aug, Dec... on a chart. What do you do?
* Month column ko Month No se Sort by column karo || Sort the Month column by Month No
- Date table delete karo || Delete the Date table
- Bar chart use karo || Use a bar chart
> Text mahine alphabetical sort hote hain; Month No se sahi order. || Text months sort alphabetically; Month No gives the right order.

Q: India ke FY (April-March) ka YTD kaise? || How do you get YTD for India's FY (April-March)?
- TOTALMTD || TOTALMTD
* TOTALYTD([m], 'Date'[Date], "03-31") || TOTALYTD([m], 'Date'[Date], "03-31")
- SAMEPERIODLASTYEAR || SAMEPERIODLASTYEAR
> Teesra argument batata hai ki saal 31 March ko khatam hota hai. || The third argument says the year ends on 31 March.

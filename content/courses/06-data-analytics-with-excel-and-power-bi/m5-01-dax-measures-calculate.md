---
title: DAX: measures, CALCULATE aur DIVIDE
type: text
minutes: 16
free: false
---
===hi===
## S – Story: "profit margin %" ka sawaal
Manager ne poocha: "Har region ka profit margin % dikhao." Kavya ne ek calculated column banaya `Profit / Revenue` aur chart mein Sum kar diya: margin 240% aa gaya! Galti thi: percentages ko jodna. Phir usne ek **measure** likha `DIVIDE(SUM(Profit), SUM(Revenue))`, aur har region pe sahi margin aaya.

**Is lesson ke baad aap measure aur calculated column ka farak samjhoge, aur SUM, DIVIDE, COUNTROWS, CALCULATE se zaroori measures likh paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "DAX matlab Excel formula jaisa hi na?"},
  {"character": "guru", "mood": "explaining", "say": "Dikhta waisa hai, par measure har filter ke hisaab se khud dobara calculate hota hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab South chuno toh South ka, March chuno toh March ka?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Ise filter context kehte hain. Yahi DAX ki chaabi hai."}
 ]
}
```

## A – Analogy: calculator vs har row pe likha jawab
Calculated column jaise har bill pe pehle se likha total: ek baar likha, fix. Measure jaise calculator jo aap jo bills chuno unka total abhi nikaale. Filter badla, jawab badla.

## M – Chunk 1: Measure vs calculated column
| | Calculated column | Measure |
|---|---|---|
| Kab chalta hai | Data load/refresh pe, har row ke liye | Visual banne pe, filter ke hisaab se |
| Kahan dikhta hai | Table mein naya column | Sirf visuals mein |
| Use | Row-level label (jaise "High/Low") | Totals, ratios, KPIs |

**Niyam:** jo number chart mein jodna/ratio banana hai, uske liye **measure**. Naya measure: Home → **New measure**.

## M – Chunk 2: Pehle 5 measures
```
Total Revenue = SUM(Sales[Amount])
Total Orders = COUNTROWS(Sales)
Avg Order Value = DIVIDE([Total Revenue], [Total Orders])
Total Profit = SUM(Sales[Profit])
Profit Margin % = DIVIDE([Total Profit], [Total Revenue])
```
- **DIVIDE** zero se bhaag hone pe error nahi deta (blank lautaata hai). `/` ki jagah hamesha DIVIDE.
- Measure ke andar doosra measure use karo (`[Total Revenue]`), formula chhote aur saaf rehte hain.
- Margin measure ka format: Measure tools → **Percentage**.

## M – Chunk 3: CALCULATE: filter badalna
`CALCULATE(measure, filter)` = "yeh measure, par is shart ke saath".
```
South Revenue = CALCULATE([Total Revenue], Region[Region] = "South")
Electronics Revenue = CALCULATE([Total Revenue], Products[Category] = "Electronics")
% of All Regions = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Region)))
```
- `ALL(Region)` region ka filter hata deta hai, isliye neeche wala poora total deta hai, aur ratio = "is region ka hissa".

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "v", "label": "Visual ka filter (jaise South)", "kind": "start"},
  {"id": "c", "label": "CALCULATE filter jodta/hataata hai"},
  {"id": "m", "label": "Measure naye filter pe chalta hai"},
  {"id": "r", "label": "Jawab", "kind": "end"}
 ],
 "edges": [
  {"from": "v", "to": "c"},
  {"from": "c", "to": "m"},
  {"from": "m", "to": "r"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Percentages ko Sum mat karo",
 "body": "Har row ka % ka calculated column banake Sum karna galat jawab deta hai. Ratio hamesha measure mein: DIVIDE(total ka total, total ka total)."
}
```

## H – Haath se karo
**Worked example.** Ek table visual: Region + [Total Revenue] + [Profit Margin %] + [% of All Regions]. South: Revenue ₹42 lakh, margin 18%, share 31%. Slicer mein "2026" chuna: teeno measures sirf 2026 pe dobara calculate hue.

**Aapki baari.**
1. Upar ke 5 measures banao aur format set karo (currency, %).
2. CALCULATE se ek category ka revenue aur "% of all regions" measure banao.
3. Ek table visual mein sab daalo aur slicer badal ke dekho jawab kaise badalta hai.

## J – Summary
- Totals aur ratios ke liye measure; row label ke liye calculated column.
- SUM, COUNTROWS, DIVIDE (/ ki jagah).
- CALCULATE filter jodta/badalta hai; ALL filter hataata hai.
- Percentages ko kabhi Sum nahi.
## O – Aage kya
Agla: **Time intelligence**: Date table, month-to-date, pichhle saal se tulna. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: the "profit margin %" question
The manager asked: "Show each region's profit margin %." Kavya made a calculated column `Profit / Revenue` and summed it in a chart: the margin came out as 240%! The mistake was adding up percentages. Then she wrote a **measure**, `DIVIDE(SUM(Profit), SUM(Revenue))`, and every region showed the right margin.

**After this lesson you'll understand the difference between a measure and a calculated column, and write key measures with SUM, DIVIDE, COUNTROWS and CALCULATE.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "DAX is just like an Excel formula, right?"},
  {"character": "guru", "mood": "explaining", "say": "It looks like one, but a measure recalculates itself for every filter."},
  {"character": "chintu", "mood": "surprised", "say": "So pick South and it's South's, pick March and it's March's?"},
  {"character": "guru", "mood": "happy", "say": "Yes. That's called filter context. It's the key to DAX."}
 ]
}
```

## A – Analogy: a calculator vs an answer written on each row
A calculated column is like a total pre-written on every bill: written once, fixed. A measure is like a calculator that totals whichever bills you pick, right now. Change the filter, the answer changes.

## M – Chunk 1: Measure vs calculated column
| | Calculated column | Measure |
|---|---|---|
| When it runs | On load/refresh, for every row | When a visual renders, per filter |
| Where it shows | A new column in the table | Only in visuals |
| Use | Row-level labels (like "High/Low") | Totals, ratios, KPIs |

**Rule:** for any number you'll total or turn into a ratio in a chart, use a **measure**. New measure: Home → **New measure**.

## M – Chunk 2: Your first 5 measures
```
Total Revenue = SUM(Sales[Amount])
Total Orders = COUNTROWS(Sales)
Avg Order Value = DIVIDE([Total Revenue], [Total Orders])
Total Profit = SUM(Sales[Profit])
Profit Margin % = DIVIDE([Total Profit], [Total Revenue])
```
- **DIVIDE** doesn't error on division by zero (it returns blank). Always use DIVIDE instead of `/`.
- Use one measure inside another (`[Total Revenue]`) to keep formulas short and clear.
- Format the margin measure: Measure tools → **Percentage**.

## M – Chunk 3: CALCULATE: changing the filter
`CALCULATE(measure, filter)` = "this measure, but with this condition".
```
South Revenue = CALCULATE([Total Revenue], Region[Region] = "South")
Electronics Revenue = CALCULATE([Total Revenue], Products[Category] = "Electronics")
% of All Regions = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Region)))
```
- `ALL(Region)` removes the region filter, so the bottom part gives the full total, and the ratio = "this region's share".

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "v", "label": "The visual's filter (e.g. South)", "kind": "start"},
  {"id": "c", "label": "CALCULATE adds/removes filters"},
  {"id": "m", "label": "Measure runs on the new filter"},
  {"id": "r", "label": "Answer", "kind": "end"}
 ],
 "edges": [
  {"from": "v", "to": "c"},
  {"from": "c", "to": "m"},
  {"from": "m", "to": "r"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Don't sum percentages",
 "body": "Making a per-row % calculated column and summing it gives a wrong answer. Ratios always go in a measure: DIVIDE(total of totals, total of totals)."
}
```

## H – Hands-on
**Worked example.** A table visual: Region + [Total Revenue] + [Profit Margin %] + [% of All Regions]. South: revenue ₹42 lakh, margin 18%, share 31%. Picking "2026" in a slicer recalculated all three measures for 2026 only.

**Your turn.**
1. Create the 5 measures above and set their formats (currency, %).
2. Use CALCULATE to create one category's revenue and a "% of all regions" measure.
3. Put them all in a table visual and change the slicer to see how the answers change.

## J – Summary
- Measures for totals and ratios; calculated columns for row labels.
- SUM, COUNTROWS, DIVIDE (instead of /).
- CALCULATE adds/changes filters; ALL removes them.
- Never sum percentages.
## O – What's next
Next: **Time intelligence**: a Date table, month-to-date and comparing with last year. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**DAX basics**

- Measure = filter ke hisaab se; Column = har row pe fix
- `Total Revenue = SUM(Sales[Amount])`
- `COUNTROWS(Sales)` · `DIVIDE(a, b)` (/ nahi)
- `CALCULATE([m], Region[Region] = "South")`
- `ALL(Region)` = region filter hatao → share %
- % ko kabhi Sum nahi
===cheat-en===
**DAX basics**

- Measure = per filter; Column = fixed per row
- `Total Revenue = SUM(Sales[Amount])`
- `COUNTROWS(Sales)` · `DIVIDE(a, b)` (not /)
- `CALCULATE([m], Region[Region] = "South")`
- `ALL(Region)` = remove region filter → share %
- Never sum a %
===questions===
Q: Har region ka profit margin % dikhana hai. Sahi tareeka? || You need each region's profit margin %. The right way?
- Har row ka % column banake Sum karo || Make a per-row % column and sum it
* Measure: DIVIDE([Total Profit], [Total Revenue]) || A measure: DIVIDE([Total Profit], [Total Revenue])
- Average of Amount || Average of Amount
> Ratio measure mein banta hai taaki har filter pe sahi calculate ho. || Ratios belong in a measure so they compute correctly for every filter.

Q: DAX mein / ki jagah DIVIDE kyun? || Why use DIVIDE instead of / in DAX?
* Zero se bhaag pe error ki jagah blank deta hai || It returns blank instead of an error on division by zero
- Tez chalta hai || It runs faster
- Sirf yahi percentage deta hai || Only it gives percentages
> DIVIDE divide-by-zero ko safe tareeke se sambhalta hai. || DIVIDE handles division by zero safely.

Q: CALCULATE([Total Revenue], ALL(Region)) kya deta hai? || What does CALCULATE([Total Revenue], ALL(Region)) return?
- Sirf South ka revenue || Only South's revenue
* Region filter hata ke poora revenue || Total revenue with the region filter removed
- Error || An error
> ALL filter hataata hai, isliye share % ke neeche wala hissa banta hai. || ALL removes the filter, giving the denominator for a share %.

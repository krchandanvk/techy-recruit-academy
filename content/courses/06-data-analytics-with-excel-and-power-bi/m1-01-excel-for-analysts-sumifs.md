---
title: Analyst ki tarah Excel: Tables, SUMIFS aur COUNTIFS
type: text
minutes: 14
free: true
---
===hi===
## S – Story: boss ka sawaal, 2 minute mein jawab
Meera ek distributor company mein MIS executive hai. Manager ne poocha: "South region mein March mein Laptop ki kitni sale hui?" Pehle Meera filter lagati, copy karti, calculator chalati: 15 minute. Ab woh ek SUMIFS likhti hai aur 30 second mein jawab deti hai. Aur jab naya data aata hai, jawab apne aap update.

**Is lesson ke baad aap data ko Excel Table banake SUMIFS aur COUNTIFS se kisi bhi sawaal ka jawab nikaal paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Main toh filter lagake neeche total dekh leta hoon. Formula kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Filter ek baar ka jawab hai. Formula har mahine apne aap naya jawab deta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab report ek baar banao, baar baar use karo?"},
  {"character": "guru", "mood": "happy", "say": "Haan! Analyst ka asli kaam yahi hai."}
 ]
}
```

## A – Analogy: kirane ki dukaan ka register
Dukaandaar se poocho "is mahine kitne Parle-G bike?" Achha dukaandaar register mein item aur date dekh ke ginti karta hai. SUMIFS wahi register padhne wala dukaandaar hai: "is item, is region, is mahine ka total do."

## M – Chunk 1: Pehle data ko Table banao
Data select karke **Ctrl + T** dabao (Insert → Table). Isse:
- Naya data neeche jodo toh Table apne aap badh jaata hai, formulas bhi.
- Har column ka naam formula mein use hota hai: `Sales[Amount]`, jo `D2:D500` se kahin zyada saaf hai.
- Upar filter buttons aur alternate rows ka color mil jaata hai.

Table ko naam do (Table Design → Table Name), jaise **Sales**.

```callout
{
 "kind": "tip",
 "title": "Ek row = ek record",
 "body": "Analysis ke liye data aisa ho: upar ek header row, har row mein ek sale/entry, beech mein khaali rows ya merged cells nahi. Yahi 'tidy data' hai."
}
```

## M – Chunk 2: SUMIFS aur COUNTIFS
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "s", "label": "Kya jodna hai? (sum range)", "kind": "start"},
  {"id": "c1", "label": "Shart 1: range + value"},
  {"id": "c2", "label": "Shart 2: range + value"},
  {"id": "r", "label": "Jawab", "kind": "end"}
 ],
 "edges": [
  {"from": "s", "to": "c1"},
  {"from": "c1", "to": "c2"},
  {"from": "c2", "to": "r"}
 ]
}
```

`=SUMIFS(Sales[Amount], Sales[Region], "South", Sales[Product], "Laptop")`
- Pehla argument: kya jodna hai.
- Phir jodi mein: kis column pe shart, aur kya value.

`=COUNTIFS(Sales[Region], "South", Sales[Amount], ">50000")` → South mein ₹50,000 se badi kitni sales.

**Dates ke saath:** March 2026 ki sale:
`=SUMIFS(Sales[Amount], Sales[Date], ">="&DATE(2026,3,1), Sales[Date], "<"&DATE(2026,4,1))`

## M – Chunk 3: Shart ko cell se lo
Value ko formula mein likhne ki jagah ek cell mein rakho (jaise G2 mein "South"). Phir:
`=SUMIFS(Sales[Amount], Sales[Region], G2)`
Ab G2 badlo, jawab badlega. Isi se chhota "report" ban jaata hai jahan manager khud region chun sake (Data Validation se dropdown).

| Formula | Kaam |
|---|---|
| SUMIFS | Sharton ke saath total |
| COUNTIFS | Sharton ke saath ginti |
| AVERAGEIFS | Sharton ke saath average |
| MAXIFS / MINIFS | Sharton ke saath sabse bada / chhota |

## H – Haath se karo
**Worked example.** Sales Table mein columns: Date, Region, Product, Qty, Amount. North region ki Mobile sale: `=SUMIFS(Sales[Amount], Sales[Region], "North", Sales[Product], "Mobile")`. North ke kitne orders: `=COUNTIFS(Sales[Region], "North")`. Average order: `=AVERAGEIFS(Sales[Amount], Sales[Region], "North")`.

**Aapki baari.**
1. Ek sample sales data banao ya download karo (kam se kam 50 rows, upar jaise columns). Ctrl + T se Table banao, naam **Sales** do.
2. Har region ka total, ginti aur average nikaalo, region names ek column mein rakh ke.
3. G2 mein region ka dropdown banao aur ek SUMIFS jo usi se chale.

## J – Summary
- Analysis se pehle data ko Table banao (Ctrl + T) aur naam do.
- SUMIFS: pehle kya jodna, phir shart ki jodiyaan.
- Dates ke liye ">=" aur "<" wali do sharte.
- Shart ko cell se lo taaki report dobara use ho.
## O – Aage kya
Agla: **XLOOKUP**, do tables ko jodna (jaise product code se product ka naam aur price laana). Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: the boss's question, answered in 2 minutes
Meera is an MIS executive at a distribution company. Her manager asked: "How much Laptop did we sell in the South in March?" She used to filter, copy and use a calculator: 15 minutes. Now she writes one SUMIFS and answers in 30 seconds. And when new data comes in, the answer updates itself.

**After this lesson you'll be able to turn data into an Excel Table and answer any question with SUMIFS and COUNTIFS.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I just filter and look at the total at the bottom. Why a formula?"},
  {"character": "guru", "mood": "explaining", "say": "A filter is a one-time answer. A formula gives a fresh answer every month on its own."},
  {"character": "chintu", "mood": "surprised", "say": "So build the report once and reuse it?"},
  {"character": "guru", "mood": "happy", "say": "Yes! That's the real job of an analyst."}
 ]
}
```

## A – Analogy: the grocery shop register
Ask a shopkeeper "how many Parle-G did you sell this month?" A good one checks the register by item and date and counts. SUMIFS is that shopkeeper reading the register: "give me the total for this item, this region, this month."

## M – Chunk 1: First, make the data a Table
Select the data and press **Ctrl + T** (Insert → Table). Then:
- Add new data below and the Table grows automatically, along with the formulas.
- Column names are used in formulas: `Sales[Amount]`, much clearer than `D2:D500`.
- You get filter buttons and banded rows.

Name the Table (Table Design → Table Name), e.g. **Sales**.

```callout
{
 "kind": "tip",
 "title": "One row = one record",
 "body": "For analysis, data should have one header row at the top, one sale/entry per row, and no blank rows or merged cells in between. That's 'tidy data'."
}
```

## M – Chunk 2: SUMIFS and COUNTIFS
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "s", "label": "What to add up? (sum range)", "kind": "start"},
  {"id": "c1", "label": "Condition 1: range + value"},
  {"id": "c2", "label": "Condition 2: range + value"},
  {"id": "r", "label": "Answer", "kind": "end"}
 ],
 "edges": [
  {"from": "s", "to": "c1"},
  {"from": "c1", "to": "c2"},
  {"from": "c2", "to": "r"}
 ]
}
```

`=SUMIFS(Sales[Amount], Sales[Region], "South", Sales[Product], "Laptop")`
- First argument: what to add up.
- Then in pairs: which column the condition is on, and the value.

`=COUNTIFS(Sales[Region], "South", Sales[Amount], ">50000")` → how many South sales were above ₹50,000.

**With dates:** sales in March 2026:
`=SUMIFS(Sales[Amount], Sales[Date], ">="&DATE(2026,3,1), Sales[Date], "<"&DATE(2026,4,1))`

## M – Chunk 3: Take the condition from a cell
Instead of typing the value into the formula, put it in a cell (e.g. "South" in G2). Then:
`=SUMIFS(Sales[Amount], Sales[Region], G2)`
Change G2 and the answer changes. That's how a small "report" is built where the manager picks the region (a dropdown via Data Validation).

| Formula | Job |
|---|---|
| SUMIFS | Total with conditions |
| COUNTIFS | Count with conditions |
| AVERAGEIFS | Average with conditions |
| MAXIFS / MINIFS | Largest / smallest with conditions |

## H – Hands-on
**Worked example.** A Sales Table with columns Date, Region, Product, Qty, Amount. North region Mobile sales: `=SUMIFS(Sales[Amount], Sales[Region], "North", Sales[Product], "Mobile")`. North order count: `=COUNTIFS(Sales[Region], "North")`. Average order: `=AVERAGEIFS(Sales[Amount], Sales[Region], "North")`.

**Your turn.**
1. Create or download sample sales data (at least 50 rows, columns as above). Make it a Table with Ctrl + T and name it **Sales**.
2. Calculate each region's total, count and average, with region names in one column.
3. Add a region dropdown in G2 and a SUMIFS that uses it.

## J – Summary
- Turn data into a named Table (Ctrl + T) before analysing.
- SUMIFS: first what to add up, then condition pairs.
- For dates, use two conditions with ">=" and "<".
- Take conditions from cells so the report is reusable.
## O – What's next
Next: **XLOOKUP**, joining two tables (like bringing the product name and price from a product code). Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Table + SUMIFS**

- Ctrl + T → Table, naam do (Sales)
- `=SUMIFS(Sales[Amount], Sales[Region], "South")`
- `=COUNTIFS(...)`, `AVERAGEIFS`, `MAXIFS`, `MINIFS`
- Date range: `">="&DATE(2026,3,1)` aur `"<"&DATE(2026,4,1)`
- Shart cell se lo (G2) + dropdown = reusable report
===cheat-en===
**Table + SUMIFS**

- Ctrl + T → Table, give it a name (Sales)
- `=SUMIFS(Sales[Amount], Sales[Region], "South")`
- `=COUNTIFS(...)`, `AVERAGEIFS`, `MAXIFS`, `MINIFS`
- Date range: `">="&DATE(2026,3,1)` and `"<"&DATE(2026,4,1)`
- Condition from a cell (G2) + dropdown = reusable report
===questions===
Q: SUMIFS mein pehla argument kya hota hai? || What is the first argument of SUMIFS?
* Woh column jiska total chahiye || The column you want to total
- Pehli shart ki value || The first condition's value
- Region ka naam || The region name
> SUMIFS mein pehle sum range, phir shart ki jodiyaan aati hain. || SUMIFS takes the sum range first, then condition pairs.

Q: Data ko Excel Table (Ctrl + T) banane ka sabse bada faayda? || The biggest benefit of making data an Excel Table (Ctrl + T)?
- File chhoti ho jaati hai || The file gets smaller
* Naya data jodne pe Table aur formulas apne aap badh jaate hain || New data automatically extends the Table and formulas
- Charts apne aap bante hain || Charts are created automatically
> Table range ko dynamic banata hai aur column naam formula mein use hote hain. || A Table makes the range dynamic and lets formulas use column names.

Q: South region mein kitne orders ₹50,000 se upar the, yeh kaunsa formula batayega? || Which formula tells how many South orders were above ₹50,000?
- SUMIFS || SUMIFS
* COUNTIFS || COUNTIFS
- AVERAGEIFS || AVERAGEIFS
> Ginti chahiye toh COUNTIFS, total chahiye toh SUMIFS. || Use COUNTIFS for a count, SUMIFS for a total.

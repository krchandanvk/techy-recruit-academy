---
title: Power Query: cleaning ek baar record karo, har mahine chalao
type: text
minutes: 15
free: false
---
===hi===
## S – Story: har mahine wahi 40 minute
Vikas ko har mahine 3 branches ki alag Excel files milti thi. Har baar woh unhe copy-paste karke jodta, spaces hataata, dates theek karta: 40 minute. Phir usne Power Query mein yeh sab steps ek baar kiye. Agle mahine nayi files folder mein daali, **Refresh** dabaya: 10 second.

**Is lesson ke baad aap Power Query se data import, clean, aur kai files ko jodna (append) aur do tables ko milana (merge) seekh jaoge, aur sab ek Refresh se dobara chalega.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cleaning toh seekh li. Par har mahine wahi kaam dobara?"},
  {"character": "guru", "mood": "explaining", "say": "Power Query har step record karta hai, jaise video. Agli baar bas play dabao."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab koi formula nahi, aur original file bhi safe?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Aur yahi Power Query Power BI mein bhi hai."}
 ]
}
```

## A – Analogy: rasoi ki recipe
Ek baar recipe likh lo (steps), phir har baar wahi khana ban jaata hai, chahe sabzi nayi ho. Power Query ke "Applied Steps" aapki recipe hain aur naya data nayi sabzi.

## M – Chunk 1: Power Query kahan aur kaise
- Excel: **Data → Get Data** (From File → Excel Workbook / CSV / Folder). Phir **Transform Data** dabao, Power Query Editor khulta hai.
- Har kaam (column hatana, type badalna, filter) right side **Applied Steps** mein ek line ban jaata hai.
- Kaam khatam: **Close & Load** → data ek Table mein aata hai. Agli baar: Data → **Refresh All**.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "g", "label": "Get Data (file / folder)", "kind": "start"},
  {"id": "t", "label": "Transform: clean steps"},
  {"id": "s", "label": "Applied Steps (recipe)"},
  {"id": "l", "label": "Close & Load"},
  {"id": "r", "label": "Agle mahine: Refresh", "kind": "end"}
 ],
 "edges": [
  {"from": "g", "to": "t"},
  {"from": "t", "to": "s"},
  {"from": "s", "to": "l"},
  {"from": "l", "to": "r"}
 ]
}
```

## M – Chunk 2: Cleaning ke buttons
| Kaam | Power Query mein |
|---|---|
| Spaces hatao | Column select → Transform → Format → **Trim** |
| Case theek | Format → **Capitalize Each Word** |
| Data type | Column header ke icon se: Whole Number, Date, Text |
| Khaali/galat rows | Filter arrow → blanks hatao; Home → Remove Rows |
| Duplicates | Home → Remove Rows → **Remove Duplicates** |
| Column todna | Split Column → By Delimiter (jaise "-") |
| Header theek | Home → **Use First Row as Headers** |

**Data type sabse zaroori step hai.** Amount ko Decimal Number aur Date ko Date banao, warna aage sab galat.

## M – Chunk 3: Append aur Merge
- **Append (neeche jodna):** January, February, March ki files jinke columns same hain → ek lambi table. Shortcut: **Get Data → From Folder** chuno, saari files ek folder mein rakho, **Combine** dabao. Naya mahina = folder mein nayi file + Refresh.
- **Merge (side mein jodna):** Sales mein Code hai, Products mein Code + Name + Price. Home → **Merge Queries** → dono tables mein Code chuno → Left Outer → phir Name, Price expand karo. Yeh XLOOKUP jaisa hai par lakhon rows pe bhi tez.

```callout
{
 "kind": "tip",
 "title": "Steps ke naam rakho",
 "body": "Applied Steps mein step pe right-click → Rename: 'Trim city', 'Amount ko number'. Baad mein aap ya team samajh paoge ki kya hua."
}
```

## H – Haath se karo
**Worked example.** Folder "Sales" mein Jan.xlsx, Feb.xlsx, Mar.xlsx. Get Data → From Folder → Combine & Transform. City pe Trim + Capitalize, Amount → Decimal, Date → Date, blanks hatao. Products ke saath Merge, Category expand. Close & Load. April ki file daali → Refresh → 4 mahine ka data.

**Aapki baari.**
1. Apne sales data ko 3 files mein todo (mahine ke hisaab se), ek folder mein rakho.
2. From Folder se combine karo aur kam se kam 5 cleaning steps lagao, sabke naam rakho.
3. Products table ke saath Merge karo, phir ek chauthi file daal ke Refresh test karo.

## J – Summary
- Power Query steps record karta hai; naya data = Refresh.
- Data type sabse zaroori step.
- Append = files neeche jodna (From Folder best); Merge = tables side mein jodna.
- Steps ke naam rakho.
## O – Aage kya
Agla module: **Power BI**: Power BI Desktop, data load aur pehli report. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: the same 40 minutes every month
Every month Vikas got separate Excel files from 3 branches. Each time he copy-pasted them together, removed spaces and fixed dates: 40 minutes. Then he did all those steps once in Power Query. Next month he dropped the new files into the folder and pressed **Refresh**: 10 seconds.

**After this lesson you'll know how to import and clean data in Power Query, stack several files (append) and join two tables (merge), all re-runnable with one Refresh.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I've learned cleaning. But the same work again every month?"},
  {"character": "guru", "mood": "explaining", "say": "Power Query records every step, like a video. Next time just press play."},
  {"character": "chintu", "mood": "surprised", "say": "So no formulas, and the original file stays safe?"},
  {"character": "guru", "mood": "happy", "say": "Yes. And the same Power Query is inside Power BI too."}
 ]
}
```

## A – Analogy: a kitchen recipe
Write the recipe once (the steps), and the dish comes out the same every time, even with fresh vegetables. Power Query's "Applied Steps" are your recipe and new data is the fresh vegetables.

## M – Chunk 1: Where and how
- Excel: **Data → Get Data** (From File → Excel Workbook / CSV / Folder). Then press **Transform Data** and the Power Query Editor opens.
- Every action (remove a column, change a type, filter) becomes one line in **Applied Steps** on the right.
- When done: **Close & Load** → the data lands in a Table. Next time: Data → **Refresh All**.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "g", "label": "Get Data (file / folder)", "kind": "start"},
  {"id": "t", "label": "Transform: cleaning steps"},
  {"id": "s", "label": "Applied Steps (recipe)"},
  {"id": "l", "label": "Close & Load"},
  {"id": "r", "label": "Next month: Refresh", "kind": "end"}
 ],
 "edges": [
  {"from": "g", "to": "t"},
  {"from": "t", "to": "s"},
  {"from": "s", "to": "l"},
  {"from": "l", "to": "r"}
 ]
}
```

## M – Chunk 2: The cleaning buttons
| Task | In Power Query |
|---|---|
| Remove spaces | Select column → Transform → Format → **Trim** |
| Fix case | Format → **Capitalize Each Word** |
| Data type | Icon in the column header: Whole Number, Date, Text |
| Blank/bad rows | Filter arrow → remove blanks; Home → Remove Rows |
| Duplicates | Home → Remove Rows → **Remove Duplicates** |
| Split a column | Split Column → By Delimiter (e.g. "-") |
| Fix headers | Home → **Use First Row as Headers** |

**Data type is the most important step.** Make Amount a Decimal Number and Date a Date, or everything after goes wrong.

## M – Chunk 3: Append and Merge
- **Append (stack):** January, February and March files with the same columns → one long table. Shortcut: choose **Get Data → From Folder**, keep all files in one folder, press **Combine**. New month = new file in the folder + Refresh.
- **Merge (side by side):** Sales has Code; Products has Code + Name + Price. Home → **Merge Queries** → pick Code in both tables → Left Outer → then expand Name and Price. It's like XLOOKUP, but fast even on lakhs of rows.

```callout
{
 "kind": "tip",
 "title": "Name your steps",
 "body": "Right-click a step in Applied Steps → Rename: 'Trim city', 'Amount to number'. Later you or your team will understand what happened."
}
```

## H – Hands-on
**Worked example.** A "Sales" folder with Jan.xlsx, Feb.xlsx, Mar.xlsx. Get Data → From Folder → Combine & Transform. Trim + Capitalize on City, Amount → Decimal, Date → Date, remove blanks. Merge with Products, expand Category. Close & Load. Drop in the April file → Refresh → 4 months of data.

**Your turn.**
1. Split your sales data into 3 files (by month) and keep them in one folder.
2. Combine them with From Folder and apply at least 5 cleaning steps, all named.
3. Merge with the Products table, then add a fourth file and test Refresh.

## J – Summary
- Power Query records steps; new data = Refresh.
- Data type is the most important step.
- Append = stack files (From Folder is best); Merge = join tables side by side.
- Name your steps.
## O – What's next
Next module: **Power BI**: Power BI Desktop, loading data and your first report. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Power Query**

- Data → Get Data → Transform Data
- Applied Steps = recipe; naya data → Refresh All
- Trim, Capitalize, Data type (sabse zaroori), Remove Duplicates
- Append: same columns wali files neeche (From Folder → Combine)
- Merge: Code se tables jodna (Left Outer → expand)
- Steps ke naam rakho
===cheat-en===
**Power Query**

- Data → Get Data → Transform Data
- Applied Steps = recipe; new data → Refresh All
- Trim, Capitalize, Data type (most important), Remove Duplicates
- Append: stack files with the same columns (From Folder → Combine)
- Merge: join tables on Code (Left Outer → expand)
- Name your steps
===questions===
Q: Har mahine nayi file aati hai jiske columns same hain. Sabse aasaan tareeka? || A new file with the same columns arrives every month. The easiest approach?
* Get Data → From Folder se combine karo, phir har mahine Refresh || Combine with Get Data → From Folder, then Refresh each month
- Har mahine copy-paste || Copy-paste every month
- Har file ka alag Pivot || A separate pivot per file
> From Folder naye files ko Refresh pe apne aap jod leta hai. || From Folder picks up new files automatically on Refresh.

Q: Sales table mein product ka naam laana hai Products table se. Power Query mein kya karein? || You need product names in Sales from the Products table. What do you do in Power Query?
- Append || Append
* Merge Queries (Code pe) || Merge Queries (on Code)
- Remove Duplicates || Remove Duplicates
> Merge side mein columns jodta hai, Append neeche rows. || Merge adds columns side by side; Append stacks rows.

Q: Power Query mein sabse zaroori cleaning step kaunsa maana gaya? || Which cleaning step is treated as most important in Power Query?
- Column ka color || Column colour
* Sahi data type set karna || Setting the correct data type
- Steps delete karna || Deleting steps
> Galat type (text amount) se aage ke saare totals galat ho jaate hain. || A wrong type (text amounts) makes every later total wrong.

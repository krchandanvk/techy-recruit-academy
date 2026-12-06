---
title: Excel for operations: tracker, TAT aur daily MIS report
type: text
minutes: 13
free: false
---
===hi===
## S – Story: manager ka 6 baje wala sawaal
Har shaam 6 baje manager poochhta: "Aaj kitni files aayi, kitni done, kitni SLA breach?" Anjali roz 40 minute gin-gin ke jawab banati. Ek din usne Excel tracker mein COUNTIFS aur pivot laga diya. Ab report 2 minute mein. Teen mahine baad wahi Anjali team ki MIS owner ban gayi.

**Is lesson ke baad aap ek ops tracker banaoge, TAT aur SLA formula se nikaloge, aur pivot se daily MIS report banaoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Ops mein Excel itna zaroori hai?"},
  {"character": "guru", "mood": "explaining", "say": "Har team ka tracker aur MIS Excel mein. Jo formula jaanta hai, woh tez aur sahi."},
  {"character": "chintu", "mood": "surprised", "say": "Kaun se formula?"},
  {"character": "guru", "mood": "happy", "say": "Paanch se kaam chal jaata hai: XLOOKUP, COUNTIFS, NETWORKDAYS, IF aur pivot."}
 ]
}
```

## A – Analogy: dukaan ka register
Dukaandaar roz likhta hai: kya aaya, kya bika, kya baaki. Ops tracker wahi register hai, aur MIS shaam ka hisaab.

## M – Chunk 1: Tracker ke columns
| Column | Example |
|---|---|
| File ID | KYC-1023 |
| Received date | 02-12-2026 |
| Process | KYC / Loan / Claim |
| Maker | Anjali |
| Status | Pending / Approved / Hold / Rejected |
| Completed date | 04-12-2026 |
| TAT (working days) | Formula |
| SLA status | Met / Breach (formula) |
| Remarks | Missing PAN |

```callout
{
 "kind": "tip",
 "title": "Data validation lagao",
 "body": "Status aur Process column mein Data → Data Validation → List lagao. Isse spelling ki galtiyan nahi hoti aur COUNTIFS sahi ginta hai."
}
```

## M – Chunk 2: Zaroori formulas
- **TAT:** `=NETWORKDAYS(B2, F2) - 1` (received se completed tak working days; holiday list ho to teesra argument).
- **SLA status:** `=IF(G2<=2, "Met", "Breach")` (SLA 2 din maan ke).
- **Count:** `=COUNTIFS(E:E, "Pending", C:C, "KYC")` = pending KYC files.
- **Lookup:** `=XLOOKUP(A2, Master!A:A, Master!D:D, "Not found")` = File ID se branch / customer detail.
- **Highlight:** Conditional Formatting → "Breach" wali rows laal.

## M – Chunk 3: Daily MIS with pivot
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Tracker ko Table banao (Ctrl + T)", "kind": "start"},
  {"id": "b", "label": "Insert → PivotTable"},
  {"id": "c", "label": "Rows: Process, Columns: Status, Values: Count of File ID"},
  {"id": "d", "label": "Filter: aaj ki date"},
  {"id": "e", "label": "SLA breach count aur % add"},
  {"id": "f", "label": "Chart + 3 line summary manager ko", "kind": "end"}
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

```mindmap
{
 "center": "Accha MIS",
 "branches": [
  {"label": "Numbers", "children": ["Received, done, pending", "SLA met %"]},
  {"label": "Problems", "children": ["Top 3 hold reasons", "Purani pending files"]},
  {"label": "Safety", "children": ["Customer naam / ID mask", "Sirf official email"]}
 ]
}
```

## H – Haath se karo
**Worked example.** File received 01-12-2026 (Tuesday), completed 04-12-2026 (Friday). `=NETWORKDAYS("01-12-2026","04-12-2026")-1` = 3 din. SLA 2 din: Breach.

**Aapki baari.**
1. 15 rows ka practice tracker banao (dummy data, 3 processes).
2. TAT aur SLA status formula lagao, breach rows laal karo.
3. Pivot se process-wise status count banao aur 3 line ka summary likho.

## J – Summary
- Tracker: ID, dates, process, maker, status, TAT, SLA, remarks; data validation lagao.
- Formulas: NETWORKDAYS (TAT), IF (SLA), COUNTIFS, XLOOKUP, conditional formatting.
- MIS: Table → Pivot → filter → breach % → chart + summary.
- Customer data mask karo, sirf official channel.
## O – Aage kya
Agla lesson: **Capstone**: KYC + loan file processing case aur ops report.
===en===
## S – Story: the manager's 6 PM question
Every evening at 6 the manager asked: "How many files came in today, how many done, how many SLA breaches?" Anjali spent 40 minutes counting each day. One day she added COUNTIFS and a pivot to her Excel tracker. Now the report takes 2 minutes. Three months later Anjali became the team's MIS owner.

**After this lesson you'll build an ops tracker, compute TAT and SLA with formulas and make a daily MIS report with a pivot.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Does ops really need Excel?"},
  {"character": "guru", "mood": "explaining", "say": "Every team's tracker and MIS live in Excel. Know the formulas and you're fast and accurate."},
  {"character": "chintu", "mood": "surprised", "say": "Which formulas?"},
  {"character": "guru", "mood": "happy", "say": "Five go a long way: XLOOKUP, COUNTIFS, NETWORKDAYS, IF and pivots."}
 ]
}
```

## A – Analogy: a shop register
A shopkeeper writes daily: what came in, what sold, what's left. The ops tracker is that register, and the MIS is the evening tally.

## M – Chunk 1: Tracker columns
| Column | Example |
|---|---|
| File ID | KYC-1023 |
| Received date | 02-12-2026 |
| Process | KYC / Loan / Claim |
| Maker | Anjali |
| Status | Pending / Approved / Hold / Rejected |
| Completed date | 04-12-2026 |
| TAT (working days) | Formula |
| SLA status | Met / Breach (formula) |
| Remarks | Missing PAN |

```callout
{
 "kind": "tip",
 "title": "Use data validation",
 "body": "Apply Data → Data Validation → List to the Status and Process columns. It stops spelling mistakes so COUNTIFS counts correctly."
}
```

## M – Chunk 2: Key formulas
- **TAT:** `=NETWORKDAYS(B2, F2) - 1` (working days from received to completed; add a holiday list as the third argument).
- **SLA status:** `=IF(G2<=2, "Met", "Breach")` (assuming a 2-day SLA).
- **Count:** `=COUNTIFS(E:E, "Pending", C:C, "KYC")` = pending KYC files.
- **Lookup:** `=XLOOKUP(A2, Master!A:A, Master!D:D, "Not found")` = branch or customer detail from the File ID.
- **Highlight:** Conditional Formatting → turn "Breach" rows red.

## M – Chunk 3: Daily MIS with a pivot
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Make the tracker a Table (Ctrl + T)", "kind": "start"},
  {"id": "b", "label": "Insert → PivotTable"},
  {"id": "c", "label": "Rows: Process, Columns: Status, Values: Count of File ID"},
  {"id": "d", "label": "Filter: today's date"},
  {"id": "e", "label": "Add SLA breach count and %"},
  {"id": "f", "label": "Chart + 3-line summary to the manager", "kind": "end"}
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

```mindmap
{
 "center": "A good MIS",
 "branches": [
  {"label": "Numbers", "children": ["Received, done, pending", "SLA met %"]},
  {"label": "Problems", "children": ["Top 3 hold reasons", "Oldest pending files"]},
  {"label": "Safety", "children": ["Mask customer names / IDs", "Official email only"]}
 ]
}
```

## H – Hands-on
**Worked example.** File received 01-12-2026 (Tuesday), completed 04-12-2026 (Friday). `=NETWORKDAYS("01-12-2026","04-12-2026")-1` = 3 days. With a 2-day SLA: Breach.

**Your turn.**
1. Build a 15-row practice tracker (dummy data, 3 processes).
2. Add the TAT and SLA status formulas and turn breach rows red.
3. Make a process-wise status count with a pivot and write a 3-line summary.

## J – Summary
- Tracker: ID, dates, process, maker, status, TAT, SLA, remarks; use data validation.
- Formulas: NETWORKDAYS (TAT), IF (SLA), COUNTIFS, XLOOKUP, conditional formatting.
- MIS: Table → Pivot → filter → breach % → chart + summary.
- Mask customer data; official channels only.
## O – What's next
Next lesson: **Capstone**: a KYC + loan file processing case and an ops report.
===cheat-hi===
**Ops Excel**

- TAT: =NETWORKDAYS(start, end) - 1
- SLA: =IF(TAT<=2,"Met","Breach")
- =COUNTIFS(status,"Pending",process,"KYC")
- =XLOOKUP(id, master_id, master_col)
- Table → Pivot → MIS
===cheat-en===
**Ops Excel**

- TAT: =NETWORKDAYS(start, end) - 1
- SLA: =IF(TAT<=2,"Met","Breach")
- =COUNTIFS(status,"Pending",process,"KYC")
- =XLOOKUP(id, master_id, master_col)
- Table → Pivot → MIS
===questions===
Q: Working days mein TAT kis function se? || Which function gives TAT in working days?
- SUM || SUM
* NETWORKDAYS || NETWORKDAYS
- VLOOKUP || VLOOKUP
> NETWORKDAYS weekends chhod ke din ginta hai. || NETWORKDAYS counts days excluding weekends.

Q: Pending KYC files ginne ke liye? || To count pending KYC files?
* COUNTIFS || COUNTIFS
- CONCAT || CONCAT
- TODAY || TODAY
> COUNTIFS mein do conditions: status aur process. || COUNTIFS takes two conditions: status and process.

Q: Status column mein spelling galtiyan rokne ke liye? || To stop spelling mistakes in the Status column?
- Bold font || Bold font
- Column chhupao || Hide the column
* Data Validation list || A Data Validation list
> Dropdown list se sirf allowed values aati hain. || A dropdown list allows only set values.

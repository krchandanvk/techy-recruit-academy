---
title: Ganda data saaf karna: spaces, duplicates, dates
type: text
minutes: 15
free: false
---
===hi===
## S – Story: report mein "Delhi" teen baar
Anjali ki pivot report mein "Delhi", "delhi" aur "Delhi " teen alag rows mein aa rahe the, aur total galat. Kuch dates "03/04/2026" text thi, kuch asli dates. Ek ghanta saaf karne mein laga. Phir usne ek checklist bana li jo har naye data pe 10 minute mein chalti hai.

**Is lesson ke baad aap data ki 6 aam gandagiyan pehchaan aur saaf kar paoge: spaces, case, duplicates, text-numbers, dates aur khaali cells.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "Formula sahi hai, phir bhi total galat kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Analyst ka 60-70% time data saaf karne mein jaata hai. Galat data, galat jawab."},
  {"character": "priya", "mood": "thinking", "say": "Toh pehle saaf, phir formula?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Aaj checklist banate hain."}
 ]
}
```

## A – Analogy: sabzi dhona
Sabzi seedhe kadhai mein nahi daalte. Pehle dhote ho, kharab patte nikaalte ho, kaatte ho. Data cleaning sabzi dhone jaisa hai: dikhta chhota kaam hai, par iske bina khana kharab.

## M – Chunk 1: 6 aam gandagiyan
```mindmap
{
 "center": "Ganda data",
 "branches": [
  {"label": "Extra spaces", "children": ["'Delhi ' vs 'Delhi'", "TRIM"]},
  {"label": "Case", "children": ["delhi / DELHI", "PROPER, UPPER"]},
  {"label": "Duplicates", "children": ["Ek order do baar", "Remove Duplicates"]},
  {"label": "Text numbers", "children": ["'1,200' text", "VALUE, Text to Columns"]},
  {"label": "Dates", "children": ["Text dates, DD/MM vs MM/DD", "DATE, Text to Columns"]},
  {"label": "Blanks", "children": ["Khaali region", "Filter + fill ya flag"]}
 ]
}
```

## M – Chunk 2: Formulas jo saaf karte hain
| Problem | Formula / tool |
|---|---|
| Aage-peeche space | `=TRIM(A2)` |
| Naam ka case | `=PROPER(A2)` (Delhi), `=UPPER(A2)` (DELHI) |
| Text number | `=VALUE(B2)` ya column select → Data → Text to Columns → Finish |
| Do columns jodna | `=A2 & " " & B2` ya `=TEXTJOIN(" ", TRUE, A2:B2)` |
| Text se hissa nikalna | `=LEFT(A2,3)`, `=RIGHT(A2,4)`, `=TEXTBEFORE(A2,"-")` (365) |
| Galat values ko flag | `=IF(C2="","MISSING",C2)` |

**Tareeka:** original column ko mat chhedo. Naya helper column banao, formula lagao, check karo, phir **Copy → Paste Special → Values** karke purana hatao.

## M – Chunk 3: Duplicates aur dates
**Duplicates:** Data → **Remove Duplicates**, aur sahi columns chuno (jaise Order ID). Hatane se pehle `=COUNTIFS(A:A, A2)` se dekh lo kaunse duplicate hain; kabhi kabhi do alag orders ek jaise dikhte hain.

**Dates:** Excel date asal mein ek number hai. Check: date cell ko General format karo; number (jaise 46100) dikhe toh asli date, waise hi rahe toh text.
- Text "03-04-2026" ko date banana: Data → Text to Columns → Date → **DMY** chuno.
- Ya formula: `=DATE(RIGHT(A2,4), MID(A2,4,2), LEFT(A2,2))`.

```callout
{
 "kind": "warning",
 "title": "DD/MM aur MM/DD ka dhoka",
 "body": "India mein 03/04 matlab 3 April, US mein 4 March. Data kahan se aaya, yeh dekh ke hi convert karo, warna mahine ki report poori galat ho jayegi."
}
```

## H – Haath se karo
**Worked example.** City column mein " delhi", "DELHI ", "Delhi". Helper column: `=PROPER(TRIM(A2))` → teeno "Delhi". Paste as values, purana column hatao. Pivot mein ab ek hi Delhi.

**Aapki baari.**
1. Apni sales file mein jaan-boojh ke 10 gandagiyan daalo (spaces, case, ek duplicate order, text number, text date).
2. Upar ke tools se saaf karo, helper column tareeke se.
3. Ek "Cleaning log" likho: kya problem mili, kya kiya, kitni rows badli.

## J – Summary
- 6 gandagiyan: spaces, case, duplicates, text numbers, dates, blanks.
- TRIM, PROPER, VALUE, Text to Columns sabse kaam ke tools.
- Helper column → check → paste values.
- Dates ka format (DMY/MDY) source dekh ke tay karo.
## O – Aage kya
Agla: **Mini project**, asli jaisa ganda data saaf karke "clean" file aur cleaning log banana. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: "Delhi" three times in the report
Anjali's pivot report showed "Delhi", "delhi" and "Delhi " as three separate rows, and the total was wrong. Some dates were "03/04/2026" text, some were real dates. Cleaning took an hour. Then she built a checklist that runs on every new file in 10 minutes.

**After this lesson you'll be able to spot and clean the 6 common data problems: spaces, case, duplicates, text-numbers, dates and blank cells.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "The formula is right, so why is the total wrong?"},
  {"character": "guru", "mood": "explaining", "say": "An analyst spends 60-70% of their time cleaning data. Bad data, wrong answer."},
  {"character": "priya", "mood": "thinking", "say": "So clean first, then formulas?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. Let's build a checklist today."}
 ]
}
```

## A – Analogy: washing vegetables
You don't throw vegetables straight into the pan. You wash them, remove bad leaves, chop them. Data cleaning is like washing vegetables: it looks like a small job, but skip it and the dish is ruined.

## M – Chunk 1: 6 common problems
```mindmap
{
 "center": "Messy data",
 "branches": [
  {"label": "Extra spaces", "children": ["'Delhi ' vs 'Delhi'", "TRIM"]},
  {"label": "Case", "children": ["delhi / DELHI", "PROPER, UPPER"]},
  {"label": "Duplicates", "children": ["One order twice", "Remove Duplicates"]},
  {"label": "Text numbers", "children": ["'1,200' as text", "VALUE, Text to Columns"]},
  {"label": "Dates", "children": ["Text dates, DD/MM vs MM/DD", "DATE, Text to Columns"]},
  {"label": "Blanks", "children": ["Missing region", "Filter + fill or flag"]}
 ]
}
```

## M – Chunk 2: Formulas that clean
| Problem | Formula / tool |
|---|---|
| Leading/trailing spaces | `=TRIM(A2)` |
| Name case | `=PROPER(A2)` (Delhi), `=UPPER(A2)` (DELHI) |
| Text numbers | `=VALUE(B2)` or select the column → Data → Text to Columns → Finish |
| Join two columns | `=A2 & " " & B2` or `=TEXTJOIN(" ", TRUE, A2:B2)` |
| Extract part of text | `=LEFT(A2,3)`, `=RIGHT(A2,4)`, `=TEXTBEFORE(A2,"-")` (365) |
| Flag bad values | `=IF(C2="","MISSING",C2)` |

**Method:** don't touch the original column. Make a helper column, apply the formula, check it, then **Copy → Paste Special → Values** and remove the old one.

## M – Chunk 3: Duplicates and dates
**Duplicates:** Data → **Remove Duplicates**, choosing the right columns (e.g. Order ID). Before removing, check which are duplicates with `=COUNTIFS(A:A, A2)`; sometimes two different orders look the same.

**Dates:** an Excel date is really a number. Check: set the date cell to General format; if a number (like 46100) appears it's a real date, if it stays the same it's text.
- Turn text "03-04-2026" into a date: Data → Text to Columns → Date → choose **DMY**.
- Or with a formula: `=DATE(RIGHT(A2,4), MID(A2,4,2), LEFT(A2,2))`.

```callout
{
 "kind": "warning",
 "title": "The DD/MM vs MM/DD trap",
 "body": "In India 03/04 means 3 April; in the US it means 4 March. Convert based on where the data came from, or your monthly report will be completely wrong."
}
```

## H – Hands-on
**Worked example.** A City column with " delhi", "DELHI ", "Delhi". Helper column: `=PROPER(TRIM(A2))` → all three become "Delhi". Paste as values, delete the old column. The pivot now has one Delhi.

**Your turn.**
1. Deliberately add 10 problems to your sales file (spaces, case, a duplicate order, a text number, a text date).
2. Clean them with the tools above, using the helper column method.
3. Write a "Cleaning log": what problem you found, what you did, how many rows changed.

## J – Summary
- 6 problems: spaces, case, duplicates, text numbers, dates, blanks.
- TRIM, PROPER, VALUE, Text to Columns are the most useful tools.
- Helper column → check → paste values.
- Decide the date format (DMY/MDY) from the source.
## O – What's next
Next: **Mini project**, cleaning realistic messy data into a "clean" file with a cleaning log. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Cleaning checklist**

- Spaces → `TRIM` · Case → `PROPER`/`UPPER`
- Text number → `VALUE` / Text to Columns
- Duplicates → pehle `COUNTIFS` se check, phir Remove Duplicates
- Date check: General format pe number dikhe = asli date
- DD/MM vs MM/DD source dekh ke
- Helper column → Paste Values
===cheat-en===
**Cleaning checklist**

- Spaces → `TRIM` · Case → `PROPER`/`UPPER`
- Text number → `VALUE` / Text to Columns
- Duplicates → check with `COUNTIFS` first, then Remove Duplicates
- Date check: shows a number in General format = real date
- DD/MM vs MM/DD based on the source
- Helper column → Paste Values
===questions===
Q: Pivot mein "Delhi" aur "Delhi " alag aa rahe hain. Kaunsa formula theek karega? || A pivot shows "Delhi" and "Delhi " separately. Which formula fixes it?
* TRIM || TRIM
- SUMIFS || SUMIFS
- COUNT || COUNT
> TRIM aage-peeche ke extra spaces hata deta hai. || TRIM removes leading and trailing spaces.

Q: Kaise pata karein ki date cell asli date hai ya text? || How can you tell whether a date cell is a real date or text?
- Font badal ke || By changing the font
* Format General karo; number dikhe toh asli date || Set the format to General; a number means a real date
- Cell ko bold karo || Make the cell bold
> Excel date andar se ek number hai; text date General pe bhi waise hi dikhti hai. || An Excel date is a number inside; a text date looks unchanged in General.

Q: Cleaning ka safe tareeka kya hai? || What's the safe way to clean data?
- Original column mein seedha badlaav || Edit the original column directly
* Helper column mein formula, check, phir Paste Values || Formula in a helper column, check, then Paste Values
- Galat rows delete kar do || Delete the wrong rows
> Helper column se original safe rehta hai aur galti pakadna aasaan. || A helper column keeps the original safe and mistakes easy to catch.

---
title: XLOOKUP: do tables ko jodna
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 2,000 rows, sirf product code
Rahul ke paas sales file thi jismein sirf product code tha (P-104), naam aur category nahi. Category-wise report banana tha. Usne ek-ek code dhoondh ke naam likhna shuru kiya, 40 rows mein thak gaya. Phir ek XLOOKUP likha, neeche drag kiya: 2,000 rows 5 second mein bhar gayi.

**Is lesson ke baad aap XLOOKUP se ek table ki jaankari doosri table mein la paoge, aur "nahi mila" wali situation bhi sambhal paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "VLOOKUP seekha tha, par column number ginte ginte galti ho jaati hai."},
  {"character": "guru", "mood": "explaining", "say": "XLOOKUP mein column ginna hi nahi. Bas: kya dhoondhna, kahan dhoondhna, kya lauta na."},
  {"character": "priya", "mood": "surprised", "say": "Aur code na mile toh #N/A?"},
  {"character": "guru", "mood": "happy", "say": "Usme khud ka message bhi likh sakte ho."}
 ]
}
```

## A – Analogy: phone ki contact list
Number dikha (code), aap contact list mein dhoondhte ho aur naam mil jaata hai. XLOOKUP wahi karta hai: ek list mein value dhoondhta hai aur usi row se doosri cheez laata hai.

## M – Chunk 1: XLOOKUP ke 3 zaroori hisse
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Kya dhoondhna (lookup value)", "kind": "start"},
  {"id": "b", "label": "Kahan dhoondhna (lookup array)"},
  {"id": "c", "label": "Kya laana (return array)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

Products Table: Code, Name, Category, Price.
`=XLOOKUP([@Code], Products[Code], Products[Name])`
- `[@Code]`: isi row ka code.
- `Products[Code]`: kahan dhoondhna.
- `Products[Name]`: mila toh kya laana.

## M – Chunk 2: "Nahi mila" aur dusre options
`=XLOOKUP([@Code], Products[Code], Products[Category], "Code nahi mila")`
Chautha argument: na mile toh kya dikhaye. #N/A ki jagah saaf message.

**VLOOKUP se behtar kyun:**
| | VLOOKUP | XLOOKUP |
|---|---|---|
| Column number ginna | Haan | Nahi |
| Left side se laana | Nahi | Haan |
| Default exact match | Nahi (FALSE likhna padta hai) | Haan |
| Not found message | IFERROR lagana padta hai | Built-in |

```callout
{
 "kind": "warning",
 "title": "Version check karo",
 "body": "XLOOKUP Excel 2021, Excel for Microsoft 365 aur Excel for the web mein hai. Purane Excel (2016/2019) mein nahi chalega; wahan INDEX + MATCH use karo: =INDEX(Products[Name], MATCH([@Code], Products[Code], 0))."
}
```

## M – Chunk 3: Aam galtiyan
- **Extra space:** "P-104 " (peeche space) aur "P-104" alag hain. TRIM se saaf karo (agle module mein).
- **Number vs text:** ek table mein 104 number, doosri mein "104" text. Dono ko ek type banao.
- **Duplicate codes:** lookup table mein ek code do baar ho toh XLOOKUP pehla wala laata hai. Master list unique rakho.

## H – Haath se karo
**Worked example.** Sales Table mein naya column "Category": `=XLOOKUP([@Code], Products[Code], Products[Category], "Missing")`. Naya column "Revenue": `=[@Qty] * XLOOKUP([@Code], Products[Code], Products[Price])`. Phir SUMIFS se category-wise revenue.

**Aapki baari.**
1. 10 products ki Products Table banao (Code, Name, Category, Price).
2. Sales Table mein Code daalo aur XLOOKUP se Name, Category, Price laao.
3. Ek galat code daalo aur dekho "not found" message aata hai ya nahi.

## J – Summary
- XLOOKUP: kya dhoondhna, kahan dhoondhna, kya laana.
- Chautha argument = not found message.
- Purane Excel mein INDEX + MATCH.
- Space, number/text aur duplicate codes sabse aam galtiyan hain.
## O – Aage kya
Agla: **Pivot tables**, bina formula ke 1 minute mein summary report. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: 2,000 rows, only a product code
Rahul had a sales file with only the product code (P-104), no name or category. He needed a category-wise report. He started finding each code and typing the name, and gave up after 40 rows. Then he wrote one XLOOKUP and dragged it down: 2,000 rows filled in 5 seconds.

**After this lesson you'll be able to bring information from one table into another with XLOOKUP, and handle the "not found" case.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "I learned VLOOKUP, but I keep miscounting the column number."},
  {"character": "guru", "mood": "explaining", "say": "XLOOKUP has no column counting. Just: what to find, where to look, what to return."},
  {"character": "priya", "mood": "surprised", "say": "And if the code isn't found, #N/A?"},
  {"character": "guru", "mood": "happy", "say": "You can write your own message for that too."}
 ]
}
```

## A – Analogy: your phone's contact list
A number shows up (the code), you look it up in your contacts and get the name. XLOOKUP does the same: it finds a value in one list and returns something else from the same row.

## M – Chunk 1: The 3 essential parts of XLOOKUP
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "What to find (lookup value)", "kind": "start"},
  {"id": "b", "label": "Where to look (lookup array)"},
  {"id": "c", "label": "What to return (return array)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

Products Table: Code, Name, Category, Price.
`=XLOOKUP([@Code], Products[Code], Products[Name])`
- `[@Code]`: this row's code.
- `Products[Code]`: where to look.
- `Products[Name]`: what to return when found.

## M – Chunk 2: "Not found" and other options
`=XLOOKUP([@Code], Products[Code], Products[Category], "Code not found")`
The fourth argument: what to show if nothing matches. A clear message instead of #N/A.

**Why it beats VLOOKUP:**
| | VLOOKUP | XLOOKUP |
|---|---|---|
| Count column numbers | Yes | No |
| Return from the left | No | Yes |
| Exact match by default | No (you must write FALSE) | Yes |
| Not-found message | Needs IFERROR | Built in |

```callout
{
 "kind": "warning",
 "title": "Check your version",
 "body": "XLOOKUP is in Excel 2021, Excel for Microsoft 365 and Excel for the web. It won't work in older Excel (2016/2019); use INDEX + MATCH there: =INDEX(Products[Name], MATCH([@Code], Products[Code], 0))."
}
```

## M – Chunk 3: Common mistakes
- **Extra spaces:** "P-104 " (trailing space) and "P-104" are different. Clean with TRIM (next module).
- **Number vs text:** 104 as a number in one table, "104" as text in another. Make both the same type.
- **Duplicate codes:** if a code appears twice in the lookup table, XLOOKUP returns the first. Keep the master list unique.

## H – Hands-on
**Worked example.** A new "Category" column in the Sales Table: `=XLOOKUP([@Code], Products[Code], Products[Category], "Missing")`. A new "Revenue" column: `=[@Qty] * XLOOKUP([@Code], Products[Code], Products[Price])`. Then category-wise revenue with SUMIFS.

**Your turn.**
1. Make a Products Table of 10 products (Code, Name, Category, Price).
2. Put Codes in the Sales Table and bring in Name, Category and Price with XLOOKUP.
3. Enter a wrong code and check that the "not found" message appears.

## J – Summary
- XLOOKUP: what to find, where to look, what to return.
- Fourth argument = not-found message.
- In older Excel, use INDEX + MATCH.
- Spaces, number/text and duplicate codes are the most common mistakes.
## O – What's next
Next: **Pivot tables**, a summary report in 1 minute without formulas. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**XLOOKUP**

- `=XLOOKUP(kya, kahan, kya_laana, "nahi mila")`
- `=XLOOKUP([@Code], Products[Code], Products[Name], "Missing")`
- Exact match default, column ginna nahi
- Purana Excel: `=INDEX(ret, MATCH(val, look, 0))`
- Galtiyan: space, number vs text, duplicate code
===cheat-en===
**XLOOKUP**

- `=XLOOKUP(what, where, return, "not found")`
- `=XLOOKUP([@Code], Products[Code], Products[Name], "Missing")`
- Exact match by default, no column counting
- Older Excel: `=INDEX(ret, MATCH(val, look, 0))`
- Mistakes: spaces, number vs text, duplicate codes
===questions===
Q: XLOOKUP ka chautha argument kis kaam aata hai? || What is XLOOKUP's fourth argument for?
- Column number || Column number
* Value na milne pe dikhne wala message || The message shown when no match is found
- Sort order || Sort order
> Chautha argument #N/A ki jagah aapka message dikhata hai. || The fourth argument shows your message instead of #N/A.

Q: Lookup mein "P-104 " aur "P-104" match nahi ho rahe. Sabse sambhavit wajah? || "P-104 " and "P-104" don't match in a lookup. Most likely cause?
* Extra space || An extra space
- XLOOKUP kharab hai || XLOOKUP is broken
- Code bahut lamba hai || The code is too long
> Peeche ka space text ko alag bana deta hai; TRIM se saaf karo. || A trailing space makes the text different; clean it with TRIM.

Q: Excel 2016 mein XLOOKUP nahi hai. Kya use karein? || Excel 2016 has no XLOOKUP. What should you use?
- SUMIFS || SUMIFS
* INDEX + MATCH || INDEX + MATCH
- COUNTIFS || COUNTIFS
> INDEX + MATCH purane versions mein bhi wahi kaam karta hai. || INDEX + MATCH does the same job in older versions.

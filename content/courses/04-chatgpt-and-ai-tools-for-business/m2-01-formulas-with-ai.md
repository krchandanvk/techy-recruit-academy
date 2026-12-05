---
title: Excel formulas AI se banwao aur samjho
type: text
minutes: 12
free: false
---
===hi===
## O – Pichhle module se
1. AI ke research jawab ko verify karne ke 3 steps kya hain?
2. Email prompt ke 4 hisse kaun se hain?

## S – Story: formula yaad nahi, kaam phir bhi ho gaya
Pooja MIS executive hai. Boss ne kaha: "Har salesperson ka is mahine ka total nikaalo, sirf 'Closed' deals ka." Pooja ko SUMIFS ka format yaad nahi tha. Usne AI ko apni sheet ke columns bataye, aur 20 second mein sahi formula mil gaya, explanation ke saath.

**Is lesson ke baad aap AI se apni sheet ke liye sahi formula banwa paoge, aur kisi bhi formula ka matlab samajh paoge.**

## A – Analogy: AI ek formula ka translator hai
Aap apni baat simple bhasha mein bolte ho ("Closed deals ka total, har insaan ka"), AI use Excel ki bhasha (formula) mein badal deta hai. Par translator ko pata hona chahiye ki **kaun sa data kis column mein hai**, warna translation galat hoga.

## M – Chunk 1: Formula prompt ke 3 hisse
1. **Columns batao:** "Column A = Salesperson, B = Amount, C = Status, data row 2 se 500 tak."
2. **Kya chahiye:** "Har salesperson ka total amount, sirf jahan Status = Closed."
3. **Kahan:** "Excel 365 mein" ya "Google Sheets mein" (dono mein kuch formulas alag hote hain).

AI aisa jawab dega:

`=SUMIFS(B2:B500, A2:A500, E2, C2:C500, "Closed")`

(yahan E2 mein salesperson ka naam hai)

## M – Chunk 2: Kaam ke 4 formula, AI ke saath
| Kaam | Formula | AI se kaise poochhein |
|---|---|---|
| Doosri sheet se value laana | XLOOKUP / VLOOKUP | "Sheet2 se Employee ID match karke phone number lao" |
| Shart pe total | SUMIFS | "Region North aur month Jan ka total" |
| Shart pe ginti | COUNTIFS | "Kitne candidates ka status Selected hai" |
| Haan/na decide karna | IF | "Amount 50,000 se zyada ho toh 'High' warna 'Low'" |

## M – Chunk 3: Formula samjho, sirf copy mat karo
Koi formula samajh na aaye (apna ya kisi aur ka), AI ko do aur bolo:

> Is formula ko step-by-step simple Hinglish mein samjhao: =IFERROR(VLOOKUP(A2,Sheet2!A:C,3,FALSE),"Not found")

Samajhne se aap galti khud pakad paoge. Formula lagane ke baad **2-3 rows haath se check karo** ki jawab sahi aa raha hai.

## H – Haath se karo
**Worked example.** Ek chhoti sheet banao: A = Naam, B = Department, C = Salary (5-6 rows, nakli data). AI se poochho:

> Column A = Naam, B = Department, C = Salary, rows 2 se 7. Har department ki total salary ka formula do, Google Sheets ke liye. Formula ka matlab bhi samjhao.

Formula lagao aur ek department ka total calculator se milao.

**Aapki baari.** Apne kaam ki ek sheet socho (bina asli personal data ke) aur ek sawaal AI se formula mein badlwao. Phir 2 rows haath se check karo.

## J – Summary
- Formula prompt = columns + kya chahiye + Excel ya Sheets.
- SUMIFS, COUNTIFS, XLOOKUP, IF: roz ke 80% kaam inse ho jaate hain.
- Formula samajh ke lagao aur 2-3 rows haath se check karo.
===en===
## O – From the last module
1. What are the 3 steps to verify an AI research answer?
2. What are the 4 parts of an email prompt?

## S – Story: didn't remember the formula, still got it done
Pooja is an MIS executive. Her boss said: "Get each salesperson's total for this month, only 'Closed' deals." Pooja didn't remember the SUMIFS format. She told the AI her sheet's columns and got the right formula in 20 seconds, with an explanation.

**After this lesson you will be able to get the right formula for your sheet from AI, and understand any formula.**

## A – Analogy: AI is a formula translator
You say what you want in plain words ("total of closed deals, per person"); the AI turns it into Excel's language (a formula). But the translator must know **which data is in which column**, or the translation will be wrong.

## M – Chunk 1: The 3 parts of a formula prompt
1. **Name the columns:** "Column A = Salesperson, B = Amount, C = Status, data in rows 2 to 500."
2. **Say what you need:** "Total amount per salesperson, only where Status = Closed."
3. **Say where:** "in Excel 365" or "in Google Sheets" (some formulas differ).

The AI will reply with something like:

`=SUMIFS(B2:B500, A2:A500, E2, C2:C500, "Closed")`

(where E2 holds the salesperson's name)

## M – Chunk 2: Four everyday formulas with AI
| Task | Formula | How to ask |
|---|---|---|
| Bring a value from another sheet | XLOOKUP / VLOOKUP | "Match Employee ID from Sheet2 and bring the phone number" |
| Total with conditions | SUMIFS | "Total for Region North and month Jan" |
| Count with conditions | COUNTIFS | "How many candidates have status Selected" |
| Decide yes/no | IF | "'High' if amount is over 50,000, else 'Low'" |

## M – Chunk 3: Understand the formula, don't just copy
If a formula confuses you (yours or someone else's), give it to the AI:

> Explain this formula step by step in simple words: =IFERROR(VLOOKUP(A2,Sheet2!A:C,3,FALSE),"Not found")

Understanding it lets you catch mistakes yourself. After applying a formula, **check 2-3 rows by hand**.

## H – Hands-on
**Worked example.** Make a small sheet: A = Name, B = Department, C = Salary (5-6 rows of made-up data). Ask the AI:

> Column A = Name, B = Department, C = Salary, rows 2 to 7. Give me a formula for each department's total salary, for Google Sheets, and explain it.

Apply it and check one department's total with a calculator.

**Your turn.** Think of a sheet from your work (no real personal data) and turn one question into a formula with AI. Then check 2 rows by hand.

## J – Summary
- Formula prompt = columns + what you need + Excel or Sheets.
- SUMIFS, COUNTIFS, XLOOKUP, IF cover most daily work.
- Understand before applying, and check 2-3 rows by hand.
===cheat-hi===
**Formula prompt:** Columns (A = …, B = …, rows …) + Kya chahiye + Excel ya Sheets

- Doosri sheet se value → XLOOKUP / VLOOKUP(…, FALSE)
- Shart pe total → SUMIFS · Shart pe ginti → COUNTIFS · Haan/na → IF
- Samajh na aaye: "Is formula ko step-by-step samjhao"
- Lagane ke baad 2-3 rows haath se check
===cheat-en===
**Formula prompt:** Columns (A = …, B = …, rows …) + What you need + Excel or Sheets

- Value from another sheet → XLOOKUP / VLOOKUP(…, FALSE)
- Total with conditions → SUMIFS · Count with conditions → COUNTIFS · Yes/no → IF
- Confused: "Explain this formula step by step"
- After applying, check 2-3 rows by hand
===questions===
Q: AI se sahi formula paane ke liye sabse zaroori kya batana hai? || What matters most to get the right formula from AI?
* Kaun sa data kis column mein hai || Which data is in which column
- Sheet ka colour || The sheet's colour
- Aapka naam || Your name
> Columns pata hone pe hi AI sahi range aur shart likh pata hai. || The AI can only write the right ranges and conditions if it knows the columns.

Q: "North region aur January ka total amount" ke liye kaunsa formula sahi rahega? || Which formula fits "total amount for North region and January"?
- COUNTIFS || COUNTIFS
* SUMIFS || SUMIFS
- IF || IF
> Shart ke saath total = SUMIFS; ginti ke liye COUNTIFS hota. || A total with conditions is SUMIFS; COUNTIFS would count.

Q: AI ka formula lagane ke baad kya karna chahiye? || What should you do after applying an AI formula?
- Kuch nahi, AI sahi hi hota hai || Nothing, AI is always right
* 2-3 rows haath se check karna || Check 2-3 rows by hand
- Sheet delete karke dobara banana || Delete and rebuild the sheet
> Galat range ya shart ho toh 2-3 rows check karne se turant pata chal jaata hai. || A wrong range or condition shows up quickly when you check a few rows.

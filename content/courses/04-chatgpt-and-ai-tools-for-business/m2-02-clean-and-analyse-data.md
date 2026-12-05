---
title: Data saaf karna aur samajhna, AI ke saath (safe tareeke se)
type: text
minutes: 12
free: false
---
===hi===
## O – Pichhle lesson se
1. Formula prompt ke 3 hisse kya hain?
2. "Shart pe ginti" ke liye kaunsa formula hai?

## S – Story: 1,200 rows ka gadbad data
Rahul ko vendor se 1,200 leads ki sheet mili. Kisi mein naam ke aage space, kahin "delhi" kahin "Delhi", dates teen alag format mein, aur 80 duplicate. Report kal deni thi. Usne AI se poocha "is data ko saaf kaise karun?" aur 15 minute mein step-by-step plan aur formulas mil gaye.

**Is lesson ke baad aap AI se data cleaning ke steps aur analysis ke sawaal nikalwa paoge, bina kisi ka personal data AI ko diye.**

## A – Analogy: AI ek coach hai, aapka data nahi dekhta
Achha fitness coach aapko exercise batata hai, par aapke ghar nahi aata. Waise hi AI ko **data ka structure** batao (columns, problems), poora asli data nahi. Steps woh batayega, kaam aapki sheet mein hoga.

## M – Chunk 1: Pehle safety: kya paste NA karein
AI chat mein paste kiya hua data company ke bahar jaata hai. Isliye kabhi paste mat karo:
- Logon ke naam ke saath phone, email, address, Aadhaar, PAN, bank detail
- Salary, medical ya koi confidential company number

Iske bajaye:
1. **Sirf column names aur 3-4 nakli rows** do ("Rahul K, 98XXXXXX10, delhi").
2. Ya naam/number hata ke **masked** data do.
3. Company ka approved AI tool ho toh uska rule follow karo.

## M – Chunk 2: Cleaning ke steps AI se nikalwao
Prompt aisa likho:

> Meri sheet mein columns: Name, Phone, City, Lead Date. Problems: extra spaces, city ki spelling alag-alag (delhi/Delhi/New Delhi), dates alag format mein, kuch duplicate rows. Google Sheets mein inhe theek karne ke steps aur formulas do.

AI aam taur pe aise steps dega:

| Problem | Tool / formula |
|---|---|
| Extra spaces | `TRIM()` |
| Spelling alag | `PROPER()` + Find & Replace |
| Duplicate | Data → Data cleanup → Remove duplicates |
| Date format | Format → Number → Date, ya `DATEVALUE()` |

Har step ke baad ek baar data dekh lo, kuch galat toh nahi badla.

## M – Chunk 3: Analysis ke sawaal AI se poochho
Data saaf hone ke baad AI se poochho ki **kya dekhna chahiye**:

> Ye sales data hai (columns: Date, Region, Product, Amount). Manager ke liye 5 sabse kaam ke sawaal batao jo is data se answer ho sakte hain, aur har ek ke liye pivot table ya formula.

Isse aapko analysis ki direction milti hai. Number aap pivot table se khud nikalte ho, isliye wahi sahi hote hain.

## H – Haath se karo
**Worked example.** 6 rows ki nakli sheet banao jisme jaan-boojh ke 2 problems ho (ek naam ke aage space, ek duplicate row). AI se steps poochho, lagao, aur dekho problems theek huin.

**Aapki baari.** Apne kaam ki kisi sheet ke sirf column names aur problems likh ke AI se cleaning plan banwao. Phir "5 analysis sawaal" wala prompt chalao. Koi asli personal data paste mat karna.

## J – Summary
- AI ko structure do (columns, problems, nakli rows), asli personal data nahi.
- TRIM, PROPER, Remove duplicates, date format: cleaning ke main tools.
- AI se "kya dekhna chahiye" poochho; number pivot table se khud nikalo.
===en===
## O – From the last lesson
1. What are the 3 parts of a formula prompt?
2. Which formula counts with conditions?

## S – Story: 1,200 messy rows
Rahul got a 1,200-lead sheet from a vendor. Spaces before names, "delhi" in some rows and "Delhi" in others, dates in three formats, and 80 duplicates. The report was due tomorrow. He asked the AI "how do I clean this?" and in 15 minutes had a step-by-step plan with formulas.

**After this lesson you will be able to get data-cleaning steps and analysis questions from AI without giving it anyone's personal data.**

## A – Analogy: AI is a coach who never sees your data
A good fitness coach tells you the exercises but doesn't come to your house. Likewise, give the AI the **structure** of your data (columns, problems), not the real data. It gives the steps; the work happens in your sheet.

## M – Chunk 1: Safety first: what NOT to paste
Data pasted into an AI chat leaves your company. So never paste:
- People's names together with phone, email, address, Aadhaar, PAN or bank details
- Salaries, medical details or any confidential company numbers

Instead:
1. Give **only column names and 3-4 made-up rows** ("Rahul K, 98XXXXXX10, delhi").
2. Or give **masked** data with names/numbers removed.
3. If your company has an approved AI tool, follow its rules.

## M – Chunk 2: Get the cleaning steps from AI
Write a prompt like:

> My sheet has columns: Name, Phone, City, Lead Date. Problems: extra spaces, city spelled differently (delhi/Delhi/New Delhi), dates in different formats, some duplicate rows. Give me steps and formulas to fix these in Google Sheets.

The AI will usually suggest steps like:

| Problem | Tool / formula |
|---|---|
| Extra spaces | `TRIM()` |
| Different spellings | `PROPER()` + Find & Replace |
| Duplicates | Data → Data cleanup → Remove duplicates |
| Date formats | Format → Number → Date, or `DATEVALUE()` |

After each step, look at the data once to make sure nothing changed wrongly.

## M – Chunk 3: Ask AI for analysis questions
Once the data is clean, ask the AI **what to look at**:

> This is sales data (columns: Date, Region, Product, Amount). Suggest the 5 most useful questions a manager would want answered from it, with a pivot table or formula for each.

That gives you direction. You get the numbers from your own pivot table, so they're right.

## H – Hands-on
**Worked example.** Make a 6-row fake sheet with 2 planted problems (a space before one name, one duplicate row). Ask the AI for steps, apply them and confirm both are fixed.

**Your turn.** For a sheet from your work, write only the column names and problems and get a cleaning plan from the AI. Then run the "5 analysis questions" prompt. Don't paste any real personal data.

## J – Summary
- Give the AI structure (columns, problems, fake rows), never real personal data.
- TRIM, PROPER, Remove duplicates and date formats are the main cleaning tools.
- Ask the AI what to look at; get the numbers from your pivot table yourself.
===cheat-hi===
**Kabhi paste nahi:** naam + phone/email/address, Aadhaar, PAN, bank, salary, medical, confidential numbers

**Iske bajaye:** column names + 3-4 nakli rows, ya masked data

Cleaning: TRIM (space) · PROPER + Find & Replace (spelling) · Remove duplicates · Date format / DATEVALUE

Analysis: "Is data se 5 kaam ke sawaal + pivot/formula batao" → number pivot se khud
===cheat-en===
**Never paste:** names + phone/email/address, Aadhaar, PAN, bank, salary, medical, confidential numbers

**Instead:** column names + 3-4 fake rows, or masked data

Cleaning: TRIM (spaces) · PROPER + Find & Replace (spelling) · Remove duplicates · Date format / DATEVALUE

Analysis: "5 useful questions from this data + pivot/formula" → numbers from your own pivot
===questions===
Q: Customer list saaf karwani hai. AI ko kya dena sabse safe hai? || You need to clean a customer list. What's safest to give the AI?
- Poori sheet, phone numbers ke saath || The whole sheet with phone numbers
* Sirf column names aur 3-4 nakli rows || Only column names and 3-4 fake rows
- Customers ke Aadhaar number || Customers' Aadhaar numbers
> Structure se hi AI steps bata deta hai; asli personal data bahar nahi jaana chahiye. || The structure is enough for steps; real personal data shouldn't leave.

Q: Naam ke aage-peeche ke extra space hatane ka formula? || Which formula removes extra spaces around names?
* TRIM() || TRIM()
- SUM() || SUM()
- PROPER() || PROPER()
> TRIM extra spaces hatata hai; PROPER capital letters theek karta hai. || TRIM removes extra spaces; PROPER fixes capital letters.

Q: Analysis ke final numbers kahan se lene chahiye? || Where should the final analysis numbers come from?
- AI ke andaaze se || The AI's estimate
* Apni sheet ke pivot table ya formula se || Your own pivot table or formula
- Pichhle mahine ki report se || Last month's report
> AI direction deta hai; number aapki sheet se aate hain, isliye sahi hote hain. || AI gives direction; numbers from your sheet are the reliable ones.

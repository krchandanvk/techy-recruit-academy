---
title: Mini project: ganda dataset saaf karo + cleaning log
type: task
minutes: 45
free: false
---
===hi===
## S – Project ka goal
Asli kaam mein data kabhi saaf nahi aata. Is project mein aap ek ganda dataset lekar use analysis ke laayak banaoge, aur ek **cleaning log** likhoge jo dikhaye ki aapne kya aur kyun badla. Interview mein yahi log aapki soch dikhata hai.

## H – Kya karna hai
1. Ek dataset lo jismein kam se kam 300 rows hon (public sample, Kaggle jaisi site ka chhota dataset, ya Module 1 ki file mein jaan-boojh ke gandagi daalo).
2. Ek copy rakho "raw" naam se, aur doosri sheet "clean" mein kaam karo.
3. In sab ko check aur saaf karo:
   - Extra spaces aur case (city, product names)
   - Duplicate rows (pehle COUNTIFS se check)
   - Text numbers (amount, qty)
   - Text dates aur DD/MM vs MM/DD
   - Khaali cells: bharo, "Unknown" likho, ya flag karo (aur log mein kyun)
4. **Cleaning log** sheet banao:

| # | Column | Problem | Kitni rows | Kya kiya | Kyun |
|---|---|---|---|---|---|
| 1 | City | Extra spaces, case | 46 | PROPER(TRIM()) | Pivot mein ek naam |

5. Clean data se ek chhota Pivot banao jo raw data ke Pivot se compare kare (jaise city count pehle 18, ab 12).

## J – Submit karne se pehle check
- Kya raw sheet bina badle bachi hai?
- Kya clean sheet mein helper columns hata diye (sirf values)?
- Kya log mein har badlaav ka "kyun" likha hai?
- Kya koi confidential/personal data (asli phone, email) to nahi?

File ko Drive/OneDrive pe daalo, "Anyone with the link" sharing, aur link neeche submit karo.
===en===
## S – Project goal
At work, data never arrives clean. In this project you'll take a messy dataset, make it fit for analysis, and write a **cleaning log** showing what you changed and why. In interviews, this log shows how you think.

## H – What to do
1. Take a dataset of at least 300 rows (a public sample, a small dataset from a site like Kaggle, or deliberately add mess to your Module 1 file).
2. Keep one copy named "raw" and work in a second sheet, "clean".
3. Check and clean all of these:
   - Extra spaces and case (city, product names)
   - Duplicate rows (check with COUNTIFS first)
   - Text numbers (amount, qty)
   - Text dates and DD/MM vs MM/DD
   - Blank cells: fill, write "Unknown", or flag (and say why in the log)
4. Make a **Cleaning log** sheet:

| # | Column | Problem | Rows | What I did | Why |
|---|---|---|---|---|---|
| 1 | City | Extra spaces, case | 46 | PROPER(TRIM()) | One name in the pivot |

5. Build a small pivot from the clean data and compare it with a pivot of the raw data (e.g. city count was 18, now 12).

## J – Check before you submit
- Is the raw sheet preserved unchanged?
- Have you removed helper columns from the clean sheet (values only)?
- Does the log state the "why" for every change?
- Is there no confidential/personal data (real phone numbers, emails)?

Put the file on Drive/OneDrive with "Anyone with the link" sharing, and submit the link below.

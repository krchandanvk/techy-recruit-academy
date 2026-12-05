---
title: Data safety: AI ko kya batayein, kya nahi
type: text
minutes: 10
free: false
---
===hi===
## O – Pichhle module se
1. Action items ke prompt ki sabse zaroori line kaunsi hai?
2. Meeting record karne se pehle kya karna zaroori hai?

## S – Story: ek paste, ek badi problem
Ek company ke employee ne code ki galti dhoondhne ke liye company ka confidential code ek public AI chatbot mein paste kar diya. Code company ke bahar chala gaya. Uske baad company ne sab employees ke liye AI use ke saaf rules banaye.

**Is lesson ke baad aap pehchan paoge ki AI tool mein kaun sa data daalna safe hai, kaun sa nahi, aur safe tareeke se kaam kaise karein.**

## A – Analogy: AI chat ek public notice board jaisa samjho
Office ke bahar wale notice board pe aap kabhi salary slip ya client ka contract nahi chipkaoge. Free ya personal AI tool ko bhi waisa hi samjho: jo wahan likha, woh aapke control se bahar ja sakta hai.

## M – Chunk 1: 3 rang ka rule
| Rang | Data | AI mein? |
|---|---|---|
| Laal | Personal data (naam + phone/email/address, Aadhaar, PAN, bank, salary, health), passwords, client contracts, confidential code ya numbers | Nahi |
| Peela | Internal par sensitive nahi (process notes, draft plans) | Sirf company ke approved tool mein |
| Hara | Public info, aapka khud ka likha general text, nakli/sample data | Haan |

India mein **Digital Personal Data Protection (DPDP) Act, 2023** logon ke personal data ki suraksha ke liye hai. Companies isi ke hisaab se rules banati hain, isliye personal data ke saath extra dhyan.

## M – Chunk 2: Laal data ke saath kaam kaise karein
Kaam phir bhi ho sakta hai, data bina bheje:
1. **Mask karo:** "Rahul Sharma, 98765xxxxx" ki jagah "Candidate A, [phone]".
2. **Structure do, data nahi:** columns aur problem batao (Module 2 yaad karo).
3. **Template banwao:** "Offer letter ka template do jisme [Naam], [Salary] placeholder ho." Asli value baad mein khud bharo.

## M – Chunk 3: Company ka rule pehle
Har company ka AI rule alag hota hai. 3 sawaal poochho (manager ya IT se):
1. Kaun sa AI tool approved hai?
2. Client ya customer data kis tool mein daal sakte hain?
3. AI se bana content client ko bhejne se pehle kya check ya approval chahiye?

Rule na pata ho toh **laal data kabhi mat daalo**.

## H – Haath se karo
**Worked example.** Ye message AI mein daalne se pehle mask karo:

> Candidate Priya Verma (priya.v@gmail.com, 9812345678) ka offer 7.5 LPA pe hai, joining 15 Jan. Ek offer email likho.

Masked version: "Candidate [Naam] ([email], [phone]) ka offer [CTC] pe hai, joining [date]. Placeholders ke saath ek offer email template likho."

**Aapki baari.** Apne kaam ke 3 aise kaam likho jinme laal data aata hai. Har ek ke liye likho: mask karoge, structure doge, ya template banwaoge?

## J – Summary
- Laal (personal, passwords, confidential) kabhi nahi; peela sirf approved tool; hara theek.
- Mask karo, structure do, ya template banwao: kaam ho jaata hai, data safe rehta hai.
- Company ka AI rule pehle jaano; na pata ho toh laal data nahi.
===en===
## O – From the last module
1. What's the most important line in an action-items prompt?
2. What must you do before recording a meeting?

## S – Story: one paste, one big problem
An employee at a company pasted confidential company code into a public AI chatbot to find a bug. The code left the company. Afterwards the company made clear AI-use rules for everyone.

**After this lesson you will be able to tell which data is safe to put into an AI tool and which isn't, and how to work safely.**

## A – Analogy: treat an AI chat like a public notice board
You'd never pin a salary slip or a client contract on the notice board outside the office. Treat a free or personal AI tool the same way: what you write there can leave your control.

## M – Chunk 1: The three-colour rule
| Colour | Data | In AI? |
|---|---|---|
| Red | Personal data (name + phone/email/address, Aadhaar, PAN, bank, salary, health), passwords, client contracts, confidential code or numbers | No |
| Yellow | Internal but not sensitive (process notes, draft plans) | Only in your company's approved tool |
| Green | Public information, your own general writing, fake/sample data | Yes |

In India, the **Digital Personal Data Protection (DPDP) Act, 2023** protects people's personal data. Companies set their rules around it, so take extra care with personal data.

## M – Chunk 2: Working with red data
You can still get the work done without sending the data:
1. **Mask it:** "Candidate A, [phone]" instead of "Rahul Sharma, 98765xxxxx".
2. **Give structure, not data:** describe the columns and the problem (remember Module 2).
3. **Ask for a template:** "Give me an offer-letter template with [Name] and [Salary] placeholders." Fill in the real values yourself.

## M – Chunk 3: Your company's rule comes first
Every company's AI rules differ. Ask your manager or IT 3 questions:
1. Which AI tool is approved?
2. In which tool may client or customer data go?
3. What check or approval does AI-made content need before it goes to a client?

If you don't know the rule, **never put red data in**.

## H – Hands-on
**Worked example.** Mask this before putting it into an AI tool:

> Candidate Priya Verma (priya.v@gmail.com, 9812345678) has an offer at 7.5 LPA, joining 15 Jan. Write an offer email.

Masked: "Candidate [Name] ([email], [phone]) has an offer at [CTC], joining [date]. Write an offer email template with placeholders."

**Your turn.** List 3 tasks from your work that involve red data. For each, write whether you'll mask it, give structure, or ask for a template.

## J – Summary
- Red (personal, passwords, confidential) never; yellow only in approved tools; green is fine.
- Mask, give structure or ask for a template: the work gets done and the data stays safe.
- Know your company's AI rule first; if unsure, no red data.
===cheat-hi===
**Laal (kabhi nahi):** personal data, Aadhaar/PAN/bank/salary/health, passwords, client contracts, confidential code/numbers
**Peela:** internal → sirf approved tool · **Hara:** public, general text, nakli data

Laal ke saath kaam: Mask · Structure do · Template banwao

Company se poochho: approved tool? client data kahan? bhejne se pehle approval?
===cheat-en===
**Red (never):** personal data, Aadhaar/PAN/bank/salary/health, passwords, client contracts, confidential code/numbers
**Yellow:** internal → approved tool only · **Green:** public, general text, fake data

Working with red data: Mask · Give structure · Ask for a template

Ask your company: approved tool? where can client data go? approval before sending?
===questions===
Q: Inme se kya free AI chatbot mein kabhi paste nahi karna chahiye? || Which of these should never be pasted into a free AI chatbot?
- Ek public news article || A public news article
* Candidates ke naam ke saath phone aur salary || Candidates' names with phone numbers and salaries
- Nakli sample data || Fake sample data
> Naam ke saath personal detail "laal" data hai; ye kabhi bahar ke tool mein nahi jaana chahiye. || Names with personal details are red data and must never go into an outside tool.

Q: Offer email likhwana hai par candidate ki detail share nahi karni. Best tareeka? || You want an offer email without sharing the candidate's details. Best approach?
* Placeholders wala template banwao, asli detail baad mein khud bharo || Ask for a template with placeholders, fill in real details yourself
- Detail share karke baad mein chat delete karo || Share the details and delete the chat later
- AI use hi mat karo || Don't use AI at all
> Template se kaam ho jaata hai aur personal data aapke paas hi rehta hai. || A template gets the work done while personal data stays with you.

Q: Company ka AI rule pata nahi hai. Kya karein? || You don't know your company's AI rule. What do you do?
- Jo tool pasand ho use karo || Use any tool you like
* Manager ya IT se poochho, tab tak laal data mat daalo || Ask your manager or IT, and keep red data out until then
- Sirf raat ko use karo || Use it only at night
> Rule pata hone tak sabse safe yahi hai ki sensitive data AI mein na jaaye. || Until you know the rule, the safe choice is to keep sensitive data out.

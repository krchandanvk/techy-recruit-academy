---
title: EMI, overdue aur NPA: DPD buckets aur collections ke rules
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek EMI bounce, phir doosri
Pooja ki naukri chali gayi aur do mahine EMI bounce ho gayi. Collection agent ne raat 9 baje phone kiya aur uske office mein bhi bata diya. Pooja ne bank mein complaint ki, aur bank ko agent pe action lena pada. Sahi tareeka hota: time pe, izzat se baat aur restructuring ka option batana.

**Is lesson ke baad aap jaanoge EMI kaise banti hai, DPD aur SMA buckets, NPA kab hota hai, aur collections ke rules.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Ek EMI miss ho jaaye to loan kharab ho jaata hai?"},
  {"character": "guru", "mood": "explaining", "say": "Turant nahi. Din gine jaate hain: 30, 60, 90. 90 ke baad NPA."},
  {"character": "priya", "mood": "surprised", "say": "Aur collection wale kuch bhi kar sakte hain?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul nahi. RBI ke rules: sahi time, izzat, koi dhamki nahi."}
 ]
}
```

## A – Analogy: library ki kitaab
Kitaab time pe na lautao to pehle reminder, phir fine, bahut der ho to membership band. Loan mein bhi overdue ke din badhne ke saath steps badhte hain.

## M – Chunk 1: EMI kya hai
EMI = principal + interest ka fixed monthly hissa. Shuru mein interest zyada, baad mein principal zyada (amortization).

**Formula:** EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), jahan r = monthly rate, n = mahine.

```callout
{
 "kind": "example",
 "title": "EMI example",
 "body": "₹1,00,000, 12% saalana (1% mahina), 12 mahine. EMI lagbhag ₹8,885. Excel mein: =PMT(12%/12, 12, -100000)."
}
```

## M – Chunk 2: DPD, SMA aur NPA
| Days Past Due (DPD) | Category | Matlab |
|---|---|---|
| 1-30 | SMA-0 | Early warning |
| 31-60 | SMA-1 | Zyada dhyaan |
| 61-90 | SMA-2 | Serious |
| 90 se zyada | NPA | Non-Performing Asset |

NPA aage **substandard, doubtful, loss** mein jaata hai. NPA badhne se bank ko provisioning (paisa alag rakhna) karni padti hai, isliye collections important hai.

## M – Chunk 3: Collections ka process aur rules
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "EMI bounce / due miss", "kind": "start"},
  {"id": "b", "label": "SMS, email, app reminder"},
  {"id": "c", "label": "Tele-calling: reason samjho, date lo"},
  {"id": "d", "label": "Customer pay kar sakta hai?", "kind": "decision"},
  {"id": "e", "label": "Payment link, PTP (promise to pay) track"},
  {"id": "f", "label": "Restructuring / settlement policy ke hisaab se"},
  {"id": "g", "label": "Account regular ya legal process", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Mushkil"},
  {"from": "e", "to": "g"},
  {"from": "f", "to": "g"}
 ]
}
```

```mindmap
{
 "center": "Collections rules",
 "branches": [
  {"label": "Time", "children": ["Call sirf 8 AM se 7 PM", "Baar-baar pareshaan nahi"]},
  {"label": "Behaviour", "children": ["Koi dhamki, gaali nahi", "Rishtedaar / office ko sharminda nahi"]},
  {"label": "Transparency", "children": ["Agent ki pehchaan batao", "Har call ka record"]},
  {"label": "Data", "children": ["Loan detail sirf borrower se", "Privacy ka dhyaan"]}
 ]
}
```

## H – Haath se karo
**Worked example.** EMI due 5 March, aaj 20 April. DPD = 46 din: SMA-1.

**Aapki baari.**
1. EMI due 10 Jan, aaj 15 April. DPD kitna, kaunsa bucket?
2. Excel mein ₹2,00,000, 10% saalana, 24 mahine ki EMI PMT se nikalo.
3. Ek polite collection call ki 4 lines likho (intro, reason poochhna, date lena, dhanyavaad).

## J – Summary
- EMI = principal + interest; Excel PMT se nikalo.
- DPD buckets: SMA-0 (1-30), SMA-1 (31-60), SMA-2 (61-90), NPA (90+).
- Collections: reminder → call → PTP / restructuring → regular ya legal.
- RBI: call 8 AM-7 PM, koi dhamki nahi, privacy.
## O – Aage kya
Agla module: **Payments**: UPI, NEFT, RTGS, IMPS aur cards ka backend.
===en===
## S – Story: one EMI bounced, then another
Pooja lost her job and her EMI bounced two months in a row. A collection agent called at 9 PM and also told her office. Pooja complained to the bank, which had to act against the agent. The right way: call at proper hours, speak with respect and explain restructuring options.

**After this lesson you'll know how an EMI is built, DPD and SMA buckets, when a loan becomes an NPA, and collection rules.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Does one missed EMI ruin the loan?"},
  {"character": "guru", "mood": "explaining", "say": "Not at once. Days are counted: 30, 60, 90. After 90 it's an NPA."},
  {"character": "priya", "mood": "surprised", "say": "And collectors can do anything?"},
  {"character": "guru", "mood": "happy", "say": "Not at all. RBI rules: proper hours, respect, no threats."}
 ]
}
```

## A – Analogy: a library book
Keep a book past its date and you get a reminder, then a fine, and if very late your membership is cancelled. With loans too, the steps change as overdue days grow.

## M – Chunk 1: What an EMI is
EMI = a fixed monthly part of principal + interest. Early EMIs are mostly interest, later ones mostly principal (amortization).

**Formula:** EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where r = monthly rate and n = months.

```callout
{
 "kind": "example",
 "title": "EMI example",
 "body": "₹1,00,000 at 12% a year (1% a month) for 12 months. EMI is about ₹8,885. In Excel: =PMT(12%/12, 12, -100000)."
}
```

## M – Chunk 2: DPD, SMA and NPA
| Days Past Due (DPD) | Category | Meaning |
|---|---|---|
| 1-30 | SMA-0 | Early warning |
| 31-60 | SMA-1 | More attention |
| 61-90 | SMA-2 | Serious |
| Over 90 | NPA | Non-Performing Asset |

NPAs move on to **substandard, doubtful and loss**. Rising NPAs force the bank to make provisions (set money aside), which is why collections matter.

## M – Chunk 3: The collections process and rules
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "EMI bounce / due missed", "kind": "start"},
  {"id": "b", "label": "SMS, email, app reminder"},
  {"id": "c", "label": "Tele-calling: understand the reason, get a date"},
  {"id": "d", "label": "Can the customer pay?", "kind": "decision"},
  {"id": "e", "label": "Payment link, track the PTP (promise to pay)"},
  {"id": "f", "label": "Restructuring / settlement per policy"},
  {"id": "g", "label": "Account regular or legal process", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "Hard"},
  {"from": "e", "to": "g"},
  {"from": "f", "to": "g"}
 ]
}
```

```mindmap
{
 "center": "Collection rules",
 "branches": [
  {"label": "Time", "children": ["Call only 8 AM to 7 PM", "No repeated harassment"]},
  {"label": "Behaviour", "children": ["No threats or abuse", "Don't shame relatives or office"]},
  {"label": "Transparency", "children": ["State the agent's identity", "Record every call"]},
  {"label": "Data", "children": ["Loan details only with the borrower", "Respect privacy"]}
 ]
}
```

## H – Hands-on
**Worked example.** EMI due 5 March, today is 20 April. DPD = 46 days: SMA-1.

**Your turn.**
1. EMI due 10 Jan, today 15 April. What is the DPD and the bucket?
2. In Excel, use PMT for ₹2,00,000 at 10% a year over 24 months.
3. Write a polite 4-line collection call (intro, ask the reason, get a date, thank them).

## J – Summary
- EMI = principal + interest; use Excel's PMT.
- DPD buckets: SMA-0 (1-30), SMA-1 (31-60), SMA-2 (61-90), NPA (90+).
- Collections: reminder → call → PTP or restructuring → regular or legal.
- RBI: calls 8 AM-7 PM, no threats, privacy.
## O – What's next
Next module: **Payments**: the backend of UPI, NEFT, RTGS, IMPS and cards.
===cheat-hi===
**EMI aur NPA**

- EMI: =PMT(rate/12, months, -loan)
- SMA-0 1-30 · SMA-1 31-60 · SMA-2 61-90
- NPA = 90+ DPD
- Collections: reminder → call → PTP
- Call 8 AM-7 PM, izzat se
===cheat-en===
**EMI and NPA**

- EMI: =PMT(rate/12, months, -loan)
- SMA-0 1-30 · SMA-1 31-60 · SMA-2 61-90
- NPA = 90+ DPD
- Collections: reminder → call → PTP
- Calls 8 AM-7 PM, with respect
===questions===
Q: Loan kitne DPD ke baad NPA banta hai? || After how many DPD does a loan become an NPA?
- 30 || 30
- 60 || 60
* 90 se zyada || More than 90
> 90+ days overdue = NPA. || Over 90 days overdue = NPA.

Q: 45 DPD kaunsa bucket hai? || Which bucket is 45 DPD?
- SMA-0 || SMA-0
* SMA-1 || SMA-1
- SMA-2 || SMA-2
> SMA-1 = 31-60 din. || SMA-1 = 31-60 days.

Q: Collection call kab kar sakte hain? || When can collection calls be made?
* 8 AM se 7 PM || 8 AM to 7 PM
- Kabhi bhi, raat ko bhi || Any time, even at night
- Sirf raat ko || Only at night
> RBI recovery rules: 8 AM-7 PM. || RBI recovery rules: 8 AM-7 PM.

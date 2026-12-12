---
title: Input Tax Credit (ITC) aur reconciliation
type: text
minutes: 15
free: false
---
===hi===
## S – Story: ₹4 lakh ka credit jo mila hi nahi
Ek Pune manufacturing company ne saal bhar purchase invoices ke hisaab se ITC le liya. Audit mein pata chala: 3 suppliers ne GSTR-1 hi file nahi kiya tha, ek ka registration cancel ho chuka tha, aur kuch kharche (staff ke liye car, party) blocked credit the. ₹4 lakh ITC interest ke saath wapas bharna pada. ITC aapka paisa hai, par sirf tab jab sharten poori hon.

**Is lesson ke baad aap ITC kaise kaam karta hai, Section 16 ki sharten, blocked credits, GSTR-2B / IMS se reconciliation aur reversal samjhoge.**

## A – Analogy: ration card ka hissa
Ration ka hissa tabhi milta hai jab naam list mein ho. ITC bhi tabhi milta hai jab supplier ki invoice aapke GSTR-2B ki "list" mein ho aur baaki sharten poori hon.

## M – Chunk 1: ITC calculation
- Output tax (sales pe) − Input tax (eligible purchases pe) = cash mein bharna.
- Example: sales pe GST ₹1,80,000; eligible purchases pe GST ₹1,20,000 → cash ₹60,000.
- **Utilisation order:** IGST credit pehle IGST, phir CGST / SGST liability; CGST credit se SGST nahi (aur ulta bhi nahi).

## M – Chunk 2: ITC ki sharten (Section 16)
```mindmap
{
 "center": "ITC kab milega",
 "branches": [
  {"label": "Document", "children": ["Valid tax invoice / debit note"]},
  {"label": "Receipt", "children": ["Maal / service mil gaya"]},
  {"label": "GSTR-2B", "children": ["Invoice 2B mein dikhe"]},
  {"label": "Supplier", "children": ["Tax bhara, return file kiya"]},
  {"label": "Time limit", "children": ["Saal ke GSTR-3B (30 Nov) tak"]},
  {"label": "Payment", "children": ["Supplier ko 180 din mein bhugtaan"]}
 ]
}
```
180 din mein supplier ko payment nahi kiya to ITC reverse karna padta hai (payment ke baad dobara le sakte ho).

## M – Chunk 3: Blocked credits (Section 17(5)) aur reversals
| Blocked (aam taur pe) | Exception example |
|---|---|
| Motor vehicles (13 seats tak) | Unhi vehicles ka business (dealer, taxi, training) |
| Food, catering, beauty, health services | Kanoon ke tahat zaroori ho (jaise factory canteen) |
| Club membership, health / life insurance | Law ke tahat zaroori |
| Ghar / building construction (apne use ke liye) | Plant aur machinery |
| Personal use, gifts, free samples | — |
| Composition taxpayer ki khareed | — |
Exempt aur taxable dono supplies ho to common credit proportion mein reverse (Rule 42 / 43).

```callout
{"kind": "remember", "title": "IMS: Invoice Management System", "body": "Portal pe IMS mein har supplier invoice ko Accept, Reject ya Pending kar sakte ho; usi ke hisaab se GSTR-2B banta hai. Galat invoice reject karo, doubtful ko pending rakho, aur 2B mein na ho to ITC mat lo. Mismatch pe GSTR-3B filing ruk bhi sakti hai."}
```

## M – Chunk 4: Monthly reconciliation
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Purchase register (books) export", "kind": "start"},
  {"id": "b", "label": "GSTR-2B download (Excel / JSON)"},
  {"id": "c", "label": "GSTIN + invoice no. + amount se match"},
  {"id": "d", "label": "Mismatch list: missing, amount alag, sirf 2B mein"},
  {"id": "e", "label": "Suppliers ko follow-up, IMS action"},
  {"id": "f", "label": "Sirf matched + eligible ITC GSTR-3B mein", "kind": "end"}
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
Excel mein: `GSTIN & "-" & Invoice No` ka key column, phir XLOOKUP se doosri sheet mein match; difference column.

## H – Haath se karo
1. Practice data: 15 purchase invoices ki Sheet banao (GSTIN, invoice no., date, taxable value, CGST, SGST, IGST).
2. Usi ka ek "GSTR-2B" version banao jismein 3 invoices missing aur 2 ka amount alag ho.
3. XLOOKUP se reconcile karo aur mismatch report banao.
4. 15 mein se blocked credits pehchano (car, staff lunch, gift).
5. Eligible ITC nikalo aur output tax se set-off karke cash payable batao.

## J – Summary
- ITC = output tax − eligible input tax; utilisation order ka dhyaan.
- Sharten: invoice, receipt, 2B mein, supplier ne bhara, time limit, 180 din payment.
- Blocked credits (17(5)) aur common credit reversal.
- Har mahine books vs GSTR-2B / IMS reconcile; sirf matched ITC claim.

## O – Aage kya
Ab e-invoicing aur e-way bill: invoice IRP pe kaise register hota hai aur maal le jaane ke rules.
===en===
## S – Story: ₹4 lakh of credit that never existed
A Pune manufacturing company claimed ITC all year based on its purchase invoices. The audit found that 3 suppliers hadn't filed GSTR-1 at all, one supplier's registration had been cancelled, and some expenses (a car for staff, a party) were blocked credits. ₹4 lakh of ITC had to be paid back with interest. ITC is your money, but only when the conditions are met.

**After this lesson you'll understand how ITC works, the Section 16 conditions, blocked credits, reconciliation with GSTR-2B / IMS, and reversals.**

## A – Analogy: the ration-card share
You get your ration share only if your name is on the list. You get ITC only if the supplier's invoice is on your GSTR-2B "list" and the other conditions are met.

## M – Chunk 1: Calculating ITC
- Output tax (on sales) − input tax (on eligible purchases) = what you pay in cash.
- Example: GST on sales ₹1,80,000; GST on eligible purchases ₹1,20,000 → cash ₹60,000.
- **Utilisation order:** IGST credit goes first against IGST, then CGST / SGST liability; CGST credit can't pay SGST (or vice versa).

## M – Chunk 2: ITC conditions (Section 16)
```mindmap
{
 "center": "When you get ITC",
 "branches": [
  {"label": "Document", "children": ["A valid tax invoice / debit note"]},
  {"label": "Receipt", "children": ["Goods / services received"]},
  {"label": "GSTR-2B", "children": ["The invoice shows in 2B"]},
  {"label": "Supplier", "children": ["Paid the tax, filed the return"]},
  {"label": "Time limit", "children": ["By the year's GSTR-3B (30 Nov)"]},
  {"label": "Payment", "children": ["Supplier paid within 180 days"]}
 ]
}
```
If the supplier isn't paid within 180 days, the ITC must be reversed (you can reclaim it after paying).

## M – Chunk 3: Blocked credits (Section 17(5)) and reversals
| Blocked (generally) | Exception example |
|---|---|
| Motor vehicles (up to 13 seats) | A business in those vehicles (dealer, taxi, training) |
| Food, catering, beauty, health services | Required by law (e.g. a factory canteen) |
| Club membership, health / life insurance | Required by law |
| House / building construction (own use) | Plant and machinery |
| Personal use, gifts, free samples | — |
| Purchases by a composition taxpayer | — |
With both exempt and taxable supplies, common credit is reversed in proportion (Rules 42 / 43).

```callout
{"kind": "remember", "title": "IMS: the Invoice Management System", "body": "In the portal's IMS you can Accept, Reject or keep Pending each supplier invoice; GSTR-2B is built from that. Reject wrong invoices, keep doubtful ones pending, and don't take ITC for anything not in 2B. A mismatch can even block GSTR-3B filing."}
```

## M – Chunk 4: Monthly reconciliation
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Export the purchase register (books)", "kind": "start"},
  {"id": "b", "label": "Download GSTR-2B (Excel / JSON)"},
  {"id": "c", "label": "Match by GSTIN + invoice no. + amount"},
  {"id": "d", "label": "Mismatch list: missing, amount differs, only in 2B"},
  {"id": "e", "label": "Follow up with suppliers, act in IMS"},
  {"id": "f", "label": "Only matched + eligible ITC in GSTR-3B", "kind": "end"}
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
In Excel: a key column of `GSTIN & "-" & Invoice No`, then XLOOKUP to match against the other sheet; a difference column.

## H – Hands-on
1. Practice data: a Sheet of 15 purchase invoices (GSTIN, invoice no., date, taxable value, CGST, SGST, IGST).
2. Make a "GSTR-2B" version with 3 invoices missing and 2 with different amounts.
3. Reconcile with XLOOKUP and build a mismatch report.
4. Identify the blocked credits among the 15 (a car, staff lunch, gifts).
5. Work out eligible ITC, set it off against output tax and state the cash payable.

## J – Summary
- ITC = output tax − eligible input tax; mind the utilisation order.
- Conditions: invoice, receipt, in 2B, supplier paid, time limit, 180-day payment.
- Blocked credits (17(5)) and common-credit reversal.
- Reconcile books vs GSTR-2B / IMS every month; claim only matched ITC.

## O – What's next
Now e-invoicing and e-way bills: how invoices are registered on the IRP, and the rules for moving goods.
===cheat-hi===
**ITC**

- Cash = output tax − eligible ITC
- IGST credit pehle; CGST ↔ SGST cross nahi
- Sharten: invoice · receipt · 2B · supplier ne bhara · time · 180 din payment
- Blocked 17(5): car, food, club, insurance, personal, gifts
- IMS: accept / reject / pending → GSTR-2B
- Har mahine books vs 2B reconcile (XLOOKUP)
===cheat-en===
**ITC**

- Cash = output tax − eligible ITC
- IGST credit first; no CGST ↔ SGST cross-use
- Conditions: invoice · receipt · in 2B · supplier paid · time · 180-day payment
- Blocked 17(5): cars, food, clubs, insurance, personal use, gifts
- IMS: accept / reject / pending → GSTR-2B
- Reconcile books vs 2B monthly (XLOOKUP)
===questions===
Q: Supplier ki invoice aapke GSTR-2B mein nahi hai. Kya karein? || A supplier's invoice isn't in your GSTR-2B. What do you do?
- ITC le lo, baad mein dekhenge || Take the ITC anyway, sort it out later
* ITC mat lo, supplier ko GSTR-1 file karne ko kaho || Don't take the ITC; ask the supplier to file GSTR-1
- Invoice delete kar do || Delete the invoice
> 2B mein invoice hona ITC ki zaroori shart hai. || The invoice appearing in 2B is a key ITC condition.

Q: Company ne staff ke liye 5-seater car li. ITC? || A company bought a 5-seater car for staff. ITC?
- Poora milega || Fully available
* Aam taur pe blocked (Section 17(5)) || Generally blocked (Section 17(5))
- Double milega || Available twice over
> 13 seats tak ki motor vehicles ka ITC blocked hai, kuch exceptions chhod ke. || ITC on motor vehicles up to 13 seats is blocked, barring some exceptions.

Q: Sales pe GST ₹2,00,000, eligible ITC ₹1,50,000. Cash mein kitna? || GST on sales ₹2,00,000, eligible ITC ₹1,50,000. Cash payable?
* ₹50,000 || ₹50,000
- ₹3,50,000 || ₹3,50,000
- ₹2,00,000 || ₹2,00,000
> Output tax − eligible ITC = ₹50,000. || Output tax − eligible ITC = ₹50,000.

---
title: GST basics, registration aur returns
type: text
minutes: 15
free: true
---
===hi===
## S – Story: ek mahine ki der, saal bhar ka sirdard
Surat ki ek textile trader ki accountant ne ek mahine GSTR-1 der se file kiya. Nateeja: late fee, interest, aur unke 8 bade buyers ko us mahine ka input tax credit (ITC) GSTR-2B mein nahi dikha. Do buyers ne agla order rok diya. GST sirf tax bharna nahi: aapki filing se aapke customers ka paisa bhi juda hai.

**Is lesson ke baad aap GST kaise kaam karta hai, CGST / SGST / IGST, GST 2.0 ke rate slabs, registration kab zaroori hai, aur GSTR-1, GSTR-3B, GSTR-9 jaise main returns samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "GST to customer deta hai, phir business ka kya lena-dena?"},
  {"character": "guru", "mood": "explaining", "say": "Business collect karke sarkar ko deta hai, aur khareed pe diya GST wapas credit leta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab har step pe hisaab?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Isiliye GST Executive ki demand hamesha rehti hai."}
 ]
}
```

## A – Analogy: relay race ka baton
GST ek relay race hai. Har business (manufacturer, wholesaler, retailer) baton (tax) aage badhata hai: jo tax usne khareed pe diya, wo credit leta hai aur sirf apni "value addition" pe tax bharta hai. Aakhir mein poora tax consumer deta hai.

## M – Chunk 1: GST ka dhaancha
| Supply | Tax | Kisko jaata hai |
|---|---|---|
| Same state ke andar (intra-state) | CGST + SGST / UTGST | Centre + State |
| Ek state se doosre (inter-state), import | IGST | Centre (phir baantwara) |
- **GST 2.0 (22 Sep 2025 se):** main slabs 5% aur 18%, kuch luxury / demerit items pe 40%, aur zaroori cheezon pe 0% / exempt. Purane 12% aur 28% slabs hata diye gaye.
- **HSN / SAC code:** goods ke liye HSN, services ke liye SAC; rate code se tay hota hai.
- **Place of supply** tay karta hai CGST+SGST lagega ya IGST.

## M – Chunk 2: Registration kab zaroori
- Aggregate turnover limit (zyada tar states): goods ₹40 lakh, services ₹20 lakh; kuch special category states mein kam.
- Turnover se pehle hi zaroori: inter-state supply of goods, e-commerce seller (kuch chhoot ke saath), casual taxable person, reverse charge wala, input service distributor.
- **Composition scheme:** chhote business (goods ₹1.5 crore tak) kam rate pe tax, par ITC nahi aur inter-state supply nahi.
- GSTIN 15 digits: state code (2) + PAN (10) + entity no. + Z + check digit.

```callout
{"kind": "warning", "title": "Rules badalte rehte hain", "body": "GST rates, thresholds aur due dates GST Council aur CBIC ke notifications se badalte hain. Is course ke numbers Dec 2026 tak ke hain; kaam karne se pehle hamesha gst.gov.in aur cbic-gst.gov.in pe latest check karo."}
```

## M – Chunk 3: Main returns
| Return | Kya hai | Kab (normal taxpayer) |
|---|---|---|
| GSTR-1 | Outward supplies (sales) ki details | Monthly: agle mahine ki 11 tareekh; QRMP: quarterly (IFF optional monthly) |
| GSTR-2B | Auto-generated ITC statement (suppliers ke GSTR-1 se) | Har mahine 14 tareekh tak |
| GSTR-3B | Summary return + tax payment | Monthly: 20 tareekh; QRMP: 22 / 24 |
| GSTR-9 | Annual return | 31 December (agle saal) |
| CMP-08 / GSTR-4 | Composition taxpayers | Quarterly / annual |
QRMP scheme: ₹5 crore tak turnover wale quarterly return de sakte hain, par tax monthly (PMT-06) bharte hain.

## M – Chunk 4: Monthly cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Mahine bhar ki sales aur purchase invoices", "kind": "start"},
  {"id": "b", "label": "GSTR-1 file (11 tareekh)"},
  {"id": "c", "label": "GSTR-2B / IMS se purchases reconcile"},
  {"id": "d", "label": "Tax liability − eligible ITC = cash payable"},
  {"id": "e", "label": "GSTR-3B file + payment (20 tareekh)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
GSTR-3B mein GSTR-1 se aayi liability ab badalna mushkil hai (portal pe kai fields lock hote hain), isliye GSTR-1 sahi bharna sabse zaroori.

## H – Haath se karo
1. gst.gov.in pe "Search Taxpayer" se 3 companies ka GSTIN daal ke status aur filing history dekho.
2. 5 products / services ke HSN / SAC code aur GST rate dhoondho (CBIC rate finder).
3. 3 transactions likho (intra-state, inter-state, export) aur batao CGST+SGST ya IGST.
4. Ek business ke liye decide karo: registration zaroori hai ya nahi, regular ya composition.
5. Ek mahine ka GST calendar banao: GSTR-1, 2B, 3B ki dates.

## J – Summary
- GST = value addition pe tax; CGST+SGST (intra), IGST (inter-state / import).
- GST 2.0: 5%, 18%, 40% (+ 0% / exempt), 22 Sep 2025 se.
- Registration: ₹40 L goods / ₹20 L services (zyada tar states) ya kuch cases mein turant.
- GSTR-1 (11), GSTR-2B (14), GSTR-3B (20), GSTR-9 (annual); QRMP chhote business ke liye.

## O – Aage kya
Agle lesson mein input tax credit: kaunsa credit milta hai, kaunsa nahi, aur GSTR-2B se reconcile kaise karein.
===en===
## S – Story: one month late, a year of headaches
A Surat textile trader's accountant filed GSTR-1 a month late. The result: a late fee, interest, and that month's input tax credit (ITC) didn't show up in GSTR-2B for 8 of their big buyers. Two buyers held back their next order. GST isn't just paying tax: your filing affects your customers' money too.

**After this lesson you'll understand how GST works, CGST / SGST / IGST, the GST 2.0 rate slabs, when registration is required, and the main returns such as GSTR-1, GSTR-3B and GSTR-9.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The customer pays GST, so what's it got to do with the business?"},
  {"character": "guru", "mood": "explaining", "say": "The business collects it and pays the government, and takes credit for the GST it paid on purchases."},
  {"character": "chintu", "mood": "surprised", "say": "So there's an account at every step?"},
  {"character": "guru", "mood": "happy", "say": "Yes. That's why GST Executives are always in demand."}
 ]
}
```

## A – Analogy: the relay baton
GST is a relay race. Each business (manufacturer, wholesaler, retailer) passes the baton (the tax) on: it takes credit for the tax it paid on purchases and pays tax only on its own "value addition". In the end, the consumer bears the full tax.

## M – Chunk 1: The structure of GST
| Supply | Tax | Goes to |
|---|---|---|
| Within the same state (intra-state) | CGST + SGST / UTGST | Centre + State |
| From one state to another (inter-state), imports | IGST | Centre (then shared) |
- **GST 2.0 (from 22 Sep 2025):** main slabs of 5% and 18%, 40% on some luxury / demerit items, and 0% / exempt for essentials. The old 12% and 28% slabs were removed.
- **HSN / SAC codes:** HSN for goods, SAC for services; the code decides the rate.
- **Place of supply** decides whether CGST+SGST or IGST applies.

## M – Chunk 2: When registration is required
- Aggregate turnover threshold (most states): ₹40 lakh for goods, ₹20 lakh for services; lower in some special-category states.
- Required regardless of turnover: inter-state supply of goods, e-commerce sellers (with some exemptions), casual taxable persons, those liable under reverse charge, input service distributors.
- **Composition scheme:** small businesses (goods up to ₹1.5 crore) pay tax at a lower rate, but get no ITC and can't make inter-state supplies.
- A GSTIN has 15 characters: state code (2) + PAN (10) + entity no. + Z + check digit.

```callout
{"kind": "warning", "title": "The rules keep changing", "body": "GST rates, thresholds and due dates change through GST Council and CBIC notifications. This course's numbers are as of Dec 2026; always check the latest on gst.gov.in and cbic-gst.gov.in before you act."}
```

## M – Chunk 3: The main returns
| Return | What it is | When (normal taxpayer) |
|---|---|---|
| GSTR-1 | Details of outward supplies (sales) | Monthly: the 11th of the next month; QRMP: quarterly (optional monthly IFF) |
| GSTR-2B | Auto-generated ITC statement (from suppliers' GSTR-1) | By the 14th of each month |
| GSTR-3B | Summary return + tax payment | Monthly: the 20th; QRMP: 22nd / 24th |
| GSTR-9 | Annual return | 31 December (of the next year) |
| CMP-08 / GSTR-4 | Composition taxpayers | Quarterly / annual |
QRMP scheme: businesses with turnover up to ₹5 crore can file returns quarterly, but pay tax monthly (PMT-06).

## M – Chunk 4: The monthly cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "The month's sales and purchase invoices", "kind": "start"},
  {"id": "b", "label": "File GSTR-1 (the 11th)"},
  {"id": "c", "label": "Reconcile purchases with GSTR-2B / IMS"},
  {"id": "d", "label": "Tax liability − eligible ITC = cash payable"},
  {"id": "e", "label": "File GSTR-3B + pay (the 20th)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
The liability that flows from GSTR-1 into GSTR-3B is now hard to change (several fields are locked on the portal), so getting GSTR-1 right matters most.

## H – Hands-on
1. Use "Search Taxpayer" on gst.gov.in to look up 3 companies' GSTINs, their status and filing history.
2. Find the HSN / SAC code and GST rate for 5 products / services (CBIC rate finder).
3. Write 3 transactions (intra-state, inter-state, export) and say whether CGST+SGST or IGST applies.
4. For one business, decide: is registration required, regular or composition?
5. Build a one-month GST calendar: GSTR-1, 2B and 3B dates.

## J – Summary
- GST = tax on value addition; CGST+SGST (intra), IGST (inter-state / imports).
- GST 2.0: 5%, 18%, 40% (+ 0% / exempt), from 22 Sep 2025.
- Registration: ₹40 L goods / ₹20 L services (most states), or immediately in some cases.
- GSTR-1 (11th), GSTR-2B (14th), GSTR-3B (20th), GSTR-9 (annual); QRMP for small businesses.

## O – What's next
Next lesson is input tax credit: which credit you get, which you don't, and how to reconcile with GSTR-2B.
===cheat-hi===
**GST basics**

- Intra-state: CGST + SGST · Inter-state / import: IGST
- GST 2.0 (22 Sep 2025): 5% · 18% · 40% (+0%)
- Registration: ₹40 L goods / ₹20 L services (zyada tar states)
- GSTIN: state (2) + PAN (10) + entity + Z + check
- GSTR-1: 11 · GSTR-2B: 14 · GSTR-3B: 20 · GSTR-9: 31 Dec
- QRMP: ₹5 cr tak, quarterly return, monthly tax
===cheat-en===
**GST basics**

- Intra-state: CGST + SGST · Inter-state / imports: IGST
- GST 2.0 (22 Sep 2025): 5% · 18% · 40% (+0%)
- Registration: ₹40 L goods / ₹20 L services (most states)
- GSTIN: state (2) + PAN (10) + entity + Z + check
- GSTR-1: 11th · GSTR-2B: 14th · GSTR-3B: 20th · GSTR-9: 31 Dec
- QRMP: up to ₹5 cr, quarterly returns, monthly tax
===questions===
Q: Maharashtra ka seller Karnataka ke buyer ko maal bechta hai. Kaunsa GST? || A Maharashtra seller sells goods to a Karnataka buyer. Which GST applies?
- CGST + SGST || CGST + SGST
* IGST || IGST
- Koi GST nahi || No GST
> Inter-state supply pe IGST lagta hai. || Inter-state supplies attract IGST.

Q: GST 2.0 (22 Sep 2025 se) ke main slabs? || The main slabs under GST 2.0 (from 22 Sep 2025)?
- 5%, 12%, 18%, 28% || 5%, 12%, 18%, 28%
* 5% aur 18%, kuch items pe 40% || 5% and 18%, with 40% on some items
- Sirf 18% || Only 18%
> 12% aur 28% slabs hata diye gaye. || The 12% and 28% slabs were removed.

Q: Sales ki invoice-wise details kis return mein jaati hain? || Which return carries invoice-wise sales details?
* GSTR-1 || GSTR-1
- GSTR-2B || GSTR-2B
- GSTR-9 || GSTR-9
> GSTR-1 outward supplies ka return hai; isi se buyers ka GSTR-2B banta hai. || GSTR-1 is the outward-supplies return; buyers' GSTR-2B is built from it.

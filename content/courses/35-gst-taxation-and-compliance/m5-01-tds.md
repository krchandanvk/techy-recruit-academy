---
title: TDS: kaatna, jama karna, return
type: text
minutes: 14
free: false
---
===hi===
## S – Story: vendor ka TDS, company pe bojh
Ek startup ne saal bhar freelancers aur contractors ko poora payment diya, TDS kaata hi nahi. Notice aaya: jitna TDS kaatna tha, wo company se, interest ke saath, aur kuch kharchon ka deduction bhi rok diya gaya. Jo kaam ek column aur ek challan se hota, wo lakhon ka nuksaan bana.

**Is lesson ke baad aap TDS kya hai, naye Act mein section structure, common payments ke rates, deposit aur return dates, aur PAN na hone ka asar samjhoge.**

## A – Analogy: kuen se paani nikalte waqt hissa
Payment ke source pe hi tax ka chhota hissa kaat ke sarkar ko de diya jaata hai, taaki baad mein sab ek saath na bharna pade aur sarkar ko pata rahe kisko kitna mila.

## M – Chunk 1: Naye Act mein TDS
- Income-tax Act 2025 (1 April 2026 se): purane alag sections (192 salary, 194C contractor, 194J professional, 194I rent...) ab **section 392** (salary) aur **section 393** (baaki payments, table ke roop mein) mein; TCS **section 394** mein.
- 1 April 2026 se pehle ke payment / credit pe purana Act; uske baad naya.
- Rates zyada tar pehle jaise; returns aur certificates ke form numbers naye.
- Interview aur kaam mein dono naam aayenge: "194C ab 393 ki table mein".

## M – Chunk 2: Common payments (rates, broad)
| Payment | Purana section | Rate (aam taur pe) |
|---|---|---|
| Salary | 192 | Slab rate ke hisaab se |
| Contractor | 194C | 1% individual / HUF, 2% others |
| Professional / technical fees | 194J | 10% (technical services 2%) |
| Rent (land / building) | 194I | 10% (plant / machinery 2%) |
| Commission / brokerage | 194H | 2% |
Har payment type ki threshold hoti hai (us se kam pe TDS nahi). Latest rates aur thresholds hamesha income tax portal / TDS rate chart se check karo.

```callout
{"kind": "warning", "title": "PAN nahi to zyada TDS", "body": "Deductee ka PAN na ho ya inoperative ho (Aadhaar se linked nahi) to TDS normal se zyada rate (aksar 20%) pe kaatna pad sakta hai. Payment se pehle PAN verify karo."}
```

## M – Chunk 3: TDS ka monthly / quarterly cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Payment / credit: section aur rate pehchano", "kind": "start"},
  {"id": "b", "label": "TDS kaato, net payment karo"},
  {"id": "c", "label": "Agle mahine ki 7 tareekh tak challan se jama (March: 30 April)"},
  {"id": "d", "label": "Quarterly TDS return file (TAN se)"},
  {"id": "e", "label": "Deductee ko TDS certificate", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- Quarterly return dates (aam taur pe): Q1 31 Jul, Q2 31 Oct, Q3 31 Jan, Q4 31 May.
- Deductor ke paas **TAN** hona zaroori.
- Der se kaatna / jama karna = interest; return late = late fee.

## M – Chunk 4: Practical kaam
- Vendor master mein PAN, section, rate, threshold column.
- Har bill pe TDS entry (Tally / Zoho mein automatic).
- Mahine ke ant mein TDS payable report → challan.
- Deductee ki taraf se: Form 26AS / AIS mein credit dikha ya nahi, check.

## H – Haath se karo
1. 10 payments ki list banao (salary, contractor, CA fees, rent, commission) aur section (purana + naya) aur rate likho.
2. Har payment ka TDS aur net amount Sheet mein nikalo.
3. Ek quarter ka TDS calendar banao: deposit dates aur return date.
4. Ek vendor ka PAN missing ho to TDS kitna, calculate karo.
5. incometax.gov.in pe Income-tax Act 1961 → 2025 section mapping tool / FAQ dekho aur 5 mapping likho.

## J – Summary
- TDS = source pe tax; naye Act mein section 392 (salary), 393 (others), 394 (TCS).
- Common rates: contractor 1/2%, professional 10% (technical 2%), rent 10/2%.
- Deposit agle mahine 7 tak (March: 30 April); quarterly return; certificate.
- TAN, PAN verify, threshold ka dhyaan; der = interest + late fee.

## O – Aage kya
Aakhri module: ROC basics: company ki annual filings.
===en===
## S – Story: a vendor's TDS, the company's burden
A startup paid freelancers and contractors in full all year and never deducted TDS. A notice arrived: the TDS that should have been deducted was demanded from the company with interest, and deductions for some expenses were disallowed too. What a column and a challan would have handled became a loss of lakhs.

**After this lesson you'll understand what TDS is, the section structure under the new Act, rates for common payments, deposit and return dates, and the effect of a missing PAN.**

## A – Analogy: taking a share as water is drawn
A small part of the tax is deducted at the source of the payment and passed to the government, so it isn't all due at once later and the government knows who got how much.

## M – Chunk 1: TDS under the new Act
- Income-tax Act 2025 (from 1 April 2026): the old separate sections (192 salary, 194C contractors, 194J professionals, 194I rent...) now sit in **section 392** (salary) and **section 393** (other payments, as a table); TCS is in **section 394**.
- Payments / credits before 1 April 2026 follow the old Act; after that, the new one.
- Rates are mostly as before; return and certificate form numbers are new.
- You'll hear both names at work and in interviews: "194C is now in the 393 table".

## M – Chunk 2: Common payments (rates, broadly)
| Payment | Old section | Rate (generally) |
|---|---|---|
| Salary | 192 | As per slab rates |
| Contractor | 194C | 1% individual / HUF, 2% others |
| Professional / technical fees | 194J | 10% (technical services 2%) |
| Rent (land / building) | 194I | 10% (plant / machinery 2%) |
| Commission / brokerage | 194H | 2% |
Each payment type has a threshold (no TDS below it). Always check the latest rates and thresholds on the income tax portal / a TDS rate chart.

```callout
{"kind": "warning", "title": "No PAN, higher TDS", "body": "If the deductee has no PAN, or it's inoperative (not linked to Aadhaar), TDS may have to be deducted at a higher rate (often 20%). Verify the PAN before paying."}
```

## M – Chunk 3: The TDS monthly / quarterly cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Payment / credit: identify section and rate", "kind": "start"},
  {"id": "b", "label": "Deduct TDS, pay the net amount"},
  {"id": "c", "label": "Deposit by challan by the 7th of next month (March: 30 April)"},
  {"id": "d", "label": "File the quarterly TDS return (with TAN)"},
  {"id": "e", "label": "TDS certificate to the deductee", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- Quarterly return dates (generally): Q1 31 Jul, Q2 31 Oct, Q3 31 Jan, Q4 31 May.
- The deductor must have a **TAN**.
- Deducting / depositing late = interest; a late return = a late fee.

## M – Chunk 4: The practical work
- PAN, section, rate and threshold columns in the vendor master.
- A TDS entry on every bill (automatic in Tally / Zoho).
- A TDS-payable report at month-end → challan.
- On the deductee's side: check the credit shows in Form 26AS / AIS.

## H – Hands-on
1. List 10 payments (salary, contractors, CA fees, rent, commission) with their section (old + new) and rate.
2. Calculate each payment's TDS and net amount in a Sheet.
3. Build one quarter's TDS calendar: deposit dates and the return date.
4. Calculate the TDS if a vendor's PAN is missing.
5. Look at the Income-tax Act 1961 → 2025 section-mapping tool / FAQ on incometax.gov.in and write down 5 mappings.

## J – Summary
- TDS = tax at source; under the new Act section 392 (salary), 393 (others), 394 (TCS).
- Common rates: contractors 1/2%, professionals 10% (technical 2%), rent 10/2%.
- Deposit by the 7th of next month (March: 30 April); quarterly returns; certificates.
- TAN, verified PANs, thresholds; late = interest + late fee.

## O – What's next
The last module: ROC basics: a company's annual filings.
===cheat-hi===
**TDS**

- Naya Act: 392 salary · 393 others · 394 TCS
- 194C contractor 1% / 2% · 194J 10% (technical 2%)
- 194I rent 10% / 2% · 194H commission 2%
- PAN nahi / inoperative → zyada TDS (aksar 20%)
- Deposit: agle mahine 7 (March: 30 Apr)
- Returns: 31 Jul · 31 Oct · 31 Jan · 31 May
===cheat-en===
**TDS**

- New Act: 392 salary · 393 others · 394 TCS
- 194C contractors 1% / 2% · 194J 10% (technical 2%)
- 194I rent 10% / 2% · 194H commission 2%
- No / inoperative PAN → higher TDS (often 20%)
- Deposit: by the 7th of next month (March: 30 Apr)
- Returns: 31 Jul · 31 Oct · 31 Jan · 31 May
===questions===
Q: Income-tax Act 2025 mein salary ke alawa baaki TDS kis section mein? || Under the Income-tax Act 2025, which section covers TDS other than salary?
- Section 194 || Section 194
* Section 393 || Section 393
- Section 80C || Section 80C
> Purane 194-series ke payments ab section 393 ki table mein. || The old 194-series payments are now in the section 393 table.

Q: CA ko ₹1,00,000 professional fees (purana 194J). TDS? || ₹1,00,000 professional fees to a CA (old 194J). TDS?
* ₹10,000 || ₹10,000
- ₹1,000 || ₹1,000
- ₹30,000 || ₹30,000
> Professional fees pe aam taur pe 10%. || Professional fees generally attract 10%.

Q: May mein kaata TDS kab tak jama karna hai? || By when must TDS deducted in May be deposited?
- 31 May || 31 May
* 7 June || 7 June
- 31 March || 31 March
> Agle mahine ki 7 tareekh tak (March ka TDS 30 April tak). || By the 7th of the next month (March's TDS by 30 April).

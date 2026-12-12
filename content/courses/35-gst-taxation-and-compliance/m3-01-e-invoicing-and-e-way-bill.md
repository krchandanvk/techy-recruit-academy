---
title: E-invoicing aur e-way bill
type: text
minutes: 13
free: false
---
===hi===
## S – Story: truck rasta mein ruka
Ahmedabad se Indore ja raha ₹6 lakh ka maal check post pe rok diya gaya: e-way bill mein gaadi ka number purana tha (transporter ne gaadi badli thi, Part B update nahi kiya). Penalty aur 2 din ki der; customer ka production ruka. Ek line update karna bhool gaye, bhaari pad gaya.

**Is lesson ke baad aap e-invoicing (IRN, QR code), kis pe laagu hai, e-way bill kab chahiye, Part A / B aur validity samjhoge.**

## A – Analogy: train ka ticket aur PNR
E-invoice ek PNR jaisa hai: invoice sarkar ke system (IRP) pe register hoti hai aur use ek unique number (IRN) milta hai. E-way bill maal ka travel ticket hai: kahan se, kahan, kis gaadi mein.

## M – Chunk 1: E-invoicing
- Kis pe laagu: B2B invoices, exports, credit / debit notes, un businesses pe jinka kisi bhi saal ka aggregate turnover ₹5 crore se zyada raha ho (2017-18 se).
- B2C invoices pe e-invoice nahi (bade businesses ke liye dynamic QR code ke alag rules).
- Process: ERP / billing software → JSON → **IRP** (Invoice Registration Portal) → IRN + signed QR → invoice pe print.
- IRP se data GSTR-1 mein auto-fill aur e-way bill Part A bhi.
- Bade taxpayers (₹10 crore+ AATO) ko invoice date ke 30 din ke andar IRP pe report karna; der se = invalid invoice.

```callout
{"kind": "warning", "title": "Bina IRN ki invoice", "body": "Jis business pe e-invoicing laagu hai, uski B2B invoice bina IRN ke valid nahi maani jaati: buyer ko ITC mein dikkat aur aap pe penalty. Cancel 24 ghante ke andar hi ho sakta hai; uske baad credit note."}
```

## M – Chunk 2: E-way bill kab chahiye
| Situation | Zaroori? |
|---|---|
| Maal ki value ₹50,000 se zyada, movement (sale, transfer, job work) | Haan |
| Inter-state job work / handicraft | Value kam ho tab bhi (kuch cases) |
| Exempt goods (jaise kuch fresh food) | Aam taur pe nahi |
| Services | Nahi (sirf goods ke liye) |
State-wise intra-state limits alag ho sakti hain: state ke rules check karo.

## M – Chunk 3: Part A, Part B aur validity
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Part A: GSTINs, invoice, HSN, value, place", "kind": "start"},
  {"id": "b", "label": "Part B: gaadi number / transporter ID"},
  {"id": "c", "label": "EWB number generate"},
  {"id": "d", "label": "Gaadi badli? Part B update karo"},
  {"id": "e", "label": "Validity: ~200 km / din (normal cargo)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- Validity khatam hone se pehle (8 ghante pehle / baad ki window mein) extend kar sakte ho.
- E-way bill bhi 24 ghante mein cancel ho sakta hai, agar check nahi hua.

## M – Chunk 4: Practical checklist
- Har B2B invoice: buyer ka GSTIN active hai? (portal pe check)
- HSN sahi, place of supply sahi, rate sahi (GST 2.0 ke baad naye rates).
- E-invoice ka QR invoice pe; e-way bill ki copy driver ke paas (ya number).
- Software (Tally, Zoho Books, ClearTax) se direct IRP / EWB integration.

## H – Haath se karo
1. einvoice1.gst.gov.in aur ewaybillgst.gov.in ke sandbox / user manuals padho; steps likho.
2. Ek B2B invoice ka JSON fields ka checklist banao (seller, buyer, items, HSN, tax).
3. 5 scenarios mein decide karo: e-invoice chahiye? e-way bill chahiye?
4. 450 km ke inter-state transport ke liye e-way bill validity nikalo.
5. Gaadi beech mein badle to kya karna hai, steps likho.

## J – Summary
- E-invoice: ₹5 cr+ turnover wale businesses ke B2B / export; IRP → IRN + QR.
- ₹10 cr+ AATO: 30 din mein report; cancel 24 ghante mein.
- E-way bill: goods ₹50,000+ movement; Part A + Part B.
- Validity ~200 km / din; gaadi badle to Part B update.

## O – Aage kya
Ab mini project: ek mahine ka GSTR-1 aur GSTR-3B practice data pe.
===en===
## S – Story: the truck stopped on the road
₹6 lakh of goods travelling from Ahmedabad to Indore was stopped at a checkpoint: the e-way bill had the old vehicle number (the transporter had switched trucks and nobody updated Part B). A penalty and a 2-day delay; the customer's production stopped. Forgetting to update one line proved expensive.

**After this lesson you'll understand e-invoicing (IRN, QR code), who it applies to, when an e-way bill is needed, Part A / B and validity.**

## A – Analogy: a train ticket and PNR
An e-invoice is like a PNR: the invoice is registered on the government's system (the IRP) and gets a unique number (the IRN). An e-way bill is the goods' travel ticket: from where, to where, in which vehicle.

## M – Chunk 1: E-invoicing
- Applies to: B2B invoices, exports and credit / debit notes of businesses whose aggregate turnover exceeded ₹5 crore in any year (from 2017-18).
- No e-invoice on B2C invoices (large businesses have separate dynamic QR code rules).
- Process: ERP / billing software → JSON → **IRP** (Invoice Registration Portal) → IRN + signed QR → printed on the invoice.
- IRP data auto-fills GSTR-1 and the e-way bill's Part A.
- Large taxpayers (₹10 crore+ AATO) must report to the IRP within 30 days of the invoice date; late = invalid invoice.

```callout
{"kind": "warning", "title": "An invoice without an IRN", "body": "For a business covered by e-invoicing, a B2B invoice without an IRN isn't treated as valid: the buyer has ITC trouble and you face a penalty. Cancellation is possible only within 24 hours; after that, use a credit note."}
```

## M – Chunk 2: When an e-way bill is needed
| Situation | Required? |
|---|---|
| Goods worth over ₹50,000 moving (sale, transfer, job work) | Yes |
| Inter-state job work / handicrafts | Even below that value (some cases) |
| Exempt goods (like some fresh food) | Generally no |
| Services | No (goods only) |
Intra-state limits can differ by state: check the state's rules.

## M – Chunk 3: Part A, Part B and validity
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Part A: GSTINs, invoice, HSN, value, places", "kind": "start"},
  {"id": "b", "label": "Part B: vehicle number / transporter ID"},
  {"id": "c", "label": "EWB number generated"},
  {"id": "d", "label": "Vehicle changed? Update Part B"},
  {"id": "e", "label": "Validity: ~200 km / day (normal cargo)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- You can extend validity around expiry (within the 8-hour window before / after).
- An e-way bill can also be cancelled within 24 hours, if it hasn't been verified.

## M – Chunk 4: A practical checklist
- Every B2B invoice: is the buyer's GSTIN active? (check on the portal)
- Correct HSN, place of supply and rate (new rates after GST 2.0).
- The e-invoice QR on the invoice; the e-way bill copy (or number) with the driver.
- Direct IRP / EWB integration from software (Tally, Zoho Books, ClearTax).

## H – Hands-on
1. Read the sandbox / user manuals on einvoice1.gst.gov.in and ewaybillgst.gov.in; write down the steps.
2. Build a checklist of JSON fields for a B2B invoice (seller, buyer, items, HSN, tax).
3. Decide for 5 scenarios: is an e-invoice needed? an e-way bill?
4. Work out the e-way bill validity for 450 km of inter-state transport.
5. Write the steps for when the vehicle changes mid-way.

## J – Summary
- E-invoice: B2B / exports of businesses with ₹5 cr+ turnover; IRP → IRN + QR.
- ₹10 cr+ AATO: report within 30 days; cancel within 24 hours.
- E-way bill: goods movement over ₹50,000; Part A + Part B.
- Validity ~200 km / day; update Part B when the vehicle changes.

## O – What's next
Now a mini project: one month of GSTR-1 and GSTR-3B on practice data.
===cheat-hi===
**E-invoice aur e-way bill**

- E-invoice: ₹5 cr+ turnover · B2B, export, CN / DN
- ERP → JSON → IRP → IRN + QR
- ₹10 cr+ AATO: 30 din mein report · cancel 24 ghante
- E-way bill: goods ₹50,000+ movement
- Part A (invoice) + Part B (gaadi)
- ~200 km / din validity · gaadi badle → Part B update
===cheat-en===
**E-invoice and e-way bill**

- E-invoice: ₹5 cr+ turnover · B2B, exports, CN / DN
- ERP → JSON → IRP → IRN + QR
- ₹10 cr+ AATO: report within 30 days · cancel within 24 hours
- E-way bill: goods movement over ₹50,000
- Part A (invoice) + Part B (vehicle)
- ~200 km / day validity · vehicle changes → update Part B
===questions===
Q: E-invoice ka unique number kya kehlata hai? || What is an e-invoice's unique number called?
* IRN || IRN
- GSTIN || GSTIN
- HSN || HSN
> IRP har registered invoice ko IRN aur signed QR deta hai. || The IRP gives every registered invoice an IRN and a signed QR.

Q: Raaste mein gaadi badal gayi. E-way bill mein kya karein? || The vehicle changed mid-route. What do you do in the e-way bill?
- Naya invoice banao || Make a new invoice
* Part B mein naya gaadi number update karo || Update the new vehicle number in Part B
- Kuch nahi || Nothing
> Part B gaadi ki detail hai; galat ho to penalty lag sakti hai. || Part B holds the vehicle details; if wrong, a penalty can apply.

Q: E-way bill kis pe zaroori nahi? || What doesn't need an e-way bill?
- ₹80,000 ka maal ek state se doosre || ₹80,000 of goods moving between states
* Consultancy service || A consultancy service
- ₹2 lakh ki machine ka transfer || Transferring a ₹2 lakh machine
> E-way bill sirf goods ke movement ke liye hai. || E-way bills are only for moving goods.

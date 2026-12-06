---
title: GST in Tally: setup, GST invoice aur GSTR reports
type: text
minutes: 17
free: false
---
===hi===
## S – Story: ITC jo mila hi nahi
Ek trader ne ₹5 lakh ka maal kharida aur maan liya ki ₹90,000 ka GST input credit (ITC) milega. Return file karte waqt pata chala ki supplier ne apna GSTR-1 file hi nahi kiya tha, isliye woh invoice GSTR-2B mein aaya hi nahi. ITC atak gaya aur cash se tax bharna pada. GST accountant ka kaam sirf entry nahi, **reconciliation** bhi hai.

**Is lesson ke baad aap GST ke basic shabd samjhoge, Tally mein GST setup kar paoge, GST invoice bana paoge, aur GSTR-1, GSTR-3B reports padh paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "GST mein CGST, SGST, IGST, ITC, GSTR... bahut confusing hai."},
  {"character": "guru", "mood": "explaining", "say": "Simple rakho: bechne pe tax liya (output), kharidne pe diya (input). Farq sarkar ko."},
  {"character": "priya", "mood": "surprised", "say": "Bas itna?"},
  {"character": "guru", "mood": "happy", "say": "Neev yahi hai. Baaki forms aur rules isi ke upar."}
 ]
}
```

## A – Analogy: tax ki relay race
Kisaan se mill, mill se dukaan, dukaan se aap. Har step pe sirf **jo value badhi** uspe tax. Har khiladi apne se pehle wale ka diya tax (ITC) ghata leta hai. Aakhir mein poora tax consumer bharta hai.

## M – Chunk 1: GST ke shabd
```mindmap
{
 "center": "GST",
 "branches": [
  {"label": "Tax types", "children": ["CGST + SGST: same state", "IGST: alag state / import", "UTGST: union territory"]},
  {"label": "Credit", "children": ["Output tax: sales pe", "Input tax (ITC): purchase pe", "Payable = output − ITC"]},
  {"label": "Codes", "children": ["GSTIN: 15 akshar ka number", "HSN (goods) / SAC (services)", "Rates: 0, 5, 18, 40% (aur kuch special)"]},
  {"label": "Returns", "children": ["GSTR-1: sales details", "GSTR-3B: summary + tax payment", "GSTR-2B: ITC statement"]}
 ]
}
```

GST rates aur slabs sarkar badal sakti hai. Har item ka current rate aur HSN CBIC/GST portal ya CA se confirm karo.

**Example:** kharida ₹1,00,000 + 18% (₹18,000 ITC). Becha ₹1,50,000 + 18% (₹27,000 output). Payable = 27,000 − 18,000 = **₹9,000**.

## M – Chunk 2: Tally mein GST setup
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "F11 → Enable GST: Yes → GSTIN, state, registration type", "kind": "start"},
  {"id": "b", "label": "Ledgers (Duties & Taxes): CGST, SGST, IGST (input/output alag ya combined)"},
  {"id": "c", "label": "Stock items / service ledgers: HSN/SAC + GST rate"},
  {"id": "d", "label": "Party ledgers: GSTIN + state + registration type"},
  {"id": "e", "label": "Sales/purchase voucher mein GST apne aap calculate", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Party ki state se Tally tay karta hai CGST+SGST lagega ya IGST, isliye party ledger mein state aur GSTIN sahi hona zaroori.

## M – Chunk 3: Reports aur reconciliation
| Report | Kya dikhata hai |
|---|---|
| GSTR-1 | Sales: B2B (GSTIN wale), B2C, credit notes, HSN summary |
| GSTR-3B | Kul output tax, ITC, payable |
| GSTR-2B reconciliation | Supplier ne jo upload kiya vs aapki purchase books |
| Exceptions / uncertain transactions | Missing GSTIN, galat rate, adhoori details |

Tally mein: Display → Statutory Reports → GST → GSTR-1 / GSTR-3B. Pehle "uncertain transactions" theek karo, phir JSON export karke portal pe upload (ya CA ko do).

```callout
{
 "kind": "warning",
 "title": "Return ki dates aur penalty",
 "body": "GSTR-1 aur GSTR-3B ki due dates aur late fee niyam sarkar tay karti hai aur badal sakte hain. Hamesha GST portal ya CA se current date confirm karo. Bade businesses ke liye e-invoice aur maal bhejne pe e-way bill ke rules bhi hain."
}
```

## H – Hands-on
**Worked example.** Sharma Electronics (MH) ka mahina: 3 B2B sales (2 MH: CGST+SGST, 1 KA: IGST), 1 B2C cash sale, 2 purchases, 1 credit note. GSTR-3B mein output ₹45,000, ITC ₹28,000, payable ₹17,000.

**Aapki baari.**
1. Practice company mein F11 se GST on karo aur GST ledgers banao.
2. 4 items ko HSN aur rate ke saath update karo, 3 parties ko GSTIN + state ke saath.
3. 4 sales (2 intra, 1 inter, 1 B2C) aur 2 purchases karo.
4. GSTR-1 aur GSTR-3B kholke output, ITC aur payable likho; koi uncertain transaction ho toh theek karo.

## J – Summary
- CGST+SGST (same state), IGST (inter-state); payable = output − ITC.
- GSTIN, HSN/SAC, rates (current rate confirm karo).
- Tally: F11 GST on → Duties & Taxes ledgers → HSN/rate → party GSTIN/state.
- GSTR-1 (sales), GSTR-3B (summary), GSTR-2B reconciliation; due dates portal/CA se.
## O – Aage kya
Agla module: **Payroll in Tally**: employees, salary aur PF/ESI basics. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the ITC that never came
A trader bought goods worth ₹5 lakh and assumed he'd get ₹90,000 of GST input tax credit (ITC). When filing, he found the supplier hadn't filed its GSTR-1, so that invoice never appeared in his GSTR-2B. The ITC was stuck and he had to pay tax in cash. A GST accountant's job isn't just entries; it's **reconciliation** too.

**After this lesson you'll understand the basic GST terms, set up GST in Tally, create GST invoices, and read GSTR-1 and GSTR-3B reports.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "CGST, SGST, IGST, ITC, GSTR... GST is so confusing."},
  {"character": "guru", "mood": "explaining", "say": "Keep it simple: you collect tax on sales (output), pay it on purchases (input). The difference goes to the government."},
  {"character": "priya", "mood": "surprised", "say": "That's it?"},
  {"character": "guru", "mood": "happy", "say": "That's the foundation. The forms and rules sit on top of it."}
 ]
}
```

## A – Analogy: a tax relay race
Farmer to mill, mill to shop, shop to you. At each step, tax applies only to **the value added**. Each player deducts the tax paid by the one before (ITC). In the end the consumer bears the full tax.

## M – Chunk 1: GST terms
```mindmap
{
 "center": "GST",
 "branches": [
  {"label": "Tax types", "children": ["CGST + SGST: same state", "IGST: other state / imports", "UTGST: union territories"]},
  {"label": "Credit", "children": ["Output tax: on sales", "Input tax (ITC): on purchases", "Payable = output − ITC"]},
  {"label": "Codes", "children": ["GSTIN: a 15-character number", "HSN (goods) / SAC (services)", "Rates: 0, 5, 18, 40% (and some special)"]},
  {"label": "Returns", "children": ["GSTR-1: sales details", "GSTR-3B: summary + tax payment", "GSTR-2B: ITC statement"]}
 ]
}
```

The government can change GST rates and slabs. Confirm each item's current rate and HSN on the CBIC/GST portal or with a CA.

**Example:** bought ₹1,00,000 + 18% (₹18,000 ITC). Sold ₹1,50,000 + 18% (₹27,000 output). Payable = 27,000 − 18,000 = **₹9,000**.

## M – Chunk 2: GST setup in Tally
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "F11 → Enable GST: Yes → GSTIN, state, registration type", "kind": "start"},
  {"id": "b", "label": "Ledgers (Duties & Taxes): CGST, SGST, IGST (input/output separate or combined)"},
  {"id": "c", "label": "Stock items / service ledgers: HSN/SAC + GST rate"},
  {"id": "d", "label": "Party ledgers: GSTIN + state + registration type"},
  {"id": "e", "label": "GST calculated automatically in sales/purchase vouchers", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Tally decides between CGST+SGST and IGST from the party's state, so the party ledger's state and GSTIN must be correct.

## M – Chunk 3: Reports and reconciliation
| Report | What it shows |
|---|---|
| GSTR-1 | Sales: B2B (with GSTIN), B2C, credit notes, HSN summary |
| GSTR-3B | Total output tax, ITC, payable |
| GSTR-2B reconciliation | What suppliers uploaded vs your purchase books |
| Exceptions / uncertain transactions | Missing GSTINs, wrong rates, incomplete details |

In Tally: Display → Statutory Reports → GST → GSTR-1 / GSTR-3B. Fix "uncertain transactions" first, then export JSON and upload to the portal (or give it to the CA).

```callout
{
 "kind": "warning",
 "title": "Return dates and penalties",
 "body": "The government sets GSTR-1 and GSTR-3B due dates and late fee rules, and they can change. Always confirm current dates on the GST portal or with a CA. Larger businesses also have e-invoice rules, and goods movements have e-way bill rules."
}
```

## H – Hands-on
**Worked example.** A month at Sharma Electronics (MH): 3 B2B sales (2 in MH: CGST+SGST, 1 in KA: IGST), 1 B2C cash sale, 2 purchases, 1 credit note. GSTR-3B: output ₹45,000, ITC ₹28,000, payable ₹17,000.

**Your turn.**
1. Turn on GST with F11 in your practice company and create GST ledgers.
2. Update 4 items with HSN and rate, and 3 parties with GSTIN + state.
3. Enter 4 sales (2 intra-state, 1 inter-state, 1 B2C) and 2 purchases.
4. Open GSTR-1 and GSTR-3B, note output, ITC and payable; fix any uncertain transactions.

## J – Summary
- CGST+SGST (same state), IGST (inter-state); payable = output − ITC.
- GSTIN, HSN/SAC, rates (confirm the current rate).
- Tally: F11 GST on → Duties & Taxes ledgers → HSN/rate → party GSTIN/state.
- GSTR-1 (sales), GSTR-3B (summary), GSTR-2B reconciliation; due dates from the portal/CA.
## O – What's next
Next module: **Payroll in Tally**: employees, salaries and PF/ESI basics. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**GST**

- Same state: CGST+SGST · inter-state: IGST
- Payable = Output − ITC
- GSTIN 15 akshar · HSN/SAC · rate confirm karo
- F11 → GST · Duties & Taxes ledgers · party state/GSTIN
- GSTR-1 sales · GSTR-3B summary · GSTR-2B ITC
===cheat-en===
**GST**

- Same state: CGST+SGST · inter-state: IGST
- Payable = Output − ITC
- GSTIN 15 characters · HSN/SAC · confirm rates
- F11 → GST · Duties & Taxes ledgers · party state/GSTIN
- GSTR-1 sales · GSTR-3B summary · GSTR-2B ITC
===questions===
Q: Output GST ₹40,000 aur ITC ₹25,000. Kitna GST bharna hai? || Output GST ₹40,000 and ITC ₹25,000. How much GST is payable?
- ₹65,000 || ₹65,000
* ₹15,000 || ₹15,000
- ₹40,000 || ₹40,000
> Payable = output − ITC = 40,000 − 25,000. || Payable = output − ITC = 40,000 − 25,000.

Q: Sales ki invoice-wise details kis return mein jaati hain? || Which return carries invoice-wise sales details?
* GSTR-1 || GSTR-1
- GSTR-2B || GSTR-2B
- Form 16 || Form 16
> GSTR-1 outward supplies (sales) ka return hai. || GSTR-1 is the return for outward supplies (sales).

Q: Tally IGST lagaye ya CGST+SGST, yeh kis se tay karta hai? || How does Tally decide between IGST and CGST+SGST?
- Item ke rang se || The item's colour
* Party ki state aur company ki state se || The party's state vs the company's state
- Invoice number se || The invoice number
> Same state = CGST+SGST; alag state = IGST. || Same state = CGST+SGST; different state = IGST.

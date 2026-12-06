---
title: Sales, purchase, credit note aur debit note
type: text
minutes: 15
free: false
---
===hi===
## S – Story: wapas aaya maal, galat hisaab
Ek dukaan ne customer ko ₹30,000 ke 3 fans beche. Customer ne ek kharab fan wapas kiya. Accountant ne sales voucher hi delete kar diya aur naya ₹20,000 ka bana diya. GST return mein invoice number gayab, customer ke records se mismatch, aur audit mein sawaal. Sahi tareeka tha **Credit Note**: original invoice rahe, return alag document mein.

**Is lesson ke baad aap sales aur purchase vouchers (item invoice aur accounting invoice), aur sales return/purchase return ke liye credit/debit notes bana paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Maal wapas aaya toh invoice badal doon?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Invoice ek baar bana toh woh record hai. Return ke liye credit note banta hai."},
  {"character": "priya", "mood": "surprised", "say": "Aur hum supplier ko maal lautaayein toh?"},
  {"character": "guru", "mood": "happy", "say": "Debit note. Ctrl+F8 credit, Ctrl+F9 debit."}
 ]
}
```

## A – Analogy: train ticket
Ticket book hua (invoice). Aapne cancel kiya toh railway naya "refund slip" deta hai (credit note); purana ticket record mein rehta hai, mitaya nahi jaata.

## M – Chunk 1: Sales aur purchase vouchers
| Voucher | Key | Dr | Cr |
|---|---|---|---|
| Sales | F8 | Customer (ya cash/bank) | Sales (+ output GST) |
| Purchase | F9 | Purchase (+ input GST) | Supplier (ya cash/bank) |
| Credit Note (sales return) | Ctrl+F8 | Sales return / Sales (+ GST) | Customer |
| Debit Note (purchase return) | Ctrl+F9 | Supplier | Purchase (+ GST) |

**Mode:**
- **Item Invoice:** stock items, quantity, rate ke saath (inventory update hota hai). Trading business ke liye.
- **Accounting Invoice:** sirf ledger aur amount (services, jaise consultancy).
- Mode badalne ke liye voucher screen pe Ctrl+H (change mode).

## M – Chunk 2: Sales invoice ka flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alt+V → F8 Sales, date, invoice no. (auto)", "kind": "start"},
  {"id": "b", "label": "Party A/c: customer (ya Cash)"},
  {"id": "c", "label": "Sales ledger + items: qty, rate"},
  {"id": "d", "label": "GST ledgers (CGST+SGST ya IGST) apne aap / select"},
  {"id": "e", "label": "Bill-wise New Ref, narration, Ctrl+A → print/share", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**CGST+SGST vs IGST:** seller aur buyer same state mein → CGST + SGST (aadha-aadha). Alag state → IGST.

## M – Chunk 3: Returns aur purchase
```mindmap
{
 "center": "Returns",
 "branches": [
  {"label": "Credit Note (Ctrl+F8)", "children": ["Customer ne maal lautaya", "Original invoice ka reference", "Customer ka balance kam"]},
  {"label": "Debit Note (Ctrl+F9)", "children": ["Humne supplier ko lautaya", "Supplier ka balance kam"]},
  {"label": "Purchase (F9)", "children": ["Supplier ka bill no. aur date", "Input GST credit ke liye sahi GSTIN"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Invoice delete mat karo",
 "body": "GST mein har invoice ka number record hota hai. Return ya discount ke liye credit/debit note banao. Galti se bana invoice cancel karna ho toh company ki policy aur CA ki salah se."
}
```

## H – Hands-on
**Worked example.** Sharma Electronics (Maharashtra) ne Ramesh Traders (Maharashtra) ko 3 fans × ₹2,000 = ₹6,000 + 18% GST (CGST 9% ₹540 + SGST 9% ₹540) = ₹7,080 becha. Ek fan wapas: credit note ₹2,000 + ₹360 GST = ₹2,360.

**Aapki baari.**
1. 2 sales (ek same state, ek doosre state) aur 2 purchase vouchers banao.
2. Ek sales return ka credit note aur ek purchase return ka debit note banao, original bill ke reference ke saath.
3. Ramesh Traders ka ledger kholke dekho balance sahi hai.

## J – Summary
- F8 Sales, F9 Purchase, Ctrl+F8 Credit Note, Ctrl+F9 Debit Note.
- Item invoice (stock ke saath) vs accounting invoice (services); Ctrl+H mode.
- Same state: CGST + SGST; alag state: IGST.
- Returns ke liye notes, invoice delete nahi.
## O – Aage kya
Agla module: **Inventory**: stock items, units, godowns aur stock reports. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: returned goods, wrong accounts
A shop sold 3 fans for ₹30,000. The customer returned one faulty fan. The accountant deleted the sales voucher and made a new one for ₹20,000. The invoice number vanished from the GST return, the customer's records didn't match, and the audit raised questions. The right way was a **Credit Note**: the original invoice stays, and the return is a separate document.

**After this lesson you'll be able to create sales and purchase vouchers (item invoice and accounting invoice), and credit/debit notes for sales and purchase returns.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Goods came back, so shall I change the invoice?"},
  {"character": "guru", "mood": "explaining", "say": "No. Once an invoice exists, it's a record. A return gets a credit note."},
  {"character": "priya", "mood": "surprised", "say": "And if we return goods to a supplier?"},
  {"character": "guru", "mood": "happy", "say": "A debit note. Ctrl+F8 for credit, Ctrl+F9 for debit."}
 ]
}
```

## A – Analogy: a train ticket
A ticket is booked (invoice). If you cancel, the railway issues a separate refund slip (credit note); the original ticket stays on record and isn't erased.

## M – Chunk 1: Sales and purchase vouchers
| Voucher | Key | Dr | Cr |
|---|---|---|---|
| Sales | F8 | Customer (or cash/bank) | Sales (+ output GST) |
| Purchase | F9 | Purchase (+ input GST) | Supplier (or cash/bank) |
| Credit Note (sales return) | Ctrl+F8 | Sales return / Sales (+ GST) | Customer |
| Debit Note (purchase return) | Ctrl+F9 | Supplier | Purchase (+ GST) |

**Modes:**
- **Item Invoice:** with stock items, quantity and rate (updates inventory). For trading businesses.
- **Accounting Invoice:** ledger and amount only (services, e.g. consultancy).
- Change mode with Ctrl+H on the voucher screen.

## M – Chunk 2: The sales invoice flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alt+V → F8 Sales, date, invoice no. (auto)", "kind": "start"},
  {"id": "b", "label": "Party A/c: customer (or Cash)"},
  {"id": "c", "label": "Sales ledger + items: qty, rate"},
  {"id": "d", "label": "GST ledgers (CGST+SGST or IGST) auto / selected"},
  {"id": "e", "label": "Bill-wise New Ref, narration, Ctrl+A → print/share", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**CGST+SGST vs IGST:** seller and buyer in the same state → CGST + SGST (half each). Different states → IGST.

## M – Chunk 3: Returns and purchases
```mindmap
{
 "center": "Returns",
 "branches": [
  {"label": "Credit Note (Ctrl+F8)", "children": ["Customer returned goods", "Reference the original invoice", "Customer's balance drops"]},
  {"label": "Debit Note (Ctrl+F9)", "children": ["We returned goods to a supplier", "Supplier's balance drops"]},
  {"label": "Purchase (F9)", "children": ["Supplier's bill no. and date", "Correct GSTIN for input credit"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Don't delete invoices",
 "body": "Under GST every invoice number is on record. For returns or discounts, issue credit/debit notes. Cancelling an invoice made in error should follow company policy and the CA's advice."
}
```

## H – Hands-on
**Worked example.** Sharma Electronics (Maharashtra) sold 3 fans × ₹2,000 = ₹6,000 + 18% GST (CGST 9% ₹540 + SGST 9% ₹540) = ₹7,080 to Ramesh Traders (Maharashtra). One fan came back: credit note ₹2,000 + ₹360 GST = ₹2,360.

**Your turn.**
1. Create 2 sales (one same-state, one other-state) and 2 purchase vouchers.
2. Create a credit note for a sales return and a debit note for a purchase return, referencing the original bills.
3. Open Ramesh Traders' ledger and check the balance is right.

## J – Summary
- F8 Sales, F9 Purchase, Ctrl+F8 Credit Note, Ctrl+F9 Debit Note.
- Item invoice (with stock) vs accounting invoice (services); Ctrl+H for mode.
- Same state: CGST + SGST; different states: IGST.
- Use notes for returns; never delete invoices.
## O – What's next
Next module: **Inventory**: stock items, units, godowns and stock reports. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Vouchers 2**

- F8 Sales · F9 Purchase
- Ctrl+F8 Credit Note (sales return) · Ctrl+F9 Debit Note (purchase return)
- Item invoice vs accounting invoice (Ctrl+H)
- Same state: CGST+SGST · alag state: IGST
- Invoice delete nahi
===cheat-en===
**Vouchers 2**

- F8 Sales · F9 Purchase
- Ctrl+F8 Credit Note (sales return) · Ctrl+F9 Debit Note (purchase return)
- Item invoice vs accounting invoice (Ctrl+H)
- Same state: CGST+SGST · different state: IGST
- Never delete invoices
===questions===
Q: Customer ne maal wapas kiya. Kya banayein? || A customer returned goods. What do you create?
* Credit Note (Ctrl+F8) || A Credit Note (Ctrl+F8)
- Debit Note (Ctrl+F9) || A Debit Note (Ctrl+F9)
- Naya contra || A new contra
> Sales return = credit note; customer ka balance ghatta hai. || Sales return = credit note; the customer's balance drops.

Q: Pune ka seller, Bengaluru ka buyer. Kaunsa GST lagega? || A seller in Pune, a buyer in Bengaluru. Which GST applies?
- CGST + SGST || CGST + SGST
* IGST || IGST
- Koi nahi || None
> Alag state (inter-state) = IGST. || Different states (inter-state) = IGST.

Q: Consultancy service ka bill banane ke liye kaunsa mode? || Which mode suits a consultancy service bill?
- Item Invoice || Item Invoice
* Accounting Invoice || Accounting Invoice
- Contra || Contra
> Services mein stock items nahi, sirf ledger aur amount. || Services have no stock items, just ledger and amount.

---
title: Vouchers: payment, receipt, contra aur journal
type: text
minutes: 15
free: false
---
===hi===
## S – Story: contra mein galti, cash minus mein
Ek data entry operator ne bank se ₹50,000 cash nikala, par entry **Payment** voucher mein "Cash Dr, Bank Cr" daal di aur bank ki jagah "Cash Withdrawal" naam ka ledger bana diya. Mahine ke end mein cash book aur bank statement dono match nahi hue. Cash aur bank ke beech ka len-den hamesha **Contra** mein hota hai. Sahi voucher = saaf books.

**Is lesson ke baad aap sahi voucher type chun paoge aur payment, receipt, contra aur journal entries Tally mein kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Itne voucher types kyun? Sab journal mein kar doon?"},
  {"character": "guru", "mood": "explaining", "say": "Kar sakte ho, par reports bigad jaayengi. Har voucher ka apna kaam aur apna register hai."},
  {"character": "chintu", "mood": "surprised", "say": "Yaad kaise rahega?"},
  {"character": "guru", "mood": "happy", "say": "F4 se F7: Contra, Payment, Receipt, Journal. Paisa gaya, aaya, ghar mein ghooma, ya bina paise ka."}
 ]
}
```

## A – Analogy: ghar ke paise
Jeb se bank mein daale = paise ghar ke andar hi ghoome (contra). Dukaan wale ko diye = gaye (payment). Kisi se mile = aaye (receipt). Dost ko udhaar ka hisaab badla, paise nahi chale = journal.

## M – Chunk 1: Kaunsa voucher kab
| Voucher | Key | Kab | Example |
|---|---|---|---|
| Contra | F4 | Cash ↔ Bank, bank ↔ bank | Bank se cash nikala, cash jama kiya |
| Payment | F5 | Cash/bank se paisa gaya | Rent diya, supplier ko payment |
| Receipt | F6 | Cash/bank mein paisa aaya | Customer se payment mili |
| Journal | F7 | Bina cash/bank ke adjustment | Depreciation, outstanding expenses, credit purchase of asset |

## M – Chunk 2: Entry kaise karein
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Gateway → Vouchers (Alt+V) → key se type (F5 Payment)", "kind": "start"},
  {"id": "b", "label": "F2 se sahi date"},
  {"id": "c", "label": "Account (cash/bank) chuno"},
  {"id": "d", "label": "Particulars: kis ledger ko, amount"},
  {"id": "e", "label": "Narration likho → Ctrl+A save", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Examples:**
- **Payment (F5):** Shop rent ₹15,000 bank se → Account: SBI; Particulars: Shop Rent ₹15,000; Narration: "Dec 2026 rent, cheque 102345".
- **Receipt (F6):** Ramesh Traders se ₹40,000 → Account: SBI; Particulars: Ramesh Traders ₹40,000 (bill-wise: Agst Ref invoice).
- **Contra (F4):** Bank se ₹10,000 cash nikala → Account: Cash; Particulars: SBI ₹10,000.
- **Journal (F7):** Furniture pe ₹5,000 depreciation → Dr Depreciation, Cr Furniture.

## M – Chunk 3: Bill-wise details aur narration
```mindmap
{
 "center": "Achhi entry",
 "branches": [
  {"label": "Bill-wise", "children": ["New Ref: naya bill", "Agst Ref: purane bill ke against", "Advance, On Account"]},
  {"label": "Narration", "children": ["Kya, kab, cheque/UTR no.", "Auditor ke liye saaf"]},
  {"label": "Check", "children": ["Day Book (Display)", "Cash/Bank book", "Ledger balance"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Galat entry theek karna",
 "body": "Voucher kholo (Day Book se), Enter dabake edit karo. Delete: Alt+D. Purane closed period ki entry badalne se pehle senior/CA se poochho."
}
```

## H – Haath se karo
**Worked example.** 1 Dec: owner ne ₹2,00,000 bank mein daale (Receipt: SBI Dr, Capital Cr). 2 Dec: ₹20,000 cash nikala (Contra). 3 Dec: ₹3,000 electricity cash se (Payment). 31 Dec: ₹2,000 salary outstanding (Journal: Salary Dr, Salary Payable Cr).

**Aapki baari.** Apni practice company mein 8 entries karo: 2 receipt, 2 payment, 2 contra, 2 journal; har ek mein narration. Phir Day Book kholke check karo.

## J – Summary
- F4 Contra (cash↔bank), F5 Payment (gaya), F6 Receipt (aaya), F7 Journal (adjustment).
- Date (F2), account, particulars, narration, Ctrl+A.
- Bill-wise: New Ref, Agst Ref, Advance, On Account.
- Day Book se check; Alt+D delete.
## O – Aage kya
Agla lesson: **Sales aur purchase vouchers, credit aur debit notes**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a contra mistake, cash in the minus
A data entry operator withdrew ₹50,000 cash from the bank but entered it as a **Payment** voucher, "Cash Dr, Bank Cr", and created a ledger called "Cash Withdrawal" in place of the bank. At month end neither the cash book nor the bank statement matched. Movements between cash and bank always go in **Contra**. Right voucher = clean books.

**After this lesson you'll be able to choose the right voucher type and enter payment, receipt, contra and journal entries in Tally.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Why so many voucher types? Can I do everything in journal?"},
  {"character": "guru", "mood": "explaining", "say": "You can, but reports will break. Each voucher has its own job and its own register."},
  {"character": "chintu", "mood": "surprised", "say": "How do I remember?"},
  {"character": "guru", "mood": "happy", "say": "F4 to F7: Contra, Payment, Receipt, Journal. Money moved within, went out, came in, or no money moved."}
 ]
}
```

## A – Analogy: money at home
Moving money from your pocket to the bank = money moves within the house (contra). Paying the shopkeeper = money goes out (payment). Getting money from someone = money comes in (receipt). Adjusting what a friend owes without money changing hands = journal.

## M – Chunk 1: Which voucher when
| Voucher | Key | When | Example |
|---|---|---|---|
| Contra | F4 | Cash ↔ bank, bank ↔ bank | Cash withdrawn, cash deposited |
| Payment | F5 | Money leaves cash/bank | Rent paid, supplier paid |
| Receipt | F6 | Money enters cash/bank | Payment received from a customer |
| Journal | F7 | Adjustments without cash/bank | Depreciation, outstanding expenses, an asset bought on credit |

## M – Chunk 2: How to make an entry
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Gateway → Vouchers (Alt+V) → pick type by key (F5 Payment)", "kind": "start"},
  {"id": "b", "label": "Correct date with F2"},
  {"id": "c", "label": "Choose the account (cash/bank)"},
  {"id": "d", "label": "Particulars: which ledger, amount"},
  {"id": "e", "label": "Write a narration → Ctrl+A to save", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Examples:**
- **Payment (F5):** shop rent ₹15,000 from the bank → Account: SBI; Particulars: Shop Rent ₹15,000; Narration: "Dec 2026 rent, cheque 102345".
- **Receipt (F6):** ₹40,000 from Ramesh Traders → Account: SBI; Particulars: Ramesh Traders ₹40,000 (bill-wise: Agst Ref invoice).
- **Contra (F4):** ₹10,000 cash withdrawn → Account: Cash; Particulars: SBI ₹10,000.
- **Journal (F7):** ₹5,000 depreciation on furniture → Dr Depreciation, Cr Furniture.

## M – Chunk 3: Bill-wise details and narration
```mindmap
{
 "center": "A good entry",
 "branches": [
  {"label": "Bill-wise", "children": ["New Ref: a new bill", "Agst Ref: against an old bill", "Advance, On Account"]},
  {"label": "Narration", "children": ["What, when, cheque/UTR no.", "Clear for the auditor"]},
  {"label": "Check", "children": ["Day Book (Display)", "Cash/Bank book", "Ledger balance"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Fixing a wrong entry",
 "body": "Open the voucher (from the Day Book) and press Enter to edit. Delete: Alt+D. Before changing an entry in an old, closed period, ask a senior or the CA."
}
```

## H – Hands-on
**Worked example.** 1 Dec: owner puts ₹2,00,000 in the bank (Receipt: SBI Dr, Capital Cr). 2 Dec: ₹20,000 cash withdrawn (Contra). 3 Dec: ₹3,000 electricity paid in cash (Payment). 31 Dec: ₹2,000 salary outstanding (Journal: Salary Dr, Salary Payable Cr).

**Your turn.** Make 8 entries in your practice company: 2 receipts, 2 payments, 2 contras, 2 journals, each with a narration. Then open the Day Book to check.

## J – Summary
- F4 Contra (cash↔bank), F5 Payment (out), F6 Receipt (in), F7 Journal (adjustments).
- Date (F2), account, particulars, narration, Ctrl+A.
- Bill-wise: New Ref, Agst Ref, Advance, On Account.
- Check in the Day Book; Alt+D deletes.
## O – What's next
Next lesson: **Sales and purchase vouchers, credit and debit notes**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Vouchers 1**

- F4 Contra · F5 Payment · F6 Receipt · F7 Journal
- Cash ↔ bank = Contra
- F2 date · Ctrl+A save · Alt+D delete
- Narration: kya, kab, cheque/UTR
- Bill-wise: New Ref · Agst Ref · Advance · On Account
===cheat-en===
**Vouchers 1**

- F4 Contra · F5 Payment · F6 Receipt · F7 Journal
- Cash ↔ bank = Contra
- F2 date · Ctrl+A save · Alt+D delete
- Narration: what, when, cheque/UTR
- Bill-wise: New Ref · Agst Ref · Advance · On Account
===questions===
Q: Bank se cash nikalne ki entry kis voucher mein? || Which voucher records a cash withdrawal from the bank?
* Contra (F4) || Contra (F4)
- Payment (F5) || Payment (F5)
- Sales (F8) || Sales (F8)
> Cash aur bank ke beech len-den contra hai. || Movements between cash and bank are contra.

Q: Customer se cheque mila. Kaunsa voucher? || A cheque received from a customer. Which voucher?
- Payment || Payment
* Receipt (F6) || Receipt (F6)
- Journal || Journal
> Bank mein paisa aaya = receipt. || Money into the bank = receipt.

Q: Depreciation ki entry kis voucher mein? || Which voucher records depreciation?
- Contra || Contra
- Receipt || Receipt
* Journal (F7) || Journal (F7)
> Bina cash/bank ke adjustment journal mein. || Adjustments without cash/bank go in journal.

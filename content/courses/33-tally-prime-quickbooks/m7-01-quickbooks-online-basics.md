---
title: QuickBooks Online: US bookkeeping ke basics
type: text
minutes: 16
free: false
---
===hi===
## S – Story: Jaipur se US clients ki books
Neha Jaipur mein B.Com ke baad Tally pe kaam karti thi, ₹15,000 mahina. Usne QuickBooks Online seekha aur ek US bookkeeping outsourcing firm join ki. Ab woh US ke chhote businesses (restaurants, contractors) ke bank transactions categorize karti hai, invoices aur bills sambhalti hai, aur mahine ke end mein reconciliation karke P&L bhejti hai. Debit-credit wahi, bas software aur kuch shabd alag.

**Is lesson ke baad aap QuickBooks Online ka dhaancha samjhoge, Tally ke shabdon ko QuickBooks se jod paoge, aur invoice, bill, bank feed aur reconciliation ka flow chala paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "QuickBooks bilkul alag hoga? Sab naye sire se seekhna padega?"},
  {"character": "guru", "mood": "explaining", "say": "Accounting wahi hai. Ledger ko 'account' bolte hain, Sundry Debtor ko 'customer'."},
  {"character": "chintu", "mood": "surprised", "say": "Toh Tally wale ke liye aasaan?"},
  {"character": "guru", "mood": "happy", "say": "Bahut. Bas bank feeds aur US sales tax ka dhyan."}
 ]
}
```

## A – Analogy: wahi gaadi, doosra desh
India mein left-hand drive, US mein right-hand. Gaadi chalana wahi (accounting), bas niyam aur signs (software, US tax) alag. Thodi practice aur aap dono jagah chala lete ho.

## M – Chunk 1: Tally vs QuickBooks shabd
| Tally | QuickBooks Online |
|---|---|
| Ledger | Account (Chart of Accounts) |
| Sundry Debtors | Customers / Accounts Receivable (A/R) |
| Sundry Creditors | Vendors / Accounts Payable (A/P) |
| Sales voucher | Invoice / Sales Receipt |
| Receipt voucher | Receive Payment |
| Purchase voucher | Bill (udhaar) / Expense (turant) |
| Payment voucher | Pay Bills / Expense / Check |
| GST | Sales tax (US state/local, alag niyam) |
| Bank reconciliation | Reconcile (+ bank feeds) |

**Chart of Accounts types:** Assets, Liabilities, Equity, Income, Expenses (aur Cost of Goods Sold).

## M – Chunk 2: Roz ka flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Bank feeds: bank/card transactions apne aap aate hain", "kind": "start"},
  {"id": "b", "label": "Har transaction categorize: sahi account + vendor/customer"},
  {"id": "c", "label": "Match: invoice ki payment ko existing invoice se jodo"},
  {"id": "d", "label": "Rules banao: 'Uber' → Travel expense"},
  {"id": "e", "label": "Month-end: Reconcile → reports", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Duplicate ka khatra",
 "body": "Agar invoice ki payment pehle 'Receive Payment' se daal di, aur phir bank feed mein woh deposit 'Add' kar diya, toh income do baar ho jaati hai. Bank feed mein 'Match' karo, 'Add' nahi."
}
```

## M – Chunk 3: Reports aur month-end close
```mindmap
{
 "center": "QBO reports",
 "branches": [
  {"label": "Profit and Loss", "children": ["Cash vs accrual basis", "Month/quarter comparison"]},
  {"label": "Balance Sheet", "children": ["Assets, liabilities, equity"]},
  {"label": "A/R & A/P Aging", "children": ["Kisse lena, kitne din se", "Kisko dena"]},
  {"label": "Close books", "children": ["Reconcile sab accounts", "Uncategorized = 0", "Closing date + password"]}
 ]
}
```

- **Cash basis:** paisa aaya/gaya tab income/expense. **Accrual:** invoice/bill banne pe. Client kaunsa use karta hai, poochho.
- US clients ke **sales tax** aur **1099 contractors** jaise kaam ke niyam alag hain; client ya unke CPA ki instruction follow karo.

## H – Hands-on
**Worked example.** US cafe ka mahina: 120 bank feed transactions (Square deposits → Sales; Sysco → Cost of Goods Sold; rent → Rent expense; Uber Eats fee → Merchant fees), 2 catering invoices aur unki payments match, ek supplier bill pay, phir bank aur credit card reconcile, P&L client ko.

**Aapki baari.**
1. QuickBooks Online ka free trial ya Intuit ka sample/test company kholo (bina card ke option dekho).
2. 3 customers, 3 vendors aur 2 invoices banao; ek invoice ki payment receive karo.
3. 5 expenses daalo (alag accounts mein) aur P&L report kholke dekho.
4. Upar ki Tally vs QuickBooks table ko apni notebook mein yaad ke liye likho.

## J – Summary
- Accounting same; shabd alag: account, customer/A/R, vendor/A/P, invoice, bill.
- Roz: bank feeds categorize, match (add nahi), rules.
- Month-end: reconcile, uncategorized zero, P&L/Balance Sheet/Aging, close books.
- Cash vs accrual; US sales tax aur 1099 client/CPA ke instruction se.
## O – Aage kya
Agla lesson: **Capstone**: ek trading company ka poore saal ka data aur reports. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: US clients' books from Jaipur
After her B.Com, Neha worked on Tally in Jaipur for ₹15,000 a month. She learned QuickBooks Online and joined a US bookkeeping outsourcing firm. Now she categorizes bank transactions for small US businesses (restaurants, contractors), handles invoices and bills, and sends a P&L after month-end reconciliation. Same debits and credits; just different software and a few different words.

**After this lesson you'll understand QuickBooks Online's structure, map Tally terms to QuickBooks, and run the flow of invoices, bills, bank feeds and reconciliation.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Is QuickBooks totally different? Do I start from scratch?"},
  {"character": "guru", "mood": "explaining", "say": "The accounting is the same. A ledger is called an 'account', a Sundry Debtor a 'customer'."},
  {"character": "chintu", "mood": "surprised", "say": "So it's easy for a Tally person?"},
  {"character": "guru", "mood": "happy", "say": "Very. Just watch bank feeds and US sales tax."}
 ]
}
```

## A – Analogy: the same car, another country
India drives on the left, the US on the right. Driving is the same (accounting); the rules and signs (software, US tax) differ. A little practice and you can drive in both.

## M – Chunk 1: Tally vs QuickBooks terms
| Tally | QuickBooks Online |
|---|---|
| Ledger | Account (Chart of Accounts) |
| Sundry Debtors | Customers / Accounts Receivable (A/R) |
| Sundry Creditors | Vendors / Accounts Payable (A/P) |
| Sales voucher | Invoice / Sales Receipt |
| Receipt voucher | Receive Payment |
| Purchase voucher | Bill (on credit) / Expense (paid now) |
| Payment voucher | Pay Bills / Expense / Check |
| GST | Sales tax (US state/local, different rules) |
| Bank reconciliation | Reconcile (+ bank feeds) |

**Chart of Accounts types:** Assets, Liabilities, Equity, Income, Expenses (and Cost of Goods Sold).

## M – Chunk 2: The daily flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Bank feeds: bank/card transactions arrive automatically", "kind": "start"},
  {"id": "b", "label": "Categorize each: right account + vendor/customer"},
  {"id": "c", "label": "Match: link invoice payments to existing invoices"},
  {"id": "d", "label": "Create rules: 'Uber' → Travel expense"},
  {"id": "e", "label": "Month-end: Reconcile → reports", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "The duplicate trap",
 "body": "If you recorded an invoice payment with 'Receive Payment' and then 'Add' the same deposit from the bank feed, income is counted twice. In the bank feed, 'Match', don't 'Add'."
}
```

## M – Chunk 3: Reports and month-end close
```mindmap
{
 "center": "QBO reports",
 "branches": [
  {"label": "Profit and Loss", "children": ["Cash vs accrual basis", "Month/quarter comparisons"]},
  {"label": "Balance Sheet", "children": ["Assets, liabilities, equity"]},
  {"label": "A/R & A/P Aging", "children": ["Who owes, for how long", "Whom we owe"]},
  {"label": "Close books", "children": ["Reconcile all accounts", "Uncategorized = 0", "Closing date + password"]}
 ]
}
```

- **Cash basis:** income/expense when money moves. **Accrual:** when the invoice/bill is created. Ask which one the client uses.
- US clients' **sales tax** and work like **1099 contractors** follow different rules; follow the client's or their CPA's instructions.

## H – Hands-on
**Worked example.** A month for a US cafe: 120 bank feed transactions (Square deposits → Sales; Sysco → Cost of Goods Sold; rent → Rent expense; Uber Eats fees → Merchant fees), 2 catering invoices matched to their payments, one supplier bill paid, then bank and credit card reconciled, and the P&L sent to the client.

**Your turn.**
1. Open a QuickBooks Online free trial or Intuit's sample/test company (look for an option without a card).
2. Create 3 customers, 3 vendors and 2 invoices; receive payment on one invoice.
3. Enter 5 expenses (in different accounts) and open the P&L report.
4. Copy the Tally vs QuickBooks table above into your notebook to remember it.

## J – Summary
- The accounting is the same; the words differ: account, customer/A/R, vendor/A/P, invoice, bill.
- Daily: categorize bank feeds, match (don't add), rules.
- Month-end: reconcile, uncategorized at zero, P&L/Balance Sheet/Aging, close books.
- Cash vs accrual; US sales tax and 1099s per the client/CPA.
## O – What's next
Next lesson: **Capstone**: a full year of data and reports for a trading company. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**QuickBooks Online**

- Ledger = Account · Debtors = Customers (A/R) · Creditors = Vendors (A/P)
- Invoice · Receive Payment · Bill · Pay Bills · Expense
- Bank feeds: categorize · Match (Add nahi) · Rules
- Reconcile · Uncategorized = 0 · Close books
- Cash vs accrual · US sales tax: client/CPA se
===cheat-en===
**QuickBooks Online**

- Ledger = Account · Debtors = Customers (A/R) · Creditors = Vendors (A/P)
- Invoice · Receive Payment · Bill · Pay Bills · Expense
- Bank feeds: categorize · Match (not Add) · Rules
- Reconcile · Uncategorized = 0 · Close books
- Cash vs accrual · US sales tax: per client/CPA
===questions===
Q: Tally ka "Sundry Creditors" QuickBooks mein kya kehlata hai? || What is Tally's "Sundry Creditors" called in QuickBooks?
- Customers || Customers
* Vendors / Accounts Payable || Vendors / Accounts Payable
- Equity || Equity
> Jinko dena hai woh vendors (A/P). || Those you owe are vendors (A/P).

Q: Invoice ki payment pehle receive kar li. Bank feed mein wahi deposit aaya. Kya karein? || You already received an invoice payment. The same deposit appears in the bank feed. What do you do?
* Existing payment se Match karo || Match it to the existing payment
- Naya transaction Add karo || Add it as a new transaction
- Delete karo || Delete it
> Add karne se income double ho jayegi. || Adding it would double the income.

Q: Supplier ka bill aaya, payment baad mein karenge. QuickBooks mein kya banayein? || A supplier's bill arrived, to be paid later. What do you create in QuickBooks?
- Expense || An Expense
* Bill || A Bill
- Invoice || An Invoice
> Udhaar wali kharid = Bill; turant payment = Expense. || A purchase on credit = Bill; paid immediately = Expense.

---
title: Reports aur bank reconciliation
type: text
minutes: 15
free: false
---
===hi===
## S – Story: bank mein ₹42,000 kam kyun?
Mahine ke end mein Tally ka bank balance ₹3,12,000 tha, bank statement mein ₹2,70,000. Owner ghabra gaya. Accountant ne **Bank Reconciliation** kiya: ₹50,000 ke cheque diye the jo abhi clear nahi hue, ₹10,000 ka customer cheque jama hua par bank ne credit nahi kiya, aur ₹2,000 bank charges Tally mein the hi nahi. Sab milake farq samjha gaya. Accountant ki asli value reports aur reconciliation mein hai.

**Is lesson ke baad aap Trial Balance, P&L, Balance Sheet, Day Book aur outstanding reports padh paoge, aur bank reconciliation kar paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Tally ka bank balance aur statement kabhi match hi nahi karte."},
  {"character": "guru", "mood": "explaining", "say": "Timing ka farq hota hai: cheque diya par clear nahi hua. Reconciliation yahi farq dikhata hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh galti nahi hai?"},
  {"character": "guru", "mood": "happy", "say": "Zyadatar nahi. Par jo bachta hai, wahi asli galti hai."}
 ]
}
```

## A – Analogy: dosto ke saath kharche ka hisaab
Aapki diary kehti hai Rahul pe ₹500 baaki, Rahul ki diary ₹300. Dono diary milake dekho: ₹200 ka petrol aapne likha, usne bhool gaya. Reconciliation = do records milana aur farq ki wajah dhoondhna.

## M – Chunk 1: Main reports
```mindmap
{
 "center": "Tally reports",
 "branches": [
  {"label": "Day Book", "children": ["Aaj/period ki saari entries", "Roz ki checking"]},
  {"label": "Trial Balance", "children": ["Saare ledgers ke Dr/Cr", "Total match = arithmetic sahi"]},
  {"label": "P&L Account", "children": ["Aamdani − kharcha", "Gross aur net profit"]},
  {"label": "Balance Sheet", "children": ["Assets = Liabilities + Capital", "Ek date ki tasveer"]},
  {"label": "Outstanding", "children": ["Receivables (kisse lena)", "Payables (kisko dena)", "Ageing"]},
  {"label": "Others", "children": ["Cash/Bank book", "Ratio Analysis", "Cash flow"]}
 ]
}
```

Tally mein: Gateway → Display More Reports / Balance Sheet / Profit & Loss. Kisi bhi line pe Enter dabake neeche tak (drill-down) jaa sakte ho: P&L → Indirect Expenses → Rent ledger → voucher.

## M – Chunk 2: Bank reconciliation (BRS)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Bank ledger kholo → Reconcile (ya Banking → Bank Reconciliation)", "kind": "start"},
  {"id": "b", "label": "Statement dekh ke har entry ki 'Bank Date' bharo"},
  {"id": "c", "label": "Jo statement mein nahi: uncleared cheques (date khaali)"},
  {"id": "d", "label": "Jo Tally mein nahi: bank charges, interest → entry karo"},
  {"id": "e", "label": "Balance as per bank = statement balance → match", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Statement import (bank statement file) ka option bhi TallyPrime mein hai, jisse matching aasaan hoti hai.

## M – Chunk 3: Month-end checklist
| Kaam | Kyun |
|---|---|
| Day Book review | Galat/duplicate entries pakadna |
| BRS saare bank accounts | Cash aur bank sahi |
| Outstanding review | Kisse paisa lena hai, follow-up |
| Stock physical vs book | Inventory sahi |
| GST reports | Return se pehle mismatch theek |
| Trial Balance | Suspense/ajeeb balances check |
| Backup | Data safe (Alt+K → Backup ya auto) |

```callout
{
 "kind": "tip",
 "title": "Suspense account khali karo",
 "body": "Samajh na aaye toh entry Suspense mein daal dete hain. Mahine ke end tak har suspense entry ki asli jagah dhoondh ke usse khali karo; auditor sabse pehle wahi dekhta hai."
}
```

## H – Hands-on
**Worked example.** Tally bank ₹3,12,000. Uncleared issued cheques ₹50,000 (statement mein abhi nahi kata), deposited cheque ₹10,000 (abhi credit nahi), bank charges ₹2,000 (Tally mein nahi). Charges ki entry ke baad Tally ₹3,10,000. Bank ke hisaab se: 3,10,000 − 50,000 + 10,000 = ₹2,70,000 = statement. Match.

**Aapki baari.**
1. Apni practice company ka Trial Balance, P&L aur Balance Sheet kholo; har ek se 2 numbers likho.
2. P&L se drill-down karke kisi ek expense ke vouchers tak jao.
3. Ek kaalpanik bank statement (5-6 lines) banao aur Tally mein bank dates bharke reconcile karo.

## J – Summary
- Day Book, Trial Balance, P&L, Balance Sheet, outstanding, cash/bank book, ratios.
- Drill-down: report → group → ledger → voucher.
- BRS: bank dates bharo, uncleared cheques, missing charges/interest, match karo.
- Month-end checklist + suspense khali + backup.
## O – Aage kya
Agla module: **QuickBooks Online**: US bookkeeping ke basics. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: why is the bank ₹42,000 short?
At month end Tally's bank balance was ₹3,12,000; the bank statement said ₹2,70,000. The owner panicked. The accountant did a **Bank Reconciliation**: ₹50,000 of cheques issued hadn't cleared yet, a ₹10,000 customer cheque was deposited but not yet credited, and ₹2,000 of bank charges were missing from Tally. Together they explained the gap. An accountant's real value is in reports and reconciliation.

**After this lesson you'll be able to read the Trial Balance, P&L, Balance Sheet, Day Book and outstanding reports, and do a bank reconciliation.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Tally's bank balance and the statement never match."},
  {"character": "guru", "mood": "explaining", "say": "There are timing differences: a cheque issued but not cleared. Reconciliation shows those gaps."},
  {"character": "priya", "mood": "surprised", "say": "So it isn't a mistake?"},
  {"character": "guru", "mood": "happy", "say": "Mostly not. But whatever's left over is the real mistake."}
 ]
}
```

## A – Analogy: settling expenses with friends
Your diary says Rahul owes ₹500; Rahul's says ₹300. Compare them: you wrote down ₹200 of petrol he forgot. Reconciliation = comparing two records and finding why they differ.

## M – Chunk 1: Main reports
```mindmap
{
 "center": "Tally reports",
 "branches": [
  {"label": "Day Book", "children": ["All entries for the day/period", "Daily checking"]},
  {"label": "Trial Balance", "children": ["Dr/Cr of every ledger", "Totals match = arithmetic right"]},
  {"label": "P&L Account", "children": ["Income − expenses", "Gross and net profit"]},
  {"label": "Balance Sheet", "children": ["Assets = Liabilities + Capital", "A snapshot on one date"]},
  {"label": "Outstanding", "children": ["Receivables (to collect)", "Payables (to pay)", "Ageing"]},
  {"label": "Others", "children": ["Cash/Bank book", "Ratio Analysis", "Cash flow"]}
 ]
}
```

In Tally: Gateway → Display More Reports / Balance Sheet / Profit & Loss. Press Enter on any line to drill down: P&L → Indirect Expenses → Rent ledger → voucher.

## M – Chunk 2: Bank reconciliation (BRS)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Open the bank ledger → Reconcile (or Banking → Bank Reconciliation)", "kind": "start"},
  {"id": "b", "label": "Fill each entry's 'Bank Date' from the statement"},
  {"id": "c", "label": "Not on the statement: uncleared cheques (date left blank)"},
  {"id": "d", "label": "Not in Tally: bank charges, interest → enter them"},
  {"id": "e", "label": "Balance as per bank = statement balance → matched", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

TallyPrime can also import a bank statement file, which makes matching easier.

## M – Chunk 3: Month-end checklist
| Task | Why |
|---|---|
| Review the Day Book | Catch wrong/duplicate entries |
| BRS for every bank account | Cash and bank are right |
| Review outstandings | Who owes money, follow up |
| Stock: physical vs books | Inventory is right |
| GST reports | Fix mismatches before returns |
| Trial Balance | Check suspense/odd balances |
| Backup | Data safe (Alt+K → Backup, or automatic) |

```callout
{
 "kind": "tip",
 "title": "Clear the suspense account",
 "body": "Unclear entries often get parked in Suspense. By month end, find each one's real home and clear it; auditors look there first."
}
```

## H – Hands-on
**Worked example.** Tally bank ₹3,12,000. Uncleared issued cheques ₹50,000 (not yet debited on the statement), deposited cheque ₹10,000 (not yet credited), bank charges ₹2,000 (missing in Tally). After entering the charges, Tally shows ₹3,10,000. As per bank: 3,10,000 − 50,000 + 10,000 = ₹2,70,000 = the statement. Matched.

**Your turn.**
1. Open your practice company's Trial Balance, P&L and Balance Sheet; note 2 numbers from each.
2. Drill down from the P&L to the vouchers of one expense.
3. Make up a bank statement (5-6 lines), fill in bank dates in Tally and reconcile.

## J – Summary
- Day Book, Trial Balance, P&L, Balance Sheet, outstandings, cash/bank book, ratios.
- Drill down: report → group → ledger → voucher.
- BRS: fill bank dates, uncleared cheques, missing charges/interest, match.
- Month-end checklist + clear suspense + backup.
## O – What's next
Next module: **QuickBooks Online**: the basics of US bookkeeping. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Reports + BRS**

- Day Book · Trial Balance · P&L · Balance Sheet · Outstanding
- Assets = Liabilities + Capital
- Enter = drill-down
- BRS: bank date · uncleared cheques · charges/interest entry
- Month-end: BRS, outstanding, stock, GST, suspense, backup
===cheat-en===
**Reports + BRS**

- Day Book · Trial Balance · P&L · Balance Sheet · Outstanding
- Assets = Liabilities + Capital
- Enter = drill down
- BRS: bank dates · uncleared cheques · enter charges/interest
- Month-end: BRS, outstandings, stock, GST, suspense, backup
===questions===
Q: Cheque diya par abhi bank mein clear nahi hua. BRS mein yeh kya hai? || A cheque was issued but hasn't cleared. What is it in a BRS?
* Uncleared cheque (timing difference) || An uncleared cheque (timing difference)
- Galat entry, delete karo || A wrong entry; delete it
- Bank charges || Bank charges
> Clear hone pe statement mein aa jayega; entry sahi hai. || It'll show on the statement once cleared; the entry is fine.

Q: Balance Sheet ka basic equation? || The Balance Sheet's basic equation?
- Income = Expenses || Income = Expenses
* Assets = Liabilities + Capital || Assets = Liabilities + Capital
- Sales = Purchase || Sales = Purchase
> Dono taraf barabar hona chahiye. || Both sides must balance.

Q: Bank statement mein ₹500 bank charges hain jo Tally mein nahi. Kya karein? || The statement shows ₹500 bank charges missing in Tally. What do you do?
- Ignore || Ignore it
* Tally mein bank charges ki payment entry karo || Enter the bank charges as a payment in Tally
- Bank ko complaint || Complain to the bank
> Jo bank ne kaata woh books mein bhi aana chahiye. || What the bank deducted must be in the books too.

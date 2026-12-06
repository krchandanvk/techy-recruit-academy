---
title: TallyPrime: company setup, ledgers aur groups
type: text
minutes: 15
free: false
---
===hi===
## S – Story: galat group, galat Balance Sheet
Ek accountant ne "Office Rent" ledger galti se **Sundry Creditors** group mein bana diya. Saal ke end mein Balance Sheet mein rent ek "liability" ki tarah dikha aur P&L mein kharcha kam, munafa zyada. CA ne pakda, aur poore saal ki reports dobara banani padi. Tally mein **group sahi = report sahi**.

**Is lesson ke baad aap TallyPrime mein company bana paoge, financial year set kar paoge, aur sahi groups ke saath ledgers bana paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Ledger banate waqt group mein kuch bhi chun lun?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi! Group hi batata hai ki account Balance Sheet mein jayega ya P&L mein."},
  {"character": "priya", "mood": "surprised", "say": "Toh customer kahan?"},
  {"character": "guru", "mood": "happy", "say": "Sundry Debtors. Supplier Sundry Creditors. Rent Indirect Expenses."}
 ]
}
```

## A – Analogy: almirah ke khaane
Groups almirah ke khaane hain: kapde, kitaabein, dawai. Ledgers saaman hain. Kitaab dawai wale khaane mein rakhi toh dhoondhne pe galat cheez milegi. Tally bhi groups ke khaane dekh ke report banata hai.

## M – Chunk 1: Company banana
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alt+K (Company) → Create", "kind": "start"},
  {"id": "b", "label": "Naam, address, state, PIN, phone, email"},
  {"id": "c", "label": "Financial year beginning: 1-Apr-YYYY; books beginning"},
  {"id": "d", "label": "Base currency ₹, security (password) optional"},
  {"id": "e", "label": "F11 Features: GST, inventory, payroll jo chahiye on", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Useful shortcuts: **F11** features, **F12** configure, **Alt+F2** period badlo, **F2** date badlo, **Ctrl+A** save/accept, **Esc** wapas, **Alt+C** entry ke beech naya master.

## M – Chunk 2: Common groups
| Ledger | Group | Report |
|---|---|---|
| Customers (Ramesh Traders) | Sundry Debtors | Balance Sheet (asset) |
| Suppliers (Suresh & Co) | Sundry Creditors | Balance Sheet (liability) |
| SBI Current A/c | Bank Accounts | Balance Sheet |
| Cash | Cash-in-Hand (default bana hota hai) | Balance Sheet |
| Owner's capital | Capital Account | Balance Sheet |
| Sales | Sales Accounts | P&L |
| Purchase | Purchase Accounts | P&L |
| Freight inward, wages | Direct Expenses | P&L (gross profit) |
| Rent, salary, electricity | Indirect Expenses | P&L |
| Interest received, commission | Indirect Incomes | P&L |
| CGST, SGST, IGST | Duties & Taxes | Balance Sheet |
| Furniture, computer | Fixed Assets | Balance Sheet |

## M – Chunk 3: Ledger banana
- Gateway of Tally → **Create** → **Ledger** (ya Alt+C).
- Naam, **Under** (group), opening balance (agar purani books se aa rahe ho).
- Party ledgers mein: address, state, GSTIN (GST on ho toh), "maintain balances bill-by-bill" (outstanding track ke liye).
- Bank ledger mein: account number, IFSC, cheque book (optional).

```callout
{
 "kind": "tip",
 "title": "Naming ek jaisa rakho",
 "body": "Party ka naam GST certificate ke hisaab se poora likho ('Ramesh Traders Pvt Ltd'), short form nahi. Ek party ke do ledgers (Ramesh, Ramesh Traders) banenge toh outstanding galat aayega."
}
```

## H – Haath se karo
**Worked example.** Company "Sharma Electronics", Pune, FY 1-Apr-2026. Ledgers: Capital (Capital Account, ₹5,00,000 Cr opening), SBI Current (Bank Accounts), Ramesh Traders (Sundry Debtors), Suresh Distributors (Sundry Creditors), Shop Rent (Indirect Expenses), Sales (Sales Accounts), Purchase (Purchase Accounts).

**Aapki baari.**
1. TallyPrime (Educational mode free hai) mein ek trading company banao.
2. Upar ke 7 ledgers banao, sahi group ke saath.
3. Display → List of Accounts kholo aur check karo sab sahi group mein hain.

## J – Summary
- Alt+K → Create company; FY 1 April se; F11 se features on.
- Group sahi = report sahi (Sundry Debtors, Creditors, Indirect Expenses...).
- Ledger: naam, under, opening balance, party details/GSTIN.
- Ek party = ek ledger, poora sahi naam.
## O – Aage kya
Agla module: **Vouchers**: payment, receipt, contra aur journal entries. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: wrong group, wrong Balance Sheet
An accountant created the "Office Rent" ledger under **Sundry Creditors** by mistake. At year end, rent appeared in the Balance Sheet as a "liability", while the P&L showed lower expenses and higher profit. The CA caught it, and the whole year's reports had to be redone. In Tally, **right group = right report**.

**After this lesson you'll be able to create a company in TallyPrime, set the financial year, and create ledgers under the right groups.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "When I create a ledger, can I pick any group?"},
  {"character": "guru", "mood": "explaining", "say": "No! The group decides whether the account goes to the Balance Sheet or the P&L."},
  {"character": "priya", "mood": "surprised", "say": "So where do customers go?"},
  {"character": "guru", "mood": "happy", "say": "Sundry Debtors. Suppliers: Sundry Creditors. Rent: Indirect Expenses."}
 ]
}
```

## A – Analogy: wardrobe shelves
Groups are wardrobe shelves: clothes, books, medicines. Ledgers are the items. Put a book on the medicine shelf and you'll find the wrong thing later. Tally builds reports by looking at those shelves.

## M – Chunk 1: Creating a company
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alt+K (Company) → Create", "kind": "start"},
  {"id": "b", "label": "Name, address, state, PIN, phone, email"},
  {"id": "c", "label": "Financial year beginning: 1-Apr-YYYY; books beginning"},
  {"id": "d", "label": "Base currency ₹, security (password) optional"},
  {"id": "e", "label": "F11 Features: turn on GST, inventory, payroll as needed", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Useful shortcuts: **F11** features, **F12** configure, **Alt+F2** change period, **F2** change date, **Ctrl+A** save/accept, **Esc** back, **Alt+C** create a master mid-entry.

## M – Chunk 2: Common groups
| Ledger | Group | Report |
|---|---|---|
| Customers (Ramesh Traders) | Sundry Debtors | Balance Sheet (asset) |
| Suppliers (Suresh & Co) | Sundry Creditors | Balance Sheet (liability) |
| SBI Current A/c | Bank Accounts | Balance Sheet |
| Cash | Cash-in-Hand (created by default) | Balance Sheet |
| Owner's capital | Capital Account | Balance Sheet |
| Sales | Sales Accounts | P&L |
| Purchase | Purchase Accounts | P&L |
| Freight inward, wages | Direct Expenses | P&L (gross profit) |
| Rent, salary, electricity | Indirect Expenses | P&L |
| Interest received, commission | Indirect Incomes | P&L |
| CGST, SGST, IGST | Duties & Taxes | Balance Sheet |
| Furniture, computers | Fixed Assets | Balance Sheet |

## M – Chunk 3: Creating a ledger
- Gateway of Tally → **Create** → **Ledger** (or Alt+C).
- Name, **Under** (group), opening balance (if moving from older books).
- For party ledgers: address, state, GSTIN (if GST is on), "maintain balances bill-by-bill" (to track outstandings).
- For bank ledgers: account number, IFSC, cheque book (optional).

```callout
{
 "kind": "tip",
 "title": "Keep naming consistent",
 "body": "Write the party's full name as on its GST certificate ('Ramesh Traders Pvt Ltd'), not a short form. Two ledgers for one party (Ramesh, Ramesh Traders) make outstandings wrong."
}
```

## H – Hands-on
**Worked example.** Company "Sharma Electronics", Pune, FY 1-Apr-2026. Ledgers: Capital (Capital Account, ₹5,00,000 Cr opening), SBI Current (Bank Accounts), Ramesh Traders (Sundry Debtors), Suresh Distributors (Sundry Creditors), Shop Rent (Indirect Expenses), Sales (Sales Accounts), Purchase (Purchase Accounts).

**Your turn.**
1. Create a trading company in TallyPrime (Educational mode is free).
2. Create the 7 ledgers above under the right groups.
3. Open Display → List of Accounts and check each is in the right group.

## J – Summary
- Alt+K → Create company; FY from 1 April; turn on features with F11.
- Right group = right report (Sundry Debtors, Creditors, Indirect Expenses...).
- Ledger: name, under, opening balance, party details/GSTIN.
- One party = one ledger, with the full correct name.
## O – What's next
Next module: **Vouchers**: payment, receipt, contra and journal entries. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Company + ledgers**

- Alt+K → Create · F11 features · F12 configure
- Alt+F2 period · F2 date · Ctrl+A save · Alt+C naya master
- Customer = Sundry Debtors · Supplier = Sundry Creditors
- Rent/salary = Indirect Expenses · Wages/freight in = Direct Expenses
- GST ledgers = Duties & Taxes
===cheat-en===
**Company + ledgers**

- Alt+K → Create · F11 features · F12 configure
- Alt+F2 period · F2 date · Ctrl+A save · Alt+C new master
- Customer = Sundry Debtors · Supplier = Sundry Creditors
- Rent/salary = Indirect Expenses · Wages/freight in = Direct Expenses
- GST ledgers = Duties & Taxes
===questions===
Q: Customer ka ledger kis group mein banta hai? || Which group holds a customer's ledger?
* Sundry Debtors || Sundry Debtors
- Sundry Creditors || Sundry Creditors
- Indirect Incomes || Indirect Incomes
> Customer se paisa lena hai, isliye debtor. || The customer owes money, so they're a debtor.

Q: Office ka kiraya ledger kis group mein? || Which group holds the office rent ledger?
- Fixed Assets || Fixed Assets
- Sundry Creditors || Sundry Creditors
* Indirect Expenses || Indirect Expenses
> Rent operating kharcha hai, P&L mein jaata hai. || Rent is an operating expense and goes to the P&L.

Q: TallyPrime mein GST jaise features on karne ki key? || Which key turns on features like GST in TallyPrime?
- F2 || F2
* F11 || F11
- Esc || Esc
> F11 = company features; F12 = configuration. || F11 = company features; F12 = configuration.

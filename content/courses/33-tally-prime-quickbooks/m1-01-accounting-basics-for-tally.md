---
title: Tally se pehle: accounting ke basic niyam
type: text
minutes: 14
free: true
---
===hi===
## S – Story: Tally aata hai, accounting nahi
Rohit ne Tally ka course kiya, shortcuts yaad the. Interview mein poocha gaya: "Bijli ka bill cash se diya, entry kya hogi?" Woh atak gaya: Electricity Dr ya Cash Dr? Tally sirf tool hai. Asli cheez **accounting ki samajh** hai: kaunsa account debit, kaunsa credit, aur kyun. Yeh samajh aa gayi toh Tally 2 din ka kaam hai.

**Is lesson ke baad aap accounts ke types pehchaan paoge, debit-credit ke golden rules laga paoge, aur roz ke transactions ki entry soch paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Debit matlab paisa gaya, credit matlab aaya, na?"},
  {"character": "guru", "mood": "explaining", "say": "Bank statement mein aisa lagta hai. Accounting mein account ke type pe depend karta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Toh yaad kaise rakhein?"},
  {"character": "guru", "mood": "happy", "say": "Teen golden rules. Bas unhe pakad lo."}
 ]
}
```

## A – Analogy: do khaane wali diary
Har len-den ke do pehlu hote hain: kuch aaya, kuch gaya. Aapne ₹500 ki kitaab cash se kharidi: kitaab aayi (debit), cash gaya (credit). Double entry wahi do khaane wali diary hai, aur dono taraf hamesha barabar.

## M – Chunk 1: Accounts ke types (traditional)
```mindmap
{
 "center": "Accounts",
 "branches": [
  {"label": "Personal", "children": ["Log aur sansthaayein", "Ramesh, SBI Bank, Capital"]},
  {"label": "Real", "children": ["Cheezein (assets)", "Cash, furniture, stock, building"]},
  {"label": "Nominal", "children": ["Kharche, aamdani, nuksaan, munafa", "Rent, salary, sales, interest"]}
 ]
}
```

## M – Chunk 2: Golden rules
| Account | Debit | Credit |
|---|---|---|
| Personal | Receiver (jo leta hai) | Giver (jo deta hai) |
| Real | What comes in (jo aata hai) | What goes out (jo jaata hai) |
| Nominal | Expenses & losses | Incomes & gains |

**Examples:**
| Transaction | Debit | Credit |
|---|---|---|
| Bijli bill ₹2,000 cash se | Electricity (nominal: kharcha) | Cash (real: gaya) |
| Ramesh ko maal ₹10,000 udhaar becha | Ramesh (personal: receiver) | Sales (nominal: aamdani) |
| Bank mein ₹5,000 cash jama | Bank (personal: receiver) | Cash (real: gaya) |
| Furniture ₹15,000 cheque se | Furniture (real: aaya) | Bank (personal: giver) |

## M – Chunk 3: Tally ki bhasha: groups
Tally mein har ledger ek **group** ke andar hota hai, aur group se Tally samajhta hai ki account Balance Sheet mein jayega ya P&L mein.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Transaction pehchaano", "kind": "start"},
  {"id": "b", "label": "Kaunse 2 accounts (ledgers)?"},
  {"id": "c", "label": "Har ledger ka group (Sundry Debtors, Indirect Expenses...)"},
  {"id": "d", "label": "Golden rule se Dr / Cr"},
  {"id": "e", "label": "Sahi voucher type mein entry", "kind": "end"}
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
 "kind": "remember",
 "title": "Debit = Credit hamesha",
 "body": "Har entry mein total debit aur total credit barabar hote hain. Isliye Trial Balance milta hai. Na mile toh kahin entry galat hai."
}
```

## H – Haath se karo
**Worked example.** "Office ka kiraya ₹12,000 bank se diya": Rent (nominal, kharcha) Dr ₹12,000; Bank (personal, giver) Cr ₹12,000.

**Aapki baari.** In 6 ki Dr/Cr likho:
1. Owner ne business mein ₹1,00,000 cash lagaya.
2. Suresh se ₹20,000 ka maal udhaar kharida.
3. Staff ko ₹15,000 salary cash di.
4. Customer se ₹8,000 commission mila (bank mein).
5. ₹3,000 ka stationery cash se.
6. Suresh ko ₹20,000 bank se chukaya.

## J – Summary
- Accounts: personal, real, nominal.
- Golden rules: receiver/giver, comes in/goes out, expenses/incomes.
- Har entry: debit = credit.
- Tally mein ledger + group se sahi report banti hai.
## O – Aage kya
Agla lesson: **TallyPrime mein company setup, ledgers aur groups**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: knows Tally, not accounting
Rohit took a Tally course and knew the shortcuts. In an interview he was asked: "The electricity bill was paid in cash; what's the entry?" He froze: Electricity Dr or Cash Dr? Tally is only a tool. What matters is **understanding accounting**: which account is debited, which is credited, and why. Once that clicks, Tally takes two days.

**After this lesson you'll be able to identify account types, apply the golden rules of debit and credit, and work out entries for everyday transactions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Debit means money went out and credit means money came in, right?"},
  {"character": "guru", "mood": "explaining", "say": "It looks that way on a bank statement. In accounting it depends on the type of account."},
  {"character": "chintu", "mood": "surprised", "say": "So how do I remember?"},
  {"character": "guru", "mood": "happy", "say": "Three golden rules. Just hold on to them."}
 ]
}
```

## A – Analogy: a two-column diary
Every transaction has two sides: something comes, something goes. You buy a ₹500 book in cash: the book comes in (debit), cash goes out (credit). Double entry is that two-column diary, and both sides always match.

## M – Chunk 1: Types of accounts (traditional)
```mindmap
{
 "center": "Accounts",
 "branches": [
  {"label": "Personal", "children": ["People and organisations", "Ramesh, SBI Bank, Capital"]},
  {"label": "Real", "children": ["Things (assets)", "Cash, furniture, stock, building"]},
  {"label": "Nominal", "children": ["Expenses, incomes, losses, gains", "Rent, salary, sales, interest"]}
 ]
}
```

## M – Chunk 2: The golden rules
| Account | Debit | Credit |
|---|---|---|
| Personal | The receiver | The giver |
| Real | What comes in | What goes out |
| Nominal | Expenses & losses | Incomes & gains |

**Examples:**
| Transaction | Debit | Credit |
|---|---|---|
| Electricity bill ₹2,000 paid in cash | Electricity (nominal: expense) | Cash (real: goes out) |
| Goods sold to Ramesh on credit, ₹10,000 | Ramesh (personal: receiver) | Sales (nominal: income) |
| ₹5,000 cash deposited in the bank | Bank (personal: receiver) | Cash (real: goes out) |
| Furniture ₹15,000 by cheque | Furniture (real: comes in) | Bank (personal: giver) |

## M – Chunk 3: Tally's language: groups
In Tally every ledger sits under a **group**, and the group tells Tally whether the account goes to the Balance Sheet or the P&L.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Identify the transaction", "kind": "start"},
  {"id": "b", "label": "Which 2 accounts (ledgers)?"},
  {"id": "c", "label": "Each ledger's group (Sundry Debtors, Indirect Expenses...)"},
  {"id": "d", "label": "Dr / Cr by the golden rule"},
  {"id": "e", "label": "Enter it in the right voucher type", "kind": "end"}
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
 "kind": "remember",
 "title": "Debit = Credit, always",
 "body": "In every entry, total debits equal total credits. That's why the Trial Balance tallies. If it doesn't, an entry is wrong somewhere."
}
```

## H – Hands-on
**Worked example.** "Office rent ₹12,000 paid from the bank": Rent (nominal, expense) Dr ₹12,000; Bank (personal, giver) Cr ₹12,000.

**Your turn.** Write the Dr/Cr for these 6:
1. The owner brought ₹1,00,000 cash into the business.
2. Goods worth ₹20,000 bought on credit from Suresh.
3. ₹15,000 salary paid to staff in cash.
4. ₹8,000 commission received from a customer (into the bank).
5. ₹3,000 of stationery bought in cash.
6. ₹20,000 paid to Suresh from the bank.

## J – Summary
- Accounts: personal, real, nominal.
- Golden rules: receiver/giver, comes in/goes out, expenses/incomes.
- Every entry: debit = credit.
- In Tally, ledger + group produce the right reports.
## O – What's next
Next lesson: **Company setup, ledgers and groups in TallyPrime**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Golden rules**

- Personal: Dr receiver · Cr giver
- Real: Dr comes in · Cr goes out
- Nominal: Dr expenses/losses · Cr incomes/gains
- Debit = Credit hamesha
- Ledger → group → report
===cheat-en===
**Golden rules**

- Personal: Dr receiver · Cr giver
- Real: Dr what comes in · Cr what goes out
- Nominal: Dr expenses/losses · Cr incomes/gains
- Debit = Credit, always
- Ledger → group → report
===questions===
Q: Bijli ka bill cash se diya. Kaun debit hoga? || The electricity bill was paid in cash. Which account is debited?
* Electricity expense || Electricity expense
- Cash || Cash
- Capital || Capital
> Kharcha (nominal) debit; cash (real, gaya) credit. || The expense (nominal) is debited; cash (real, goes out) is credited.

Q: Ramesh ko udhaar maal becha. Ramesh ka account? || Goods sold to Ramesh on credit. Ramesh's account is?
- Credit, kyunki usne diya || Credited, because he gave
* Debit, kyunki woh receiver hai || Debited, because he is the receiver
- Koi entry nahi || No entry
> Personal account: receiver debit. || Personal account: debit the receiver.

Q: Furniture cheque se kharida. Furniture kis type ka account hai? || Furniture bought by cheque. What type of account is Furniture?
- Personal || Personal
* Real || Real
- Nominal || Nominal
> Cheezein/assets real accounts hain; jo aata hai woh debit. || Things/assets are real accounts; what comes in is debited.

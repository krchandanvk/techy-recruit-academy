---
title: Banking system aur products: bank paisa kaise kamata hai
type: text
minutes: 12
free: true
---
===hi===
## S – Story: Riya ka pehla din
Riya B.Com ke baad ek private bank ke operations centre mein join karti hai. Pehle hi din team leader poochhta hai: "CASA ratio kya hai? Payments bank aur small finance bank mein fark?" Riya chup. Shaam tak use samajh aata hai ki BFSI ops mein har file, har form ke peeche yahi basics hain.

**Is lesson ke baad aap jaanoge Indian banking system kaun chalata hai, bank ke types, deposit products, aur bank kamata kaise hai.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Bank toh bas paise rakhta hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Rakhta bhi hai, udhaar bhi deta hai. Deposit pe kam byaaj deta hai, loan pe zyada leta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Yahi beech ka fark kamai hai?"},
  {"character": "guru", "mood": "happy", "say": "Haan, isse Net Interest Margin kehte hain. Plus fees aur charges."}
 ]
}
```

## A – Analogy: paani ki tanki
Bank ek badi tanki jaisa hai. Log paani (deposit) daalte hain, bank pipe se zaroorat walon ko paani (loan) deta hai. RBI tanki ka inspector hai jo dekhta hai ki tanki kabhi khaali na ho aur pipe safe ho.

## M – Chunk 1: Kaun chalata hai, kaun se bank
```mindmap
{
 "center": "Indian banking",
 "branches": [
  {"label": "Regulator", "children": ["RBI: banks, NBFCs, payments", "Monetary policy, repo rate"]},
  {"label": "Commercial banks", "children": ["Public sector (SBI, PNB)", "Private (HDFC, ICICI)", "Foreign banks"]},
  {"label": "Special banks", "children": ["Small Finance Bank: chhote borrowers", "Payments Bank: deposit, no loan", "RRB aur Cooperative banks"]},
  {"label": "NBFC", "children": ["Loan dete hain, demand deposit nahi", "Jaise Bajaj Finance"]}
 ]
}
```

**Payments bank** deposit le sakta hai (limit ke saath) aur payments kar sakta hai, par loan nahi de sakta. **Small finance bank** chhote vyapari, kisan aur kam-income logon ko loan deta hai.

## M – Chunk 2: Deposit products
| Product | Kiske liye | Byaaj | Ops mein kya dekhna |
|---|---|---|---|
| Savings account | Aam log | Kam | KYC, nominee, minimum balance |
| Current account | Business | Aam taur pe nahi | Business proof, GST, partners ka KYC |
| Fixed Deposit (FD) | Ek baar ki rakam | Fixed, zyada | Tenure, maturity instruction |
| Recurring Deposit (RD) | Har mahine bachat | Fixed | Monthly debit, missed instalments |

**CASA** = Current + Savings deposits. Inpe byaaj kam dena padta hai, isliye high CASA ratio bank ke liye accha hai.

## M – Chunk 3: Bank kamata kaise hai
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Deposit lo (kam byaaj)", "kind": "start"},
  {"id": "b", "label": "Loan do (zyada byaaj)"},
  {"id": "c", "label": "Fees: cards, transfers, lockers"},
  {"id": "d", "label": "Kamai: NIM + fees", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Ops kyun important",
 "body": "Ek galat KYC ya galat disbursement se fraud, penalty aur customer complaint aati hai. Operations team bank ki suraksha ki pehli deewar hai."
}
```

## H – Haath se karo
**Worked example.** Ek bank ke paas ₹100 crore deposit hain, jisme ₹40 crore savings + current hain. CASA ratio = 40/100 = 40%.

**Aapki baari.**
1. Apne shehar ke 1 public, 1 private, 1 small finance bank aur 1 payments bank ka naam likho.
2. Ek bank ki website pe savings aur FD ka current byaaj dekho, fark likho.
3. ₹250 crore deposit mein ₹110 crore CASA ho to CASA ratio nikalo.

## J – Summary
- RBI banks, NBFCs aur payment systems ka regulator hai.
- Types: public, private, foreign, small finance, payments, RRB, cooperative; NBFC alag.
- Deposits: savings, current, FD, RD; CASA = current + savings.
- Kamai = Net Interest Margin + fees.
## O – Aage kya
Agla lesson: **Bank operations ka ek din**: front office, back office, maker-checker aur TAT.
===en===
## S – Story: Riya's first day
After her B.Com, Riya joins the operations centre of a private bank. On day one her team leader asks: "What is the CASA ratio? How is a payments bank different from a small finance bank?" Riya has no answer. By evening she sees that every file and form in BFSI ops sits on these basics.

**After this lesson you'll know who runs Indian banking, the types of banks, deposit products and how a bank earns.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "A bank just keeps money, right?"},
  {"character": "guru", "mood": "explaining", "say": "It keeps it and lends it. It pays low interest on deposits and charges more on loans."},
  {"character": "chintu", "mood": "surprised", "say": "So that gap is the income?"},
  {"character": "guru", "mood": "happy", "say": "Yes, the Net Interest Margin. Plus fees and charges."}
 ]
}
```

## A – Analogy: a water tank
A bank is like a big tank. People pour in water (deposits) and the bank pipes it to those who need it (loans). The RBI is the inspector making sure the tank never runs dry and the pipes are safe.

## M – Chunk 1: Who runs it, which banks
```mindmap
{
 "center": "Indian banking",
 "branches": [
  {"label": "Regulator", "children": ["RBI: banks, NBFCs, payments", "Monetary policy, repo rate"]},
  {"label": "Commercial banks", "children": ["Public sector (SBI, PNB)", "Private (HDFC, ICICI)", "Foreign banks"]},
  {"label": "Special banks", "children": ["Small Finance Bank: small borrowers", "Payments Bank: deposits, no loans", "RRBs and cooperative banks"]},
  {"label": "NBFC", "children": ["Lend, no demand deposits", "e.g. Bajaj Finance"]}
 ]
}
```

A **payments bank** can take deposits (within a limit) and make payments but cannot lend. A **small finance bank** lends to small traders, farmers and low-income customers.

## M – Chunk 2: Deposit products
| Product | For whom | Interest | What ops checks |
|---|---|---|---|
| Savings account | Individuals | Low | KYC, nominee, minimum balance |
| Current account | Businesses | Usually none | Business proof, GST, partners' KYC |
| Fixed Deposit (FD) | A lump sum | Fixed, higher | Tenure, maturity instruction |
| Recurring Deposit (RD) | Monthly saving | Fixed | Monthly debit, missed instalments |

**CASA** = Current + Savings deposits. They cost the bank little interest, so a high CASA ratio is good for a bank.

## M – Chunk 3: How a bank earns
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Take deposits (low interest)", "kind": "start"},
  {"id": "b", "label": "Lend (higher interest)"},
  {"id": "c", "label": "Fees: cards, transfers, lockers"},
  {"id": "d", "label": "Income: NIM + fees", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Why ops matters",
 "body": "One wrong KYC or wrong disbursement brings fraud, penalties and complaints. The operations team is the bank's first line of defence."
}
```

## H – Hands-on
**Worked example.** A bank has ₹100 crore in deposits, of which ₹40 crore is savings + current. CASA ratio = 40/100 = 40%.

**Your turn.**
1. Name 1 public, 1 private, 1 small finance and 1 payments bank in your city.
2. Check a bank's website for current savings and FD rates; note the gap.
3. With ₹250 crore deposits and ₹110 crore CASA, work out the CASA ratio.

## J – Summary
- The RBI regulates banks, NBFCs and payment systems.
- Types: public, private, foreign, small finance, payments, RRB, cooperative; NBFCs are separate.
- Deposits: savings, current, FD, RD; CASA = current + savings.
- Income = Net Interest Margin + fees.
## O – What's next
Next lesson: **A day in bank operations**: front office, back office, maker-checker and TAT.
===cheat-hi===
**Banking basics**

- RBI = regulator
- Payments bank: deposit + payment, loan nahi
- SFB: chhote borrowers ko loan
- CASA = Current + Savings; high = accha
- Kamai = NIM + fees
===cheat-en===
**Banking basics**

- RBI = regulator
- Payments bank: deposits + payments, no loans
- SFB: loans to small borrowers
- CASA = Current + Savings; higher is better
- Income = NIM + fees
===questions===
Q: Payments bank kya nahi kar sakta? || What can a payments bank NOT do?
- Deposit lena || Take deposits
* Loan dena || Give loans
- UPI payments || UPI payments
> Payments bank deposit aur payments karta hai, lending allowed nahi. || Payments banks take deposits and make payments; lending is not allowed.

Q: CASA mein kaun se deposits aate hain? || Which deposits make up CASA?
* Current aur Savings || Current and savings
- FD aur RD || FD and RD
- Loan aur EMI || Loans and EMIs
> CASA = Current Account + Savings Account deposits. || CASA = current account + savings account deposits.

Q: ₹200 crore deposit mein ₹90 crore CASA ho to CASA ratio? || With ₹200 crore deposits and ₹90 crore CASA, what is the CASA ratio?
- 90% || 90%
- 22% || 22%
* 45% || 45%
> 90 / 200 = 0.45 = 45%. || 90 / 200 = 0.45 = 45%.

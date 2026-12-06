---
title: Payments: UPI, NEFT, RTGS, IMPS, cards aur failed transactions
type: text
minutes: 13
free: false
---
===hi===
## S – Story: paisa kata, pahuncha nahi
Vikram ne dost ko UPI se ₹2,000 bheje. Account se paisa kat gaya, dost ko nahi mila. Vikram ne customer care ko call kiya. Payments Ops analyst ne transaction ID se dekha: beneficiary bank ka server down tha. Rule ke hisaab se paisa agle din tak auto-reverse ho gaya. Payments ops ka kaam: **har rupaya ka hisaab, time pe**.

**Is lesson ke baad aap jaanoge NEFT, RTGS, IMPS, UPI ka fark, card payment kaise chalta hai, NACH, reconciliation, aur failed transaction ke rules.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "UPI, IMPS, NEFT: sab ek hi cheez nahi?"},
  {"character": "guru", "mood": "explaining", "say": "Sab paisa bhejte hain, par speed, limit aur settlement alag hai."},
  {"character": "chintu", "mood": "surprised", "say": "Settlement kya hai?"},
  {"character": "guru", "mood": "happy", "say": "Banks ke beech asli paisa ka hisaab barabar karna. Yahi reconciliation ka base hai."}
 ]
}
```

## A – Analogy: courier services
Normal post (NEFT) batch mein jaati hai, speed post (IMPS/UPI) turant, aur bade parcel ki special delivery (RTGS) sirf badi rakam ke liye. Sab pahunchate hain, tareeka alag.

## M – Chunk 1: Transfer systems
| System | Kaun chalata | Speed | Limit | Use |
|---|---|---|---|---|
| NEFT | RBI | Half-hourly batches, 24x7 | Koi minimum nahi | Normal transfers |
| RTGS | RBI | Real-time, 24x7 | Minimum ₹2 lakh | Badi rakam |
| IMPS | NPCI | Turant, 24x7 | ₹5 lakh tak | Instant transfer |
| UPI | NPCI | Turant, 24x7 | Aam taur pe ₹1 lakh / txn (kuch categories zyada) | Roz ke payments |
| NACH | NPCI | Scheduled | Mandate ke hisaab | EMI, SIP auto-debit |

## M – Chunk 2: Card payment kaise chalta hai
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Customer card swipe / tap", "kind": "start"},
  {"id": "b", "label": "Merchant ka acquirer bank"},
  {"id": "c", "label": "Network: Visa, Mastercard, RuPay"},
  {"id": "d", "label": "Issuer bank: balance / limit check", "kind": "decision"},
  {"id": "e", "label": "Approve ya decline, settlement baad mein", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Chargeback:** customer dispute kare (jaise saamaan nahi aaya), issuer bank network ke through merchant se paisa wapas maangta hai. Disputes team documents aur timelines track karti hai.

## M – Chunk 3: Payments ops ka kaam
```mindmap
{
 "center": "Payments ops",
 "branches": [
  {"label": "Reconciliation", "children": ["Bank records vs network / NPCI file", "Mismatch dhoondhna aur theek"]},
  {"label": "Failed txns", "children": ["Debit hua, credit nahi", "Auto-reversal TAT track"]},
  {"label": "Disputes", "children": ["Chargeback, fraud claims", "Documents aur deadlines"]},
  {"label": "Mandates", "children": ["NACH register / cancel", "Bounce handling"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Failed transaction ke rules (RBI TAT)",
 "body": "UPI / IMPS mein paisa kata par beneficiary ko nahi mila to aam taur pe T+1 din tak reversal. Bank late kare to customer ko roz ₹100 compensation. ATM mein cash na nikle par paisa kate to T+5 din. Har case transaction ID / UTR se track hota hai."
}
```

## H – Hands-on
**Worked example.** Customer ko ₹3 lakh turant bhejne hain, raat 11 baje. Options: IMPS (₹5 lakh tak) ya RTGS (24x7, ₹2 lakh se upar). Dono chalenge; UPI limit se zyada hai.

**Aapki baari.**
1. ₹50,000 rent har mahine landlord ko auto jaana chahiye. Kaunsa system?
2. ₹25 lakh ka property payment. Kaunsa system aur kyun?
3. Reconciliation sheet: bank ke 5 UPI txns vs NPCI file ke 4. Mismatch kaise dhoondhoge? 3 steps likho.

## J – Summary
- NEFT (batch), RTGS (₹2 lakh+, real-time), IMPS (₹5 lakh tak, turant), UPI (roz ke), NACH (auto-debit).
- Card flow: merchant → acquirer → network → issuer; chargeback disputes ke liye.
- Ops: reconciliation, failed txns, disputes, mandates.
- Failed UPI/IMPS: T+1 reversal, late pe ₹100/din compensation.
## O – Aage kya
Agla module: **Insurance basics**: life, health, motor aur key terms.
===en===
## S – Story: money debited, never arrived
Vikram sent a friend ₹2,000 by UPI. It left his account but the friend never got it. Vikram called customer care. A Payments Ops analyst traced the transaction ID: the beneficiary bank's server was down. Under the rules the money auto-reversed by the next day. Payments ops' job: **every rupee accounted for, on time**.

**After this lesson you'll know how NEFT, RTGS, IMPS and UPI differ, how card payments work, NACH, reconciliation and the rules for failed transactions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "UPI, IMPS, NEFT: aren't they all the same?"},
  {"character": "guru", "mood": "explaining", "say": "They all send money, but speed, limits and settlement differ."},
  {"character": "chintu", "mood": "surprised", "say": "What's settlement?"},
  {"character": "guru", "mood": "happy", "say": "Squaring the actual money between banks. It's the base of reconciliation."}
 ]
}
```

## A – Analogy: courier services
Ordinary post (NEFT) goes in batches, speed post (IMPS/UPI) goes instantly, and special delivery for big parcels (RTGS) is only for large amounts. All deliver, in different ways.

## M – Chunk 1: Transfer systems
| System | Run by | Speed | Limit | Use |
|---|---|---|---|---|
| NEFT | RBI | Half-hourly batches, 24x7 | No minimum | Regular transfers |
| RTGS | RBI | Real-time, 24x7 | Minimum ₹2 lakh | Large amounts |
| IMPS | NPCI | Instant, 24x7 | Up to ₹5 lakh | Instant transfers |
| UPI | NPCI | Instant, 24x7 | Usually ₹1 lakh / txn (higher for some categories) | Everyday payments |
| NACH | NPCI | Scheduled | As per mandate | EMI and SIP auto-debit |

## M – Chunk 2: How a card payment works
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Customer swipes / taps the card", "kind": "start"},
  {"id": "b", "label": "Merchant's acquirer bank"},
  {"id": "c", "label": "Network: Visa, Mastercard, RuPay"},
  {"id": "d", "label": "Issuer bank: balance / limit check", "kind": "decision"},
  {"id": "e", "label": "Approve or decline, settle later", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Chargeback:** when a customer disputes a payment (say, goods never arrived), the issuer claims the money back from the merchant through the network. The disputes team tracks documents and deadlines.

## M – Chunk 3: What payments ops does
```mindmap
{
 "center": "Payments ops",
 "branches": [
  {"label": "Reconciliation", "children": ["Bank records vs network / NPCI file", "Find and fix mismatches"]},
  {"label": "Failed txns", "children": ["Debited, not credited", "Track auto-reversal TAT"]},
  {"label": "Disputes", "children": ["Chargebacks, fraud claims", "Documents and deadlines"]},
  {"label": "Mandates", "children": ["Register / cancel NACH", "Handle bounces"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Failed transaction rules (RBI TAT)",
 "body": "If UPI or IMPS money is debited but not credited to the beneficiary, it is usually reversed by T+1. If the bank is late, the customer gets ₹100 a day as compensation. For an ATM debit with no cash, T+5 days. Every case is tracked by transaction ID / UTR."
}
```

## H – Hands-on
**Worked example.** A customer must send ₹3 lakh right away at 11 PM. Options: IMPS (up to ₹5 lakh) or RTGS (24x7, above ₹2 lakh). Both work; it is above the UPI limit.

**Your turn.**
1. ₹50,000 rent should go to the landlord automatically every month. Which system?
2. A ₹25 lakh property payment. Which system and why?
3. Reconciliation sheet: 5 UPI txns in the bank's records vs 4 in the NPCI file. Write 3 steps to find the mismatch.

## J – Summary
- NEFT (batches), RTGS (₹2 lakh+, real-time), IMPS (up to ₹5 lakh, instant), UPI (everyday), NACH (auto-debit).
- Card flow: merchant → acquirer → network → issuer; chargebacks for disputes.
- Ops: reconciliation, failed txns, disputes, mandates.
- Failed UPI/IMPS: T+1 reversal, ₹100/day compensation if late.
## O – What's next
Next module: **Insurance basics**: life, health, motor and key terms.
===cheat-hi===
**Payments**

- NEFT: batch · RTGS: ₹2L+ real-time
- IMPS: ₹5L tak turant · UPI: roz ke
- NACH: EMI / SIP auto-debit
- Card: Merchant → Acquirer → Network → Issuer
- Failed UPI/IMPS: T+1, late = ₹100/din
===cheat-en===
**Payments**

- NEFT: batches · RTGS: ₹2L+ real-time
- IMPS: up to ₹5L instant · UPI: everyday
- NACH: EMI / SIP auto-debit
- Card: Merchant → Acquirer → Network → Issuer
- Failed UPI/IMPS: T+1, late = ₹100/day
===questions===
Q: RTGS ki minimum rakam? || What is the RTGS minimum amount?
- ₹1,000 || ₹1,000
* ₹2 lakh || ₹2 lakh
- ₹10 lakh || ₹10 lakh
> RTGS badi rakam ke liye, minimum ₹2 lakh. || RTGS is for large amounts, minimum ₹2 lakh.

Q: EMI auto-debit kis system se hota hai? || Which system runs EMI auto-debits?
- RTGS || RTGS
- Cheque || Cheque
* NACH || NACH
> NACH mandate se scheduled debit hota hai. || A NACH mandate sets up scheduled debits.

Q: Card payment mein customer ka card kisne issue kiya? || In a card payment, who issued the customer's card?
* Issuer bank || The issuer bank
- Acquirer bank || The acquirer bank
- Merchant || The merchant
> Issuer customer ka bank hai, acquirer merchant ka. || The issuer is the customer's bank; the acquirer is the merchant's.

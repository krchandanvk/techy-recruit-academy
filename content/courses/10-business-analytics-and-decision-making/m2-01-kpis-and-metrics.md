---
title: KPIs aur metrics: business ko numbers mein samajhna
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 1 crore downloads, phir bhi nuksaan
Ek app startup ne press release kiya: "1 crore downloads!" Investors ne poochha: "Kitne log 30 din baad bhi use kar rahe hain, aur ek customer laane ka kharcha kitna?" 30-day retention 8% tha aur har user laane mein ₹400 lag rahe the, jab ki ek user se kamaai ₹150. Vanity metric bada tha, business ka sach chhota.

**Is lesson ke baad aap North Star metric, vanity vs actionable metrics, unit economics (CAC, LTV, contribution margin), funnel aur cohort retention, aur metric ki definition likhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Followers 10 lakh! Hum jeet gaye!"},
  {"character": "guru", "mood": "explaining", "say": "Followers se kitne customers bane, aur kitna kamaaya?"},
  {"character": "chintu", "mood": "thinking", "say": "Woh to pata nahi..."},
  {"character": "guru", "mood": "happy", "say": "Wahi asli metric hai. Baaki vanity."}
 ]
}
```

## A – Analogy: dukaan ki galle ki ginti
Dukaan mein kitne log aaye (footfall) achha lagta hai, par shaam ko galla gin ke pata chalta hai kitna kamaaya, aur kharcha nikaal ke kitna bacha. Business analytics galla ginna hai, bheed nahi.

## M – Chunk 1: Vanity vs actionable
| Vanity | Actionable |
|---|---|
| Total downloads | 30-day retention % |
| Page views | Conversion rate (visit → purchase) |
| Followers | Leads aur cost per lead |
| Total revenue (bina cost) | Contribution margin per order |

**North Star metric:** ek number jo customer value aur business growth dono pakde. Jaise food delivery: "weekly orders delivered on time"; SaaS: "weekly active teams".

## M – Chunk 2: Unit economics
| Metric | Formula | Matlab |
|---|---|---|
| CAC | Marketing + sales kharcha / naye customers | Ek customer laane ka kharcha |
| AOV | Revenue / orders | Average order value |
| Contribution margin | Revenue − variable cost (product, delivery, payment fee) | Har order pe kitna bacha |
| LTV | Avg margin per order × orders per saal × saal tak customer | Customer se poori zindagi ka faayda |
| LTV : CAC | LTV / CAC | 3:1 ke aas-paas healthy maana jaata hai |
| Payback | CAC / monthly margin per customer | Kitne mahine mein kharcha wapas |

**Example:** CAC ₹600; har order pe margin ₹120; customer saal mein 6 order, 2 saal tak → LTV = 120 × 6 × 2 = ₹1,440. LTV:CAC = 2.4 → theek, par improve karna hai.

## M – Chunk 3: Funnel aur cohort
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Visitors: 1,00,000", "kind": "start"},
  {"id": "b", "label": "Product view: 40,000 (40%)"},
  {"id": "c", "label": "Add to cart: 8,000 (20%)"},
  {"id": "d", "label": "Checkout: 3,200 (40%)"},
  {"id": "e", "label": "Purchase: 2,400 (75%) → overall 2.4%", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Sabse bada drop (yahan view → cart, 80% chhoote) pe focus karo.

**Cohort retention:** jo customers Jan mein aaye, unmein se kitne Feb, Mar, Apr mein wapas aaye. Isse pata chalta hai product "chipakta" hai ya nahi, aur kaunsa mahina / campaign behtar customers laaya.

## M – Chunk 4: Metric tree aur definitions
```mindmap
{
 "center": "Profit",
 "branches": [
  {"label": "Revenue", "children": ["Customers × orders × AOV"]},
  {"label": "Variable cost", "children": ["Product, delivery, payment fee"]},
  {"label": "Fixed cost", "children": ["Salary, rent, tech"]},
  {"label": "Growth", "children": ["CAC, retention, LTV"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Ek metric, ek definition",
 "body": "'Active user' ka matlab kya: login kiya, ya koi action kiya? 7 din ya 30 din? Definition likh ke sab teams ke saath share karo. Ratios mein hamesha numerator aur denominator dono dikhao (2,400 / 1,00,000 = 2.4%)."
}
```

## H – Haath se karo
**Worked example.** D2C brand: CAC ₹800, AOV ₹1,200, variable cost 70% (to margin ₹360 per order), customer 2 saal mein 5 order. LTV = 360 × 5 = ₹1,800. LTV:CAC = 2.25. Sudhaar ke options: CAC kam (referral), repeat orders badhao (subscription), ya margin badhao (bundle).

**Aapki baari.**
1. Apne pasand ke ek app / brand ke 3 vanity aur 3 actionable metrics likho.
2. Ek dummy business ke liye CAC, LTV, LTV:CAC aur payback nikaalo (Excel / Sheets mein).
3. 5-step funnel banao aur sabse bada drop pehchano.
4. 3 metrics ki definition likho.

## J – Summary
- Vanity vs actionable; North Star metric.
- Unit economics: CAC, AOV, contribution margin, LTV, LTV:CAC, payback.
- Funnel (sabse bada drop) aur cohort retention.
- Metric tree aur saaf definitions.
## O – Aage kya
Agla module: **A/B testing**.
===en===
## S – Story: 1 crore downloads, still losing money
An app startup put out a press release: "1 crore downloads!" Investors asked: "How many people still use it after 30 days, and what does it cost to acquire a customer?" 30-day retention was 8% and each user cost ₹400 to acquire, while a user brought in ₹150. The vanity metric was big; the business truth was small.

**After this lesson you'll understand the North Star metric, vanity vs actionable metrics, unit economics (CAC, LTV, contribution margin), funnels and cohort retention, and how to write metric definitions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "10 lakh followers! We've won!"},
  {"character": "guru", "mood": "explaining", "say": "How many followers became customers, and how much did we earn?"},
  {"character": "chintu", "mood": "thinking", "say": "I don't know that..."},
  {"character": "guru", "mood": "happy", "say": "That's the real metric. The rest is vanity."}
 ]
}
```

## A – Analogy: counting the shop's till
How many people came into the shop (footfall) feels good, but in the evening counting the till tells you what you earned, and subtracting costs tells you what's left. Business analytics is counting the till, not the crowd.

## M – Chunk 1: Vanity vs actionable
| Vanity | Actionable |
|---|---|
| Total downloads | 30-day retention % |
| Page views | Conversion rate (visit → purchase) |
| Followers | Leads and cost per lead |
| Total revenue (ignoring cost) | Contribution margin per order |

**North Star metric:** one number that captures both customer value and business growth. Food delivery: "weekly orders delivered on time"; SaaS: "weekly active teams".

## M – Chunk 2: Unit economics
| Metric | Formula | Meaning |
|---|---|---|
| CAC | Marketing + sales spend / new customers | The cost to acquire one customer |
| AOV | Revenue / orders | Average order value |
| Contribution margin | Revenue − variable costs (product, delivery, payment fee) | What's left on each order |
| LTV | Avg margin per order × orders per year × years as a customer | Lifetime value of a customer |
| LTV : CAC | LTV / CAC | Around 3:1 is considered healthy |
| Payback | CAC / monthly margin per customer | Months to earn back the cost |

**Example:** CAC ₹600; margin per order ₹120; the customer orders 6 times a year for 2 years → LTV = 120 × 6 × 2 = ₹1,440. LTV:CAC = 2.4 → okay, but needs improving.

## M – Chunk 3: Funnels and cohorts
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Visitors: 1,00,000", "kind": "start"},
  {"id": "b", "label": "Product view: 40,000 (40%)"},
  {"id": "c", "label": "Add to cart: 8,000 (20%)"},
  {"id": "d", "label": "Checkout: 3,200 (40%)"},
  {"id": "e", "label": "Purchase: 2,400 (75%) → 2.4% overall", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Focus on the biggest drop (here view → cart, where 80% drop off).

**Cohort retention:** of the customers who joined in January, how many came back in February, March, April. It shows whether the product "sticks" and which month / campaign brought better customers.

## M – Chunk 4: Metric trees and definitions
```mindmap
{
 "center": "Profit",
 "branches": [
  {"label": "Revenue", "children": ["Customers × orders × AOV"]},
  {"label": "Variable cost", "children": ["Product, delivery, payment fee"]},
  {"label": "Fixed cost", "children": ["Salaries, rent, tech"]},
  {"label": "Growth", "children": ["CAC, retention, LTV"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "One metric, one definition",
 "body": "What does 'active user' mean: logged in, or took an action? 7 days or 30? Write the definition and share it with every team. For ratios, always show both numerator and denominator (2,400 / 1,00,000 = 2.4%)."
}
```

## H – Hands-on
**Worked example.** A D2C brand: CAC ₹800, AOV ₹1,200, variable cost 70% (so a margin of ₹360 per order), 5 orders per customer over 2 years. LTV = 360 × 5 = ₹1,800. LTV:CAC = 2.25. Options to improve: lower CAC (referrals), more repeat orders (subscriptions), or higher margin (bundles).

**Your turn.**
1. Write 3 vanity and 3 actionable metrics for an app / brand you like.
2. Work out CAC, LTV, LTV:CAC and payback for a dummy business (in Excel / Sheets).
3. Build a 5-step funnel and identify the biggest drop.
4. Write definitions for 3 metrics.

## J – Summary
- Vanity vs actionable; the North Star metric.
- Unit economics: CAC, AOV, contribution margin, LTV, LTV:CAC, payback.
- Funnels (the biggest drop) and cohort retention.
- Metric trees and clear definitions.
## O – What's next
Next module: **A/B testing**.
===cheat-hi===
**KPIs + unit economics**

- Vanity (downloads) vs Actionable (retention)
- CAC = spend / naye customers
- LTV = margin per order × orders × saal
- LTV : CAC ~3 healthy · Payback = CAC / monthly margin
- Funnel: sabse bada drop · Cohort: retention
===cheat-en===
**KPIs + unit economics**

- Vanity (downloads) vs Actionable (retention)
- CAC = spend / new customers
- LTV = margin per order × orders × years
- LTV : CAC ~3 healthy · Payback = CAC / monthly margin
- Funnel: biggest drop · Cohort: retention
===questions===
Q: Kaunsa vanity metric hai? || Which is a vanity metric?
* Total app downloads || Total app downloads
- 30-day retention || 30-day retention
- Contribution margin per order || Contribution margin per order
> Downloads bada lagta hai par business health nahi batata. || Downloads look big but don't show business health.

Q: CAC ₹500, LTV ₹1,500. LTV:CAC? || CAC ₹500, LTV ₹1,500. What is LTV:CAC?
- 0.33 || 0.33
* 3 || 3
- 1,000 || 1,000
> 1,500 / 500 = 3: aam taur pe healthy. || 1,500 / 500 = 3: generally healthy.

Q: Cohort retention kya dikhata hai? || What does cohort retention show?
- Ek din ki total sales || One day's total sales
* Ek mahine mein aaye customers mein se kitne baad ke mahinon mein wapas aaye || How many customers who joined in one month returned in later months
- Sabse mehenga product || The most expensive product
> Product "chipakta" hai ya nahi, yeh cohort se pata chalta hai. || Cohorts show whether the product "sticks".

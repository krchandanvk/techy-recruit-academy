---
title: Case studies: business sawaal ko step-by-step todna
type: text
minutes: 15
free: false
---
===hi===
## S – Story: interview ka guesstimate
BA interview mein Neha se poochha: "Ek food delivery app ke orders 15% gire. Aap kya karogi?" Usne seedha "discount do" kaha. Interviewer ne agle candidate se poochha; usne pehle clarify kiya (kaunsa city, kab se, sab categories mein?), phir issue tree banaya: internal (app bug, delivery time) vs external (competitor, mausam). Offer doosre candidate ko mila. Case solve karne ka tareeka hi asli test hai.

**Is lesson ke baad aap case solve karne ka framework, 3 common case types (metric drop, profitability, market sizing / guesstimate), aur 2 worked case studies seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Orders gire? Discount do, ho gaya!"},
  {"character": "guru", "mood": "explaining", "say": "Pehle samjho kyun gire. Bina diagnosis ilaaj nahi."},
  {"character": "chintu", "mood": "thinking", "say": "Kahan se shuru karun?"},
  {"character": "guru", "mood": "happy", "say": "Clarify → structure → data → insight → recommendation."}
 ]
}
```

## A – Analogy: detective
Detective seedha kisi ko pakadta nahi. Saboot ikattha karta hai, suspects ki list banata hai, ek-ek ko rule out karta hai. Case study mein bhi hypotheses ko data se rule out karte hain.

## M – Chunk 1: Case solve karne ka framework
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Clarify: metric, period, scope, goal", "kind": "start"},
  {"id": "b", "label": "Structure: issue tree (internal / external)"},
  {"id": "c", "label": "Prioritise: sabse sambhav 2-3 hypotheses"},
  {"id": "d", "label": "Data: kya chahiye, kya mila"},
  {"id": "e", "label": "Insight: root cause"},
  {"id": "f", "label": "Recommendation: action, impact, risk", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Case 1: metric drop (orders −15%)
1. **Clarify:** pichhle 2 hafte, sirf Bengaluru, saari categories mein, weekdays + weekends dono.
2. **Structure:** Orders = active users × order frequency. Users gire ya frequency? Platform (Android / iOS), naye vs purane, time slot.
3. **Data:** Android users ke orders 25% gire, iOS flat. Android ka naya app version 10 din pehle aaya. Payment failure 2% se 9%.
4. **Insight:** naye Android version mein payment bug.
5. **Recommendation:** turant rollback / hotfix, affected users ko coupon, release se pehle payment testing ka checklist. Impact: orders 1 hafte mein normal.

## M – Chunk 3: Case 2: profitability (cafe chain ka profit gira)
```mindmap
{
 "center": "Profit = Revenue − Cost",
 "branches": [
  {"label": "Revenue", "children": ["Footfall × conversion", "AOV (price × items)"]},
  {"label": "Variable cost", "children": ["Milk, coffee beans", "Delivery app commission"]},
  {"label": "Fixed cost", "children": ["Rent", "Staff salary"]},
  {"label": "Mix", "children": ["Delivery orders zyada (kam margin)"]}
 ]
}
```
Data se pata chala: revenue +8% par delivery orders ka hissa 20% se 45% (commission ~25%) aur doodh ki keemat +15%. **Recommendation:** dine-in / takeaway ke liye loyalty, delivery pe chhota menu jo zyada margin wala ho, aur doodh supplier se saalana contract.

## M – Chunk 4: Case 3: guesstimate (market sizing)
"Bengaluru mein ek din mein kitne cups chai bikti hai?"
1. Population ~1.4 crore (andaza; assumption bolo).
2. Chai peene wale ~60% → ~84 lakh.
3. Ek din mein bahar / kaam pe chai: average 1 cup → ~84 lakh cups.
4. Sanity check: ek chai stall din mein ~300 cups; ~25,000-30,000 stalls + offices / cafes → range ~80 lakh se 1 crore.

```callout
{
 "kind": "tip",
 "title": "Guesstimate mein number nahi, structure dekha jaata hai",
 "body": "Har assumption bolke likho, round numbers use karo, aur aakhri mein doosre tareeke se sanity check karo. Interviewer ko aapka tarka chahiye, 'sahi' number nahi. Case ke end mein hamesha ek saaf recommendation do."
}
```

## H – Haath se karo
**Worked example (5-line summary).** "Orders 15% gire kyunki 10 din pehle aaye Android version mein payment failure 2% se 9% hua. Recommendation: hotfix aaj, affected users ko ₹50 coupon, aur release checklist mein payment test. Expected: 1 hafte mein orders normal. Risk: hotfix mein deri."

**Aapki baari.**
1. Case solve karo: "Ek coaching app ke paid sign-ups 20% gire." Framework ke 6 step likho.
2. Case: "Ek gym ka profit 3 mahine se gir raha hai": profit tree aur 3 hypotheses.
3. Guesstimate: "Pune mein roz kitne online food orders hote hain?"
4. Har case ka 5-line summary likho.

## J – Summary
- Framework: clarify → structure → prioritise → data → insight → recommendation.
- Metric drop: formula se todo (users × frequency), segments dekho.
- Profitability: revenue, variable cost, fixed cost, mix.
- Guesstimate: assumptions bolo, round numbers, sanity check.
## O – Aage kya
Agla module: **Insight se recommendation**.
===en===
## S – Story: the interview guesstimate
In a BA interview Neha was asked: "A food delivery app's orders fell 15%. What would you do?" She said straight away, "Give discounts." The interviewer asked the next candidate, who first clarified (which city, since when, across all categories?), then built an issue tree: internal (an app bug, delivery time) vs external (a competitor, the weather). The second candidate got the offer. How you solve a case is the real test.

**After this lesson you'll know a framework for solving cases, the 3 common case types (metric drop, profitability, market sizing / guesstimate) and 2 worked case studies.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Orders fell? Give discounts, done!"},
  {"character": "guru", "mood": "explaining", "say": "First understand why they fell. No treatment without a diagnosis."},
  {"character": "chintu", "mood": "thinking", "say": "Where do I start?"},
  {"character": "guru", "mood": "happy", "say": "Clarify → structure → data → insight → recommendation."}
 ]
}
```

## A – Analogy: a detective
A detective doesn't arrest someone straight away. They gather evidence, list suspects and rule them out one by one. In a case study, too, you rule out hypotheses with data.

## M – Chunk 1: A framework for solving cases
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Clarify: metric, period, scope, goal", "kind": "start"},
  {"id": "b", "label": "Structure: issue tree (internal / external)"},
  {"id": "c", "label": "Prioritise: the 2-3 most likely hypotheses"},
  {"id": "d", "label": "Data: what's needed, what's available"},
  {"id": "e", "label": "Insight: the root cause"},
  {"id": "f", "label": "Recommendation: action, impact, risk", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Case 1: a metric drop (orders −15%)
1. **Clarify:** the last 2 weeks, Bengaluru only, across all categories, both weekdays and weekends.
2. **Structure:** Orders = active users × order frequency. Did users or frequency fall? Platform (Android / iOS), new vs existing, time slot.
3. **Data:** Android users' orders fell 25%, iOS flat. A new Android app version came out 10 days ago. Payment failures went from 2% to 9%.
4. **Insight:** a payment bug in the new Android version.
5. **Recommendation:** an immediate rollback / hotfix, a coupon for affected users, and a pre-release payment-testing checklist. Impact: orders back to normal within a week.

## M – Chunk 3: Case 2: profitability (a cafe chain's profit fell)
```mindmap
{
 "center": "Profit = Revenue − Cost",
 "branches": [
  {"label": "Revenue", "children": ["Footfall × conversion", "AOV (price × items)"]},
  {"label": "Variable cost", "children": ["Milk, coffee beans", "Delivery app commission"]},
  {"label": "Fixed cost", "children": ["Rent", "Staff salaries"]},
  {"label": "Mix", "children": ["More delivery orders (lower margin)"]}
 ]
}
```
The data showed: revenue +8%, but the delivery share of orders went from 20% to 45% (commission ~25%) and milk prices rose 15%. **Recommendation:** loyalty for dine-in / takeaway, a short higher-margin menu for delivery, and an annual contract with the milk supplier.

## M – Chunk 4: Case 3: a guesstimate (market sizing)
"How many cups of chai are sold in Bengaluru in a day?"
1. Population ~1.4 crore (an estimate; state the assumption).
2. Chai drinkers ~60% → ~84 lakh.
3. Chai bought outside / at work per day: 1 cup on average → ~84 lakh cups.
4. Sanity check: a chai stall sells ~300 cups a day; ~25,000-30,000 stalls + offices / cafes → a range of ~80 lakh to 1 crore.

```callout
{
 "kind": "tip",
 "title": "Guesstimates test structure, not the number",
 "body": "State and write down every assumption, use round numbers, and finish with a sanity check by a different route. The interviewer wants your reasoning, not the 'right' number. Always end a case with a clear recommendation."
}
```

## H – Hands-on
**Worked example (a 5-line summary).** "Orders fell 15% because payment failures rose from 2% to 9% in the Android version released 10 days ago. Recommendation: a hotfix today, a ₹50 coupon for affected users, and a payment test in the release checklist. Expected: orders back to normal within a week. Risk: delays in the hotfix."

**Your turn.**
1. Solve the case: "A coaching app's paid sign-ups fell 20%." Write the 6 framework steps.
2. Case: "A gym's profit has been falling for 3 months": a profit tree and 3 hypotheses.
3. Guesstimate: "How many online food orders are placed in Pune each day?"
4. Write a 5-line summary for each case.

## J – Summary
- Framework: clarify → structure → prioritise → data → insight → recommendation.
- Metric drops: break down by formula (users × frequency), look at segments.
- Profitability: revenue, variable cost, fixed cost, mix.
- Guesstimates: state assumptions, round numbers, sanity check.
## O – What's next
Next module: **From insight to recommendation**.
===cheat-hi===
**Case studies**

- Clarify → Structure → Prioritise → Data → Insight → Recommend
- Metric drop: users × frequency · segments
- Profit = Revenue − (Variable + Fixed) · mix
- Guesstimate: assumptions bolo · round numbers · sanity check
- End: 5-line summary
===cheat-en===
**Case studies**

- Clarify → Structure → Prioritise → Data → Insight → Recommend
- Metric drop: users × frequency · segments
- Profit = Revenue − (Variable + Fixed) · mix
- Guesstimate: state assumptions · round numbers · sanity check
- End: a 5-line summary
===questions===
Q: Case mein pehla kadam? || The first step in a case?
* Clarify: metric, period, scope || Clarify: metric, period, scope
- Turant solution dena || Give a solution straight away
- Sabse bada dataset maangna || Ask for the biggest dataset
> Bina clarify kiye galat problem solve ho sakti hai. || Without clarifying you may solve the wrong problem.

Q: Profitability case mein "mix" kya hai? || What is "mix" in a profitability case?
- Coffee ka recipe || The coffee recipe
* Kam / zyada margin wale products ya channels ka hissa badalna || A change in the share of low / high-margin products or channels
- Staff ki salary || Staff salaries
> Revenue badhe par kam-margin hissa badhe to profit gir sakta hai. || Revenue can rise while profit falls if the low-margin share grows.

Q: Guesstimate mein interviewer kya dekhta hai? || What does the interviewer look for in a guesstimate?
- Bilkul sahi number || The exact number
* Structure, assumptions aur sanity check || Structure, assumptions and a sanity check
- Kitni jaldi jawab diya || How fast you answered
> Tarka zyada zaroori hai, number kam. || The reasoning matters more than the number.

---
title: Problem framing: sahi sawaal poochhna
type: text
minutes: 13
free: true
---
===hi===
## S – Story: "sales badhao" ka galat jawab
CEO ne analytics team ko kaha: "Sales badhao." Team ne 3 hafte discount analysis kiya. Phir pata chala asli problem yeh thi ki naye customers aa rahe the par doosri baar nahi kharid rahe the (repeat rate gira tha). Discount se problem aur badhti. Sahi sawaal pe 1 hafta lagate to 3 hafte bachte.

**Is lesson ke baad aap vague business sawaal ko saaf problem statement mein badalna, SCQ framework, issue tree (MECE), hypothesis-driven approach, aur stakeholder se sahi sawaal poochhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Boss ne kaha sales badhao, main data nikaal raha hoon!"},
  {"character": "guru", "mood": "explaining", "say": "Ruko. Kaunsi sales, kitni, kab tak, aur abhi kyun gir rahi hain?"},
  {"character": "chintu", "mood": "thinking", "say": "Itne sawaal kyun?"},
  {"character": "guru", "mood": "happy", "say": "Galat problem ka perfect analysis bhi bekaar hai."}
 ]
}
```

## A – Analogy: doctor ka pehla sawaal
Mareez kehta hai "tabiyat theek nahi." Doctor seedha dawai nahi deta: "Kab se? Bukhar? Kahan dard?" Pehle problem saaf, phir test, phir ilaaj. Business analyst bhi pehle problem saaf karta hai.

## M – Chunk 1: Vague se saaf problem statement
| Vague | Saaf (SMART) problem |
|---|---|
| "Sales badhao" | "Q4 mein online revenue ₹2 Cr se ₹2.4 Cr kaise karein, margin 20% se kam kiye bina?" |
| "Customers khush nahi" | "Pichhle 3 mahine mein CSAT 4.3 se 3.8 kyun gira, aur Jan tak 4.2 kaise?" |
| "Attrition zyada hai" | "Sales team ka 6-month attrition 35% hai; kaunse 2-3 karan, aur 25% tak kaise?" |

## M – Chunk 2: SCQ framework
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Situation: abhi kya stable / jaana-pehchana hai", "kind": "start"},
  {"id": "b", "label": "Complication: kya badla / kya problem aayi"},
  {"id": "c", "label": "Question: humein kya decide karna hai?", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```
Example: **S:** online store 2 saal se 30% saalana badh raha tha. **C:** pichhle 2 quarter growth 5% pe aa gayi aur repeat rate 40% se 28% gira. **Q:** repeat rate wapas 35%+ kaise laayein?

## M – Chunk 3: Issue tree (MECE)
**MECE** = Mutually Exclusive (overlap nahi), Collectively Exhaustive (kuch chhoota nahi).

```mindmap
{
 "center": "Profit kyun gira?",
 "branches": [
  {"label": "Revenue kam", "children": ["Orders kam", "AOV kam", "Price / discount"]},
  {"label": "Cost zyada", "children": ["Product cost", "Delivery cost", "Marketing cost"]},
  {"label": "Mix badla", "children": ["Low-margin products zyada", "Region mix"]}
 ]
}
```
Har branch pe ek **hypothesis** banao ("Delivery cost 15% badhi kyunki naye city mein 3PL mehenga"), phir data se test karo. Isse analysis focused rehta hai.

## M – Chunk 4: Stakeholder se kya poochhein
- Yeh decision kaun lega, aur kab tak?
- Success kaisa dikhega (number)?
- Kya constraints hain (budget, time, brand)?
- Pehle kya try ho chuka hai?
- Kaunsa data milega, kaun owner hai?

```callout
{
 "kind": "tip",
 "title": "Ek page ka problem brief",
 "body": "Analysis shuru karne se pehle ek page likho: problem statement, SCQ, decision maker, success metric, scope (kya shaamil, kya nahi), deadline, data sources. Stakeholder se sign-off lo. Isse scope creep aur galat expectations dono ruk jaate hain."
}
```

## H – Haath se karo
**Worked example.** Vague: "App ke users kam ho rahe hain." Saaf: "Monthly active users 3 mahine mein 1.2 lakh se 95,000 (−21%) gire; kaunse segment / feature ki wajah se, aur March tak 1.1 lakh kaise?" Issue tree: naye users kam? purane chhod rahe? kisi platform (Android / iOS) pe bug?

**Aapki baari.**
1. 3 vague business sawaal lo aur unhe SMART problem statement banao.
2. Ek ke liye SCQ likho.
3. "Revenue kyun gira?" ka MECE issue tree banao (3 level) aur 3 hypotheses likho.
4. Ek page ka problem brief banao.

## J – Summary
- Vague sawaal → SMART problem statement.
- SCQ: Situation, Complication, Question.
- Issue tree (MECE) + hypotheses = focused analysis.
- Stakeholder se decision, success metric, constraints poochho; 1-page brief.
## O – Aage kya
Agla module: **KPIs aur metrics**.
===en===
## S – Story: the wrong answer to "grow sales"
The CEO told the analytics team: "Grow sales." The team spent 3 weeks on discount analysis. Then it turned out the real problem was that new customers were coming in but not buying a second time (the repeat rate had fallen). Discounts would have made it worse. One week on the right question would have saved 3 weeks.

**After this lesson you'll be able to turn a vague business question into a clear problem statement, use the SCQ framework, build an issue tree (MECE), take a hypothesis-driven approach, and ask stakeholders the right questions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "The boss said grow sales, so I'm pulling data!"},
  {"character": "guru", "mood": "explaining", "say": "Wait. Which sales, how much, by when, and why are they falling now?"},
  {"character": "chintu", "mood": "thinking", "say": "Why so many questions?"},
  {"character": "guru", "mood": "happy", "say": "A perfect analysis of the wrong problem is useless."}
 ]
}
```

## A – Analogy: the doctor's first question
A patient says, "I'm not feeling well." The doctor doesn't prescribe straight away: "Since when? Fever? Where does it hurt?" First a clear problem, then tests, then treatment. A business analyst clarifies the problem first too.

## M – Chunk 1: From vague to a clear problem statement
| Vague | Clear (SMART) problem |
|---|---|
| "Grow sales" | "How do we take online revenue from ₹2 Cr to ₹2.4 Cr in Q4 without cutting margin below 20%?" |
| "Customers aren't happy" | "Why did CSAT fall from 4.3 to 3.8 in the last 3 months, and how do we reach 4.2 by January?" |
| "Attrition is high" | "The sales team's 6-month attrition is 35%; what are the 2-3 causes, and how do we get to 25%?" |

## M – Chunk 2: The SCQ framework
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Situation: what is currently stable / known", "kind": "start"},
  {"id": "b", "label": "Complication: what changed / what problem arose"},
  {"id": "c", "label": "Question: what do we need to decide?", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```
Example: **S:** an online store had grown 30% a year for 2 years. **C:** for the last 2 quarters growth has dropped to 5% and the repeat rate fell from 40% to 28%. **Q:** how do we get the repeat rate back to 35%+?

## M – Chunk 3: Issue trees (MECE)
**MECE** = Mutually Exclusive (no overlap), Collectively Exhaustive (nothing missed).

```mindmap
{
 "center": "Why did profit fall?",
 "branches": [
  {"label": "Lower revenue", "children": ["Fewer orders", "Lower AOV", "Price / discounts"]},
  {"label": "Higher costs", "children": ["Product cost", "Delivery cost", "Marketing cost"]},
  {"label": "Mix changed", "children": ["More low-margin products", "Region mix"]}
 ]
}
```
Write a **hypothesis** for each branch ("Delivery cost rose 15% because the 3PL in the new city is expensive"), then test it with data. This keeps the analysis focused.

## M – Chunk 4: What to ask stakeholders
- Who will make this decision, and by when?
- What does success look like (a number)?
- What are the constraints (budget, time, brand)?
- What has already been tried?
- What data is available, and who owns it?

```callout
{
 "kind": "tip",
 "title": "A one-page problem brief",
 "body": "Before starting the analysis, write one page: problem statement, SCQ, decision maker, success metric, scope (what's in, what's out), deadline, data sources. Get the stakeholder's sign-off. It stops both scope creep and wrong expectations."
}
```

## H – Hands-on
**Worked example.** Vague: "App users are dropping." Clear: "Monthly active users fell from 1.2 lakh to 95,000 (−21%) in 3 months; which segment / feature caused it, and how do we reach 1.1 lakh by March?" Issue tree: fewer new users? existing users leaving? a bug on one platform (Android / iOS)?

**Your turn.**
1. Take 3 vague business questions and turn them into SMART problem statements.
2. Write the SCQ for one of them.
3. Build a MECE issue tree for "Why did revenue fall?" (3 levels) and write 3 hypotheses.
4. Write a one-page problem brief.

## J – Summary
- Vague question → SMART problem statement.
- SCQ: Situation, Complication, Question.
- Issue tree (MECE) + hypotheses = focused analysis.
- Ask stakeholders about the decision, success metric and constraints; a 1-page brief.
## O – What's next
Next module: **KPIs and metrics**.
===cheat-hi===
**Problem framing**

- Vague → SMART problem statement
- SCQ: Situation → Complication → Question
- Issue tree MECE: overlap nahi, kuch chhoota nahi
- Har branch = ek hypothesis → data se test
- 1-page brief + sign-off
===cheat-en===
**Problem framing**

- Vague → SMART problem statement
- SCQ: Situation → Complication → Question
- MECE issue tree: no overlap, nothing missed
- Each branch = a hypothesis → test with data
- 1-page brief + sign-off
===questions===
Q: MECE ka matlab? || What does MECE mean?
* Overlap nahi aur kuch chhoota nahi || No overlap and nothing missed
- Sabse mehenga option || The most expensive option
- Sirf ek hypothesis || Only one hypothesis
> Mutually Exclusive, Collectively Exhaustive. || Mutually Exclusive, Collectively Exhaustive.

Q: SCQ mein "Complication" kya hai? || What is the "Complication" in SCQ?
- Final recommendation || The final recommendation
* Kya badla / kya problem aayi || What changed / what problem arose
- Data ka source || The data source
> Situation stable hai; complication ne decision ki zarurat paida ki. || The situation is stable; the complication created the need for a decision.

Q: Analysis shuru karne se pehle sabse zaroori? || What matters most before starting an analysis?
- Sabse bada dataset || The biggest dataset
* Problem statement aur success metric pe stakeholder ke saath sahmati || Agreeing the problem statement and success metric with the stakeholder
- Sabse fancy tool || The fanciest tool
> Galat problem ka perfect analysis bhi bekaar. || A perfect analysis of the wrong problem is useless.

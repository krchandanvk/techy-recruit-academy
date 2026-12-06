---
title: Business case queries: KPIs, retention aur interview
type: text
minutes: 15
free: false
---
===hi===
## S – Story: query sahi, jawab galat
Interview mein Tanvi se poochha gaya: "Pichhle mahine ka revenue?" Usne SUM(amount) likh diya. Interviewer ne poochha: "Cancelled orders bhi gin liye? Refund? Kaunsa time zone?" Query technically sahi thi, business ke hisaab se galat. BI analyst ka kaam sirf SQL nahi; sahi sawaal poochhna aur sahi definition lagana hai.

**Is lesson ke baad aap common e-commerce KPIs ki definitions aur unki queries, repeat / retention analysis, business sawaal ko SQL mein todne ka tareeka, aur SQL interview ki taiyari seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Revenue = SUM(amount). Easy!"},
  {"character": "guru", "mood": "explaining", "say": "Cancelled, returned, test orders? Pehle definition pakki karo."},
  {"character": "chintu", "mood": "thinking", "say": "To query se pehle sawaal?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Achha analyst pehle poochhta hai, phir likhta hai."}
 ]
}
```

## A – Analogy: doctor ki diagnosis
Doctor seedha dawai nahi likhta; pehle poochhta hai kab se, kahan dard. BI mein bhi: "revenue" ka matlab kya, kaunsa period, kaunse orders. Phir query.

## M – Chunk 1: Common KPIs aur definitions
| KPI | Definition | SQL ka idea |
|---|---|---|
| Revenue | Delivered orders ka total (cancel / return ke bina) | SUM(amount) WHERE status = 'Delivered' |
| Orders | Delivered orders ki ginti | COUNT(*) |
| AOV (Average Order Value) | Revenue / Orders | SUM / COUNT |
| Active customers | Period mein kam se kam 1 order | COUNT(DISTINCT customer_id) |
| New customers | Jinka pehla order is period mein | MIN(order_date) per customer |
| Repeat rate | 2+ orders wale customers / total customers | CTE + CASE |
| Cancel rate | Cancelled / total orders | Conditional count |
| Category share | Category revenue / total revenue | SUM OVER () |

## M – Chunk 2: Business sawaal ko todna
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Sawaal samjho: kaunsa metric, period, filter", "kind": "start"},
  {"id": "b", "label": "Definition pakki karo (status, time zone, test data)"},
  {"id": "c", "label": "Ek row kya hogi? (customer / month / category)"},
  {"id": "d", "label": "Kaunsi tables aur joins"},
  {"id": "e", "label": "CTE mein step-by-step likho"},
  {"id": "f", "label": "Sanity check: total match, COUNT, ek sample row", "kind": "end"}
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

## M – Chunk 3: Repeat aur new customers
```sql
-- Repeat rate
WITH customer_orders AS (
  SELECT customer_id, COUNT(*) AS orders
  FROM orders WHERE status = 'Delivered'
  GROUP BY customer_id
)
SELECT
  COUNT(*) AS buyers,
  SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) AS repeat_buyers,
  ROUND(100.0 * SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_rate_pct
FROM customer_orders;

-- Har mahine kitne naye customers (pehla order)
WITH first_order AS (
  SELECT customer_id, MIN(order_date) AS first_date
  FROM orders WHERE status = 'Delivered'
  GROUP BY customer_id
)
SELECT strftime('%Y-%m', first_date) AS month, COUNT(*) AS new_customers
FROM first_order GROUP BY month ORDER BY month;

-- Category ka revenue share
SELECT p.category, SUM(oi.qty * oi.price) AS revenue,
  ROUND(100.0 * SUM(oi.qty * oi.price) / SUM(SUM(oi.qty * oi.price)) OVER (), 1) AS share_pct
FROM order_items oi JOIN products p ON oi.product_id = p.product_id
GROUP BY p.category;
```

## M – Chunk 4: SQL interview ki taiyari
```mindmap
{
 "center": "SQL interview",
 "branches": [
  {"label": "Topics", "children": ["Joins", "GROUP BY + HAVING", "Window functions", "CTE"]},
  {"label": "Classic sawaal", "children": ["2nd highest salary", "Top N per group", "Duplicates", "MoM growth"]},
  {"label": "Tareeka", "children": ["Clarify karo", "Bolke socho", "Edge cases (NULL, tie)"]},
  {"label": "Practice", "children": ["Roz 3-5 sawaal", "Apna portfolio GitHub pe"]}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Classic: doosri sabse badi value",
 "body": "Doosra sabse bada order amount: SELECT MAX(amount) FROM orders WHERE amount < (SELECT MAX(amount) FROM orders); ya DENSE_RANK() OVER (ORDER BY amount DESC) = 2. Interview mein dono tareeke batao aur tie (barabar values) ka zikr karo."
}
```

- **Clarify:** "Cancelled orders shaamil karun?", "Kaunsa date column?"
- **Bolke socho:** pehle approach batao, phir likho.
- **Tools:** SQL ke saath Excel aur ek BI tool (Power BI / Tableau / Looker Studio) jaanna jobs mein zaroori hai.

## H – Haath se karo
**Worked example.** "November mein AOV aur active customers?"
```sql
SELECT
  COUNT(*) AS orders,
  SUM(amount) AS revenue,
  ROUND(SUM(amount) * 1.0 / COUNT(*), 0) AS aov,
  COUNT(DISTINCT customer_id) AS active_customers
FROM orders
WHERE status = 'Delivered'
  AND order_date BETWEEN '2026-11-01' AND '2026-11-30';
```

**Aapki baari.**
1. Har mahine: revenue, orders, AOV, active customers (ek hi query).
2. Repeat rate city-wise.
3. Har mahine naye vs repeat customers ki ginti.
4. 5 classic interview sawaal practice karo (2nd highest, duplicates, top N per group, MoM, customers with no orders) aur har ek ka do tareeke se jawab likho.

## J – Summary
- KPI se pehle definition: Delivered only, period, time zone.
- Revenue, orders, AOV, active / new customers, repeat rate, cancel rate, share.
- Sawaal → definition → ek row kya → tables → CTE → sanity check.
- Interview: clarify, bolke socho, edge cases, roz practice.
## O – Aage kya
Agla lesson: **Capstone**: e-commerce database pe 20 business sawaal.
===en===
## S – Story: right query, wrong answer
In an interview Tanvi was asked: "Last month's revenue?" She wrote SUM(amount). The interviewer asked: "Did you count cancelled orders? Refunds? Which time zone?" The query was technically right but wrong for the business. A BI analyst's job isn't just SQL; it's asking the right question and applying the right definition.

**After this lesson you'll know the common e-commerce KPI definitions and their queries, repeat / retention analysis, how to break a business question into SQL, and how to prepare for SQL interviews.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Revenue = SUM(amount). Easy!"},
  {"character": "guru", "mood": "explaining", "say": "Cancelled, returned, test orders? Settle the definition first."},
  {"character": "chintu", "mood": "thinking", "say": "So questions before the query?"},
  {"character": "guru", "mood": "happy", "say": "Yes. A good analyst asks first, then writes."}
 ]
}
```

## A – Analogy: a doctor's diagnosis
A doctor doesn't prescribe straight away; first they ask since when, and where it hurts. BI is the same: what does "revenue" mean, which period, which orders. Then the query.

## M – Chunk 1: Common KPIs and definitions
| KPI | Definition | SQL idea |
|---|---|---|
| Revenue | Total of Delivered orders (excluding cancels / returns) | SUM(amount) WHERE status = 'Delivered' |
| Orders | Count of Delivered orders | COUNT(*) |
| AOV (Average Order Value) | Revenue / Orders | SUM / COUNT |
| Active customers | At least 1 order in the period | COUNT(DISTINCT customer_id) |
| New customers | First order in this period | MIN(order_date) per customer |
| Repeat rate | Customers with 2+ orders / total customers | CTE + CASE |
| Cancel rate | Cancelled / total orders | Conditional count |
| Category share | Category revenue / total revenue | SUM OVER () |

## M – Chunk 2: Breaking down a business question
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Understand the question: which metric, period, filter", "kind": "start"},
  {"id": "b", "label": "Settle the definition (status, time zone, test data)"},
  {"id": "c", "label": "What is one row? (customer / month / category)"},
  {"id": "d", "label": "Which tables and joins"},
  {"id": "e", "label": "Write it step by step in CTEs"},
  {"id": "f", "label": "Sanity check: totals match, COUNT, one sample row", "kind": "end"}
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

## M – Chunk 3: Repeat and new customers
```sql
-- Repeat rate
WITH customer_orders AS (
  SELECT customer_id, COUNT(*) AS orders
  FROM orders WHERE status = 'Delivered'
  GROUP BY customer_id
)
SELECT
  COUNT(*) AS buyers,
  SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) AS repeat_buyers,
  ROUND(100.0 * SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_rate_pct
FROM customer_orders;

-- New customers each month (first order)
WITH first_order AS (
  SELECT customer_id, MIN(order_date) AS first_date
  FROM orders WHERE status = 'Delivered'
  GROUP BY customer_id
)
SELECT strftime('%Y-%m', first_date) AS month, COUNT(*) AS new_customers
FROM first_order GROUP BY month ORDER BY month;

-- Category revenue share
SELECT p.category, SUM(oi.qty * oi.price) AS revenue,
  ROUND(100.0 * SUM(oi.qty * oi.price) / SUM(SUM(oi.qty * oi.price)) OVER (), 1) AS share_pct
FROM order_items oi JOIN products p ON oi.product_id = p.product_id
GROUP BY p.category;
```

## M – Chunk 4: Preparing for SQL interviews
```mindmap
{
 "center": "SQL interview",
 "branches": [
  {"label": "Topics", "children": ["Joins", "GROUP BY + HAVING", "Window functions", "CTE"]},
  {"label": "Classic questions", "children": ["2nd highest salary", "Top N per group", "Duplicates", "MoM growth"]},
  {"label": "Approach", "children": ["Clarify", "Think aloud", "Edge cases (NULL, ties)"]},
  {"label": "Practice", "children": ["3-5 questions a day", "Your portfolio on GitHub"]}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Classic: the second-highest value",
 "body": "The second-largest order amount: SELECT MAX(amount) FROM orders WHERE amount < (SELECT MAX(amount) FROM orders); or DENSE_RANK() OVER (ORDER BY amount DESC) = 2. In an interview, give both approaches and mention ties (equal values)."
}
```

- **Clarify:** "Should I include cancelled orders?", "Which date column?"
- **Think aloud:** explain the approach first, then write.
- **Tools:** alongside SQL, knowing Excel and a BI tool (Power BI / Tableau / Looker Studio) matters for jobs.

## H – Hands-on
**Worked example.** "AOV and active customers in November?"
```sql
SELECT
  COUNT(*) AS orders,
  SUM(amount) AS revenue,
  ROUND(SUM(amount) * 1.0 / COUNT(*), 0) AS aov,
  COUNT(DISTINCT customer_id) AS active_customers
FROM orders
WHERE status = 'Delivered'
  AND order_date BETWEEN '2026-11-01' AND '2026-11-30';
```

**Your turn.**
1. For each month: revenue, orders, AOV, active customers (in one query).
2. Repeat rate by city.
3. New vs repeat customer counts for each month.
4. Practise 5 classic interview questions (2nd highest, duplicates, top N per group, MoM, customers with no orders) and answer each in two ways.

## J – Summary
- Definition before KPI: Delivered only, period, time zone.
- Revenue, orders, AOV, active / new customers, repeat rate, cancel rate, share.
- Question → definition → what one row is → tables → CTE → sanity check.
- Interviews: clarify, think aloud, edge cases, practise daily.
## O – What's next
Next lesson: **Capstone**: 20 business questions on the e-commerce database.
===cheat-hi===
**Business KPIs**

- Revenue = Delivered ka SUM
- AOV = Revenue / Orders
- Active = COUNT(DISTINCT customer_id)
- New = MIN(order_date) is period mein
- Repeat rate = 2+ orders / buyers
- Pehle clarify, phir query, phir sanity check
===cheat-en===
**Business KPIs**

- Revenue = SUM of Delivered
- AOV = Revenue / Orders
- Active = COUNT(DISTINCT customer_id)
- New = MIN(order_date) in this period
- Repeat rate = 2+ orders / buyers
- Clarify, then query, then sanity check
===questions===
Q: AOV ka formula? || The formula for AOV?
* Revenue / Orders || Revenue / Orders
- Orders / Customers || Orders / Customers
- MAX(amount) || MAX(amount)
> Average Order Value = kul revenue / orders ki ginti. || Average Order Value = total revenue / number of orders.

Q: "Naya customer" kaise pehchanenge? || How do you identify a "new customer"?
- Jiska signup_date khaali hai || One whose signup_date is empty
* Jiska pehla order (MIN(order_date)) is period mein hai || One whose first order (MIN(order_date)) falls in this period
- Jiska order sabse bada hai || One with the biggest order
> Har customer ka pehla order date nikaal ke period se milao. || Find each customer's first order date and match it to the period.

Q: Revenue ki query likhne se pehle sabse zaroori kya hai? || What matters most before writing a revenue query?
- Sabse fancy function use karna || Using the fanciest function
* Definition clarify karna (status, period, time zone) || Clarifying the definition (status, period, time zone)
- Query ko ek line mein likhna || Writing the query in one line
> Galat definition se sahi SQL bhi galat jawab deta hai. || With the wrong definition, even correct SQL gives the wrong answer.

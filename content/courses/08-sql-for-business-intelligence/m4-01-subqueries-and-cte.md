---
title: Subqueries aur CTE: query ke andar query
type: text
minutes: 14
free: false
---
===hi===
## S – Story: average se upar wale customers
Marketing ko loyalty offer un customers ko dena tha jinka total spend "average customer" se zyada hai. Average pehle nikaalna padta, phir use doosri query mein daalna. Karan ne do baar query chala ke number copy-paste kiya; agle din data badla aur number purana reh gaya. Phir usne ek CTE likha: pehle har customer ka spend, phir average, phir filter. Ek query, hamesha fresh.

**Is lesson ke baad aap subquery (WHERE, FROM, SELECT mein), IN / EXISTS, aur WITH (CTE) se lambi query ko step-by-step saaf likhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Pehle average nikaalo, phir number query mein likh do."},
  {"character": "guru", "mood": "explaining", "say": "Kal data badla to? Number hardcode mat karo; query ke andar hi nikaalo."},
  {"character": "chintu", "mood": "surprised", "say": "Query ke andar query? Gadbad lagegi."},
  {"character": "guru", "mood": "happy", "say": "Isiliye CTE hai: step 1, step 2, step 3, saaf naam ke saath."}
 ]
}
```

## A – Analogy: recipe ke steps
Biryani mein pehle chawal aadha pakate ho, alag se masala banate ho, phir dono ko layer karte ho. CTE mein bhi har step ko naam dete ho ("rice", "masala") aur aakhri step mein jodte ho.

## M – Chunk 1: Subquery kahan-kahan
| Jagah | Kya karti hai | Example |
|---|---|---|
| WHERE mein | Ek value ya list deti hai | amount > (SELECT AVG(amount) FROM orders) |
| WHERE ... IN | List se match | customer_id IN (SELECT customer_id FROM orders WHERE status = 'Cancelled') |
| FROM mein | Ek temporary table | FROM (SELECT ...) AS t |
| SELECT mein | Har row ke liye ek value | (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.customer_id) |

```sql
-- Average se bade orders
SELECT order_id, amount
FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);

-- Jinka koi order Cancelled hua
SELECT name FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Cancelled');
```

## M – Chunk 2: EXISTS
```sql
-- Woh customers jinka kam se kam ek Delivered order hai
SELECT c.name
FROM customers c
WHERE EXISTS (
  SELECT 1 FROM orders o
  WHERE o.customer_id = c.customer_id AND o.status = 'Delivered'
);
```
EXISTS sirf "hai ya nahi" check karta hai. NOT IN ke saath dhyan: agar subquery mein NULL ho to result khaali aa sakta hai; aise mein NOT EXISTS safe hai.

## M – Chunk 3: CTE (WITH)
```sql
WITH customer_spend AS (
  SELECT customer_id, SUM(amount) AS total_spend
  FROM orders
  WHERE status = 'Delivered'
  GROUP BY customer_id
),
avg_spend AS (
  SELECT AVG(total_spend) AS avg_total FROM customer_spend
)
SELECT c.name, cs.total_spend
FROM customer_spend cs
JOIN customers c ON c.customer_id = cs.customer_id
CROSS JOIN avg_spend a
WHERE cs.total_spend > a.avg_total
ORDER BY cs.total_spend DESC;
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Step 1 (customer_spend): har customer ka total", "kind": "start"},
  {"id": "b", "label": "Step 2 (avg_spend): un totals ka average"},
  {"id": "c", "label": "Final: total > average wale customers, naam ke saath", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

## M – Chunk 4: Kab kya use karein
```mindmap
{
 "center": "Subquery ya CTE?",
 "branches": [
  {"label": "Chhoti subquery", "children": ["Ek value (AVG)", "Ek IN list"]},
  {"label": "CTE", "children": ["2+ steps", "Same result dobara use", "Padhne mein aasaan"]},
  {"label": "EXISTS", "children": ["Hai ya nahi", "NOT EXISTS safe"]},
  {"label": "JOIN", "children": ["Doosri table ke columns chahiye"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Interview mein CTE se likho",
 "body": "Mushkil sawaal (jaise 'har category ka top customer') ko pehle steps mein todo, har step ko CTE ka saaf naam do. Interviewer ko aapki soch dikhti hai, aur galti dhoondhna aasaan hota hai: har CTE ko alag se SELECT karke check karo."
}
```

## H – Haath se karo
**Worked example.** "Har city mein average order se bade orders."
```sql
WITH city_orders AS (
  SELECT c.city, o.order_id, o.amount
  FROM orders o JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.status = 'Delivered'
),
city_avg AS (
  SELECT city, AVG(amount) AS avg_amount FROM city_orders GROUP BY city
)
SELECT co.city, co.order_id, co.amount
FROM city_orders co JOIN city_avg ca ON co.city = ca.city
WHERE co.amount > ca.avg_amount;
```

**Aapki baari.**
1. Subquery se: sabse mehenge product ka naam.
2. EXISTS se: woh products jo kam se kam ek baar bike.
3. CTE se: har customer ka pehla order date aur us din ka amount.
4. CTE se: woh categories jinka revenue overall average category revenue se zyada hai.

## J – Summary
- Subquery WHERE, FROM, SELECT mein; IN aur EXISTS.
- NOT IN + NULL = khatra; NOT EXISTS safe.
- CTE (WITH name AS (...)) = step-by-step, padhne mein aasaan.
- Number hardcode mat karo; query ke andar calculate karo.
## O – Aage kya
Agla module: **Window functions**: rank, running total, month-over-month.
===en===
## S – Story: customers above the average
Marketing wanted to give a loyalty offer to customers whose total spend is above the "average customer". The average had to be calculated first, then plugged into another query. Karan ran two queries and copy-pasted the number; the next day the data changed and the number was stale. Then he wrote a CTE: first each customer's spend, then the average, then the filter. One query, always fresh.

**After this lesson you'll be able to write subqueries (in WHERE, FROM and SELECT), use IN / EXISTS, and write long queries cleanly step by step with WITH (CTEs).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Calculate the average first, then type the number into the query."},
  {"character": "guru", "mood": "explaining", "say": "What if the data changes tomorrow? Don't hardcode numbers; calculate them inside the query."},
  {"character": "chintu", "mood": "surprised", "say": "A query inside a query? Sounds messy."},
  {"character": "guru", "mood": "happy", "say": "That's why CTEs exist: step 1, step 2, step 3, with clear names."}
 ]
}
```

## A – Analogy: recipe steps
For biryani, you half-cook the rice, make the masala separately, then layer the two. In a CTE you also give each step a name ("rice", "masala") and combine them in the last step.

## M – Chunk 1: Where subqueries go
| Place | What it does | Example |
|---|---|---|
| In WHERE | Returns a value or a list | amount > (SELECT AVG(amount) FROM orders) |
| WHERE ... IN | Matches a list | customer_id IN (SELECT customer_id FROM orders WHERE status = 'Cancelled') |
| In FROM | A temporary table | FROM (SELECT ...) AS t |
| In SELECT | One value per row | (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.customer_id) |

```sql
-- Orders above the average
SELECT order_id, amount
FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);

-- Customers with any Cancelled order
SELECT name FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Cancelled');
```

## M – Chunk 2: EXISTS
```sql
-- Customers with at least one Delivered order
SELECT c.name
FROM customers c
WHERE EXISTS (
  SELECT 1 FROM orders o
  WHERE o.customer_id = c.customer_id AND o.status = 'Delivered'
);
```
EXISTS only checks "is there or isn't there". Be careful with NOT IN: if the subquery contains a NULL, the result can come back empty; NOT EXISTS is safe there.

## M – Chunk 3: CTEs (WITH)
```sql
WITH customer_spend AS (
  SELECT customer_id, SUM(amount) AS total_spend
  FROM orders
  WHERE status = 'Delivered'
  GROUP BY customer_id
),
avg_spend AS (
  SELECT AVG(total_spend) AS avg_total FROM customer_spend
)
SELECT c.name, cs.total_spend
FROM customer_spend cs
JOIN customers c ON c.customer_id = cs.customer_id
CROSS JOIN avg_spend a
WHERE cs.total_spend > a.avg_total
ORDER BY cs.total_spend DESC;
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Step 1 (customer_spend): each customer's total", "kind": "start"},
  {"id": "b", "label": "Step 2 (avg_spend): the average of those totals"},
  {"id": "c", "label": "Final: customers with total > average, with names", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

## M – Chunk 4: When to use what
```mindmap
{
 "center": "Subquery or CTE?",
 "branches": [
  {"label": "Small subquery", "children": ["One value (AVG)", "One IN list"]},
  {"label": "CTE", "children": ["2+ steps", "Reuse the same result", "Easier to read"]},
  {"label": "EXISTS", "children": ["Is there or not", "NOT EXISTS is safe"]},
  {"label": "JOIN", "children": ["Need columns from another table"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Write with CTEs in interviews",
 "body": "Break a hard question (like 'the top customer in each category') into steps first and give each step a clear CTE name. The interviewer sees your thinking, and mistakes are easier to find: SELECT each CTE on its own to check it."
}
```

## H – Hands-on
**Worked example.** "Orders above the average order in each city."
```sql
WITH city_orders AS (
  SELECT c.city, o.order_id, o.amount
  FROM orders o JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.status = 'Delivered'
),
city_avg AS (
  SELECT city, AVG(amount) AS avg_amount FROM city_orders GROUP BY city
)
SELECT co.city, co.order_id, co.amount
FROM city_orders co JOIN city_avg ca ON co.city = ca.city
WHERE co.amount > ca.avg_amount;
```

**Your turn.**
1. With a subquery: the name of the most expensive product.
2. With EXISTS: products that sold at least once.
3. With a CTE: each customer's first order date and that day's amount.
4. With a CTE: categories whose revenue is above the overall average category revenue.

## J – Summary
- Subqueries in WHERE, FROM, SELECT; IN and EXISTS.
- NOT IN + NULL = danger; NOT EXISTS is safe.
- CTE (WITH name AS (...)) = step by step, easy to read.
- Don't hardcode numbers; calculate them inside the query.
## O – What's next
Next module: **Window functions**: rank, running totals, month-over-month.
===cheat-hi===
**Subquery · CTE**

- WHERE amount > (SELECT AVG(amount) …)
- IN (SELECT …) · EXISTS (SELECT 1 …)
- NOT IN + NULL = khatra → NOT EXISTS
- WITH step1 AS (…), step2 AS (…) SELECT …
- Hardcode nahi, calculate
===cheat-en===
**Subquery · CTE**

- WHERE amount > (SELECT AVG(amount) …)
- IN (SELECT …) · EXISTS (SELECT 1 …)
- NOT IN + NULL = danger → NOT EXISTS
- WITH step1 AS (…), step2 AS (…) SELECT …
- Don't hardcode, calculate
===questions===
Q: CTE ka sabse bada faayda? || The biggest benefit of a CTE?
* Lambi query ko naam wale steps mein todna, padhna aasaan || Breaking a long query into named steps, easier to read
- Query hamesha 10x fast || Queries are always 10x faster
- Table permanently ban jaati hai || It creates a permanent table
> CTE ek temporary, naam wala result hai jo usi query mein use hota hai. || A CTE is a temporary named result used within the same query.

Q: Average se bade orders ke liye sahi tareeka? || The right way to get orders above the average?
- Average nikaal ke number query mein likh do || Calculate the average and type the number into the query
* WHERE amount > (SELECT AVG(amount) FROM orders) || WHERE amount > (SELECT AVG(amount) FROM orders)
- HAVING amount > AVG || HAVING amount > AVG
> Subquery har baar fresh average nikaalti hai. || The subquery recalculates the average every time.

Q: NOT IN ki jagah NOT EXISTS kab behtar hai? || When is NOT EXISTS better than NOT IN?
* Jab subquery mein NULL ho sakta hai || When the subquery may contain NULL
- Kabhi nahi || Never
- Jab table chhoti ho || When the table is small
> NOT IN ki list mein NULL ho to result khaali aa sakta hai. || If NOT IN's list has a NULL, the result can come back empty.

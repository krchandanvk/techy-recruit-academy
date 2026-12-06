---
title: Window functions: rank, running total, MoM growth
type: text
minutes: 15
free: false
---
===hi===
## S – Story: har category ka top product
Category managers ko apni-apni category ke top 3 products chahiye the. GROUP BY se total mil gaya, par "har category mein top 3" nahi. Sahil ne RANK() OVER (PARTITION BY category ...) lagaya, aur ek query mein saari categories ke top 3 aa gaye. Interviewer ka favourite sawaal bhi yahi hota hai.

**Is lesson ke baad aap OVER, PARTITION BY, ROW_NUMBER / RANK / DENSE_RANK, running total, LAG / LEAD se month-over-month growth, aur moving average likhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "GROUP BY karte hi rows gayab ho jaati hain, detail chahiye thi."},
  {"character": "guru", "mood": "explaining", "say": "Window function rows ko rakhta hai aur saath mein group ka calculation jodta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab har row ke saath uska rank?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Rank, running total, pichhle mahine se tulna, sab."}
 ]
}
```

## A – Analogy: class ki merit list
Har student ki copy wahi rehti hai (row gayab nahi), bas uske saath likh dete ho "section mein rank 3". PARTITION BY section = har section alag list; ORDER BY marks = rank ka aadhaar.

## M – Chunk 1: Window function ka structure
```sql
function() OVER (PARTITION BY group_column ORDER BY sort_column)
```
| Hissa | Matlab |
|---|---|
| function | ROW_NUMBER, RANK, SUM, AVG, LAG... |
| PARTITION BY | Kis group ke andar (optional) |
| ORDER BY | Kis order mein (rank aur running total ke liye zaroori) |

GROUP BY rows ko ek mein mila deta hai; window function har row rakhta hai.

## M – Chunk 2: Ranking
| Function | Barabar values pe | Example (amounts 900, 900, 800) |
|---|---|---|
| ROW_NUMBER() | Hamesha 1, 2, 3 | 1, 2, 3 |
| RANK() | Same rank, phir gap | 1, 1, 3 |
| DENSE_RANK() | Same rank, gap nahi | 1, 1, 2 |

```sql
-- Har category ke top 3 products (revenue se)
WITH product_rev AS (
  SELECT p.category, p.name, SUM(oi.qty * oi.price) AS revenue
  FROM order_items oi JOIN products p ON oi.product_id = p.product_id
  GROUP BY p.category, p.name
),
ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk
  FROM product_rev
)
SELECT category, name, revenue, rnk FROM ranked WHERE rnk <= 3;
```
Window function ko WHERE mein seedha nahi likh sakte; isliye CTE mein rank banake bahar filter karte hain.

## M – Chunk 3: Running total aur moving average
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders WHERE status = 'Delivered' GROUP BY month
)
SELECT month, revenue,
  SUM(revenue) OVER (ORDER BY month) AS running_total,
  ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 0) AS moving_avg_3m
FROM monthly;
```

## M – Chunk 4: LAG / LEAD: month-over-month
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders WHERE status = 'Delivered' GROUP BY month
)
SELECT month, revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_month,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS mom_growth_pct
FROM monthly;
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Monthly revenue (CTE)", "kind": "start"},
  {"id": "b", "label": "LAG: pichhle mahine ka revenue"},
  {"id": "c", "label": "(abhi - pichhla) / pichhla × 100"},
  {"id": "d", "label": "MoM growth %", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```mindmap
{
 "center": "Window functions",
 "branches": [
  {"label": "Rank", "children": ["ROW_NUMBER", "RANK", "DENSE_RANK"]},
  {"label": "Aggregate", "children": ["SUM OVER = running total", "AVG OVER = moving avg"]},
  {"label": "Offset", "children": ["LAG = pichhli row", "LEAD = agli row"]},
  {"label": "Use cases", "children": ["Top N per group", "MoM growth", "Duplicate hatana"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Duplicate rows hatane ki trick",
 "body": "Ek customer ka sirf latest order chahiye? ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn, phir WHERE rn = 1. Yeh pattern data cleaning aur interviews dono mein bahut aata hai. Window functions SQLite 3.25+, MySQL 8+, PostgreSQL aur SQL Server mein chalte hain."
}
```

## H – Haath se karo
**Worked example.** "Har customer ka latest order."
```sql
WITH ranked AS (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
  FROM orders o
)
SELECT customer_id, order_id, order_date, amount FROM ranked WHERE rn = 1;
```

**Aapki baari.**
1. Har city ke top 2 customers (total spend se).
2. Month-wise revenue, running total aur MoM growth %.
3. Har customer ke orders mein order number (1st, 2nd, 3rd order) ROW_NUMBER se.
4. Har order ka amount aur us customer ke average order se farak (AVG OVER PARTITION BY).

## J – Summary
- function() OVER (PARTITION BY … ORDER BY …): rows nahi mitti.
- ROW_NUMBER, RANK (gap), DENSE_RANK (no gap); top N per group CTE + WHERE.
- SUM OVER = running total; AVG OVER ROWS = moving average.
- LAG / LEAD se MoM growth; ROW_NUMBER = 1 se latest / dedupe.
## O – Aage kya
Agla module: **Business case queries**: KPIs, retention aur interview ki taiyari.
===en===
## S – Story: the top product in every category
Category managers wanted the top 3 products in their own categories. GROUP BY gave the totals, but not "top 3 in each category". Sahil used RANK() OVER (PARTITION BY category ...) and got the top 3 for every category in one query. It's an interviewer favourite too.

**After this lesson you'll be able to write OVER, PARTITION BY, ROW_NUMBER / RANK / DENSE_RANK, running totals, month-over-month growth with LAG / LEAD, and moving averages.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "GROUP BY makes the rows disappear, and I needed the detail."},
  {"character": "guru", "mood": "explaining", "say": "A window function keeps the rows and adds the group calculation alongside."},
  {"character": "chintu", "mood": "surprised", "say": "So each row gets its rank?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Rank, running total, comparison with last month, all of it."}
 ]
}
```

## A – Analogy: a class merit list
Each student's paper stays as it is (no row disappears); you just write next to it "rank 3 in the section". PARTITION BY section = a separate list per section; ORDER BY marks = the basis for the rank.

## M – Chunk 1: The structure of a window function
```sql
function() OVER (PARTITION BY group_column ORDER BY sort_column)
```
| Part | Meaning |
|---|---|
| function | ROW_NUMBER, RANK, SUM, AVG, LAG... |
| PARTITION BY | Within which group (optional) |
| ORDER BY | In what order (needed for ranks and running totals) |

GROUP BY merges rows into one; a window function keeps every row.

## M – Chunk 2: Ranking
| Function | On equal values | Example (amounts 900, 900, 800) |
|---|---|---|
| ROW_NUMBER() | Always 1, 2, 3 | 1, 2, 3 |
| RANK() | Same rank, then a gap | 1, 1, 3 |
| DENSE_RANK() | Same rank, no gap | 1, 1, 2 |

```sql
-- The top 3 products in each category (by revenue)
WITH product_rev AS (
  SELECT p.category, p.name, SUM(oi.qty * oi.price) AS revenue
  FROM order_items oi JOIN products p ON oi.product_id = p.product_id
  GROUP BY p.category, p.name
),
ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk
  FROM product_rev
)
SELECT category, name, revenue, rnk FROM ranked WHERE rnk <= 3;
```
You can't write a window function directly in WHERE, so you build the rank in a CTE and filter outside it.

## M – Chunk 3: Running totals and moving averages
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders WHERE status = 'Delivered' GROUP BY month
)
SELECT month, revenue,
  SUM(revenue) OVER (ORDER BY month) AS running_total,
  ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 0) AS moving_avg_3m
FROM monthly;
```

## M – Chunk 4: LAG / LEAD: month-over-month
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders WHERE status = 'Delivered' GROUP BY month
)
SELECT month, revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_month,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS mom_growth_pct
FROM monthly;
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Monthly revenue (CTE)", "kind": "start"},
  {"id": "b", "label": "LAG: last month's revenue"},
  {"id": "c", "label": "(current - previous) / previous × 100"},
  {"id": "d", "label": "MoM growth %", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```mindmap
{
 "center": "Window functions",
 "branches": [
  {"label": "Rank", "children": ["ROW_NUMBER", "RANK", "DENSE_RANK"]},
  {"label": "Aggregate", "children": ["SUM OVER = running total", "AVG OVER = moving avg"]},
  {"label": "Offset", "children": ["LAG = previous row", "LEAD = next row"]},
  {"label": "Use cases", "children": ["Top N per group", "MoM growth", "Removing duplicates"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "The trick for removing duplicates",
 "body": "Need only each customer's latest order? ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn, then WHERE rn = 1. This pattern comes up a lot in data cleaning and interviews. Window functions work in SQLite 3.25+, MySQL 8+, PostgreSQL and SQL Server."
}
```

## H – Hands-on
**Worked example.** "Each customer's latest order."
```sql
WITH ranked AS (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
  FROM orders o
)
SELECT customer_id, order_id, order_date, amount FROM ranked WHERE rn = 1;
```

**Your turn.**
1. The top 2 customers in each city (by total spend).
2. Month-wise revenue, running total and MoM growth %.
3. The order number (1st, 2nd, 3rd order) within each customer's orders, with ROW_NUMBER.
4. Each order's amount and its difference from that customer's average order (AVG OVER PARTITION BY).

## J – Summary
- function() OVER (PARTITION BY … ORDER BY …): rows aren't lost.
- ROW_NUMBER, RANK (gaps), DENSE_RANK (no gaps); top N per group with a CTE + WHERE.
- SUM OVER = running total; AVG OVER ROWS = moving average.
- LAG / LEAD for MoM growth; ROW_NUMBER = 1 for latest / dedupe.
## O – What's next
Next module: **Business case queries**: KPIs, retention and interview prep.
===cheat-hi===
**Window functions**

- f() OVER (PARTITION BY g ORDER BY s)
- ROW_NUMBER 1,2,3 · RANK 1,1,3 · DENSE_RANK 1,1,2
- Top N per group: CTE + WHERE rnk <= N
- SUM OVER = running · AVG OVER ROWS = moving
- LAG = pichhla · MoM % = (abhi - pichhla) / pichhla
===cheat-en===
**Window functions**

- f() OVER (PARTITION BY g ORDER BY s)
- ROW_NUMBER 1,2,3 · RANK 1,1,3 · DENSE_RANK 1,1,2
- Top N per group: CTE + WHERE rnk <= N
- SUM OVER = running · AVG OVER ROWS = moving
- LAG = previous · MoM % = (current - previous) / previous
===questions===
Q: Values 500, 500, 400 pe DENSE_RANK kya dega? || What does DENSE_RANK give for the values 500, 500, 400?
- 1, 2, 3 || 1, 2, 3
- 1, 1, 3 || 1, 1, 3
* 1, 1, 2 || 1, 1, 2
> DENSE_RANK barabar values ko same rank deta hai aur gap nahi chhodta. || DENSE_RANK gives equal values the same rank and leaves no gap.

Q: Pichhle mahine ka revenue usi row mein laane ke liye? || To bring last month's revenue into the same row?
* LAG(revenue) OVER (ORDER BY month) || LAG(revenue) OVER (ORDER BY month)
- LEAD(revenue) OVER (ORDER BY month) || LEAD(revenue) OVER (ORDER BY month)
- SUM(revenue) || SUM(revenue)
> LAG pichhli row ki value deta hai, LEAD agli row ki. || LAG gives the previous row's value, LEAD the next row's.

Q: "Har category ke top 3" ke liye window function kahan filter karenge? || Where do you filter the window function for "top 3 in each category"?
- Seedha WHERE RANK() <= 3 || Directly in WHERE RANK() <= 3
* CTE / subquery mein rank banao, bahar WHERE rnk <= 3 || Build the rank in a CTE / subquery, then WHERE rnk <= 3 outside
- HAVING RANK() <= 3 || HAVING RANK() <= 3
> Window function WHERE ke baad chalta hai, isliye bahar filter karte hain. || Window functions run after WHERE, so you filter outside.

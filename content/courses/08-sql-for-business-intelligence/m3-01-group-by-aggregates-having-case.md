---
title: GROUP BY, aggregates, HAVING aur CASE
type: text
minutes: 14
free: false
---
===hi===
## S – Story: har city ka revenue
Monday meeting mein CEO ne poochha: "Har city se pichhle mahine kitna revenue aaya, aur kaunsi city 1 lakh se upar hai?" Analyst Imran ne pivot table banane ke bajaye ek query chalayi: city ke hisaab se group, revenue ka SUM, aur HAVING se 1 lakh se upar wali cities. Meeting mein hi jawab de diya.

**Is lesson ke baad aap COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING vs WHERE ka fark, aur CASE WHEN se categories banana seekhoge. Yeh BI reports ka dil hai.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Har city ka total alag-alag query se nikaalun?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. GROUP BY city ek hi query mein sab cities ka total de dega."},
  {"character": "chintu", "mood": "surprised", "say": "Aur sirf bade totals?"},
  {"character": "guru", "mood": "happy", "say": "Group ke baad filter = HAVING. Row ka filter = WHERE."}
 ]
}
```

## A – Analogy: class ke marks ke dabbe
Teacher saari copies section ke hisaab se alag dabbon mein rakhti hai (GROUP BY section), phir har dabbe ka average nikalti hai (AVG). Phir sirf woh sections batati hai jinka average 70 se upar hai (HAVING).

## M – Chunk 1: Aggregate functions
| Function | Kya deta hai | Example |
|---|---|---|
| COUNT(*) | Rows ki ginti | Kitne orders |
| COUNT(DISTINCT col) | Unique values | Kitne alag customers |
| SUM(col) | Total | Revenue |
| AVG(col) | Average | Average order value |
| MIN / MAX | Sabse chhota / bada | Pehla aur aakhri order date |

```sql
SELECT COUNT(*) AS orders, SUM(amount) AS revenue, ROUND(AVG(amount), 0) AS avg_order_value
FROM orders
WHERE status = 'Delivered';
```

## M – Chunk 2: GROUP BY aur HAVING
```sql
-- City-wise revenue (Delivered), sirf 1 lakh se upar
SELECT c.city, COUNT(o.order_id) AS orders, SUM(o.amount) AS revenue
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'Delivered'
GROUP BY c.city
HAVING SUM(o.amount) > 100000
ORDER BY revenue DESC;
```

**Rule:** SELECT mein jo column aggregate nahi hai, woh GROUP BY mein hona chahiye.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "FROM + JOIN", "kind": "start"},
  {"id": "b", "label": "WHERE: rows filter (group se pehle)"},
  {"id": "c", "label": "GROUP BY: dabbe banao"},
  {"id": "d", "label": "HAVING: groups filter (aggregate pe)"},
  {"id": "e", "label": "SELECT: columns + aggregates"},
  {"id": "f", "label": "ORDER BY → LIMIT", "kind": "end"}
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

| WHERE | HAVING |
|---|---|
| Har row pe, group se pehle | Har group pe, group ke baad |
| Aggregate use nahi kar sakte | SUM, COUNT jaise aggregate use karte hain |
| WHERE status = 'Delivered' | HAVING COUNT(*) >= 3 |

## M – Chunk 3: CASE WHEN: categories banana
```sql
SELECT order_id, amount,
  CASE
    WHEN amount >= 5000 THEN 'High'
    WHEN amount >= 2000 THEN 'Medium'
    ELSE 'Low'
  END AS order_band
FROM orders;

-- Conditional count: ek hi query mein status-wise ginti
SELECT
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) AS delivered,
  SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled
FROM orders;
```

## M – Chunk 4: Date ke hisaab se group
Monthly trend BI ka sabse common report hai.

| Database | Month nikalna |
|---|---|
| SQLite | strftime('%Y-%m', order_date) |
| MySQL | DATE_FORMAT(order_date, '%Y-%m') |
| PostgreSQL | TO_CHAR(order_date, 'YYYY-MM') ya DATE_TRUNC('month', order_date) |

```sql
-- SQLite: month-wise revenue
SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
FROM orders
WHERE status = 'Delivered'
GROUP BY month
ORDER BY month;
```

```callout
{
 "kind": "tip",
 "title": "Cancel rate jaise % ka formula",
 "body": "Percentage ke liye decimal se divide karo, warna kuch databases integer division karke 0 de dete hain: ROUND(100.0 * SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) / COUNT(*), 1) AS cancel_rate_pct."
}
```

## H – Haath se karo
**Worked example.** "Har category mein kitni quantity biki aur kitna revenue aaya?"
```sql
SELECT p.category, SUM(oi.qty) AS units, SUM(oi.qty * oi.price) AS revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
GROUP BY p.category
ORDER BY revenue DESC;
```

**Aapki baari.**
1. Har customer ke orders ki ginti aur total amount; sirf woh jinke 2 ya zyada orders hain.
2. Status-wise orders ki ginti (GROUP BY status).
3. Month-wise Delivered revenue aur average order value.
4. Har order ko High / Medium / Low band mein daalo aur har band ki ginti nikaalo.

## J – Summary
- COUNT, COUNT(DISTINCT), SUM, AVG, MIN, MAX.
- GROUP BY se groups; non-aggregate column GROUP BY mein.
- WHERE = rows (pehle), HAVING = groups (baad mein).
- CASE WHEN se bands aur conditional counts; month ke liye date function.
## O – Aage kya
Agla lesson: **Mini project**: e-commerce database pe 8 business queries.
===en===
## S – Story: revenue for every city
At the Monday meeting the CEO asked: "How much revenue came from each city last month, and which cities are above 1 lakh?" Instead of building a pivot table, analyst Imran ran one query: grouped by city, SUM of revenue, and HAVING to keep cities above 1 lakh. He answered in the meeting itself.

**After this lesson you'll know COUNT, SUM, AVG, MIN, MAX, GROUP BY, how HAVING differs from WHERE, and how to build categories with CASE WHEN. This is the heart of BI reports.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Should I write a separate query for each city's total?"},
  {"character": "guru", "mood": "explaining", "say": "No. GROUP BY city gives every city's total in one query."},
  {"character": "chintu", "mood": "surprised", "say": "And only the big totals?"},
  {"character": "guru", "mood": "happy", "say": "A filter after grouping = HAVING. A row filter = WHERE."}
 ]
}
```

## A – Analogy: boxes of exam papers
A teacher puts all the papers into separate boxes by section (GROUP BY section), then works out each box's average (AVG). Then she names only the sections averaging above 70 (HAVING).

## M – Chunk 1: Aggregate functions
| Function | Returns | Example |
|---|---|---|
| COUNT(*) | Number of rows | How many orders |
| COUNT(DISTINCT col) | Unique values | How many different customers |
| SUM(col) | Total | Revenue |
| AVG(col) | Average | Average order value |
| MIN / MAX | Smallest / largest | First and last order date |

```sql
SELECT COUNT(*) AS orders, SUM(amount) AS revenue, ROUND(AVG(amount), 0) AS avg_order_value
FROM orders
WHERE status = 'Delivered';
```

## M – Chunk 2: GROUP BY and HAVING
```sql
-- City-wise revenue (Delivered), only above 1 lakh
SELECT c.city, COUNT(o.order_id) AS orders, SUM(o.amount) AS revenue
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'Delivered'
GROUP BY c.city
HAVING SUM(o.amount) > 100000
ORDER BY revenue DESC;
```

**Rule:** any column in SELECT that isn't aggregated must be in GROUP BY.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "FROM + JOIN", "kind": "start"},
  {"id": "b", "label": "WHERE: filter rows (before grouping)"},
  {"id": "c", "label": "GROUP BY: make the boxes"},
  {"id": "d", "label": "HAVING: filter groups (on aggregates)"},
  {"id": "e", "label": "SELECT: columns + aggregates"},
  {"id": "f", "label": "ORDER BY → LIMIT", "kind": "end"}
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

| WHERE | HAVING |
|---|---|
| On each row, before grouping | On each group, after grouping |
| Can't use aggregates | Uses aggregates like SUM, COUNT |
| WHERE status = 'Delivered' | HAVING COUNT(*) >= 3 |

## M – Chunk 3: CASE WHEN: building categories
```sql
SELECT order_id, amount,
  CASE
    WHEN amount >= 5000 THEN 'High'
    WHEN amount >= 2000 THEN 'Medium'
    ELSE 'Low'
  END AS order_band
FROM orders;

-- Conditional counts: status-wise counts in one query
SELECT
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) AS delivered,
  SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled
FROM orders;
```

## M – Chunk 4: Grouping by date
A monthly trend is the most common BI report.

| Database | Getting the month |
|---|---|
| SQLite | strftime('%Y-%m', order_date) |
| MySQL | DATE_FORMAT(order_date, '%Y-%m') |
| PostgreSQL | TO_CHAR(order_date, 'YYYY-MM') or DATE_TRUNC('month', order_date) |

```sql
-- SQLite: month-wise revenue
SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
FROM orders
WHERE status = 'Delivered'
GROUP BY month
ORDER BY month;
```

```callout
{
 "kind": "tip",
 "title": "The formula for a % like cancel rate",
 "body": "Divide using a decimal, or some databases do integer division and return 0: ROUND(100.0 * SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) / COUNT(*), 1) AS cancel_rate_pct."
}
```

## H – Hands-on
**Worked example.** "How many units sold and how much revenue came in for each category?"
```sql
SELECT p.category, SUM(oi.qty) AS units, SUM(oi.qty * oi.price) AS revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
GROUP BY p.category
ORDER BY revenue DESC;
```

**Your turn.**
1. Each customer's number of orders and total amount; only those with 2 or more orders.
2. The count of orders by status (GROUP BY status).
3. Month-wise Delivered revenue and average order value.
4. Put each order in a High / Medium / Low band and count each band.

## J – Summary
- COUNT, COUNT(DISTINCT), SUM, AVG, MIN, MAX.
- GROUP BY makes groups; non-aggregated columns go in GROUP BY.
- WHERE = rows (before), HAVING = groups (after).
- CASE WHEN for bands and conditional counts; a date function for months.
## O – What's next
Next lesson: **Mini project**: 8 business queries on the e-commerce database.
===cheat-hi===
**GROUP BY**

- COUNT · COUNT(DISTINCT) · SUM · AVG · MIN · MAX
- Non-aggregate column → GROUP BY mein
- WHERE (rows, pehle) · HAVING (groups, baad)
- CASE WHEN … THEN … ELSE … END
- % = 100.0 * part / total
===cheat-en===
**GROUP BY**

- COUNT · COUNT(DISTINCT) · SUM · AVG · MIN · MAX
- Non-aggregated column → in GROUP BY
- WHERE (rows, before) · HAVING (groups, after)
- CASE WHEN … THEN … ELSE … END
- % = 100.0 * part / total
===questions===
Q: "Sirf woh customers jinke 3+ orders hain" kahan likhenge? || Where do you write "only customers with 3+ orders"?
- WHERE COUNT(*) >= 3 || WHERE COUNT(*) >= 3
* HAVING COUNT(*) >= 3 || HAVING COUNT(*) >= 3
- ORDER BY COUNT(*) >= 3 || ORDER BY COUNT(*) >= 3
> Aggregate pe filter group ke baad hota hai: HAVING. || A filter on an aggregate happens after grouping: HAVING.

Q: Kitne alag customers ne order kiya? || How many different customers ordered?
* COUNT(DISTINCT customer_id) || COUNT(DISTINCT customer_id)
- COUNT(*) || COUNT(*)
- SUM(customer_id) || SUM(customer_id)
> COUNT(*) har order ginta hai; DISTINCT unique customers ginta hai. || COUNT(*) counts every order; DISTINCT counts unique customers.

Q: Amount ke hisaab se High / Medium / Low band kaise banayenge? || How do you make High / Medium / Low bands by amount?
- GROUP BY amount || GROUP BY amount
- HAVING amount || HAVING amount
* CASE WHEN … THEN … END || CASE WHEN … THEN … END
> CASE WHEN conditions se nayi category column banata hai. || CASE WHEN creates a new category column from conditions.

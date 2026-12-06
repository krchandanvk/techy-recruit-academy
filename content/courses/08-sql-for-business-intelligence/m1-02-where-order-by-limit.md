---
title: WHERE, ORDER BY aur LIMIT: sahi rows chunna
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "top 10 customers" ka sawaal
Sales head ko Diwali ke liye top 10 customers ko gift bhejna tha. Intern ne poori orders table Excel mein khol ke sort karne ki koshish ki: 3 lakh rows, file hang. Senior analyst ne ek query likhi: Delivered orders, amount ke hisaab se badi se chhoti, top 10. 5 second mein list ready.

**Is lesson ke baad aap WHERE se rows filter karna, AND / OR / IN / BETWEEN / LIKE, NULL handle karna, ORDER BY se sort aur LIMIT se top N nikalna seekhoge. Saath mein tables banana bhi.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Saara data nikaal ke Excel mein filter kar lunga."},
  {"character": "guru", "mood": "explaining", "say": "Database ko hi bolo kaunsi rows chahiye. WHERE se."},
  {"character": "chintu", "mood": "surprised", "say": "Aur sirf top 10?"},
  {"character": "guru", "mood": "happy", "say": "ORDER BY amount DESC LIMIT 10. Bas."}
 ]
}
```

## A – Analogy: chhalni (sieve)
Aata chhanne se sirf baarik aata neeche aata hai. WHERE chhalni hai: sirf woh rows aage jaati hain jo condition pass karein. ORDER BY unhe line mein lagata hai, LIMIT pehli kuch uthata hai.

## M – Chunk 1: Practice tables banana
```sql
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT, signup_date DATE);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date DATE, status TEXT, amount REAL);

INSERT INTO customers VALUES
 (1, 'Aman Verma', 'Pune', '2026-01-10'),
 (2, 'Sneha Iyer', 'Chennai', '2026-02-05'),
 (3, 'Ravi Kumar', 'Pune', '2026-03-12'),
 (4, 'Fatima Khan', 'Delhi', NULL);

INSERT INTO orders VALUES
 (101, 1, '2026-11-02', 'Delivered', 2499),
 (102, 2, '2026-11-03', 'Cancelled', 999),
 (103, 1, '2026-11-15', 'Delivered', 5499),
 (104, 3, '2026-11-20', 'Shipped', 1299);
```
Isi tarah products aur order_items bhi banao. Date hamesha 'YYYY-MM-DD' format mein.

## M – Chunk 2: WHERE aur operators
| Operator | Matlab | Example |
|---|---|---|
| = , <> | Barabar, barabar nahi | city = 'Pune' |
| >, <, >=, <= | Tulna | amount >= 2000 |
| AND / OR | Dono / koi ek | city = 'Pune' AND amount > 1000 |
| IN | List mein se koi | status IN ('Delivered', 'Shipped') |
| BETWEEN | Range (dono end shaamil) | order_date BETWEEN '2026-11-01' AND '2026-11-30' |
| LIKE | Pattern | name LIKE 'A%' (A se shuru) |
| IS NULL | Khaali value | signup_date IS NULL |

```sql
SELECT order_id, amount
FROM orders
WHERE status = 'Delivered'
  AND order_date BETWEEN '2026-11-01' AND '2026-11-30';
```

```callout
{
 "kind": "warning",
 "title": "NULL = NULL kaam nahi karta",
 "body": "NULL matlab 'pata nahi'. WHERE signup_date = NULL koi row nahi deta. Hamesha IS NULL ya IS NOT NULL likho. AND aur OR saath ho to brackets lagao: WHERE city = 'Pune' AND (status = 'Delivered' OR status = 'Shipped')."
}
```

## M – Chunk 3: ORDER BY aur LIMIT
```sql
-- Sabse bade 3 Delivered orders
SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'Delivered'
ORDER BY amount DESC
LIMIT 3;

-- City A-Z, phir naam A-Z
SELECT name, city FROM customers ORDER BY city ASC, name ASC;
```
ASC = chhote se bada (default), DESC = bade se chhota. SQL Server mein LIMIT ki jagah `SELECT TOP 3 ...` likhte hain.

## M – Chunk 4: Query kis order mein chalti hai
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "FROM: table chuno", "kind": "start"},
  {"id": "b", "label": "WHERE: rows filter"},
  {"id": "c", "label": "SELECT: columns aur calculations"},
  {"id": "d", "label": "ORDER BY: sort"},
  {"id": "e", "label": "LIMIT: pehli N rows", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Isliye WHERE mein SELECT ka alias use nahi kar sakte (woh baad mein banta hai), par ORDER BY mein kar sakte ho.

## H – Haath se karo
**Worked example.** "Pune ya Delhi ke customers jinka naam 'A' se shuru hota hai."
```sql
SELECT name, city
FROM customers
WHERE city IN ('Pune', 'Delhi') AND name LIKE 'A%';
```

**Aapki baari.**
1. November 2026 ke saare Delivered orders, amount ke hisaab se bade se chhota.
2. Cancelled ke alawa saare orders jinka amount 1,000 se 5,000 ke beech hai.
3. Woh customers jinki signup_date khaali hai.
4. Sabse mehenge 5 products.

## J – Summary
- WHERE se rows filter: =, <>, >, IN, BETWEEN, LIKE, IS NULL.
- NULL ke liye IS NULL; AND / OR ke saath brackets.
- ORDER BY ASC / DESC; LIMIT se top N.
- Order: FROM → WHERE → SELECT → ORDER BY → LIMIT.
## O – Aage kya
Agla module: **Joins**: kai tables ko jodna.
===en===
## S – Story: the "top 10 customers" question
The sales head wanted to send Diwali gifts to the top 10 customers. An intern tried to open the whole orders table in Excel and sort it: 3 lakh rows, and the file hung. A senior analyst wrote one query: Delivered orders, largest amount first, top 10. The list was ready in 5 seconds.

**After this lesson you'll be able to filter rows with WHERE, use AND / OR / IN / BETWEEN / LIKE, handle NULL, sort with ORDER BY and take the top N with LIMIT. You'll also create tables.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I'll pull all the data and filter it in Excel."},
  {"character": "guru", "mood": "explaining", "say": "Tell the database which rows you want. With WHERE."},
  {"character": "chintu", "mood": "surprised", "say": "And only the top 10?"},
  {"character": "guru", "mood": "happy", "say": "ORDER BY amount DESC LIMIT 10. Done."}
 ]
}
```

## A – Analogy: a sieve
When you sieve flour, only the fine flour falls through. WHERE is the sieve: only rows that pass the condition go on. ORDER BY lines them up, and LIMIT picks the first few.

## M – Chunk 1: Creating practice tables
```sql
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT, signup_date DATE);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date DATE, status TEXT, amount REAL);

INSERT INTO customers VALUES
 (1, 'Aman Verma', 'Pune', '2026-01-10'),
 (2, 'Sneha Iyer', 'Chennai', '2026-02-05'),
 (3, 'Ravi Kumar', 'Pune', '2026-03-12'),
 (4, 'Fatima Khan', 'Delhi', NULL);

INSERT INTO orders VALUES
 (101, 1, '2026-11-02', 'Delivered', 2499),
 (102, 2, '2026-11-03', 'Cancelled', 999),
 (103, 1, '2026-11-15', 'Delivered', 5499),
 (104, 3, '2026-11-20', 'Shipped', 1299);
```
Create products and order_items the same way. Always write dates as 'YYYY-MM-DD'.

## M – Chunk 2: WHERE and operators
| Operator | Meaning | Example |
|---|---|---|
| = , <> | Equal, not equal | city = 'Pune' |
| >, <, >=, <= | Comparison | amount >= 2000 |
| AND / OR | Both / either | city = 'Pune' AND amount > 1000 |
| IN | Any value in a list | status IN ('Delivered', 'Shipped') |
| BETWEEN | A range (both ends included) | order_date BETWEEN '2026-11-01' AND '2026-11-30' |
| LIKE | A pattern | name LIKE 'A%' (starts with A) |
| IS NULL | An empty value | signup_date IS NULL |

```sql
SELECT order_id, amount
FROM orders
WHERE status = 'Delivered'
  AND order_date BETWEEN '2026-11-01' AND '2026-11-30';
```

```callout
{
 "kind": "warning",
 "title": "NULL = NULL doesn't work",
 "body": "NULL means 'unknown'. WHERE signup_date = NULL returns no rows. Always write IS NULL or IS NOT NULL. When AND and OR are mixed, use brackets: WHERE city = 'Pune' AND (status = 'Delivered' OR status = 'Shipped')."
}
```

## M – Chunk 3: ORDER BY and LIMIT
```sql
-- The 3 largest Delivered orders
SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'Delivered'
ORDER BY amount DESC
LIMIT 3;

-- City A-Z, then name A-Z
SELECT name, city FROM customers ORDER BY city ASC, name ASC;
```
ASC = smallest first (the default), DESC = largest first. In SQL Server, use `SELECT TOP 3 ...` instead of LIMIT.

## M – Chunk 4: The order a query runs in
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "FROM: pick the table", "kind": "start"},
  {"id": "b", "label": "WHERE: filter rows"},
  {"id": "c", "label": "SELECT: columns and calculations"},
  {"id": "d", "label": "ORDER BY: sort"},
  {"id": "e", "label": "LIMIT: first N rows", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
That's why you can't use a SELECT alias in WHERE (it's created later), but you can in ORDER BY.

## H – Hands-on
**Worked example.** "Customers from Pune or Delhi whose name starts with 'A'."
```sql
SELECT name, city
FROM customers
WHERE city IN ('Pune', 'Delhi') AND name LIKE 'A%';
```

**Your turn.**
1. All Delivered orders in November 2026, largest amount first.
2. All non-Cancelled orders with an amount between 1,000 and 5,000.
3. Customers whose signup_date is empty.
4. The 5 most expensive products.

## J – Summary
- Filter rows with WHERE: =, <>, >, IN, BETWEEN, LIKE, IS NULL.
- Use IS NULL for NULL; brackets with AND / OR.
- ORDER BY ASC / DESC; LIMIT for the top N.
- Order: FROM → WHERE → SELECT → ORDER BY → LIMIT.
## O – What's next
Next module: **Joins**: combining several tables.
===cheat-hi===
**WHERE · ORDER BY · LIMIT**

- = <> > < IN BETWEEN LIKE 'A%'
- IS NULL (kabhi = NULL nahi)
- AND + OR = brackets
- ORDER BY col DESC · LIMIT 10
- FROM → WHERE → SELECT → ORDER BY → LIMIT
===cheat-en===
**WHERE · ORDER BY · LIMIT**

- = <> > < IN BETWEEN LIKE 'A%'
- IS NULL (never = NULL)
- AND + OR = brackets
- ORDER BY col DESC · LIMIT 10
- FROM → WHERE → SELECT → ORDER BY → LIMIT
===questions===
Q: Khaali signup_date wale customers kaise nikalenge? || How do you find customers with an empty signup_date?
- WHERE signup_date = NULL || WHERE signup_date = NULL
* WHERE signup_date IS NULL || WHERE signup_date IS NULL
- WHERE signup_date = '' || WHERE signup_date = ''
> NULL ke liye hamesha IS NULL / IS NOT NULL. || Always use IS NULL / IS NOT NULL for NULL.

Q: Top 5 sabse bade orders ke liye kya chahiye? || What do you need for the top 5 largest orders?
* ORDER BY amount DESC LIMIT 5 || ORDER BY amount DESC LIMIT 5
- ORDER BY amount ASC LIMIT 5 || ORDER BY amount ASC LIMIT 5
- WHERE amount = TOP 5 || WHERE amount = TOP 5
> DESC bade se chhota sort karta hai, LIMIT pehli 5 rows deta hai. || DESC sorts largest first, and LIMIT gives the first 5 rows.

Q: name LIKE 'A%' kya dhoondhta hai? || What does name LIKE 'A%' match?
- Naam jismein A kahin bhi ho || Names with A anywhere
* Naam jo A se shuru ho || Names starting with A
- Naam jo A pe khatam ho || Names ending in A
> % = koi bhi characters; 'A%' = A se shuru. || % = any characters; 'A%' = starts with A.

---
title: Joins: tables ko jodna
type: text
minutes: 14
free: false
---
===hi===
## S – Story: customer ka naam kahan hai?
Manager ko orders ki list chahiye thi, customer ke naam aur city ke saath. orders table mein sirf customer_id tha, naam customers table mein. Neha ne do Excel sheets mein VLOOKUP lagaya: 2 ghante, aur kuch naam galat match hue. SQL mein ek JOIN se dono tables jud gayi, bilkul sahi, 1 second mein.

**Is lesson ke baad aap INNER, LEFT, RIGHT aur FULL JOIN ka fark, 3-4 tables jodna, aliases, aur join ki common galtiyan (duplicate rows, NULL) samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Data alag-alag tables mein kyun rakhte hain? Ek badi table bana do."},
  {"character": "guru", "mood": "explaining", "say": "Har order mein customer ka pura address dobara likhoge? Galti aur jagah dono badhegi."},
  {"character": "chintu", "mood": "surprised", "say": "To report ke liye jodna padega."},
  {"character": "guru", "mood": "happy", "say": "Haan, JOIN se. Yeh SQL interview ka sabse common topic hai."}
 ]
}
```

## A – Analogy: school ki attendance aur marks
Ek register mein roll number aur naam, doosre mein roll number aur marks. Report card banane ke liye roll number se dono milaate ho. Roll number = key, milana = JOIN.

## M – Chunk 1: Join ke types
| Join | Kya deta hai | Kab use karo |
|---|---|---|
| INNER JOIN | Sirf woh rows jo dono tables mein match ho | Orders + customer details |
| LEFT JOIN | Left table ki saari rows; right mein match na ho to NULL | Saare customers, order kiya ho ya nahi |
| RIGHT JOIN | Right ki saari rows (LEFT ka ulta) | Kam use; table order badal ke LEFT likho |
| FULL OUTER JOIN | Dono ki saari rows | Do lists ka mismatch dhoondhna |

```mindmap
{
 "center": "JOIN chuno",
 "branches": [
  {"label": "INNER", "children": ["Sirf match", "Sabse common"]},
  {"label": "LEFT", "children": ["Left ki saari rows", "Missing dhoondho: WHERE right.id IS NULL"]},
  {"label": "FULL", "children": ["Dono taraf sab", "SQLite / MySQL mein seedha nahi"]},
  {"label": "Key", "children": ["ON a.id = b.id", "Sahi column jodo"]}
 ]
}
```

## M – Chunk 2: INNER aur LEFT JOIN
```sql
-- Har order ke saath customer ka naam aur city
SELECT o.order_id, c.name, c.city, o.amount
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id;

-- Saare customers, order kiya ho ya nahi
SELECT c.name, o.order_id
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id;

-- Jinhone kabhi order nahi kiya
SELECT c.name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```
`orders o` aur `customers c` aliases hain: lambi query chhoti aur saaf ho jaati hai.

## M – Chunk 3: 4 tables jodna
```sql
-- Har bechi gayi item: customer, product, category, qty
SELECT c.name, p.name AS product, p.category, oi.qty, oi.price
FROM orders o
JOIN customers c   ON o.customer_id = c.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
JOIN products p    ON oi.product_id = p.product_id
WHERE o.status = 'Delivered';
```
Akela `JOIN` likhna = `INNER JOIN`.

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "customers", "kind": "start"},
  {"id": "b", "label": "orders (customer_id)"},
  {"id": "c", "label": "order_items (order_id)"},
  {"id": "d", "label": "products (product_id)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b", "label": "customer_id"},
  {"from": "b", "to": "c", "label": "order_id"},
  {"from": "c", "to": "d", "label": "product_id"}
 ]
}
```

## M – Chunk 4: Common galtiyan
```callout
{
 "kind": "warning",
 "title": "Join ke baad rows badh gayi?",
 "body": "Ek order mein 3 items hain to orders ko order_items se jodne pe woh order 3 baar aayega. Phir SUM(o.amount) 3 guna galat ho jaata hai. Hamesha socho: result ki ek row kya represent karti hai (order, item, ya customer)? Join ke pehle aur baad COUNT(*) check karo."
}
```

- **ON bhool gaye** → har row har row se jud jaati hai (cross join), lakhon rows.
- **LEFT JOIN ke baad WHERE right_table.column = ...** → NULL rows hat jaati hain aur woh INNER JOIN ban jaata hai. Condition ON mein daalo agar saari left rows chahiye.
- **Same column naam** (dono mein "name") → table alias ke saath likho: `c.name`, `p.name`.

## H – Haath se karo
**Worked example.** "Pune ke customers ke Delivered orders, customer naam ke saath."
```sql
SELECT c.name, o.order_id, o.amount
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE c.city = 'Pune' AND o.status = 'Delivered';
```

**Aapki baari.**
1. Har order_item ke saath product ka naam aur category.
2. Woh products jo kabhi nahi bike (LEFT JOIN + IS NULL).
3. Har order ka order_id, customer ka naam aur order mein kitni items (abhi bina GROUP BY: sirf rows dekho).
4. Join se pehle aur baad COUNT(*) chala ke dekho rows kyun badhi.

## J – Summary
- INNER = sirf match; LEFT = left ki saari rows + NULL; FULL = dono taraf sab.
- ON mein sahi key; aliases (o, c, p) se query saaf.
- "Kabhi order nahi kiya" = LEFT JOIN + WHERE right.id IS NULL.
- Join se rows badh sakti hain: ek row kya hai, yeh socho.
## O – Aage kya
Agla module: **GROUP BY aur aggregates**: totals aur averages.
===en===
## S – Story: where's the customer's name?
The manager wanted a list of orders with each customer's name and city. The orders table had only customer_id; the names were in the customers table. Neha used VLOOKUP across two Excel sheets: 2 hours, and some names matched wrongly. In SQL, one JOIN combined both tables, exactly right, in 1 second.

**After this lesson you'll understand INNER, LEFT, RIGHT and FULL JOIN, joining 3-4 tables, aliases, and the common join mistakes (duplicate rows, NULLs).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Why keep data in separate tables? Make one big table."},
  {"character": "guru", "mood": "explaining", "say": "Would you rewrite the customer's full address in every order? More errors and more space."},
  {"character": "chintu", "mood": "surprised", "say": "So reports have to combine them."},
  {"character": "guru", "mood": "happy", "say": "Yes, with JOIN. It's the most common SQL interview topic."}
 ]
}
```

## A – Analogy: school attendance and marks
One register has roll numbers and names, another has roll numbers and marks. To make a report card you match them by roll number. Roll number = the key; matching = JOIN.

## M – Chunk 1: Types of join
| Join | What it returns | When to use |
|---|---|---|
| INNER JOIN | Only rows that match in both tables | Orders + customer details |
| LEFT JOIN | All rows from the left table; NULL where the right doesn't match | All customers, whether they ordered or not |
| RIGHT JOIN | All rows from the right (the reverse of LEFT) | Rarely used; swap the table order and write LEFT |
| FULL OUTER JOIN | All rows from both | Finding mismatches between two lists |

```mindmap
{
 "center": "Choose a JOIN",
 "branches": [
  {"label": "INNER", "children": ["Only matches", "The most common"]},
  {"label": "LEFT", "children": ["All left rows", "Find missing: WHERE right.id IS NULL"]},
  {"label": "FULL", "children": ["Everything from both sides", "Not direct in SQLite / MySQL"]},
  {"label": "Key", "children": ["ON a.id = b.id", "Join the right column"]}
 ]
}
```

## M – Chunk 2: INNER and LEFT JOIN
```sql
-- Each order with the customer's name and city
SELECT o.order_id, c.name, c.city, o.amount
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id;

-- All customers, whether they ordered or not
SELECT c.name, o.order_id
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id;

-- Customers who never ordered
SELECT c.name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```
`orders o` and `customers c` are aliases: they make long queries short and clear.

## M – Chunk 3: Joining 4 tables
```sql
-- Every item sold: customer, product, category, qty
SELECT c.name, p.name AS product, p.category, oi.qty, oi.price
FROM orders o
JOIN customers c   ON o.customer_id = c.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
JOIN products p    ON oi.product_id = p.product_id
WHERE o.status = 'Delivered';
```
Writing just `JOIN` = `INNER JOIN`.

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "customers", "kind": "start"},
  {"id": "b", "label": "orders (customer_id)"},
  {"id": "c", "label": "order_items (order_id)"},
  {"id": "d", "label": "products (product_id)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b", "label": "customer_id"},
  {"from": "b", "to": "c", "label": "order_id"},
  {"from": "c", "to": "d", "label": "product_id"}
 ]
}
```

## M – Chunk 4: Common mistakes
```callout
{
 "kind": "warning",
 "title": "More rows after a join?",
 "body": "If an order has 3 items, joining orders to order_items shows that order 3 times. Then SUM(o.amount) becomes 3 times too big. Always ask: what does one row of the result represent (an order, an item or a customer)? Check COUNT(*) before and after the join."
}
```

- **Forgot ON** → every row joins every row (a cross join), lakhs of rows.
- **WHERE right_table.column = ... after a LEFT JOIN** → the NULL rows disappear and it behaves like an INNER JOIN. Put the condition in ON if you need all the left rows.
- **Same column name** ("name" in both) → write it with the table alias: `c.name`, `p.name`.

## H – Hands-on
**Worked example.** "Delivered orders of Pune customers, with the customer name."
```sql
SELECT c.name, o.order_id, o.amount
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE c.city = 'Pune' AND o.status = 'Delivered';
```

**Your turn.**
1. Each order_item with the product name and category.
2. Products that never sold (LEFT JOIN + IS NULL).
3. Each order's order_id, the customer name and the items in the order (no GROUP BY yet: just look at the rows).
4. Run COUNT(*) before and after a join and see why the rows increased.

## J – Summary
- INNER = matches only; LEFT = all left rows + NULLs; FULL = everything from both.
- The right key in ON; aliases (o, c, p) keep queries clear.
- "Never ordered" = LEFT JOIN + WHERE right.id IS NULL.
- Joins can multiply rows: think about what one row represents.
## O – What's next
Next module: **GROUP BY and aggregates**: totals and averages.
===cheat-hi===
**Joins**

- INNER = match · LEFT = left ki saari + NULL · FULL = sab
- FROM orders o JOIN customers c ON o.customer_id = c.customer_id
- Missing: LEFT JOIN … WHERE right.id IS NULL
- JOIN akela = INNER JOIN
- Join ke baad COUNT(*) check
===cheat-en===
**Joins**

- INNER = match · LEFT = all left + NULL · FULL = all
- FROM orders o JOIN customers c ON o.customer_id = c.customer_id
- Missing: LEFT JOIN … WHERE right.id IS NULL
- Plain JOIN = INNER JOIN
- Check COUNT(*) after a join
===questions===
Q: Saare customers chahiye, order kiya ho ya nahi. Kaunsa join? || You need all customers, whether they ordered or not. Which join?
- INNER JOIN || INNER JOIN
* customers LEFT JOIN orders || customers LEFT JOIN orders
- CROSS JOIN || CROSS JOIN
> LEFT JOIN left table ki saari rows rakhta hai; bina order wale ke liye NULL. || LEFT JOIN keeps all left rows; NULL for those without orders.

Q: orders ko order_items se jodne ke baad SUM(o.amount) bahut zyada aaya. Kyun? || After joining orders to order_items, SUM(o.amount) came out far too high. Why?
* Har order har item ke liye dobara aaya (rows multiply) || Each order repeated for every item (rows multiplied)
- SUM galat function hai || SUM is the wrong function
- Database slow hai || The database is slow
> Ek order mein 3 items = 3 rows; order amount 3 baar juda. || 3 items in an order = 3 rows; the order amount was added 3 times.

Q: "Jo products kabhi nahi bike" ke liye sahi pattern? || The right pattern for "products that never sold"?
- products INNER JOIN order_items || products INNER JOIN order_items
* products LEFT JOIN order_items … WHERE order_items.product_id IS NULL || products LEFT JOIN order_items … WHERE order_items.product_id IS NULL
- SELECT * FROM products WHERE sold = 0 || SELECT * FROM products WHERE sold = 0
> LEFT JOIN ke baad NULL wali rows = koi match nahi. || Rows with NULL after a LEFT JOIN = no match.

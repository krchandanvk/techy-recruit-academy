---
title: SQL for testers: database mein data khud check karo
type: text
minutes: 16
free: false
---
===hi===
## S – Story: "order ho gaya" par database mein nahi
App pe message aaya "Order placed successfully!" Tester ne SQL se `orders` table check kiya: order bana tha, par `payment_status` "PENDING" hi tha aur `order_items` table mein ek item missing. UI sirf message dikha rahi thi, data adhoora tha. SQL jaanne wala tester woh bugs pakadta hai jo screen pe dikhte hi nahi. Isliye QA interviews mein SQL ke sawaal aate hain.

**Is lesson ke baad aap SELECT, WHERE, ORDER BY, GROUP BY aur JOIN ki queries likh paoge aur testing mein data verify karne ke liye use kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Tester ko database kyun dekhna?"},
  {"character": "guru", "mood": "explaining", "say": "Screen jhooth bol sakti hai, data nahi. Form bhara toh dekho data sahi column mein sahi gaya ya nahi."},
  {"character": "chintu", "mood": "surprised", "say": "SQL mushkil hai?"},
  {"character": "guru", "mood": "happy", "say": "Tester ke kaam ki SQL 6-7 commands mein aa jaati hai."}
 ]
}
```

## A – Analogy: Excel sheets ka register
Database = kai Excel sheets (tables). Har sheet mein rows (records) aur columns (fields). SQL ek tareeka hai poochhne ka: "Mujhe sirf Pune ke customers dikhao jinhone ₹1000 se zyada ka order kiya."

## M – Chunk 1: Basic queries
```
SELECT name, email FROM users;
SELECT * FROM orders WHERE status = 'PAID';
SELECT * FROM orders WHERE amount > 1000 AND city = 'Pune';
SELECT * FROM users WHERE email LIKE '%@gmail.com';
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
SELECT * FROM users WHERE phone IS NULL;
```

| Command | Kaam |
|---|---|
| SELECT ... FROM | Kaunse columns, kis table se |
| WHERE | Filter (=, >, <, AND, OR, LIKE, IN, IS NULL) |
| ORDER BY ... DESC | Sort |
| LIMIT | Kitni rows |
| DISTINCT | Duplicate hatao |

## M – Chunk 2: Ginti aur groups
```
SELECT COUNT(*) FROM orders WHERE status = 'PAID';
SELECT city, COUNT(*) AS total FROM users GROUP BY city;
SELECT user_id, SUM(amount) FROM orders GROUP BY user_id HAVING SUM(amount) > 5000;
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
```
Aakhri query **duplicate emails** dhoondhti hai: testers ki pasandeeda bug-finding query.

**WHERE vs HAVING:** WHERE rows pe group se pehle; HAVING groups pe baad mein.

## M – Chunk 3: JOIN
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "users (id, name)", "kind": "start"},
  {"id": "b", "label": "JOIN ON users.id = orders.user_id"},
  {"id": "c", "label": "orders (id, user_id, amount)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

```
SELECT u.name, o.id, o.amount
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.status = 'PAID';

-- Orders jinke user hi nahi hain (data integrity bug)
SELECT o.* FROM orders o
LEFT JOIN users u ON u.id = o.user_id
WHERE u.id IS NULL;
```

- **INNER JOIN:** dono tables mein match ho tab.
- **LEFT JOIN:** left ki saari rows, right mein match na ho toh NULL. "Missing data" dhoondhne ke liye best.

```callout
{
 "kind": "warning",
 "title": "Tester aur UPDATE/DELETE",
 "body": "Test database pe bhi UPDATE ya DELETE bina WHERE ke kabhi mat chalao: poori table badal/mit jayegi. Production database pe aam taur pe tester ko sirf read (SELECT) access milna chahiye."
}
```

## H – Haath se karo
**Worked example.** Test: "Registration form se naya user banta hai." UI pe form bharo (asha@test.com), phir: `SELECT name, email, created_at FROM users WHERE email = 'asha@test.com';` → 1 row, naam sahi, created_at aaj ka. Dobara wahi email se register try karo → UI error, aur `SELECT COUNT(*) ... WHERE email='asha@test.com'` = 1 hi rahe.

**Aapki baari.** Free online SQL practice (jaise sqliteonline.com ya w3schools SQL editor) mein `users` aur `orders` table banao (5-5 rows) aur likho:
1. PAID orders ki ginti.
2. Har city mein kitne users.
3. Har user ka naam aur kul order amount (JOIN + GROUP BY).
4. Duplicate email dhoondhne wali query.
5. Woh orders jinke user table mein nahi hain (LEFT JOIN).

## J – Summary
- SELECT, WHERE, ORDER BY, LIMIT, DISTINCT, LIKE, IS NULL.
- COUNT, SUM, GROUP BY, HAVING; duplicate check query.
- INNER JOIN (match), LEFT JOIN (missing data dhoondhna).
- UI ke baad database se verify; UPDATE/DELETE se door, read-only access.
## O – Aage kya
Agla module: **Selenium / Playwright automation**: browser ko code se chalana. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "order placed", but not in the database
The app said "Order placed successfully!" The tester checked the `orders` table with SQL: the order existed, but `payment_status` was still "PENDING" and one item was missing from the `order_items` table. The UI only showed a message; the data was incomplete. A tester who knows SQL catches bugs that never appear on screen. That's why QA interviews ask SQL questions.

**After this lesson you'll be able to write SELECT, WHERE, ORDER BY, GROUP BY and JOIN queries and use them to verify data while testing.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Why should a tester look at the database?"},
  {"character": "guru", "mood": "explaining", "say": "The screen can lie; data doesn't. After filling a form, check the data landed in the right column, correctly."},
  {"character": "chintu", "mood": "surprised", "say": "Is SQL hard?"},
  {"character": "guru", "mood": "happy", "say": "The SQL a tester needs fits in 6-7 commands."}
 ]
}
```

## A – Analogy: a register of Excel sheets
A database = many Excel sheets (tables). Each sheet has rows (records) and columns (fields). SQL is a way of asking: "Show me only Pune customers who ordered more than ₹1000."

## M – Chunk 1: Basic queries
```
SELECT name, email FROM users;
SELECT * FROM orders WHERE status = 'PAID';
SELECT * FROM orders WHERE amount > 1000 AND city = 'Pune';
SELECT * FROM users WHERE email LIKE '%@gmail.com';
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
SELECT * FROM users WHERE phone IS NULL;
```

| Command | Job |
|---|---|
| SELECT ... FROM | Which columns, from which table |
| WHERE | Filter (=, >, <, AND, OR, LIKE, IN, IS NULL) |
| ORDER BY ... DESC | Sort |
| LIMIT | How many rows |
| DISTINCT | Remove duplicates |

## M – Chunk 2: Counting and grouping
```
SELECT COUNT(*) FROM orders WHERE status = 'PAID';
SELECT city, COUNT(*) AS total FROM users GROUP BY city;
SELECT user_id, SUM(amount) FROM orders GROUP BY user_id HAVING SUM(amount) > 5000;
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
```
The last query finds **duplicate emails**: a tester's favourite bug-finding query.

**WHERE vs HAVING:** WHERE filters rows before grouping; HAVING filters groups after.

## M – Chunk 3: JOIN
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "users (id, name)", "kind": "start"},
  {"id": "b", "label": "JOIN ON users.id = orders.user_id"},
  {"id": "c", "label": "orders (id, user_id, amount)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

```
SELECT u.name, o.id, o.amount
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.status = 'PAID';

-- Orders whose user doesn't exist (a data integrity bug)
SELECT o.* FROM orders o
LEFT JOIN users u ON u.id = o.user_id
WHERE u.id IS NULL;
```

- **INNER JOIN:** only where both tables match.
- **LEFT JOIN:** all rows from the left; NULL where the right has no match. Best for finding "missing data".

```callout
{
 "kind": "warning",
 "title": "Testers and UPDATE/DELETE",
 "body": "Never run UPDATE or DELETE without WHERE, even on a test database: the whole table changes or disappears. On production databases, testers should usually have read-only (SELECT) access."
}
```

## H – Hands-on
**Worked example.** Test: "The registration form creates a new user." Fill the form in the UI (asha@test.com), then: `SELECT name, email, created_at FROM users WHERE email = 'asha@test.com';` → 1 row, correct name, created_at today. Try registering the same email again → a UI error, and `SELECT COUNT(*) ... WHERE email='asha@test.com'` stays at 1.

**Your turn.** In a free online SQL editor (e.g. sqliteonline.com or the w3schools SQL editor), create `users` and `orders` tables (5 rows each) and write:
1. The count of PAID orders.
2. How many users per city.
3. Each user's name and total order amount (JOIN + GROUP BY).
4. A query that finds duplicate emails.
5. Orders whose user isn't in the users table (LEFT JOIN).

## J – Summary
- SELECT, WHERE, ORDER BY, LIMIT, DISTINCT, LIKE, IS NULL.
- COUNT, SUM, GROUP BY, HAVING; the duplicate-check query.
- INNER JOIN (matches), LEFT JOIN (finding missing data).
- Verify in the database after the UI; stay away from UPDATE/DELETE, use read-only access.
## O – What's next
Next module: **Selenium / Playwright automation**: driving the browser with code. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**SQL for testers**

- SELECT cols FROM t WHERE ... ORDER BY ... LIMIT n
- LIKE '%x%' · IN (...) · IS NULL
- COUNT · SUM · GROUP BY · HAVING
- Duplicate: GROUP BY email HAVING COUNT(*) > 1
- INNER JOIN = match · LEFT JOIN = missing data
- UPDATE/DELETE bina WHERE kabhi nahi
===cheat-en===
**SQL for testers**

- SELECT cols FROM t WHERE ... ORDER BY ... LIMIT n
- LIKE '%x%' · IN (...) · IS NULL
- COUNT · SUM · GROUP BY · HAVING
- Duplicates: GROUP BY email HAVING COUNT(*) > 1
- INNER JOIN = matches · LEFT JOIN = missing data
- Never UPDATE/DELETE without WHERE
===questions===
Q: Duplicate emails dhoondhne ki sahi query? || The right query to find duplicate emails?
* SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1 || SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1
- SELECT * FROM users ORDER BY email || SELECT * FROM users ORDER BY email
- DELETE FROM users || DELETE FROM users
> GROUP BY + HAVING COUNT(*) > 1 repeat wali values dikhata hai. || GROUP BY + HAVING COUNT(*) > 1 shows repeated values.

Q: Groups pe filter (jaise kul amount > 5000) lagane ke liye? || To filter groups (e.g. total amount > 5000)?
- WHERE || WHERE
* HAVING || HAVING
- LIMIT || LIMIT
> HAVING group banne ke baad filter karta hai. || HAVING filters after grouping.

Q: Woh orders dhoondhne hain jinka user exist nahi karta. Kaunsa JOIN? || To find orders whose user doesn't exist. Which JOIN?
- INNER JOIN || INNER JOIN
* LEFT JOIN + WHERE u.id IS NULL || LEFT JOIN + WHERE u.id IS NULL
- Koi JOIN nahi || No JOIN
> LEFT JOIN mein match na mile toh right side NULL hoti hai. || In a LEFT JOIN, unmatched rows show NULL on the right.

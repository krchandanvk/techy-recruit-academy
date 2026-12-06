---
title: SQL basics: database, table aur SELECT
type: text
minutes: 12
free: true
---
===hi===
## S – Story: manager ka ek sawaal, 2 din ka kaam
Pooja ek e-commerce company mein MIS executive hai. Manager ne poochha: "Pichhle mahine Pune ke kitne customers ne order kiya?" Pooja ne IT team ko email kiya, Excel export maanga, 2 din baad file aayi. Phir usne SQL seekha. Ab wahi jawab 2 line ki query se 30 second mein. SQL data ke saath baat karne ki bhasha hai, aur BI / data analyst jobs ka pehla filter.

**Is lesson ke baad aap database, table, row, column ka matlab, course ka e-commerce database, aur SELECT se data nikalna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "SQL programming language hai? Mushkil hogi."},
  {"character": "guru", "mood": "explaining", "say": "SQL lagbhag English hai: SELECT naam FROM customers. Bas itna."},
  {"character": "chintu", "mood": "surprised", "say": "Excel se kya alag hai?"},
  {"character": "guru", "mood": "happy", "say": "Lakhon rows, kai tables jodna, aur har baar same jawab. Excel atak jaata hai, SQL nahi."}
 ]
}
```

## A – Analogy: library ka register
Library mein alag registers hain: members, books, issues. Har register ek table hai, har line ek row, har khana (naam, phone) ek column. SQL librarian se poochha gaya sawaal hai: "Is hafte kis member ne kaunsi book li?"

## M – Chunk 1: Database ke shabd
| Shabd | Matlab | Example |
|---|---|---|
| Database | Tables ka collection | shop_db |
| Table | Ek topic ka data | customers |
| Row (record) | Ek entry | Ek customer |
| Column (field) | Ek property | city |
| Primary key | Har row ki unique ID | customer_id |
| Foreign key | Doosri table ki ID | orders.customer_id |

## M – Chunk 2: Course ka e-commerce database
Poore course mein yahi 4 tables use honge:

| Table | Columns |
|---|---|
| customers | customer_id, name, city, signup_date |
| products | product_id, name, category, price |
| orders | order_id, customer_id, order_date, status, amount |
| order_items | order_id, product_id, qty, price |

```mindmap
{
 "center": "shop_db",
 "branches": [
  {"label": "customers", "children": ["customer_id (PK)", "name, city", "signup_date"]},
  {"label": "orders", "children": ["order_id (PK)", "customer_id (FK)", "status, amount"]},
  {"label": "order_items", "children": ["order_id (FK)", "product_id (FK)", "qty, price"]},
  {"label": "products", "children": ["product_id (PK)", "category, price"]}
 ]
}
```

Practice ke liye free options: browser mein **SQLite Online** ya **DB Fiddle**, ya computer pe **PostgreSQL / MySQL**. CREATE TABLE aur INSERT INTO se 5-10 dummy rows wali tables bana lo (agle lesson mein example hai).

## M – Chunk 3: SELECT ka pehla roop
```sql
-- Saare columns
SELECT * FROM customers;

-- Sirf zaroori columns
SELECT name, city FROM customers;

-- Column ka naya naam (alias)
SELECT name AS customer_name, city FROM customers;

-- Calculation
SELECT name, price, price * 1.18 AS price_with_gst FROM products;

-- Unique values
SELECT DISTINCT city FROM customers;
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "SELECT: kaunse columns", "kind": "start"},
  {"id": "b", "label": "FROM: kaunsi table"},
  {"id": "c", "label": "Result: rows aur columns ki table", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "SELECT * sirf dekhne ke liye",
 "body": "Badi tables pe SELECT * slow hota hai aur reports mein galat columns aa jaate hain. Kaam ki query mein hamesha zaroori column ke naam likho. SQL keywords capital (SELECT, FROM) likhne ki aadat daalo: padhna aasaan hota hai."
}
```

## H – Haath se karo
**Worked example.** Sawaal: "Saare products ka naam, category aur GST ke saath price dikhao."
```sql
SELECT name, category, price, ROUND(price * 1.18, 2) AS price_with_gst
FROM products;
```

**Aapki baari.**
1. SQLite Online kholo aur 4 tables banao (har table mein 5-10 dummy rows).
2. Query likho: saare customers ka naam aur city.
3. Query likho: products ki unique categories.
4. Query likho: orders ka order_id aur amount, aur amount ka 10% "discount" naam ke column mein.

## J – Summary
- Database → tables → rows aur columns; primary key aur foreign key tables jodte hain.
- Course database: customers, products, orders, order_items.
- SELECT columns FROM table; AS se alias; DISTINCT se unique.
- SELECT * sirf explore ke liye.
## O – Aage kya
Agla lesson: **WHERE, ORDER BY aur LIMIT**: sahi rows chunna.
===en===
## S – Story: one question from the manager, two days of work
Pooja is an MIS executive at an e-commerce company. Her manager asked: "How many Pune customers ordered last month?" Pooja emailed the IT team for an Excel export, and the file came two days later. Then she learned SQL. Now the same answer takes a two-line query and 30 seconds. SQL is the language for talking to data, and the first filter for BI / data analyst jobs.

**After this lesson you'll know what databases, tables, rows and columns are, the course's e-commerce database, and how to pull data with SELECT.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "SQL is a programming language? It'll be hard."},
  {"character": "guru", "mood": "explaining", "say": "SQL is almost English: SELECT name FROM customers. That's it."},
  {"character": "chintu", "mood": "surprised", "say": "How is it different from Excel?"},
  {"character": "guru", "mood": "happy", "say": "Lakhs of rows, joining many tables, and the same answer every time. Excel struggles; SQL doesn't."}
 ]
}
```

## A – Analogy: a library's registers
A library keeps separate registers: members, books, issues. Each register is a table, each line a row, each box (name, phone) a column. SQL is the question you ask the librarian: "Which member borrowed which book this week?"

## M – Chunk 1: Database words
| Word | Meaning | Example |
|---|---|---|
| Database | A collection of tables | shop_db |
| Table | Data on one topic | customers |
| Row (record) | One entry | One customer |
| Column (field) | One property | city |
| Primary key | Each row's unique ID | customer_id |
| Foreign key | An ID from another table | orders.customer_id |

## M – Chunk 2: The course's e-commerce database
These 4 tables are used throughout the course:

| Table | Columns |
|---|---|
| customers | customer_id, name, city, signup_date |
| products | product_id, name, category, price |
| orders | order_id, customer_id, order_date, status, amount |
| order_items | order_id, product_id, qty, price |

```mindmap
{
 "center": "shop_db",
 "branches": [
  {"label": "customers", "children": ["customer_id (PK)", "name, city", "signup_date"]},
  {"label": "orders", "children": ["order_id (PK)", "customer_id (FK)", "status, amount"]},
  {"label": "order_items", "children": ["order_id (FK)", "product_id (FK)", "qty, price"]},
  {"label": "products", "children": ["product_id (PK)", "category, price"]}
 ]
}
```

Free options to practise: **SQLite Online** or **DB Fiddle** in the browser, or **PostgreSQL / MySQL** on your computer. Create the tables with CREATE TABLE and INSERT INTO, with 5-10 dummy rows each (the next lesson has an example).

## M – Chunk 3: SELECT, first form
```sql
-- All columns
SELECT * FROM customers;

-- Only the columns you need
SELECT name, city FROM customers;

-- A new name for a column (alias)
SELECT name AS customer_name, city FROM customers;

-- A calculation
SELECT name, price, price * 1.18 AS price_with_gst FROM products;

-- Unique values
SELECT DISTINCT city FROM customers;
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "SELECT: which columns", "kind": "start"},
  {"id": "b", "label": "FROM: which table"},
  {"id": "c", "label": "Result: a table of rows and columns", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "SELECT * only for exploring",
 "body": "SELECT * is slow on big tables and pulls the wrong columns into reports. In working queries, always name the columns you need. Get used to writing SQL keywords in capitals (SELECT, FROM): it's easier to read."
}
```

## H – Hands-on
**Worked example.** Question: "Show every product's name, category and price including GST."
```sql
SELECT name, category, price, ROUND(price * 1.18, 2) AS price_with_gst
FROM products;
```

**Your turn.**
1. Open SQLite Online and create the 4 tables (5-10 dummy rows each).
2. Write a query: every customer's name and city.
3. Write a query: the unique product categories.
4. Write a query: each order's order_id and amount, plus 10% of the amount in a column named "discount".

## J – Summary
- Database → tables → rows and columns; primary and foreign keys link tables.
- Course database: customers, products, orders, order_items.
- SELECT columns FROM table; AS for aliases; DISTINCT for unique values.
- SELECT * only for exploring.
## O – What's next
Next lesson: **WHERE, ORDER BY and LIMIT**: choosing the right rows.
===cheat-hi===
**SQL basics**

- Database → Table → Row / Column
- PK = unique ID · FK = doosri table ki ID
- SELECT col FROM table
- AS = alias · DISTINCT = unique
- SELECT * sirf explore ke liye
===cheat-en===
**SQL basics**

- Database → Table → Row / Column
- PK = unique ID · FK = ID from another table
- SELECT col FROM table
- AS = alias · DISTINCT = unique
- SELECT * only for exploring
===questions===
Q: orders table mein customer_id kya hai? || What is customer_id in the orders table?
- Primary key || Primary key
* Foreign key (customers table se judta hai) || Foreign key (links to the customers table)
- Alias || Alias
> Doosri table ki ID jo do tables ko jodti hai, foreign key hai. || An ID from another table that links two tables is a foreign key.

Q: Products ki unique categories dekhni hain. Sahi query? || You want the unique product categories. The right query?
* SELECT DISTINCT category FROM products; || SELECT DISTINCT category FROM products;
- SELECT category UNIQUE products; || SELECT category UNIQUE products;
- SELECT * FROM category; || SELECT * FROM category;
> DISTINCT duplicate values hata deta hai. || DISTINCT removes duplicate values.

Q: "AS customer_name" kya karta hai? || What does "AS customer_name" do?
- Nayi table banata hai || Creates a new table
* Result mein column ka naam badalta hai (alias) || Renames the column in the result (alias)
- Column delete karta hai || Deletes the column
> Alias sirf output mein naam badalta hai, table mein nahi. || An alias changes the name only in the output, not in the table.

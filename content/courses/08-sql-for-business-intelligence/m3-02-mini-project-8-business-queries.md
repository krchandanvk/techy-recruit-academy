---
title: Mini project: e-commerce database pe 8 business queries
type: task
minutes: 75
free: false
---
===hi===
## S – Project ka goal
Ab tak ki saari cheezein (SELECT, WHERE, JOIN, GROUP BY, HAVING, CASE) ek asli jaise database pe use karo. Aap ek online store ke junior analyst ho; manager ke 8 sawaalon ka jawab SQL se dena hai.

## H – Kya karna hai
1. **Database banao:** SQLite Online, DB Fiddle ya PostgreSQL mein 4 tables: customers (kam se kam 20), products (15), orders (50, 3 mahine ki dates, alag status), order_items (100). Dummy data khud likho ya kisi AI tool se banwao, phir check karo.
2. **8 sawaal:**
   - Pichhle mahine ka total Delivered revenue aur orders ki ginti.
   - City-wise revenue, bade se chhota.
   - Top 5 customers (total spend se), naam ke saath.
   - Category-wise units aur revenue.
   - Woh customers jinhone kabhi order nahi kiya.
   - Status-wise orders aur cancel rate (%).
   - Month-wise revenue aur average order value.
   - Woh products jinka revenue 10,000 se upar hai (HAVING).
3. **Har query ke saath:** sawaal, query, result ka screenshot, aur ek line ka business insight ("Pune sabse badi city hai, 32% revenue").
4. **Check karo:** joins ke baad COUNT(*) dekho, double counting to nahi.

## J – Submit karne se pehle check
- CREATE + INSERT script (file mein) taaki koi bhi database dobara bana sake.
- 8 queries ek .sql file mein, har ek ke upar comment mein sawaal.
- 8 result screenshots aur 8 insights.
- Saari queries bina error chalti hain; aliases aur saaf formatting.
===en===
## S – Project goal
Use everything so far (SELECT, WHERE, JOIN, GROUP BY, HAVING, CASE) on a realistic database. You're a junior analyst at an online store and must answer your manager's 8 questions with SQL.

## H – What to do
1. **Build the database:** in SQLite Online, DB Fiddle or PostgreSQL, 4 tables: customers (at least 20), products (15), orders (50, dates across 3 months, different statuses), order_items (100). Write the dummy data yourself or generate it with an AI tool, then check it.
2. **8 questions:**
   - Last month's total Delivered revenue and number of orders.
   - City-wise revenue, highest first.
   - The top 5 customers (by total spend), with names.
   - Category-wise units and revenue.
   - Customers who never ordered.
   - Orders by status and the cancel rate (%).
   - Month-wise revenue and average order value.
   - Products with revenue above 10,000 (HAVING).
3. **With each query:** the question, the query, a screenshot of the result, and a one-line business insight ("Pune is the biggest city, with 32% of revenue").
4. **Check:** look at COUNT(*) after joins to make sure nothing is double-counted.

## J – Check before you submit
- The CREATE + INSERT script (in a file) so anyone can rebuild the database.
- The 8 queries in one .sql file, each with the question as a comment above it.
- 8 result screenshots and 8 insights.
- Every query runs without errors; aliases and clean formatting.

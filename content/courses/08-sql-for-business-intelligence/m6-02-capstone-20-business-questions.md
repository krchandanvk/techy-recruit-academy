---
title: Capstone: e-commerce database pe 20 business sawaal
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Ek online store ke BI analyst ki tarah 20 business sawaalon ka jawab SQL se do aur ek chhoti insight report banao. Yeh aapka portfolio project hai: GitHub pe rakho aur interview mein dikhao. Sirf dummy data use karo.

## H – Kya karna hai
1. **Database:** mini project wala database bada karo: kam se kam 50 customers, 25 products, 200 orders (6 mahine, alag cities aur status), 400 order_items.
2. **Definitions likho:** revenue, active customer, new customer, repeat customer: ek README mein.
3. **20 sawaal (har ek ki query):**
   - Basics: total revenue, orders, AOV; city-wise revenue; status-wise orders aur cancel rate; top 10 products; categories ka revenue share.
   - Joins: kabhi order na karne wale customers; kabhi na bikne wale products; har order ki items ki ginti.
   - Group / CASE: order value bands; customer spend bands (High / Medium / Low); HAVING se 3+ orders wale customers.
   - CTE / subquery: average se zyada spend wale customers; har customer ka pehla aur aakhri order; har mahine naye customers.
   - Window: har city ke top 3 customers; har category ke top 3 products; month-wise revenue, running total aur MoM growth; har customer ka latest order; repeat rate trend.
4. **Insight report (1-2 page):** top 5 findings aur 3 recommendations ("Pune mein repeat rate kam hai, wahan loyalty offer").
5. **Optional:** results ko Excel / Power BI / Looker Studio mein 3 charts ke saath dikhao.

## J – Submit karne se pehle check
- GitHub repo: schema + data script, 20 queries (.sql), README (definitions + insights).
- Har query ke upar comment mein sawaal; saari queries bina error.
- Sanity checks: joins ke baad double counting nahi, totals aapas mein match.
- Insight report aur (optional) dashboard ka screenshot.
- Koi asli company ya customer ka data nahi.
===en===
## S – Project goal
Answer 20 business questions with SQL, like an online store's BI analyst, and write a short insight report. This is your portfolio project: put it on GitHub and show it in interviews. Use dummy data only.

## H – What to do
1. **Database:** grow the mini-project database: at least 50 customers, 25 products, 200 orders (6 months, different cities and statuses), 400 order_items.
2. **Write definitions:** revenue, active customer, new customer, repeat customer: in a README.
3. **20 questions (a query for each):**
   - Basics: total revenue, orders, AOV; city-wise revenue; orders and cancel rate by status; top 10 products; category revenue share.
   - Joins: customers who never ordered; products that never sold; the item count for each order.
   - Group / CASE: order value bands; customer spend bands (High / Medium / Low); customers with 3+ orders using HAVING.
   - CTE / subquery: customers spending above average; each customer's first and last order; new customers each month.
   - Window: the top 3 customers in each city; the top 3 products in each category; month-wise revenue, running total and MoM growth; each customer's latest order; the repeat rate trend.
4. **Insight report (1-2 pages):** the top 5 findings and 3 recommendations ("Pune's repeat rate is low; run a loyalty offer there").
5. **Optional:** show the results with 3 charts in Excel / Power BI / Looker Studio.

## J – Check before you submit
- A GitHub repo: schema + data script, the 20 queries (.sql), a README (definitions + insights).
- Each query has its question as a comment above it; all queries run without errors.
- Sanity checks: no double counting after joins, totals agree with each other.
- The insight report and (optional) a dashboard screenshot.
- No real company or customer data.

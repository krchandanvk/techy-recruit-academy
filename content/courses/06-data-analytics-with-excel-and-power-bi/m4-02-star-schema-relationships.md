---
title: Data model: star schema aur relationships
type: text
minutes: 14
free: false
---
===hi===
## S – Story: total har jagah same kyun?
Arjun ne Sales aur Products dono tables load ki, aur chart mein "Category" daala. Har category ke saamne **ek hi total** aa raha tha. Problem chart mein nahi thi, model mein thi: dono tables ke beech rishta (relationship) hi nahi tha. Code pe relationship banaya, chart turant sahi.

**Is lesson ke baad aap fact aur dimension tables pehchaan paoge, star schema bana paoge, aur relationships sahi set kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Har category pe same number! Power BI kharab hai kya?"},
  {"character": "guru", "mood": "explaining", "say": "Power BI ko pata hi nahi ki Sales aur Products kaise jude hain. Rishta banao."},
  {"character": "chintu", "mood": "thinking", "say": "Sab ek badi table mein kyun nahi daal dete?"},
  {"character": "guru", "mood": "happy", "say": "Chhoti, saaf tables + rishte = tez aur sahi report. Ise star schema kehte hain."}
 ]
}
```

## A – Analogy: school ka register
School mein ek "attendance register" hota hai (roz ki entries) aur ek "student list" (naam, class, roll number). Attendance mein har baar poora naam-pata nahi likhte, sirf roll number. Roll number se dono jude hain. Yahi fact aur dimension hai.

## M – Chunk 1: Fact vs Dimension
| | Fact table | Dimension table |
|---|---|---|
| Kya hai | Ghatnayein / transactions | Describe karne wali cheezein |
| Example | Sales (har sale ek row) | Products, Customers, Date, Region |
| Size | Lambi (lakhon rows) | Chhoti |
| Columns | Keys + numbers (Qty, Amount) | Key + description (Name, Category) |

## M – Chunk 2: Star schema
```mindmap
{
 "center": "Sales (fact)",
 "branches": [
  {"label": "Products", "children": ["ProductCode", "Name, Category, Price"]},
  {"label": "Customers", "children": ["CustomerID", "City, Segment"]},
  {"label": "Date", "children": ["Date", "Month, Quarter, Year"]},
  {"label": "Region", "children": ["RegionID", "Region, Manager"]}
 ]
}
```

Beech mein fact, chaaron taraf dimensions: ek taare (star) jaisa. Har dimension se fact tak **one-to-many (1:*)** rishta: ek product, kai sales.

## M – Chunk 3: Relationship banana aur check karna
1. **Model view** kholo.
2. Products[Code] ko kheech ke Sales[Code] pe chhodo. Line banegi, ek taraf **1**, doosri taraf **\***.
3. Line pe double-click: Cardinality = Many to one, Cross filter direction = **Single** (dimension se fact ki taraf).

**Check list:**
- Dimension ki key **unique** ho (Products mein ek code ek baar). Duplicate ho toh Power BI many-to-many banayega, jo gadbad karta hai.
- Dono columns ka **data type same** (text-text ya number-number).
- Charts mein category/naam **dimension table se** lo, number **fact se**.

```callout
{
 "kind": "tip",
 "title": "Date table zaroor banao",
 "body": "Ek alag Date table (har din ek row, Month, Year columns) banao aur Sales[Date] se jodo. Month-wise report aur time comparisons isse aasaan aur sahi bante hain. Agle module mein DAX se banayenge."
}
```

## H – Haath se karo
**Worked example.** Sales (Date, Code, CustomerID, Qty, Amount), Products (Code, Name, Category), Customers (CustomerID, City). Model view mein do rishte: Products[Code] 1→* Sales[Code], Customers[CustomerID] 1→* Sales[CustomerID]. Chart: Category (Products se) + Sum of Amount (Sales se) → sahi alag-alag totals.

**Aapki baari.**
1. Apne data ko 3 tables mein todo: Sales (fact), Products, Customers ya Region (dimensions).
2. Model view mein relationships banao, cardinality aur direction check karo.
3. Ek chart banao jismein dimension se category aur fact se amount ho. Totals verify karo.

## J – Summary
- Fact = transactions (lambi), Dimension = description (chhoti).
- Star schema: fact beech mein, dimensions chaaron taraf, 1:* rishte.
- Key unique, data type same, direction Single.
- Category dimension se, numbers fact se.
## O – Aage kya
Agla module: **DAX basics**: measures, CALCULATE aur DIVIDE. Kal revision cards mein is lesson ke sawaal aayenge.
===en===
## S – Story: why is the total the same everywhere?
Arjun loaded both the Sales and Products tables and put "Category" on a chart. Every category showed **the same total**. The problem wasn't the chart, it was the model: there was no relationship between the two tables. He created a relationship on Code and the chart was right immediately.

**After this lesson you'll be able to tell fact and dimension tables apart, build a star schema, and set relationships correctly.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "The same number for every category! Is Power BI broken?"},
  {"character": "guru", "mood": "explaining", "say": "Power BI doesn't know how Sales and Products connect. Create the relationship."},
  {"character": "chintu", "mood": "thinking", "say": "Why not put everything in one big table?"},
  {"character": "guru", "mood": "happy", "say": "Small, clean tables + relationships = fast, correct reports. It's called a star schema."}
 ]
}
```

## A – Analogy: the school register
A school has an "attendance register" (daily entries) and a "student list" (name, class, roll number). The attendance register doesn't repeat the full name and address each time, just the roll number. The roll number connects the two. That's fact and dimension.

## M – Chunk 1: Fact vs Dimension
| | Fact table | Dimension table |
|---|---|---|
| What it is | Events / transactions | Things that describe them |
| Example | Sales (one row per sale) | Products, Customers, Date, Region |
| Size | Long (lakhs of rows) | Short |
| Columns | Keys + numbers (Qty, Amount) | Key + descriptions (Name, Category) |

## M – Chunk 2: The star schema
```mindmap
{
 "center": "Sales (fact)",
 "branches": [
  {"label": "Products", "children": ["ProductCode", "Name, Category, Price"]},
  {"label": "Customers", "children": ["CustomerID", "City, Segment"]},
  {"label": "Date", "children": ["Date", "Month, Quarter, Year"]},
  {"label": "Region", "children": ["RegionID", "Region, Manager"]}
 ]
}
```

The fact in the middle, dimensions all around: like a star. Each dimension has a **one-to-many (1:*)** relationship to the fact: one product, many sales.

## M – Chunk 3: Creating and checking relationships
1. Open **Model view**.
2. Drag Products[Code] onto Sales[Code]. A line appears, **1** on one side and **\*** on the other.
3. Double-click the line: Cardinality = Many to one, Cross filter direction = **Single** (from dimension to fact).

**Checklist:**
- The dimension key is **unique** (each code once in Products). If duplicated, Power BI creates many-to-many, which causes trouble.
- Both columns have the **same data type** (text-text or number-number).
- In charts, take categories/names **from the dimension table** and numbers **from the fact**.

```callout
{
 "kind": "tip",
 "title": "Always build a Date table",
 "body": "Make a separate Date table (one row per day, with Month and Year columns) and connect it to Sales[Date]. Month-wise reports and time comparisons become easier and correct. We'll build it with DAX in the next module."
}
```

## H – Hands-on
**Worked example.** Sales (Date, Code, CustomerID, Qty, Amount), Products (Code, Name, Category), Customers (CustomerID, City). Two relationships in Model view: Products[Code] 1→* Sales[Code], Customers[CustomerID] 1→* Sales[CustomerID]. Chart: Category (from Products) + Sum of Amount (from Sales) → correct separate totals.

**Your turn.**
1. Split your data into 3 tables: Sales (fact), Products, and Customers or Region (dimensions).
2. Create relationships in Model view and check cardinality and direction.
3. Build a chart with a category from a dimension and amount from the fact. Verify the totals.

## J – Summary
- Fact = transactions (long), Dimension = descriptions (short).
- Star schema: fact in the middle, dimensions around it, 1:* relationships.
- Unique key, same data type, Single direction.
- Categories from dimensions, numbers from the fact.
## O – What's next
Next module: **DAX basics**: measures, CALCULATE and DIVIDE. Tomorrow this lesson's questions come back in your revision cards.
===cheat-hi===
**Star schema**

- Fact = transactions (Sales) · Dimension = description (Products, Customers, Date)
- Rishta: dimension 1 → * fact, direction Single
- Dimension key unique, dono taraf same data type
- Category dimension se, number fact se
- Alag Date table banao
===cheat-en===
**Star schema**

- Fact = transactions (Sales) · Dimension = descriptions (Products, Customers, Date)
- Relationship: dimension 1 → * fact, Single direction
- Unique dimension key, same data type on both sides
- Categories from dimensions, numbers from the fact
- Build a separate Date table
===questions===
Q: Chart mein har category pe same total aa raha hai. Sabse sambhavit wajah? || Every category shows the same total on a chart. Most likely cause?
- Chart ka color galat || Wrong chart colour
* Sales aur Products ke beech relationship nahi hai || No relationship between Sales and Products
- Data bahut zyada hai || Too much data
> Rishta na ho toh dimension ka filter fact tak nahi pahunchta. || Without a relationship, the dimension's filter doesn't reach the fact.

Q: Inme se fact table kaunsi hai? || Which of these is a fact table?
* Sales: har sale ki ek row || Sales: one row per sale
- Products: har product ki ek row || Products: one row per product
- Region list || Region list
> Fact mein transactions hote hain; dimensions unhe describe karti hain. || Facts hold transactions; dimensions describe them.

Q: Products table mein ek code do baar hai. Kya problem hogi? || A code appears twice in the Products table. What problem follows?
- Koi problem nahi || No problem
* 1:* rishta nahi banega (many-to-many), totals gadbad || A 1:* relationship can't form (many-to-many), totals go wrong
- Report tez ho jayegi || The report gets faster
> Dimension ki key unique honi chahiye. || A dimension's key must be unique.

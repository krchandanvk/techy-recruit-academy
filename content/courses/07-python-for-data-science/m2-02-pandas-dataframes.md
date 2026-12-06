---
title: Pandas: DataFrame ke saath kaam
type: text
minutes: 16
free: false
---
===hi===
## S – Story: monthly report, 4 ghante se 4 minute
Har mahine Arif 3 Excel files (orders, customers, products) jod ke VLOOKUP aur pivot se report banata tha: 4 ghante. Pandas mein usne ek notebook likhi: files load, merge, groupby, aur report Excel mein export. Agle mahine sirf naya data daala aur "Run all": 4 minute.

**Is lesson ke baad aap Pandas se data load karna, dekhna (head, info, describe), columns aur rows chunna, filter, naye columns, sort, groupby, merge aur export karna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Pandas = Excel in Python?"},
  {"character": "guru", "mood": "explaining", "say": "Haan, par lakhon rows, repeat hone wale steps aur koi copy-paste galti nahi."},
  {"character": "chintu", "mood": "surprised", "say": "VLOOKUP aur pivot bhi?"},
  {"character": "guru", "mood": "happy", "say": "VLOOKUP = merge, pivot = groupby / pivot_table."}
 ]
}
```

## A – Analogy: Excel sheet with superpowers
DataFrame ek Excel sheet hai: rows, columns, aur har column ka naam. Series ek akela column hai. Fark yeh ki har step code mein likha hai, to agle mahine same steps ek click mein.

## M – Chunk 1: Load aur pehli nazar
```python
import pandas as pd

df = pd.read_csv("orders.csv")           # read_excel("file.xlsx") bhi
df.head()            # pehli 5 rows
df.shape             # (rows, columns)
df.info()            # columns, types, missing values
df.describe()        # numbers ka summary
df["city"].value_counts()   # har city kitni baar
```

## M – Chunk 2: Select aur filter
| Kaam | Code |
|---|---|
| Ek column | df["amount"] |
| Kai columns | df[["order_id", "city", "amount"]] |
| Label se rows / columns | df.loc[0:4, ["city", "amount"]] |
| Position se | df.iloc[0:5, 0:3] |
| Filter | df[df["amount"] > 2000] |
| Do condition | df[(df["city"] == "Pune") & (df["status"] == "Delivered")] |
| List mein se | df[df["city"].isin(["Pune", "Delhi"])] |

## M – Chunk 3: Naye columns, sort, groupby
```python
df["amount_gst"] = df["amount"] * 1.18
df["order_date"] = pd.to_datetime(df["order_date"])
df["month"] = df["order_date"].dt.to_period("M")
df["band"] = pd.cut(df["amount"], bins=[0, 1000, 5000, 1e9], labels=["Low", "Mid", "High"])

df.sort_values("amount", ascending=False).head(10)

# City-wise revenue (pivot jaisa)
city = (df[df["status"] == "Delivered"]
        .groupby("city")
        .agg(orders=("order_id", "count"), revenue=("amount", "sum"), aov=("amount", "mean"))
        .sort_values("revenue", ascending=False))

pd.pivot_table(df, index="city", columns="month", values="amount", aggfunc="sum")
```

## M – Chunk 4: Merge aur export
```python
orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")

full = orders.merge(customers, on="customer_id", how="left")   # VLOOKUP / SQL join
full.to_excel("monthly_report.xlsx", index=False)
full.to_csv("full.csv", index=False)
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "read_csv / read_excel", "kind": "start"},
  {"id": "b", "label": "head, info, describe: samjho"},
  {"id": "c", "label": "Filter, naye columns, dates"},
  {"id": "d", "label": "merge (doosri table)"},
  {"id": "e", "label": "groupby / pivot_table"},
  {"id": "f", "label": "to_excel / chart", "kind": "end"}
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

```mindmap
{
 "center": "Excel → Pandas",
 "branches": [
  {"label": "Filter", "children": ["df[df.col > x]"]},
  {"label": "VLOOKUP", "children": ["merge(on=…, how='left')"]},
  {"label": "Pivot", "children": ["groupby().agg()", "pivot_table"]},
  {"label": "Formula column", "children": ["df['new'] = …"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "SettingWithCopyWarning se bacho",
 "body": "Filter karke bani table mein badlav karna ho to pehle .copy() lagao: pune = df[df['city'] == 'Pune'].copy(). Merge ke baad rows ginti check karo (len(df)): duplicate keys se rows badh jaati hain, bilkul SQL join ki tarah."
}
```

## H – Hands-on
**Worked example (tips dataset).**
```python
import seaborn as sns
tips = sns.load_dataset("tips")
tips["tip_pct"] = tips["tip"] / tips["total_bill"] * 100
print(tips.groupby("day")["tip_pct"].mean().round(1))
print(tips[(tips["size"] >= 4) & (tips["time"] == "Dinner")].shape)
```

**Aapki baari.**
1. Ek Kaggle sales dataset load karo; shape, info aur missing values dekho.
2. Ek nayi column banao (jaise profit ya amount with GST).
3. Category / city-wise total aur average, bade se chhota.
4. Do tables merge karo aur result Excel mein export karo.

## J – Summary
- read_csv / read_excel; head, info, describe, value_counts.
- Select: df["col"], loc, iloc; filter with & | aur isin.
- Naye columns, to_datetime, pd.cut, sort_values.
- groupby().agg(), pivot_table, merge (VLOOKUP), to_excel; .copy() aur row count check.
## O – Aage kya
Agla module: **EDA aur data cleaning**.
===en===
## S – Story: the monthly report, from 4 hours to 4 minutes
Every month Arif combined 3 Excel files (orders, customers, products) with VLOOKUPs and pivots to make a report: 4 hours. In Pandas he wrote one notebook: load the files, merge, groupby, and export the report to Excel. The next month he just dropped in new data and clicked "Run all": 4 minutes.

**After this lesson you'll be able to load data with Pandas, inspect it (head, info, describe), select columns and rows, filter, add new columns, sort, groupby, merge and export.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Pandas = Excel in Python?"},
  {"character": "guru", "mood": "explaining", "say": "Yes, but with lakhs of rows, repeatable steps and no copy-paste mistakes."},
  {"character": "chintu", "mood": "surprised", "say": "VLOOKUPs and pivots too?"},
  {"character": "guru", "mood": "happy", "say": "VLOOKUP = merge, pivot = groupby / pivot_table."}
 ]
}
```

## A – Analogy: an Excel sheet with superpowers
A DataFrame is an Excel sheet: rows, columns, and a name for each column. A Series is a single column. The difference is that every step is written in code, so next month the same steps take one click.

## M – Chunk 1: Load and first look
```python
import pandas as pd

df = pd.read_csv("orders.csv")           # read_excel("file.xlsx") works too
df.head()            # the first 5 rows
df.shape             # (rows, columns)
df.info()            # columns, types, missing values
df.describe()        # summary of the numbers
df["city"].value_counts()   # how often each city appears
```

## M – Chunk 2: Select and filter
| Task | Code |
|---|---|
| One column | df["amount"] |
| Several columns | df[["order_id", "city", "amount"]] |
| Rows / columns by label | df.loc[0:4, ["city", "amount"]] |
| By position | df.iloc[0:5, 0:3] |
| Filter | df[df["amount"] > 2000] |
| Two conditions | df[(df["city"] == "Pune") & (df["status"] == "Delivered")] |
| From a list | df[df["city"].isin(["Pune", "Delhi"])] |

## M – Chunk 3: New columns, sort, groupby
```python
df["amount_gst"] = df["amount"] * 1.18
df["order_date"] = pd.to_datetime(df["order_date"])
df["month"] = df["order_date"].dt.to_period("M")
df["band"] = pd.cut(df["amount"], bins=[0, 1000, 5000, 1e9], labels=["Low", "Mid", "High"])

df.sort_values("amount", ascending=False).head(10)

# City-wise revenue (like a pivot)
city = (df[df["status"] == "Delivered"]
        .groupby("city")
        .agg(orders=("order_id", "count"), revenue=("amount", "sum"), aov=("amount", "mean"))
        .sort_values("revenue", ascending=False))

pd.pivot_table(df, index="city", columns="month", values="amount", aggfunc="sum")
```

## M – Chunk 4: Merge and export
```python
orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")

full = orders.merge(customers, on="customer_id", how="left")   # VLOOKUP / SQL join
full.to_excel("monthly_report.xlsx", index=False)
full.to_csv("full.csv", index=False)
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "read_csv / read_excel", "kind": "start"},
  {"id": "b", "label": "head, info, describe: understand it"},
  {"id": "c", "label": "Filter, new columns, dates"},
  {"id": "d", "label": "merge (another table)"},
  {"id": "e", "label": "groupby / pivot_table"},
  {"id": "f", "label": "to_excel / chart", "kind": "end"}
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

```mindmap
{
 "center": "Excel → Pandas",
 "branches": [
  {"label": "Filter", "children": ["df[df.col > x]"]},
  {"label": "VLOOKUP", "children": ["merge(on=…, how='left')"]},
  {"label": "Pivot", "children": ["groupby().agg()", "pivot_table"]},
  {"label": "Formula column", "children": ["df['new'] = …"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Avoid SettingWithCopyWarning",
 "body": "If you'll change a filtered table, add .copy() first: pune = df[df['city'] == 'Pune'].copy(). Check the row count after a merge (len(df)): duplicate keys multiply rows, just like a SQL join."
}
```

## H – Hands-on
**Worked example (the tips dataset).**
```python
import seaborn as sns
tips = sns.load_dataset("tips")
tips["tip_pct"] = tips["tip"] / tips["total_bill"] * 100
print(tips.groupby("day")["tip_pct"].mean().round(1))
print(tips[(tips["size"] >= 4) & (tips["time"] == "Dinner")].shape)
```

**Your turn.**
1. Load a Kaggle sales dataset; check its shape, info and missing values.
2. Create a new column (such as profit or amount with GST).
3. Category / city-wise totals and averages, largest first.
4. Merge two tables and export the result to Excel.

## J – Summary
- read_csv / read_excel; head, info, describe, value_counts.
- Select: df["col"], loc, iloc; filter with & | and isin.
- New columns, to_datetime, pd.cut, sort_values.
- groupby().agg(), pivot_table, merge (VLOOKUP), to_excel; .copy() and row-count checks.
## O – What's next
Next module: **EDA and data cleaning**.
===cheat-hi===
**Pandas**

- read_csv · head · info · describe · value_counts
- df["c"] · df[["a","b"]] · loc · iloc
- df[(df.a > 1) & (df.b == "x")] · isin
- groupby("c").agg(name=("col","sum"))
- merge(on=, how="left") · to_excel(index=False)
===cheat-en===
**Pandas**

- read_csv · head · info · describe · value_counts
- df["c"] · df[["a","b"]] · loc · iloc
- df[(df.a > 1) & (df.b == "x")] · isin
- groupby("c").agg(name=("col","sum"))
- merge(on=, how="left") · to_excel(index=False)
===questions===
Q: Pandas mein Excel ke VLOOKUP jaisa kaam? || What's the Pandas equivalent of Excel's VLOOKUP?
* merge || merge
- groupby || groupby
- describe || describe
> merge do tables ko common column se jodta hai, SQL join ki tarah. || merge joins two tables on a common column, like a SQL join.

Q: Missing values aur column types ek nazar mein dekhne ke liye? || To see missing values and column types at a glance?
- df.head() || df.head()
* df.info() || df.info()
- df.shape || df.shape
> info() har column ka type aur non-null count dikhata hai. || info() shows each column's type and non-null count.

Q: City-wise total revenue kaise nikalenge? || How do you get total revenue by city?
- df.sort_values("city") || df.sort_values("city")
* df.groupby("city")["amount"].sum() || df.groupby("city")["amount"].sum()
- df["city"].sum() || df["city"].sum()
> groupby se city ke groups, phir har group ka sum. || groupby makes city groups, then sums each group.

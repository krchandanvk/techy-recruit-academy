---
title: EDA aur data cleaning
type: text
minutes: 15
free: false
---
===hi===
## S – Story: average salary ₹2 crore?
Ek HR dataset mein average salary ₹2 crore aa rahi thi. Analyst ne data dekha: ek row mein kisi ne salary paise mein daal di thi (₹45,00,000 ki jagah 4,50,00,000). Ek outlier ne poori report bigaad di. EDA (Exploratory Data Analysis) ka matlab hai: model ya report se pehle data ko achhe se jaanchna.

**Is lesson ke baad aap missing values, duplicates, galat data types, inconsistent text, aur outliers pakadna aur theek karna, aur EDA ka step-by-step checklist seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Average salary 2 crore! Kya company hai!"},
  {"character": "guru", "mood": "explaining", "say": "Pehle data check karo. Ek galat entry poora average bigaad deti hai."},
  {"character": "chintu", "mood": "thinking", "say": "To use delete kar dun?"},
  {"character": "guru", "mood": "happy", "say": "Pehle samjho kyun galat hai. Theek ho sake to theek karo, aur likh ke rakho kya kiya."}
 ]
}
```

## A – Analogy: sabzi saaf karna
Bazaar se aayi sabzi mein mitti, sade patte aur kabhi kankad hote hain. Seedha pakaoge to khana kharab. Pehle chhaanto, dho, kaato. Data cleaning yahi hai.

## M – Chunk 1: EDA checklist
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Shape, columns, types (info)", "kind": "start"},
  {"id": "b", "label": "Missing values (isna().sum())"},
  {"id": "c", "label": "Duplicates (duplicated())"},
  {"id": "d", "label": "Numbers: describe, outliers"},
  {"id": "e", "label": "Categories: value_counts, spelling"},
  {"id": "f", "label": "Relationships: groupby, charts, corr", "kind": "end"}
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

## M – Chunk 2: Missing aur duplicates
```python
df.isna().sum()                       # har column mein kitne missing
df.isna().mean().round(3) * 100       # % missing

df["city"] = df["city"].fillna("Unknown")
df["age"] = df["age"].fillna(df["age"].median())   # median outliers se kam prabhavit
df = df.dropna(subset=["order_id"])   # zaroori column khaali → row hatao

df.duplicated().sum()
df = df.drop_duplicates(subset=["order_id"])
```

| Situation | Kya karein |
|---|---|
| Thode missing, numeric | Median se bharo |
| Category missing | "Unknown" category |
| Zyada (40%+) missing column | Column hatane ka socho |
| ID / target missing | Row hatao |

## M – Chunk 3: Types aur text saaf karna
```python
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
df["amount"] = pd.to_numeric(df["amount"].astype(str).str.replace(",", ""), errors="coerce")
df["city"] = df["city"].str.strip().str.title()      # " pune " → "Pune"
df["city"] = df["city"].replace({"Bangalore": "Bengaluru", "Bombay": "Mumbai"})
```

## M – Chunk 4: Outliers
```python
q1, q3 = df["salary"].quantile([0.25, 0.75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
outliers = df[(df["salary"] < low) | (df["salary"] > high)]
print(len(outliers))
```

```mindmap
{
 "center": "Outlier mila to",
 "branches": [
  {"label": "Galti hai?", "children": ["Typo / unit galat", "Theek karo ya hatao"]},
  {"label": "Asli hai?", "children": ["CEO ki salary", "Rakho, median use karo"]},
  {"label": "Analysis", "children": ["Alag se dekho", "Cap / log transform"]},
  {"label": "Record", "children": ["Har decision likho"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Cleaning log rakho",
 "body": "Notebook mein ek markdown cell mein likho: kitni rows thi, kya hataya, kya bhara, kyun. Original data ki file kabhi overwrite mat karo; saaf data nayi file mein save karo (clean.csv). Isse aapka kaam doosra bhi verify kar sakta hai."
}
```

## H – Hands-on
**Worked example.**
```python
before = len(df)
df = df.drop_duplicates(subset=["order_id"])
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
df = df.dropna(subset=["amount"])
print(f"Rows: {before} → {len(df)}")
print(df["amount"].describe())
```

**Aapki baari.**
1. Kaggle ka koi "messy" dataset lo (jaise "dirty cafe sales" ya kisi survey ka data).
2. EDA checklist ke 6 step chalao aur har step ka result likho.
3. Missing, duplicates, types aur text theek karo; cleaning log likho.
4. IQR se outliers nikaalo aur decide karo: galti ya asli.

## J – Summary
- EDA: info → missing → duplicates → describe / outliers → categories → relationships.
- fillna (median / "Unknown"), dropna, drop_duplicates.
- to_datetime, to_numeric(errors="coerce"), str.strip / title / replace.
- IQR se outliers; galti theek karo, asli ko samjho; cleaning log rakho.
## O – Aage kya
Agla lesson: **Mini project**: ek dataset ka poora EDA.
===en===
## S – Story: an average salary of ₹2 crore?
In an HR dataset the average salary was coming out at ₹2 crore. The analyst looked at the data: in one row someone had entered the salary in paise (4,50,00,000 instead of ₹45,00,000). One outlier ruined the whole report. EDA (Exploratory Data Analysis) means examining the data carefully before any model or report.

**After this lesson you'll be able to find and fix missing values, duplicates, wrong data types, inconsistent text and outliers, and you'll have a step-by-step EDA checklist.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "An average salary of 2 crore! What a company!"},
  {"character": "guru", "mood": "explaining", "say": "Check the data first. One wrong entry ruins the whole average."},
  {"character": "chintu", "mood": "thinking", "say": "So should I delete it?"},
  {"character": "guru", "mood": "happy", "say": "First understand why it's wrong. Fix it if you can, and write down what you did."}
 ]
}
```

## A – Analogy: cleaning vegetables
Vegetables from the market come with mud, rotten leaves and sometimes pebbles. Cook them straight away and the food is spoiled. Sort, wash and chop first. That's data cleaning.

## M – Chunk 1: The EDA checklist
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Shape, columns, types (info)", "kind": "start"},
  {"id": "b", "label": "Missing values (isna().sum())"},
  {"id": "c", "label": "Duplicates (duplicated())"},
  {"id": "d", "label": "Numbers: describe, outliers"},
  {"id": "e", "label": "Categories: value_counts, spelling"},
  {"id": "f", "label": "Relationships: groupby, charts, corr", "kind": "end"}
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

## M – Chunk 2: Missing values and duplicates
```python
df.isna().sum()                       # missing count per column
df.isna().mean().round(3) * 100       # % missing

df["city"] = df["city"].fillna("Unknown")
df["age"] = df["age"].fillna(df["age"].median())   # the median is less affected by outliers
df = df.dropna(subset=["order_id"])   # a key column empty → drop the row

df.duplicated().sum()
df = df.drop_duplicates(subset=["order_id"])
```

| Situation | What to do |
|---|---|
| A few missing, numeric | Fill with the median |
| Category missing | An "Unknown" category |
| A column with lots (40%+) missing | Consider dropping the column |
| ID / target missing | Drop the row |

## M – Chunk 3: Cleaning types and text
```python
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
df["amount"] = pd.to_numeric(df["amount"].astype(str).str.replace(",", ""), errors="coerce")
df["city"] = df["city"].str.strip().str.title()      # " pune " → "Pune"
df["city"] = df["city"].replace({"Bangalore": "Bengaluru", "Bombay": "Mumbai"})
```

## M – Chunk 4: Outliers
```python
q1, q3 = df["salary"].quantile([0.25, 0.75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
outliers = df[(df["salary"] < low) | (df["salary"] > high)]
print(len(outliers))
```

```mindmap
{
 "center": "If you find an outlier",
 "branches": [
  {"label": "Is it an error?", "children": ["Typo / wrong unit", "Fix or drop it"]},
  {"label": "Is it real?", "children": ["A CEO's salary", "Keep it, use the median"]},
  {"label": "Analysis", "children": ["Look at it separately", "Cap / log transform"]},
  {"label": "Record", "children": ["Write down every decision"]}
 ]
}
```

```callout
{
 "kind": "remember",
 "title": "Keep a cleaning log",
 "body": "In a markdown cell, write how many rows there were, what you removed, what you filled and why. Never overwrite the original data file; save the clean data to a new file (clean.csv). Then someone else can verify your work."
}
```

## H – Hands-on
**Worked example.**
```python
before = len(df)
df = df.drop_duplicates(subset=["order_id"])
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
df = df.dropna(subset=["amount"])
print(f"Rows: {before} → {len(df)}")
print(df["amount"].describe())
```

**Your turn.**
1. Take a "messy" Kaggle dataset (such as "dirty cafe sales" or some survey data).
2. Run the 6 steps of the EDA checklist and write down each result.
3. Fix missing values, duplicates, types and text; write a cleaning log.
4. Find outliers with IQR and decide: error or real.

## J – Summary
- EDA: info → missing → duplicates → describe / outliers → categories → relationships.
- fillna (median / "Unknown"), dropna, drop_duplicates.
- to_datetime, to_numeric(errors="coerce"), str.strip / title / replace.
- IQR for outliers; fix errors, understand real ones; keep a cleaning log.
## O – What's next
Next lesson: **Mini project**: a full EDA of one dataset.
===cheat-hi===
**EDA + cleaning**

- info → isna().sum() → duplicated() → describe → value_counts
- fillna(median) · dropna(subset=) · drop_duplicates
- to_datetime / to_numeric(errors="coerce")
- str.strip().str.title()
- IQR: q1 - 1.5·iqr, q3 + 1.5·iqr · cleaning log
===cheat-en===
**EDA + cleaning**

- info → isna().sum() → duplicated() → describe → value_counts
- fillna(median) · dropna(subset=) · drop_duplicates
- to_datetime / to_numeric(errors="coerce")
- str.strip().str.title()
- IQR: q1 - 1.5·iqr, q3 + 1.5·iqr · cleaning log
===questions===
Q: Outliers wale numeric column ke missing values bharne ke liye behtar? || Better for filling missing values in a numeric column with outliers?
- Mean || Mean
* Median || Median
- 0 || 0
> Median pe outliers ka asar kam hota hai. || Outliers affect the median less.

Q: " pune ", "PUNE", "Pune" ko ek jaisa banane ke liye? || To make " pune ", "PUNE" and "Pune" the same?
* df["city"].str.strip().str.title() || df["city"].str.strip().str.title()
- df["city"].dropna() || df["city"].dropna()
- df["city"].sum() || df["city"].sum()
> strip spaces hatata hai, title pehla akshar capital karta hai. || strip removes spaces, title capitalises the first letter.

Q: Outlier mila. Pehla kadam? || You found an outlier. The first step?
- Turant delete || Delete it at once
* Samjho: galti hai ya asli value || Understand it: an error or a real value
- Average mein jod do || Add it to the average
> Galti ho to theek karo; asli ho to rakho aur samjhao. || Fix it if it's an error; keep and explain it if it's real.

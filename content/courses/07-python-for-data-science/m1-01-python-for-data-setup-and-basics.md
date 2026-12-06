---
title: Data ke liye Python: setup aur basics
type: text
minutes: 13
free: true
---
===hi===
## S – Story: Excel hang, Python 10 second
Ritika ek retail company mein analyst hai. 8 lakh rows ki sales file Excel mein kholte hi hang. Usne Google Colab mein Pandas se file kholi, 3 line mein city-wise sales nikaali, aur ek chart bana diya. Python data science ki sabse common language hai: data saaf karna, analysis, charts aur machine learning, sab ek jagah.

**Is lesson ke baad aap data science ka workflow, Jupyter / Colab chalana, data ke liye zaroori Python (list, dict, loops, functions, comprehension) aur libraries import karna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Data science matlab seedha machine learning?"},
  {"character": "guru", "mood": "explaining", "say": "80% kaam data saaf karna aur samajhna hai. ML aakhri step hai."},
  {"character": "chintu", "mood": "surprised", "say": "Python kahan chalaun? Laptop slow hai."},
  {"character": "guru", "mood": "happy", "say": "Google Colab: browser mein, free, sab libraries pehle se."}
 ]
}
```

## A – Analogy: rasoi
Data science khana banane jaisa hai: sabzi laana (data collect), dhona-kaatna (cleaning), chakhna (EDA), pakana (model), aur sajaake parosna (charts aur report). Python aapka poora kitchen hai, Pandas aapka chaku.

## M – Chunk 1: Data science workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Sawaal: business kya jaanna chahta hai?", "kind": "start"},
  {"id": "b", "label": "Data lao: CSV, Excel, SQL, API"},
  {"id": "c", "label": "Cleaning: missing, duplicates, galat types"},
  {"id": "d", "label": "EDA: patterns, charts, statistics"},
  {"id": "e", "label": "Model (zarurat ho to): scikit-learn"},
  {"id": "f", "label": "Insight aur recommendation", "kind": "end"}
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

## M – Chunk 2: Jupyter / Colab
| Tool | Kya hai | Kab |
|---|---|---|
| Google Colab | Browser mein notebook, free | Shuruaat, kamzor laptop |
| Jupyter Notebook / Lab | Computer pe notebook (Anaconda ke saath) | Offline kaam |
| VS Code + Jupyter extension | Editor mein notebook | Projects aur scripts |

Notebook mein **cells** hote hain: code cell (Shift + Enter se chalao) aur text (markdown) cell. Analysis ke saath notes likho; yahi aapki report ban jaati hai.

## M – Chunk 3: Data ke liye zaroori Python
```python
sales = [1200, 950, 3100, 780]
cities = {"Pune": 1200, "Delhi": 950}

total = sum(sales)
avg = total / len(sales)
big = [s for s in sales if s > 1000]          # list comprehension
with_gst = [round(s * 1.18) for s in sales]

def growth(old, new):
    return round((new - old) / old * 100, 1)

for city, amt in cities.items():
    print(city, amt)

print(f"Average: {avg:.0f}, growth: {growth(950, 1200)}%")
```

## M – Chunk 4: Libraries ka parivaar
```mindmap
{
 "center": "Python data stack",
 "branches": [
  {"label": "NumPy", "children": ["Fast arrays", "Maths, statistics"]},
  {"label": "Pandas", "children": ["Tables (DataFrame)", "Clean, filter, group"]},
  {"label": "Matplotlib / Seaborn", "children": ["Charts", "EDA visuals"]},
  {"label": "scikit-learn", "children": ["ML models", "Train, test, metrics"]}
 ]
}
```

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("sales.csv")   # Colab mein file upload ya Google Drive se
print(df.head())
```

```callout
{
 "kind": "tip",
 "title": "Practice data kahan se?",
 "body": "Kaggle (free account) aur data.gov.in pe hazaron free datasets hain. Seaborn mein built-in datasets bhi hain: sns.load_dataset('tips'). Kisi company ka private ya customers ka personal data practice mein use mat karo."
}
```

## H – Haath se karo
**Worked example.** Colab kholo → New notebook → yeh chalao:
```python
import seaborn as sns
tips = sns.load_dataset("tips")
print(tips.shape)        # (244, 7): rows, columns
print(tips.head())
print(tips["total_bill"].mean())
```

**Aapki baari.**
1. Colab mein notebook banao: naam "01-basics".
2. 7 din ki sales ki list banao aur total, average, sabse zyada din nikaalo.
3. Ek function `percent_change(old, new)` likho.
4. Kaggle pe account banao aur ek chhota CSV dataset download karke Colab mein `pd.read_csv` se kholo.

## J – Summary
- Workflow: sawaal → data → cleaning → EDA → model → insight.
- Colab / Jupyter notebooks: code + notes ek jagah.
- Zaroori Python: list, dict, loops, functions, comprehension, f-strings.
- Stack: NumPy, Pandas, Matplotlib / Seaborn, scikit-learn.
## O – Aage kya
Agla module: **NumPy aur Pandas**.
===en===
## S – Story: Excel hangs, Python takes 10 seconds
Ritika is an analyst at a retail company. An 8-lakh-row sales file hung Excel the moment she opened it. She opened it in Google Colab with Pandas, got city-wise sales in 3 lines, and made a chart. Python is the most common language in data science: cleaning data, analysis, charts and machine learning, all in one place.

**After this lesson you'll know the data science workflow, how to use Jupyter / Colab, the Python you need for data (lists, dicts, loops, functions, comprehensions) and how to import libraries.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Data science means jumping straight into machine learning?"},
  {"character": "guru", "mood": "explaining", "say": "80% of the work is cleaning and understanding data. ML is the last step."},
  {"character": "chintu", "mood": "surprised", "say": "Where do I run Python? My laptop is slow."},
  {"character": "guru", "mood": "happy", "say": "Google Colab: in the browser, free, all libraries preinstalled."}
 ]
}
```

## A – Analogy: a kitchen
Data science is like cooking: buying vegetables (collecting data), washing and chopping (cleaning), tasting (EDA), cooking (the model), and plating it nicely (charts and a report). Python is your whole kitchen; Pandas is your knife.

## M – Chunk 1: The data science workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Question: what does the business want to know?", "kind": "start"},
  {"id": "b", "label": "Get data: CSV, Excel, SQL, API"},
  {"id": "c", "label": "Cleaning: missing values, duplicates, wrong types"},
  {"id": "d", "label": "EDA: patterns, charts, statistics"},
  {"id": "e", "label": "Model (if needed): scikit-learn"},
  {"id": "f", "label": "Insight and recommendation", "kind": "end"}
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

## M – Chunk 2: Jupyter / Colab
| Tool | What it is | When |
|---|---|---|
| Google Colab | A notebook in the browser, free | Starting out, weak laptop |
| Jupyter Notebook / Lab | A notebook on your computer (with Anaconda) | Offline work |
| VS Code + Jupyter extension | Notebooks in the editor | Projects and scripts |

A notebook has **cells**: code cells (run with Shift + Enter) and text (markdown) cells. Write notes alongside your analysis; that becomes your report.

## M – Chunk 3: The Python you need for data
```python
sales = [1200, 950, 3100, 780]
cities = {"Pune": 1200, "Delhi": 950}

total = sum(sales)
avg = total / len(sales)
big = [s for s in sales if s > 1000]          # list comprehension
with_gst = [round(s * 1.18) for s in sales]

def growth(old, new):
    return round((new - old) / old * 100, 1)

for city, amt in cities.items():
    print(city, amt)

print(f"Average: {avg:.0f}, growth: {growth(950, 1200)}%")
```

## M – Chunk 4: The library family
```mindmap
{
 "center": "Python data stack",
 "branches": [
  {"label": "NumPy", "children": ["Fast arrays", "Maths, statistics"]},
  {"label": "Pandas", "children": ["Tables (DataFrame)", "Clean, filter, group"]},
  {"label": "Matplotlib / Seaborn", "children": ["Charts", "EDA visuals"]},
  {"label": "scikit-learn", "children": ["ML models", "Train, test, metrics"]}
 ]
}
```

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("sales.csv")   # upload the file in Colab or load from Google Drive
print(df.head())
```

```callout
{
 "kind": "tip",
 "title": "Where to get practice data",
 "body": "Kaggle (free account) and data.gov.in have thousands of free datasets. Seaborn has built-in datasets too: sns.load_dataset('tips'). Don't practise on a company's private data or customers' personal data."
}
```

## H – Hands-on
**Worked example.** Open Colab → New notebook → run this:
```python
import seaborn as sns
tips = sns.load_dataset("tips")
print(tips.shape)        # (244, 7): rows, columns
print(tips.head())
print(tips["total_bill"].mean())
```

**Your turn.**
1. Create a notebook in Colab named "01-basics".
2. Make a list of 7 days' sales and find the total, average and best day.
3. Write a function `percent_change(old, new)`.
4. Create a Kaggle account, download a small CSV dataset and open it in Colab with `pd.read_csv`.

## J – Summary
- Workflow: question → data → cleaning → EDA → model → insight.
- Colab / Jupyter notebooks: code + notes in one place.
- The Python you need: lists, dicts, loops, functions, comprehensions, f-strings.
- The stack: NumPy, Pandas, Matplotlib / Seaborn, scikit-learn.
## O – What's next
Next module: **NumPy and Pandas**.
===cheat-hi===
**Data ke liye Python**

- Sawaal → Data → Clean → EDA → Model → Insight
- Colab: Shift + Enter
- [x for x in a if …] comprehension
- import numpy as np · pandas as pd · matplotlib.pyplot as plt
- Free data: Kaggle, data.gov.in
===cheat-en===
**Python for data**

- Question → Data → Clean → EDA → Model → Insight
- Colab: Shift + Enter
- [x for x in a if …] comprehension
- import numpy as np · pandas as pd · matplotlib.pyplot as plt
- Free data: Kaggle, data.gov.in
===questions===
Q: Data science project mein sabse zyada time kis kaam mein jaata hai? || What usually takes the most time in a data science project?
- Model chunna || Choosing the model
* Data saaf karna aur samajhna || Cleaning and understanding the data
- Chart ka colour || Chart colours
> Ganda data se achha model bhi galat jawab deta hai. || With dirty data, even a good model gives wrong answers.

Q: Tables (rows / columns) ke saath kaam ke liye kaunsi library? || Which library works with tables (rows / columns)?
* Pandas || Pandas
- Matplotlib || Matplotlib
- scikit-learn || scikit-learn
> Pandas ka DataFrame ek table hai. || A Pandas DataFrame is a table.

Q: [s for s in sales if s > 1000] kya karta hai? || What does [s for s in sales if s > 1000] do?
- Saari sales jodta hai || Adds up all sales
* 1000 se badi sales ki nayi list banata hai || Makes a new list of sales above 1000
- Sales sort karta hai || Sorts the sales
> Yeh list comprehension hai: filter karke nayi list. || It's a list comprehension: filter into a new list.

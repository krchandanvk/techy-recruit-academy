---
title: Data science ke liye statistics
type: text
minutes: 15
free: false
---
===hi===
## S – Story: naya button, 2% zyada clicks: asli ya kismat?
Ek app team ne naya "Buy" button test kiya. Purane pe 10.0% click, naye pe 10.2%. Product manager khush: "Naya better!" Data scientist ne poochha: "Kitne users pe test hua? Yeh farak kismat bhi ho sakta hai." Sirf 400 users the. Statistics batata hai ki farak asli hai ya random.

**Is lesson ke baad aap mean / median / mode, spread (std, percentiles), distributions, correlation vs causation, sampling, aur hypothesis testing / p-value ka practical matlab seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Naye button pe zyada click! Launch karo!"},
  {"character": "guru", "mood": "explaining", "say": "Sample chhota ho to farak kismat bhi ho sakta hai. Test karo."},
  {"character": "chintu", "mood": "thinking", "say": "Kaise pata chalega?"},
  {"character": "guru", "mood": "happy", "say": "Hypothesis test aur p-value. Darr mat, Python 2 line mein kar deta hai."}
 ]
}
```

## A – Analogy: dal ka ek chammach
Poori handi chakhne ki zarurat nahi; achhe se hila ke ek chammach chakho (sample). Par agar bina hilaye upar se chakha, to galat andaza. Achha sample = sahi nateeja.

## M – Chunk 1: Center aur spread
| Measure | Matlab | Kab |
|---|---|---|
| Mean | Average | Symmetric data |
| Median | Beech ki value | Outliers / skewed (salary, house price) |
| Mode | Sabse common | Categories (sabse zyada bikne wala size) |
| Std deviation | Values average se kitni door | Spread |
| Percentile | X% values isse neeche | "Top 10% customers" |
| IQR | Q3 - Q1 | Outliers |

```python
import numpy as np
salaries = np.array([4, 5, 5, 6, 7, 8, 60])   # lakh
print(salaries.mean(), np.median(salaries))  # 13.6 vs 6: median sach batata hai
print(np.percentile(salaries, 90))
```

## M – Chunk 2: Distributions
```mindmap
{
 "center": "Distributions",
 "branches": [
  {"label": "Normal (bell)", "children": ["Height, marks", "Mean = median"]},
  {"label": "Right-skewed", "children": ["Salary, income", "Mean > median"]},
  {"label": "Uniform", "children": ["Dice", "Sab barabar"]},
  {"label": "Binomial", "children": ["Click / no click", "Haan / nahi"]}
 ]
}
```
Normal distribution mein lagbhag 68% values mean ± 1 std mein, 95% mean ± 2 std mein hoti hain.

## M – Chunk 3: Correlation vs causation
```python
df[["ad_spend", "sales"]].corr()   # -1 se +1
```
| Correlation | Matlab |
|---|---|
| +0.8 | Ek badhe to doosra bhi badhta hai |
| 0 | Koi seedha rishta nahi |
| -0.7 | Ek badhe to doosra ghatta hai |

```callout
{
 "kind": "warning",
 "title": "Correlation ≠ causation",
 "body": "Garmi mein ice-cream aur AC dono ki sales badhti hain; ice-cream AC nahi bikwaati, dono ki wajah garmi hai. Correlation sirf saath badalna dikhata hai. Wajah (cause) saabit karne ke liye controlled experiment (A/B test) chahiye."
}
```

## M – Chunk 4: Hypothesis testing aur p-value
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "H0 (null): koi farak nahi", "kind": "start"},
  {"id": "b", "label": "H1: farak hai"},
  {"id": "c", "label": "Data se test chalao (t-test / chi-square)"},
  {"id": "d", "label": "p-value < 0.05?", "kind": "decision"},
  {"id": "e", "label": "H0 reject: farak statistically significant", "kind": "end"},
  {"id": "f", "label": "Saboot kaafi nahi: farak kismat ho sakta hai", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Nahi"}
 ]
}
```

```python
from scipy import stats

# Do groups ka average alag hai? (t-test)
a = df[df["group"] == "A"]["order_value"]
b = df[df["group"] == "B"]["order_value"]
t, p = stats.ttest_ind(a, b, equal_var=False)
print(round(p, 4))
```
p-value = "agar sach mein koi farak nahi hota, to itna ya isse bada farak sirf kismat se aane ki sambhavna." Chhoti p-value → farak asli hone ka saboot.

| Test | Kab |
|---|---|
| t-test | Do groups ka average (order value A vs B) |
| Chi-square | Do categories ka rishta (city vs payment method) |
| Proportion z-test | Do conversion rates (10.0% vs 10.2%) |

## H – Haath se karo
**Worked example.** tips dataset: kya smokers aur non-smokers ka average tip alag hai?
```python
import seaborn as sns
from scipy import stats
tips = sns.load_dataset("tips")
s = tips[tips["smoker"] == "Yes"]["tip"]
n = tips[tips["smoker"] == "No"]["tip"]
print(s.mean(), n.mean(), stats.ttest_ind(s, n, equal_var=False).pvalue)
```
p-value 0.05 se badi aaye to: "is data mein farak ka pakka saboot nahi."

**Aapki baari.**
1. Apne dataset ke 3 numeric columns ka mean, median, std aur 90th percentile; kaunsa skewed hai?
2. Correlation heatmap banao aur ek "correlation hai par causation nahi" example likho.
3. Do groups ka t-test karo aur nateeja ek line mein likho.
4. Ek A/B test ka plan likho: H0, H1, metric, kitne users, kitne din.

## J – Summary
- Mean vs median (skewed mein median), mode, std, percentile, IQR.
- Distributions: normal, skewed, uniform, binomial.
- Correlation (-1 se +1) ≠ causation; cause ke liye A/B test.
- H0 / H1, p-value < 0.05 = significant; t-test, chi-square, proportion test.
## O – Aage kya
Agla module: **Machine learning intro (scikit-learn)**.
===en===
## S – Story: a new button, 2% more clicks: real or luck?
An app team tested a new "Buy" button. The old one got 10.0% clicks, the new one 10.2%. The product manager was delighted: "The new one's better!" The data scientist asked: "How many users was it tested on? That difference could be luck." There were only 400 users. Statistics tells you whether a difference is real or random.

**After this lesson you'll understand mean / median / mode, spread (std, percentiles), distributions, correlation vs causation, sampling, and the practical meaning of hypothesis testing / p-values.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "More clicks on the new button! Launch it!"},
  {"character": "guru", "mood": "explaining", "say": "With a small sample the difference could be luck. Test it."},
  {"character": "chintu", "mood": "thinking", "say": "How will we know?"},
  {"character": "guru", "mood": "happy", "say": "A hypothesis test and a p-value. Don't worry, Python does it in 2 lines."}
 ]
}
```

## A – Analogy: one spoonful of dal
You don't need to taste the whole pot; stir it well and taste one spoonful (a sample). But taste from the top without stirring and you'll guess wrong. A good sample = the right conclusion.

## M – Chunk 1: Centre and spread
| Measure | Meaning | When |
|---|---|---|
| Mean | The average | Symmetric data |
| Median | The middle value | Outliers / skewed data (salary, house prices) |
| Mode | The most common | Categories (the best-selling size) |
| Std deviation | How far values are from the average | Spread |
| Percentile | X% of values are below this | "The top 10% of customers" |
| IQR | Q3 - Q1 | Outliers |

```python
import numpy as np
salaries = np.array([4, 5, 5, 6, 7, 8, 60])   # lakh
print(salaries.mean(), np.median(salaries))  # 13.6 vs 6: the median tells the truth
print(np.percentile(salaries, 90))
```

## M – Chunk 2: Distributions
```mindmap
{
 "center": "Distributions",
 "branches": [
  {"label": "Normal (bell)", "children": ["Height, marks", "Mean = median"]},
  {"label": "Right-skewed", "children": ["Salary, income", "Mean > median"]},
  {"label": "Uniform", "children": ["Dice", "All equal"]},
  {"label": "Binomial", "children": ["Click / no click", "Yes / no"]}
 ]
}
```
In a normal distribution, about 68% of values lie within mean ± 1 std and 95% within mean ± 2 std.

## M – Chunk 3: Correlation vs causation
```python
df[["ad_spend", "sales"]].corr()   # -1 to +1
```
| Correlation | Meaning |
|---|---|
| +0.8 | When one rises, so does the other |
| 0 | No direct relationship |
| -0.7 | When one rises, the other falls |

```callout
{
 "kind": "warning",
 "title": "Correlation ≠ causation",
 "body": "Ice-cream and AC sales both rise in summer; ice-cream doesn't sell ACs, the heat drives both. Correlation only shows things changing together. Proving a cause needs a controlled experiment (an A/B test)."
}
```

## M – Chunk 4: Hypothesis testing and p-values
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "H0 (null): no difference", "kind": "start"},
  {"id": "b", "label": "H1: there is a difference"},
  {"id": "c", "label": "Run a test on the data (t-test / chi-square)"},
  {"id": "d", "label": "p-value < 0.05?", "kind": "decision"},
  {"id": "e", "label": "Reject H0: the difference is statistically significant", "kind": "end"},
  {"id": "f", "label": "Not enough evidence: the difference may be luck", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "No"}
 ]
}
```

```python
from scipy import stats

# Do two groups have different averages? (t-test)
a = df[df["group"] == "A"]["order_value"]
b = df[df["group"] == "B"]["order_value"]
t, p = stats.ttest_ind(a, b, equal_var=False)
print(round(p, 4))
```
p-value = "if there really were no difference, the chance of seeing a difference this large or larger by luck alone." A small p-value → evidence the difference is real.

| Test | When |
|---|---|
| t-test | The averages of two groups (order value A vs B) |
| Chi-square | The relationship between two categories (city vs payment method) |
| Proportion z-test | Two conversion rates (10.0% vs 10.2%) |

## H – Hands-on
**Worked example.** The tips dataset: do smokers and non-smokers tip differently on average?
```python
import seaborn as sns
from scipy import stats
tips = sns.load_dataset("tips")
s = tips[tips["smoker"] == "Yes"]["tip"]
n = tips[tips["smoker"] == "No"]["tip"]
print(s.mean(), n.mean(), stats.ttest_ind(s, n, equal_var=False).pvalue)
```
If the p-value is above 0.05: "this data gives no solid evidence of a difference."

**Your turn.**
1. The mean, median, std and 90th percentile of 3 numeric columns in your dataset; which is skewed?
2. Make a correlation heatmap and write one "correlation but not causation" example.
3. Run a t-test on two groups and write the conclusion in one line.
4. Write an A/B test plan: H0, H1, metric, number of users, number of days.

## J – Summary
- Mean vs median (median for skewed data), mode, std, percentiles, IQR.
- Distributions: normal, skewed, uniform, binomial.
- Correlation (-1 to +1) ≠ causation; an A/B test for causes.
- H0 / H1, p-value < 0.05 = significant; t-test, chi-square, proportion test.
## O – What's next
Next module: **Machine learning intro (scikit-learn)**.
===cheat-hi===
**Statistics**

- Mean · Median (skewed) · Mode · Std · Percentile
- Normal: 68% ±1σ · 95% ±2σ
- corr -1 … +1 · correlation ≠ causation
- H0 = koi farak nahi · p < 0.05 → significant
- t-test (averages) · chi-square (categories)
===cheat-en===
**Statistics**

- Mean · Median (skewed) · Mode · Std · Percentile
- Normal: 68% ±1σ · 95% ±2σ
- corr -1 … +1 · correlation ≠ causation
- H0 = no difference · p < 0.05 → significant
- t-test (averages) · chi-square (categories)
===questions===
Q: Salary jaise skewed data mein "typical" value ke liye? || For the "typical" value in skewed data like salary?
- Mean || Mean
* Median || Median
- Max || Max
> Kuch bahut badi salaries mean ko upar kheench deti hain. || A few very large salaries pull the mean up.

Q: Ice-cream aur AC sales ka correlation 0.9. Matlab? || Ice-cream and AC sales have a correlation of 0.9. This means?
- Ice-cream se AC bikta hai || Ice-cream causes AC sales
* Dono saath badhte hain; wajah alag (garmi) ho sakti hai || They rise together; the cause may be something else (heat)
- Data galat hai || The data is wrong
> Correlation saath badalna hai, cause nahi. || Correlation is changing together, not causation.

Q: A/B test mein p-value 0.30 aaya. Nateeja? || An A/B test gives a p-value of 0.30. The conclusion?
* Farak ka pakka saboot nahi; kismat ho sakta hai || No solid evidence of a difference; it may be luck
- B pakka better hai || B is definitely better
- A pakka better hai || A is definitely better
> 0.05 se badi p-value pe H0 reject nahi karte. || With a p-value above 0.05 we don't reject H0.

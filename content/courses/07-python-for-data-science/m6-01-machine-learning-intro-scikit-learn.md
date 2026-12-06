---
title: Machine learning intro: scikit-learn
type: text
minutes: 16
free: false
---
===hi===
## S – Story: kaun sa customer chhod dega?
Ek telecom company har mahine 5% customers kho rahi thi. Data scientist ne pichhle saal ka data liya: plan, bill, complaints, usage, aur "chhoda ya nahi". Ek model train kiya jo har customer ke chhodne ki sambhavna batata hai. Retention team ne top 10% risky customers ko offer diya, aur churn kam hua. Machine learning = data se pattern seekh ke naye case pe prediction.

**Is lesson ke baad aap supervised learning (regression vs classification), features aur target, train-test split, scikit-learn ka fit / predict, basic models, metrics, aur overfitting samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "ML matlab robot jo sab jaanta hai?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Purane examples se pattern seekhna, jaise student purane papers se."},
  {"character": "chintu", "mood": "thinking", "say": "Aur agar model sirf ratta maar le?"},
  {"character": "guru", "mood": "happy", "say": "Wahi overfitting hai. Isliye naye, unseen data pe test karte hain."}
 ]
}
```

## A – Analogy: purane papers se padhai
Student pichhle 5 saal ke papers solve karta hai (training), phir naye exam mein marks aate hain (testing). Agar sirf jawab ratt liye aur samjha nahi, to naye sawaal pe fail: overfitting.

## M – Chunk 1: ML ke types
| Type | Target | Example | Models |
|---|---|---|---|
| Regression | Number | Ghar ki price, sales forecast | Linear Regression, Random Forest Regressor |
| Classification | Category | Churn haan / nahi, spam | Logistic Regression, Decision Tree, Random Forest |
| Clustering (unsupervised) | Target nahi | Customer segments | KMeans |

**Features (X)** = input columns (bill, complaints). **Target (y)** = jo predict karna hai (churn).

## M – Chunk 2: scikit-learn ka standard flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Data saaf karo, X aur y chuno", "kind": "start"},
  {"id": "b", "label": "Categories ko numbers (get_dummies / encoder)"},
  {"id": "c", "label": "train_test_split (80 / 20)"},
  {"id": "d", "label": "model.fit(X_train, y_train)"},
  {"id": "e", "label": "model.predict(X_test)"},
  {"id": "f", "label": "Metrics se check, phir improve", "kind": "end"}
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

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("churn.csv")
X = pd.get_dummies(df[["monthly_bill", "complaints", "tenure_months", "plan"]], drop_first=True)
y = df["churned"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)
pred = model.predict(X_test)

print(accuracy_score(y_test, pred))
print(classification_report(y_test, pred))
```

## M – Chunk 3: Metrics
| Regression | Matlab |
|---|---|
| MAE | Average galti (₹ mein) |
| RMSE | Badi galtiyon ko zyada saza |
| R² | Model kitna variation samjhata hai (1 = perfect) |

| Classification | Matlab |
|---|---|
| Accuracy | Kitne sahi (imbalanced data mein dhokha) |
| Precision | "Churn" bole unmein kitne sach mein churn |
| Recall | Asli churners mein se kitne pakde |
| F1 | Precision aur recall ka balance |
| Confusion matrix | Sahi / galat ki table |

```callout
{
 "kind": "warning",
 "title": "95% accuracy ka dhokha",
 "body": "Agar sirf 5% customers churn karte hain, to model jo hamesha 'nahi' bole uski accuracy 95% hogi, par ek bhi churner nahi pakdega. Imbalanced data mein recall, precision aur F1 dekho, aur baseline se tulna karo."
}
```

## M – Chunk 4: Overfitting aur model sudhaarna
```mindmap
{
 "center": "Achha model",
 "branches": [
  {"label": "Overfitting", "children": ["Train pe 99%, test pe 70%", "Model simple karo / zyada data"]},
  {"label": "Baseline", "children": ["Simple model pehle", "Phir complex"]},
  {"label": "Features", "children": ["Domain se naye features", "Leakage se bacho"]},
  {"label": "Validation", "children": ["cross_val_score", "Test set ko aakhri tak mat chhuo"]}
 ]
}
```

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

rf = RandomForestClassifier(n_estimators=200, max_depth=6, random_state=42)
print(cross_val_score(rf, X_train, y_train, cv=5, scoring="f1").mean())
rf.fit(X_train, y_train)
print(pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False).head())
```

**Data leakage:** aisa feature jo future ki jaankari de (jaise "cancellation_date" churn predict karne ke liye) model ko nakli tarah achha dikhata hai. Aise columns hatao.

## H – Haath se karo
**Worked example (regression).**
```python
import seaborn as sns
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
tips = sns.load_dataset("tips")
X = pd.get_dummies(tips[["total_bill", "size", "time"]], drop_first=True)
y = tips["tip"]
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
lr = LinearRegression().fit(X_tr, y_tr)
print(mean_absolute_error(y_te, lr.predict(X_te)))
```

**Aapki baari.**
1. Kaggle ka "Telco Customer Churn" ya koi classification dataset lo.
2. Logistic Regression aur Random Forest dono train karo; F1 aur recall compare karo.
3. Confusion matrix banao aur ek line mein samjhao.
4. Top 5 important features likho aur business ko kya kehoge, likho.

## J – Summary
- Regression (number) vs classification (category); features X, target y.
- Flow: clean → encode → split → fit → predict → metrics.
- Metrics: MAE / RMSE / R²; accuracy, precision, recall, F1, confusion matrix.
- Overfitting, baseline, cross-validation, data leakage se bacho.
## O – Aage kya
Agla lesson: **Capstone**: end-to-end prediction project GitHub pe.
===en===
## S – Story: which customer will leave?
A telecom company was losing 5% of its customers every month. A data scientist took last year's data: plan, bill, complaints, usage, and "left or not". They trained a model that gives each customer's chance of leaving. The retention team made offers to the riskiest 10%, and churn fell. Machine learning = learning patterns from data to predict new cases.

**After this lesson you'll understand supervised learning (regression vs classification), features and targets, train-test splits, scikit-learn's fit / predict, basic models, metrics and overfitting.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "ML means a robot that knows everything?"},
  {"character": "guru", "mood": "explaining", "say": "No. It learns patterns from past examples, like a student from old papers."},
  {"character": "chintu", "mood": "thinking", "say": "And if the model just memorises?"},
  {"character": "guru", "mood": "happy", "say": "That's overfitting. That's why we test on new, unseen data."}
 ]
}
```

## A – Analogy: studying from past papers
A student solves the last 5 years' papers (training), then scores marks in a new exam (testing). If they only memorised the answers without understanding, they fail on new questions: overfitting.

## M – Chunk 1: Types of ML
| Type | Target | Example | Models |
|---|---|---|---|
| Regression | A number | House price, sales forecast | Linear Regression, Random Forest Regressor |
| Classification | A category | Churn yes / no, spam | Logistic Regression, Decision Tree, Random Forest |
| Clustering (unsupervised) | No target | Customer segments | KMeans |

**Features (X)** = the input columns (bill, complaints). **Target (y)** = what you predict (churn).

## M – Chunk 2: The standard scikit-learn flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Clean the data, pick X and y", "kind": "start"},
  {"id": "b", "label": "Turn categories into numbers (get_dummies / encoder)"},
  {"id": "c", "label": "train_test_split (80 / 20)"},
  {"id": "d", "label": "model.fit(X_train, y_train)"},
  {"id": "e", "label": "model.predict(X_test)"},
  {"id": "f", "label": "Check with metrics, then improve", "kind": "end"}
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

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("churn.csv")
X = pd.get_dummies(df[["monthly_bill", "complaints", "tenure_months", "plan"]], drop_first=True)
y = df["churned"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)
pred = model.predict(X_test)

print(accuracy_score(y_test, pred))
print(classification_report(y_test, pred))
```

## M – Chunk 3: Metrics
| Regression | Meaning |
|---|---|
| MAE | The average error (in ₹) |
| RMSE | Punishes big errors more |
| R² | How much of the variation the model explains (1 = perfect) |

| Classification | Meaning |
|---|---|
| Accuracy | How many are right (misleading with imbalanced data) |
| Precision | Of those predicted "churn", how many really churned |
| Recall | Of the real churners, how many were caught |
| F1 | A balance of precision and recall |
| Confusion matrix | A table of right / wrong |

```callout
{
 "kind": "warning",
 "title": "The 95% accuracy trap",
 "body": "If only 5% of customers churn, a model that always says 'no' has 95% accuracy but catches no churners at all. With imbalanced data, look at recall, precision and F1, and compare against a baseline."
}
```

## M – Chunk 4: Overfitting and improving the model
```mindmap
{
 "center": "A good model",
 "branches": [
  {"label": "Overfitting", "children": ["99% on train, 70% on test", "Simplify the model / more data"]},
  {"label": "Baseline", "children": ["A simple model first", "Then complex ones"]},
  {"label": "Features", "children": ["New features from domain knowledge", "Avoid leakage"]},
  {"label": "Validation", "children": ["cross_val_score", "Don't touch the test set until the end"]}
 ]
}
```

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

rf = RandomForestClassifier(n_estimators=200, max_depth=6, random_state=42)
print(cross_val_score(rf, X_train, y_train, cv=5, scoring="f1").mean())
rf.fit(X_train, y_train)
print(pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False).head())
```

**Data leakage:** a feature that reveals future information (like "cancellation_date" when predicting churn) makes a model look falsely good. Remove such columns.

## H – Hands-on
**Worked example (regression).**
```python
import seaborn as sns
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
tips = sns.load_dataset("tips")
X = pd.get_dummies(tips[["total_bill", "size", "time"]], drop_first=True)
y = tips["tip"]
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
lr = LinearRegression().fit(X_tr, y_tr)
print(mean_absolute_error(y_te, lr.predict(X_te)))
```

**Your turn.**
1. Take Kaggle's "Telco Customer Churn" or another classification dataset.
2. Train both Logistic Regression and Random Forest; compare F1 and recall.
3. Make a confusion matrix and explain it in one line.
4. Write down the top 5 features and what you'd tell the business.

## J – Summary
- Regression (a number) vs classification (a category); features X, target y.
- Flow: clean → encode → split → fit → predict → metrics.
- Metrics: MAE / RMSE / R²; accuracy, precision, recall, F1, confusion matrix.
- Overfitting, baselines, cross-validation; avoid data leakage.
## O – What's next
Next lesson: **Capstone**: an end-to-end prediction project on GitHub.
===cheat-hi===
**ML intro**

- Regression = number · Classification = category
- X = features · y = target
- split → fit → predict → metrics
- MAE / R² · Precision / Recall / F1
- Overfitting · baseline · cross_val_score · leakage
===cheat-en===
**ML intro**

- Regression = number · Classification = category
- X = features · y = target
- split → fit → predict → metrics
- MAE / R² · Precision / Recall / F1
- Overfitting · baseline · cross_val_score · leakage
===questions===
Q: Ghar ki price predict karna kaunsa problem hai? || Predicting house prices is which kind of problem?
* Regression || Regression
- Classification || Classification
- Clustering || Clustering
> Target ek number hai, isliye regression. || The target is a number, so regression.

Q: Model train pe 99%, test pe 68%. Kya hua? || A model scores 99% on train and 68% on test. What happened?
- Underfitting || Underfitting
* Overfitting || Overfitting
- Perfect model || A perfect model
> Model ne training data ratt liya, naye data pe nahi chala. || The model memorised the training data and fails on new data.

Q: Sirf 5% churn wale data mein sabse kaam ka metric? || The most useful metric when only 5% churn?
- Sirf accuracy || Accuracy alone
* Recall / F1 (churners kitne pakde) || Recall / F1 (how many churners were caught)
- Training time || Training time
> Imbalanced data mein accuracy dhokha deti hai. || Accuracy misleads with imbalanced data.

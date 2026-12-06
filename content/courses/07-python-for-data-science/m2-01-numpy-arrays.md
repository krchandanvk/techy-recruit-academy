---
title: NumPy: fast arrays aur maths
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 10 lakh prices pe GST
Vikram ko 10 lakh product prices pe 18% GST jodna tha. Python list pe loop chalaya: kaafi der lagi. NumPy array mein ek line: `prices * 1.18`, aur lagbhag turant. Pandas, scikit-learn aur lagbhag har data library andar se NumPy pe chalti hai.

**Is lesson ke baad aap NumPy array banana, shape aur dtype, vectorised maths, indexing / slicing, boolean filtering, aur basic statistics functions seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "List bhi to numbers rakhti hai, NumPy kyun?"},
  {"character": "guru", "mood": "explaining", "say": "NumPy poore array pe ek saath maths karta hai, bina loop. Bahut tez."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab prices * 1.18 seedha?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Isse vectorisation kehte hain."}
 ]
}
```

## A – Analogy: ek-ek ko dena vs speaker pe announcement
Class mein har bachche ko alag se "kal chhutti hai" bolna (loop) vs loudspeaker pe ek announcement (vectorised). NumPy loudspeaker hai.

## M – Chunk 1: Array banana
```python
import numpy as np

prices = np.array([499, 1299, 799, 2499])
print(prices.shape, prices.dtype)    # (4,) int64

grid = np.array([[1, 2, 3], [4, 5, 6]])
print(grid.shape)                    # (2, 3): 2 rows, 3 columns

np.zeros(5); np.ones((2, 3)); np.arange(0, 10, 2); np.linspace(0, 1, 5)
```

| List | NumPy array |
|---|---|
| Kuch bhi mix (text + number) | Ek hi type (fast) |
| `[1, 2] * 2` = [1, 2, 1, 2] | `np.array([1, 2]) * 2` = [2, 4] |
| Loop chahiye | Vectorised maths |

## M – Chunk 2: Vectorised maths aur statistics
```python
with_gst = prices * 1.18
discounted = prices - prices * 0.10
print(prices.sum(), prices.mean(), prices.max(), prices.min())
print(np.median(prices), prices.std())
print(np.round(with_gst, 2))
```

## M – Chunk 3: Indexing, slicing, filtering
```python
print(prices[0], prices[-1], prices[1:3])
print(grid[1, 2])          # row 1, column 2 → 6
print(grid[:, 0])          # pehla column → [1, 4]

mask = prices > 1000       # [False, True, False, True]
print(prices[mask])        # [1299, 2499]
print(prices[(prices > 500) & (prices < 2000)])   # & = and, | = or (brackets zaroori)
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Array: prices", "kind": "start"},
  {"id": "b", "label": "Condition: prices > 1000"},
  {"id": "c", "label": "True / False mask"},
  {"id": "d", "label": "prices[mask] = sirf bade prices", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 4: Shape badalna aur random
```python
a = np.arange(12)
print(a.reshape(3, 4))        # 3 x 4 table
print(a.reshape(3, 4).sum(axis=0))   # har column ka sum
print(a.reshape(3, 4).sum(axis=1))   # har row ka sum

rng = np.random.default_rng(42)       # seed = har baar same random
print(rng.integers(1, 7, size=10))    # dice ke 10 roll
```

```mindmap
{
 "center": "NumPy",
 "branches": [
  {"label": "Create", "children": ["np.array", "arange, zeros, linspace"]},
  {"label": "Maths", "children": ["+ - * / poore array pe", "sum, mean, std"]},
  {"label": "Select", "children": ["a[i], a[1:3]", "grid[r, c]", "Boolean mask"]},
  {"label": "Shape", "children": ["reshape", "axis=0 column, axis=1 row"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "and / or nahi, & / | likho",
 "body": "NumPy (aur Pandas) mein conditions jodne ke liye & aur | use hote hain, har condition brackets mein: (a > 5) & (a < 10). Python ka 'and' yahan error deta hai. axis=0 = neeche ki taraf (columns), axis=1 = side ki taraf (rows)."
}
```

## H – Haath se karo
**Worked example.** 7 din ki sales: `[12, 15, 9, 20, 18, 25, 30]` (hazaar mein).
```python
s = np.array([12, 15, 9, 20, 18, 25, 30])
print(s.mean())                 # average
print(s[s > s.mean()])          # average se upar wale din
print(np.diff(s))               # roz ka badlav
print((s / s.sum() * 100).round(1))   # har din ka % share
```

**Aapki baari.**
1. 1 se 20 tak ka array banao aur sirf even numbers nikaalo.
2. 5 students ke 3 subjects ke marks (5 x 3 array): har student ka average aur har subject ka average.
3. 100 random marks (0-100) banao aur 40 se kam kitne hain, gino.
4. Prices array pe 10% discount aur phir 18% GST lagao.

## J – Summary
- np.array: ek type, fast; shape, dtype.
- Vectorised maths: prices * 1.18; sum, mean, median, std.
- Indexing, slicing, grid[r, c], boolean mask; & aur | brackets ke saath.
- reshape, axis=0 / 1, random with seed.
## O – Aage kya
Agla lesson: **Pandas**: tables ke saath kaam.
===en===
## S – Story: GST on 10 lakh prices
Vikram had to add 18% GST to 10 lakh product prices. A loop over a Python list took quite a while. With a NumPy array it was one line, `prices * 1.18`, and almost instant. Pandas, scikit-learn and nearly every data library run on NumPy underneath.

**After this lesson you'll be able to create NumPy arrays, use shape and dtype, vectorised maths, indexing / slicing, boolean filtering and basic statistics functions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Lists hold numbers too, so why NumPy?"},
  {"character": "guru", "mood": "explaining", "say": "NumPy does maths on the whole array at once, with no loop. Very fast."},
  {"character": "chintu", "mood": "surprised", "say": "So prices * 1.18 directly?"},
  {"character": "guru", "mood": "happy", "say": "Yes. That's called vectorisation."}
 ]
}
```

## A – Analogy: telling each child vs a loudspeaker announcement
Telling every child in a class "tomorrow is a holiday" one by one (a loop) vs one announcement on the loudspeaker (vectorised). NumPy is the loudspeaker.

## M – Chunk 1: Creating arrays
```python
import numpy as np

prices = np.array([499, 1299, 799, 2499])
print(prices.shape, prices.dtype)    # (4,) int64

grid = np.array([[1, 2, 3], [4, 5, 6]])
print(grid.shape)                    # (2, 3): 2 rows, 3 columns

np.zeros(5); np.ones((2, 3)); np.arange(0, 10, 2); np.linspace(0, 1, 5)
```

| List | NumPy array |
|---|---|
| Any mix (text + numbers) | One type (fast) |
| `[1, 2] * 2` = [1, 2, 1, 2] | `np.array([1, 2]) * 2` = [2, 4] |
| Needs a loop | Vectorised maths |

## M – Chunk 2: Vectorised maths and statistics
```python
with_gst = prices * 1.18
discounted = prices - prices * 0.10
print(prices.sum(), prices.mean(), prices.max(), prices.min())
print(np.median(prices), prices.std())
print(np.round(with_gst, 2))
```

## M – Chunk 3: Indexing, slicing, filtering
```python
print(prices[0], prices[-1], prices[1:3])
print(grid[1, 2])          # row 1, column 2 → 6
print(grid[:, 0])          # first column → [1, 4]

mask = prices > 1000       # [False, True, False, True]
print(prices[mask])        # [1299, 2499]
print(prices[(prices > 500) & (prices < 2000)])   # & = and, | = or (brackets required)
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Array: prices", "kind": "start"},
  {"id": "b", "label": "Condition: prices > 1000"},
  {"id": "c", "label": "A True / False mask"},
  {"id": "d", "label": "prices[mask] = only the big prices", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 4: Changing shape and random numbers
```python
a = np.arange(12)
print(a.reshape(3, 4))        # a 3 x 4 table
print(a.reshape(3, 4).sum(axis=0))   # each column's sum
print(a.reshape(3, 4).sum(axis=1))   # each row's sum

rng = np.random.default_rng(42)       # seed = the same random numbers every time
print(rng.integers(1, 7, size=10))    # 10 dice rolls
```

```mindmap
{
 "center": "NumPy",
 "branches": [
  {"label": "Create", "children": ["np.array", "arange, zeros, linspace"]},
  {"label": "Maths", "children": ["+ - * / on the whole array", "sum, mean, std"]},
  {"label": "Select", "children": ["a[i], a[1:3]", "grid[r, c]", "Boolean mask"]},
  {"label": "Shape", "children": ["reshape", "axis=0 columns, axis=1 rows"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Write & / |, not and / or",
 "body": "In NumPy (and Pandas), combine conditions with & and |, each condition in brackets: (a > 5) & (a < 10). Python's 'and' raises an error here. axis=0 = downwards (columns), axis=1 = across (rows)."
}
```

## H – Hands-on
**Worked example.** 7 days of sales: `[12, 15, 9, 20, 18, 25, 30]` (in thousands).
```python
s = np.array([12, 15, 9, 20, 18, 25, 30])
print(s.mean())                 # average
print(s[s > s.mean()])          # days above average
print(np.diff(s))               # daily change
print((s / s.sum() * 100).round(1))   # each day's % share
```

**Your turn.**
1. Make an array from 1 to 20 and pull out only the even numbers.
2. Marks of 5 students in 3 subjects (a 5 x 3 array): each student's average and each subject's average.
3. Generate 100 random marks (0-100) and count how many are below 40.
4. Apply a 10% discount and then 18% GST to a prices array.

## J – Summary
- np.array: one type, fast; shape, dtype.
- Vectorised maths: prices * 1.18; sum, mean, median, std.
- Indexing, slicing, grid[r, c], boolean masks; & and | with brackets.
- reshape, axis=0 / 1, random numbers with a seed.
## O – What's next
Next lesson: **Pandas**: working with tables.
===cheat-hi===
**NumPy**

- np.array([…]) · .shape · .dtype
- a * 1.18 (no loop) · sum mean median std
- a[1:3] · grid[r, c] · grid[:, 0]
- a[(a > 5) & (a < 10)]
- reshape · axis=0 column · axis=1 row
===cheat-en===
**NumPy**

- np.array([…]) · .shape · .dtype
- a * 1.18 (no loop) · sum mean median std
- a[1:3] · grid[r, c] · grid[:, 0]
- a[(a > 5) & (a < 10)]
- reshape · axis=0 columns · axis=1 rows
===questions===
Q: np.array([1, 2]) * 2 ka result? || What is np.array([1, 2]) * 2?
- [1, 2, 1, 2] || [1, 2, 1, 2]
* [2, 4] || [2, 4]
- Error || Error
> NumPy har element pe maths karta hai (vectorised). || NumPy does the maths on each element (vectorised).

Q: 500 se 2000 ke beech ke prices kaise filter karenge? || How do you filter prices between 500 and 2000?
- prices[prices > 500 and prices < 2000] || prices[prices > 500 and prices < 2000]
* prices[(prices > 500) & (prices < 2000)] || prices[(prices > 500) & (prices < 2000)]
- prices.filter(500, 2000) || prices.filter(500, 2000)
> NumPy mein & aur brackets; 'and' error deta hai. || NumPy uses & with brackets; 'and' raises an error.

Q: 5 x 3 marks array mein har subject (column) ka average? || In a 5 x 3 marks array, each subject's (column's) average?
* marks.mean(axis=0) || marks.mean(axis=0)
- marks.mean(axis=1) || marks.mean(axis=1)
- marks.mean() || marks.mean()
> axis=0 neeche ki taraf chalta hai, yaani har column. || axis=0 runs downwards, i.e. each column.

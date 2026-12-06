---
title: Sorting aur searching
type: text
minutes: 15
free: false
---
===hi===
## S – Story: dictionary mein shabd dhoondhna
Aap dictionary mein "python" dhoondhte ho to pehle page se nahi padhte. Beech mein kholte ho, "m" aaya to aage, "s" aaya to peeche. Har baar aadha hissa chhoot jaata hai. Yahi binary search hai: 10 lakh words mein sirf ~20 kadam. Aur yeh tabhi chalta hai jab data sorted ho.

**Is lesson ke baad aap linear vs binary search, binary search ke variations, bubble / selection / insertion sort, merge sort aur quick sort ka idea, Python ka sort() aur custom key seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Python mein sort() hai, algorithm kyun padhun?"},
  {"character": "guru", "mood": "explaining", "say": "Kaam mein sort() use karo. Interview mein poochhte hain ki andar kya hota hai aur kitna time."},
  {"character": "chintu", "mood": "surprised", "say": "Binary search to aasaan lagta hai."},
  {"character": "guru", "mood": "happy", "say": "Lagta hai! Boundary ki galti mein bade-bade fail hote hain."}
 ]
}
```

## A – Analogy: taash ke patte
Haath mein patte ek-ek karke sahi jagah lagana = insertion sort. Patton ko do dher mein baant ke dono sort karke milana = merge sort.

## M – Chunk 1: Binary search
```python
def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23], 16))   # 4
```
Time O(log n). Python mein ready: `import bisect` → `bisect.bisect_left(a, x)`.

**Variations (interview favourite):** pehli / aakhri occurrence, rotated sorted array mein search, square root, "minimum value jo condition pass kare" (binary search on answer).

## M – Chunk 2: Simple sorts (O(n²))
| Sort | Idea | Kab theek |
|---|---|---|
| Bubble | Padosi galat order mein ho to swap; bada element end tak "bubble" | Seekhne ke liye |
| Selection | Har baar sabse chhota dhoondh ke aage rakho | Kam swaps chahiye |
| Insertion | Har element ko pichhle sorted hisse mein sahi jagah daalo | Chhota ya lagbhag sorted data |

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a
```

## M – Chunk 3: Merge sort aur quick sort (O(n log n))
```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "[38, 27, 43, 3]", "kind": "start"},
  {"id": "b", "label": "Divide: [38, 27] aur [43, 3]"},
  {"id": "c", "label": "Sort: [27, 38] aur [3, 43]"},
  {"id": "d", "label": "Merge: [3, 27, 38, 43]", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

| Sort | Best / average | Worst | Extra space | Stable? |
|---|---|---|---|---|
| Bubble / insertion | O(n) / O(n²) | O(n²) | O(1) | Haan |
| Merge sort | O(n log n) | O(n log n) | O(n) | Haan |
| Quick sort | O(n log n) | O(n²) (bura pivot) | O(log n) | Nahi |
| Python sort() (Timsort) | O(n log n) | O(n log n) | O(n) | Haan |

Quick sort: ek pivot chuno, chhote left, bade right, phir dono ko recursion se sort karo.

## M – Chunk 4: Python mein sort ka asli use
```python
students = [("Asha", 82), ("Ravi", 91), ("Neha", 82)]
print(sorted(students, key=lambda s: s[1], reverse=True))   # marks se
print(sorted(students, key=lambda s: (-s[1], s[0])))        # marks desc, phir naam
nums = [5, 2, 9]
nums.sort()            # in-place, None lautata hai
```

```mindmap
{
 "center": "Sorting / searching patterns",
 "branches": [
  {"label": "Sort pehle", "children": ["Duplicates / pairs aasaan", "Intervals merge"]},
  {"label": "Binary search", "children": ["Sorted array", "First / last occurrence", "Answer pe search"]},
  {"label": "Heap", "children": ["Top k elements", "heapq: O(n log k)"]},
  {"label": "Counting", "children": ["Chhoti range values", "O(n + k)"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Binary search ki boundary galtiyan",
 "body": "while lo <= hi (barabar bhi), aur lo = mid + 1 / hi = mid - 1, warna infinite loop. Hamesha 1 element, 2 element aur 'target nahi hai' wale case pe dry run karo. Top k ke liye poora sort mat karo: heapq.nlargest(k, a)."
}
```

## H – Haath se karo
**Worked example.** "Sorted array mein target ki pehli position."
```python
def first_pos(a, t):
    lo, hi, ans = 0, len(a) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] >= t:
            if a[mid] == t:
                ans = mid
            hi = mid - 1      # aur left mein dhoondo
        else:
            lo = mid + 1
    return ans

print(first_pos([1, 2, 2, 2, 5], 2))   # 1
```

**Aapki baari.**
1. Bubble sort likho aur ek pass mein swap na ho to ruk jao.
2. Rotated sorted array ([4, 5, 6, 1, 2, 3]) mein search.
3. Overlapping intervals merge karo ([[1,3],[2,6],[8,10]] → [[1,6],[8,10]]).
4. List ke top 3 bade numbers (heapq).

## J – Summary
- Binary search O(log n), sirf sorted data; lo <= hi, mid ± 1.
- Simple sorts O(n²); merge sort O(n log n) stable; quick sort average O(n log n).
- Python sorted() / sort() = Timsort; key aur reverse.
- Patterns: pehle sort, answer pe binary search, heap se top k.
## O – Aage kya
Agla module: **100 interview problems ka plan aur strategy**.
===en===
## S – Story: looking up a word in a dictionary
When you look up "python" in a dictionary, you don't read from the first page. You open the middle; if you land on "m" you go forward, on "s" you go back. Each time, half the book is ruled out. That's binary search: only ~20 steps among 10 lakh words. And it only works when the data is sorted.

**After this lesson you'll know linear vs binary search, binary-search variations, bubble / selection / insertion sort, the ideas behind merge sort and quick sort, and Python's sort() with custom keys.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Python has sort(), so why learn algorithms?"},
  {"character": "guru", "mood": "explaining", "say": "Use sort() at work. Interviews ask what happens inside and how long it takes."},
  {"character": "chintu", "mood": "surprised", "say": "Binary search looks easy."},
  {"character": "guru", "mood": "happy", "say": "It looks easy! Even strong candidates fail on boundary mistakes."}
 ]
}
```

## A – Analogy: playing cards
Placing cards in your hand one at a time into the right spot = insertion sort. Splitting the cards into two piles, sorting each and merging them = merge sort.

## M – Chunk 1: Binary search
```python
def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23], 16))   # 4
```
Time O(log n). Ready-made in Python: `import bisect` → `bisect.bisect_left(a, x)`.

**Variations (interview favourites):** first / last occurrence, search in a rotated sorted array, square root, "the minimum value that passes a condition" (binary search on the answer).

## M – Chunk 2: Simple sorts (O(n²))
| Sort | Idea | When it's fine |
|---|---|---|
| Bubble | Swap neighbours in the wrong order; the largest "bubbles" to the end | For learning |
| Selection | Each time find the smallest and put it in front | When few swaps are needed |
| Insertion | Put each element in the right place in the sorted part before it | Small or nearly sorted data |

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a
```

## M – Chunk 3: Merge sort and quick sort (O(n log n))
```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "[38, 27, 43, 3]", "kind": "start"},
  {"id": "b", "label": "Divide: [38, 27] and [43, 3]"},
  {"id": "c", "label": "Sort: [27, 38] and [3, 43]"},
  {"id": "d", "label": "Merge: [3, 27, 38, 43]", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

| Sort | Best / average | Worst | Extra space | Stable? |
|---|---|---|---|---|
| Bubble / insertion | O(n) / O(n²) | O(n²) | O(1) | Yes |
| Merge sort | O(n log n) | O(n log n) | O(n) | Yes |
| Quick sort | O(n log n) | O(n²) (bad pivot) | O(log n) | No |
| Python sort() (Timsort) | O(n log n) | O(n log n) | O(n) | Yes |

Quick sort: pick a pivot, smaller values left, larger right, then sort both with recursion.

## M – Chunk 4: Using sort in real Python
```python
students = [("Asha", 82), ("Ravi", 91), ("Neha", 82)]
print(sorted(students, key=lambda s: s[1], reverse=True))   # by marks
print(sorted(students, key=lambda s: (-s[1], s[0])))        # marks desc, then name
nums = [5, 2, 9]
nums.sort()            # in place, returns None
```

```mindmap
{
 "center": "Sorting / searching patterns",
 "branches": [
  {"label": "Sort first", "children": ["Duplicates / pairs get easy", "Merging intervals"]},
  {"label": "Binary search", "children": ["Sorted array", "First / last occurrence", "Search on the answer"]},
  {"label": "Heap", "children": ["Top k elements", "heapq: O(n log k)"]},
  {"label": "Counting", "children": ["Small value range", "O(n + k)"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Binary-search boundary mistakes",
 "body": "Use while lo <= hi (including equal), and lo = mid + 1 / hi = mid - 1, or you'll loop forever. Always dry-run 1 element, 2 elements and 'target not present'. For the top k, don't sort everything: heapq.nlargest(k, a)."
}
```

## H – Hands-on
**Worked example.** "The first position of the target in a sorted array."
```python
def first_pos(a, t):
    lo, hi, ans = 0, len(a) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] >= t:
            if a[mid] == t:
                ans = mid
            hi = mid - 1      # keep searching left
        else:
            lo = mid + 1
    return ans

print(first_pos([1, 2, 2, 2, 5], 2))   # 1
```

**Your turn.**
1. Write bubble sort and stop if a pass makes no swaps.
2. Search in a rotated sorted array ([4, 5, 6, 1, 2, 3]).
3. Merge overlapping intervals ([[1,3],[2,6],[8,10]] → [[1,6],[8,10]]).
4. The 3 largest numbers in a list (heapq).

## J – Summary
- Binary search O(log n), sorted data only; lo <= hi, mid ± 1.
- Simple sorts O(n²); merge sort O(n log n) and stable; quick sort average O(n log n).
- Python sorted() / sort() = Timsort; key and reverse.
- Patterns: sort first, binary search on the answer, heap for top k.
## O – What's next
Next module: **The 100 interview problems plan and strategy**.
===cheat-hi===
**Sorting · Searching**

- Binary search: lo <= hi · mid ± 1 · O(log n)
- Bubble / insertion O(n²) · Merge O(n log n) stable
- Quick: avg O(n log n), worst O(n²)
- sorted(a, key=…, reverse=True)
- Top k: heapq.nlargest
===cheat-en===
**Sorting · Searching**

- Binary search: lo <= hi · mid ± 1 · O(log n)
- Bubble / insertion O(n²) · Merge O(n log n) stable
- Quick: avg O(n log n), worst O(n²)
- sorted(a, key=…, reverse=True)
- Top k: heapq.nlargest
===questions===
Q: Binary search ki zaroori shart? || The required condition for binary search?
* Data sorted ho || The data must be sorted
- Data mein duplicates na ho || The data must have no duplicates
- List chhoti ho || The list must be small
> Sorted order se hi pata chalta hai kaunsa aadha hissa chhodna hai. || Only sorted order tells you which half to drop.

Q: Merge sort ka worst-case time? || Merge sort's worst-case time?
- O(n²) || O(n²)
* O(n log n) || O(n log n)
- O(n) || O(n)
> Har level pe n kaam, log n levels. || n work per level, log n levels.

Q: 1 lakh numbers mein top 5 ke liye efficient tareeka? || An efficient way to get the top 5 of 1 lakh numbers?
- Bubble sort || Bubble sort
* heapq.nlargest(5, nums) || heapq.nlargest(5, nums)
- Har number ko har number se compare || Compare every number with every other
> Heap se O(n log k), poora sort karne se tez. || A heap gives O(n log k), faster than a full sort.

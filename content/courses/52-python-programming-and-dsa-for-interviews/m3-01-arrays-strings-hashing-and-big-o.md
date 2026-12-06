---
title: Arrays, strings, hashing aur Big-O
type: text
minutes: 16
free: false
---
===hi===
## S – Story: code chal gaya, par time limit exceed
Aditya ne coding test mein "Two Sum" (list mein do numbers jinka sum target ho) do loops se likha. Chhote test pass, bade test (1 lakh numbers) pe "Time Limit Exceeded". Dictionary (hash map) se wahi sawaal ek loop mein ho gaya. DSA ka matlab sirf sahi jawab nahi, tez jawab bhi.

**Is lesson ke baad aap Big-O (time aur space), list aur string ke operations, two pointers, sliding window, aur dict / set (hashing) se problems tez solve karna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Mera code sahi tha, phir bhi fail!"},
  {"character": "guru", "mood": "explaining", "say": "Do nested loops = n × n. 1 lakh ka square = 10 arab steps."},
  {"character": "chintu", "mood": "thinking", "say": "To kya karun?"},
  {"character": "guru", "mood": "happy", "say": "Dict mein yaad rakho jo dekha. Ek loop, O(n)."}
 ]
}
```

## A – Analogy: phone book vs contacts search
Kaagaz ki diary mein naam dhoondne ke liye har page palatna (O(n)). Phone ke contacts mein naam type karo, turant mil jaata hai (hashing, lagbhag O(1)). Sahi data structure = sahi tool.

## M – Chunk 1: Big-O
| Big-O | Naam | Example | n = 1,00,000 pe steps (lagbhag) |
|---|---|---|---|
| O(1) | Constant | dict lookup, list[i] | 1 |
| O(log n) | Logarithmic | Binary search | 17 |
| O(n) | Linear | Ek loop | 1 lakh |
| O(n log n) | | Sorting | 17 lakh |
| O(n²) | Quadratic | Do nested loops | 10 arab (bahut slow) |

Space complexity = extra memory. Interview mein hamesha bolo: "Time O(n), space O(n)."

## M – Chunk 2: List aur string ke operations
| Operation | Code | Time |
|---|---|---|
| Index se padhna | a[i] | O(1) |
| End mein jodna | a.append(x) | O(1) |
| Beech mein jodna / hatana | a.insert(0, x), a.pop(0) | O(n) |
| Dhoondhna | x in a | O(n) |
| Slice | a[1:4], s[::-1] (reverse) | O(k) |
| Sort | a.sort(), sorted(a) | O(n log n) |

Strings badal nahi sakti (immutable): loop mein `s += ch` slow hota hai; list mein jodo aur `"".join(parts)` karo.

## M – Chunk 3: Hashing: dict aur set
```python
# Two Sum: O(n)
def two_sum(nums, target):
    seen = {}                       # value → index
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return [seen[need], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # [0, 1]

# Frequency count
from collections import Counter
print(Counter("banana"))            # {'a': 3, 'n': 2, 'b': 1}

# Duplicate hai?
def has_duplicate(nums):
    return len(set(nums)) != len(nums)
```

## M – Chunk 4: Two pointers aur sliding window
```python
# Two pointers: sorted list mein pair jiska sum target ho
def pair_sum_sorted(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        s = a[l] + a[r]
        if s == target:
            return a[l], a[r]
        if s < target:
            l += 1
        else:
            r -= 1
    return None

# Sliding window: k size ki window ka max sum
def max_sum_k(a, k):
    window = sum(a[:k])
    best = window
    for i in range(k, len(a)):
        window += a[i] - a[i - k]   # naya jodo, purana hatao
        best = max(best, window)
    return best
```

```mindmap
{
 "center": "Pattern pehchano",
 "branches": [
  {"label": "Hash map", "children": ["Pair / complement", "Frequency, anagram", "Duplicate"]},
  {"label": "Two pointers", "children": ["Sorted array", "Palindrome", "Reverse in place"]},
  {"label": "Sliding window", "children": ["Subarray / substring", "Size k ya condition"]},
  {"label": "Prefix sum", "children": ["Range sum jaldi", "Subarray sum = k"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Brute force socho aur uska Big-O batao", "kind": "start"},
  {"id": "b", "label": "Bottleneck kya hai? (dobara dhoondhna?)"},
  {"id": "c", "label": "Sahi tool: hash map / two pointers / window"},
  {"id": "d", "label": "Optimised code + naya Big-O", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Interview ka tareeka",
 "body": "Pehle brute force bolo (O(n²)), phir improve karo. Interviewer ko yahi soch dekhni hai. Code ke baad ek chhote example pe dry run karo aur edge cases batao: khaali list, ek element, duplicates, negative numbers."
}
```

## H – Haath se karo
**Worked example.** "Do strings anagram hain?" ("listen", "silent")
```python
def is_anagram(a, b):
    return Counter(a) == Counter(b)   # O(n)
```

**Aapki baari.**
1. List ko ulta karo (two pointers, nayi list ke bina).
2. String mein pehla non-repeating character.
3. Sabse lamba substring bina repeating character ke (sliding window + set).
4. Har solution ka time aur space Big-O likho.

## J – Summary
- Big-O: O(1) < O(log n) < O(n) < O(n log n) < O(n²).
- list: index / append O(1), insert(0) / in O(n); string immutable → join.
- dict / set = O(1) lookup: Two Sum, frequency, duplicates.
- Two pointers (sorted), sliding window (subarray), brute force → optimise.
## O – Aage kya
Agla module: **Recursion**.
===en===
## S – Story: the code ran, but time limit exceeded
In a coding test, Aditya wrote "Two Sum" (two numbers in a list that add up to a target) with two loops. Small tests passed; the big test (1 lakh numbers) gave "Time Limit Exceeded". With a dictionary (hash map), the same question took one loop. DSA isn't only about the right answer; it's about a fast answer.

**After this lesson you'll understand Big-O (time and space), list and string operations, two pointers, sliding windows, and solving problems fast with dicts / sets (hashing).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "My code was right, and it still failed!"},
  {"character": "guru", "mood": "explaining", "say": "Two nested loops = n × n. 1 lakh squared = 10 billion steps."},
  {"character": "chintu", "mood": "thinking", "say": "So what do I do?"},
  {"character": "guru", "mood": "happy", "say": "Remember what you've seen in a dict. One loop, O(n)."}
 ]
}
```

## A – Analogy: a paper diary vs contact search
To find a name in a paper diary, you turn every page (O(n)). In your phone's contacts you type the name and it appears at once (hashing, roughly O(1)). The right data structure = the right tool.

## M – Chunk 1: Big-O
| Big-O | Name | Example | Steps at n = 1,00,000 (approx.) |
|---|---|---|---|
| O(1) | Constant | dict lookup, list[i] | 1 |
| O(log n) | Logarithmic | Binary search | 17 |
| O(n) | Linear | One loop | 1 lakh |
| O(n log n) | | Sorting | 17 lakh |
| O(n²) | Quadratic | Two nested loops | 10 billion (very slow) |

Space complexity = extra memory. In interviews, always say: "Time O(n), space O(n)."

## M – Chunk 2: List and string operations
| Operation | Code | Time |
|---|---|---|
| Read by index | a[i] | O(1) |
| Add at the end | a.append(x) | O(1) |
| Insert / remove in the middle | a.insert(0, x), a.pop(0) | O(n) |
| Search | x in a | O(n) |
| Slice | a[1:4], s[::-1] (reverse) | O(k) |
| Sort | a.sort(), sorted(a) | O(n log n) |

Strings can't change (immutable): `s += ch` in a loop is slow; collect pieces in a list and use `"".join(parts)`.

## M – Chunk 3: Hashing: dict and set
```python
# Two Sum: O(n)
def two_sum(nums, target):
    seen = {}                       # value → index
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return [seen[need], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # [0, 1]

# Frequency count
from collections import Counter
print(Counter("banana"))            # {'a': 3, 'n': 2, 'b': 1}

# Any duplicate?
def has_duplicate(nums):
    return len(set(nums)) != len(nums)
```

## M – Chunk 4: Two pointers and sliding windows
```python
# Two pointers: a pair in a sorted list that adds up to the target
def pair_sum_sorted(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        s = a[l] + a[r]
        if s == target:
            return a[l], a[r]
        if s < target:
            l += 1
        else:
            r -= 1
    return None

# Sliding window: max sum of a window of size k
def max_sum_k(a, k):
    window = sum(a[:k])
    best = window
    for i in range(k, len(a)):
        window += a[i] - a[i - k]   # add the new, drop the old
        best = max(best, window)
    return best
```

```mindmap
{
 "center": "Spot the pattern",
 "branches": [
  {"label": "Hash map", "children": ["Pair / complement", "Frequency, anagram", "Duplicates"]},
  {"label": "Two pointers", "children": ["Sorted array", "Palindrome", "Reverse in place"]},
  {"label": "Sliding window", "children": ["Subarray / substring", "Size k or a condition"]},
  {"label": "Prefix sum", "children": ["Fast range sums", "Subarray sum = k"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Think of the brute force and state its Big-O", "kind": "start"},
  {"id": "b", "label": "What's the bottleneck? (searching again?)"},
  {"id": "c", "label": "The right tool: hash map / two pointers / window"},
  {"id": "d", "label": "Optimised code + the new Big-O", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "The interview approach",
 "body": "State the brute force first (O(n²)), then improve it. That's the thinking the interviewer wants to see. After coding, dry-run a small example and mention edge cases: empty list, one element, duplicates, negative numbers."
}
```

## H – Hands-on
**Worked example.** "Are two strings anagrams?" ("listen", "silent")
```python
def is_anagram(a, b):
    return Counter(a) == Counter(b)   # O(n)
```

**Your turn.**
1. Reverse a list (two pointers, without a new list).
2. The first non-repeating character in a string.
3. The longest substring without repeating characters (sliding window + set).
4. Write the time and space Big-O for each solution.

## J – Summary
- Big-O: O(1) < O(log n) < O(n) < O(n log n) < O(n²).
- list: index / append O(1), insert(0) / in O(n); strings are immutable → join.
- dict / set = O(1) lookup: Two Sum, frequency, duplicates.
- Two pointers (sorted), sliding window (subarrays), brute force → optimise.
## O – What's next
Next module: **Recursion**.
===cheat-hi===
**Arrays · Hashing**

- O(1) < O(log n) < O(n) < O(n log n) < O(n²)
- dict / set lookup O(1) · x in list O(n)
- Two Sum: seen = {} ek loop
- Sorted → two pointers · Subarray → sliding window
- Brute force → bottleneck → optimise
===cheat-en===
**Arrays · Hashing**

- O(1) < O(log n) < O(n) < O(n log n) < O(n²)
- dict / set lookup O(1) · x in list O(n)
- Two Sum: seen = {} in one loop
- Sorted → two pointers · Subarray → sliding window
- Brute force → bottleneck → optimise
===questions===
Q: Do nested loops wale code ka time complexity? || The time complexity of code with two nested loops?
- O(n) || O(n)
* O(n²) || O(n²)
- O(log n) || O(log n)
> Har element ke liye poora loop dobara: n × n. || A full loop again for each element: n × n.

Q: "x in my_dict" lagbhag kitna time leta hai? || Roughly how long does "x in my_dict" take?
* O(1) || O(1)
- O(n) || O(n)
- O(n²) || O(n²)
> Dict aur set hashing se lagbhag constant time mein dhoondhte hain. || Dicts and sets use hashing to search in about constant time.

Q: "Size k wale subarray ka max sum" ke liye best pattern? || The best pattern for "max sum of a subarray of size k"?
- Do nested loops || Two nested loops
* Sliding window || Sliding window
- Recursion || Recursion
> Window mein naya element jodo, purana hatao: O(n). || Add the new element to the window and drop the old: O(n).

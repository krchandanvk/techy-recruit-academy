---
title: Recursion: function jo khud ko bulaye
type: text
minutes: 14
free: false
---
===hi===
## S – Story: folder ke andar folder
Nikhil ko ek folder ke andar saari files ginni thi, par andar folders the, unke andar aur folders. Kitne level, pata nahi. Loop se uljha. Recursion se ek chhota function: "is folder ki files gino, aur har sub-folder pe yahi function chalao." Trees, graphs aur backtracking sab isi soch pe chalte hain.

**Is lesson ke baad aap base case aur recursive case, call stack, factorial / Fibonacci, memoization, aur backtracking (subsets, permutations) ka basic pattern seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Function khud ko bulayega? Infinite nahi ho jaayega?"},
  {"character": "guru", "mood": "explaining", "say": "Agar rukne ki condition (base case) na ho to haan. Wahi sabse zaroori hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur har baar problem chhoti?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Har call chhoti problem, jab tak base case na aa jaaye."}
 ]
}
```

## A – Analogy: Russian dolls (matryoshka)
Doll kholo, andar chhoti doll; use kholo, aur chhoti. Sabse chhoti doll khulti nahi: wahi base case. Phir wapas band karte jaate ho: yahi return ka safar hai.

## M – Chunk 1: Recursion ke do hisse
```python
def factorial(n):
    if n <= 1:              # base case: yahan ruko
        return 1
    return n * factorial(n - 1)   # recursive case: chhoti problem

print(factorial(5))   # 120
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "factorial(4) = 4 × factorial(3)", "kind": "start"},
  {"id": "b", "label": "factorial(3) = 3 × factorial(2)"},
  {"id": "c", "label": "factorial(2) = 2 × factorial(1)"},
  {"id": "d", "label": "factorial(1) = 1 (base case)"},
  {"id": "e", "label": "Wapas: 2 → 6 → 24", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Har call **call stack** pe baithti hai. Base case na ho to stack bhar jaata hai: `RecursionError` (Python ki default limit lagbhag 1000 calls).

## M – Chunk 2: Fibonacci aur memoization
```python
# Seedha recursion: O(2^n), bahut slow
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

# Memoization: jo nikaal liya, yaad rakho → O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_fast(n):
    if n < 2:
        return n
    return fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(50))   # 12586269025, turant
```
Memoization + recursion = **Dynamic Programming** ki shuruaat.

## M – Chunk 3: Classic recursion problems
| Problem | Base case | Recursive step |
|---|---|---|
| Sum of list | Khaali list → 0 | a[0] + sum(a[1:]) |
| Power x^n | n == 0 → 1 | x × power(x, n - 1); fast: half karke |
| Reverse string | len ≤ 1 → s | reverse(s[1:]) + s[0] |
| Palindrome | len ≤ 1 → True | s[0] == s[-1] and pal(s[1:-1]) |
| Binary search | low > high → -1 | Aadhe hisse mein dhoondo |

## M – Chunk 4: Backtracking: saare options aazmana
```python
# Saare subsets
def subsets(nums):
    result = []
    def go(i, path):
        if i == len(nums):          # base case
            result.append(path[:])
            return
        path.append(nums[i])        # choose
        go(i + 1, path)
        path.pop()                  # un-choose (backtrack)
        go(i + 1, path)             # skip
    go(0, [])
    return result

print(subsets([1, 2, 3]))   # 8 subsets
```

```mindmap
{
 "center": "Recursion soch",
 "branches": [
  {"label": "Base case", "children": ["Sabse chhoti problem", "Pehle likho"]},
  {"label": "Chhoti problem", "children": ["n → n-1", "List → baaki list"]},
  {"label": "Memoization", "children": ["Repeat calls bachao", "lru_cache / dict"]},
  {"label": "Backtracking", "children": ["Choose", "Explore", "Un-choose"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Recursion likhne ka formula",
 "body": "1) Function exactly kya lautata hai, ek line mein likho. 2) Sabse chhota input ka jawab (base case). 3) Maan lo chhoti problem ka jawab mil gaya: usse badi problem kaise banegi? Tree ke paper pe 3-4 calls bana ke dry run karo."
}
```

## H – Haath se karo
**Worked example.** "Number ke digits ka sum, recursion se."
```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(4729))   # 22
```

**Aapki baari.**
1. Recursion se list ka sum aur max.
2. Recursion se string palindrome check.
3. Fast power: x^n ko O(log n) mein (n even ho to x^(n/2) ka square).
4. "abc" ke saare permutations (backtracking).

## J – Summary
- Base case + chhoti problem wala recursive case.
- Call stack; base case nahi to RecursionError.
- Fibonacci: seedha O(2^n), memoization se O(n) (DP ki shuruaat).
- Backtracking: choose → explore → un-choose (subsets, permutations).
## O – Aage kya
Agla module: **Linked list, stack aur queue**.
===en===
## S – Story: folders inside folders
Nikhil had to count all the files inside a folder, but it had folders inside, and more folders inside those. How many levels? Unknown. Loops got messy. With recursion it was one short function: "count this folder's files, and run the same function on each sub-folder." Trees, graphs and backtracking all run on this idea.

**After this lesson you'll know base cases and recursive cases, the call stack, factorial / Fibonacci, memoization, and the basic backtracking pattern (subsets, permutations).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "A function calls itself? Won't it run forever?"},
  {"character": "guru", "mood": "explaining", "say": "Yes, if there's no stopping condition (base case). That's the most important part."},
  {"character": "chintu", "mood": "surprised", "say": "And the problem gets smaller each time?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. Each call is a smaller problem, until the base case arrives."}
 ]
}
```

## A – Analogy: Russian dolls (matryoshka)
Open a doll and there's a smaller one inside; open that, and a smaller one still. The smallest doll doesn't open: that's the base case. Then you close them back up: that's the journey of the returns.

## M – Chunk 1: The two parts of recursion
```python
def factorial(n):
    if n <= 1:              # base case: stop here
        return 1
    return n * factorial(n - 1)   # recursive case: a smaller problem

print(factorial(5))   # 120
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "factorial(4) = 4 × factorial(3)", "kind": "start"},
  {"id": "b", "label": "factorial(3) = 3 × factorial(2)"},
  {"id": "c", "label": "factorial(2) = 2 × factorial(1)"},
  {"id": "d", "label": "factorial(1) = 1 (base case)"},
  {"id": "e", "label": "Back up: 2 → 6 → 24", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Each call sits on the **call stack**. Without a base case the stack fills up: `RecursionError` (Python's default limit is about 1000 calls).

## M – Chunk 2: Fibonacci and memoization
```python
# Plain recursion: O(2^n), very slow
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

# Memoization: remember what you've computed → O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_fast(n):
    if n < 2:
        return n
    return fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(50))   # 12586269025, instantly
```
Memoization + recursion = the start of **Dynamic Programming**.

## M – Chunk 3: Classic recursion problems
| Problem | Base case | Recursive step |
|---|---|---|
| Sum of a list | Empty list → 0 | a[0] + sum(a[1:]) |
| Power x^n | n == 0 → 1 | x × power(x, n - 1); fast: by halving |
| Reverse a string | len ≤ 1 → s | reverse(s[1:]) + s[0] |
| Palindrome | len ≤ 1 → True | s[0] == s[-1] and pal(s[1:-1]) |
| Binary search | low > high → -1 | Search in one half |

## M – Chunk 4: Backtracking: trying every option
```python
# All subsets
def subsets(nums):
    result = []
    def go(i, path):
        if i == len(nums):          # base case
            result.append(path[:])
            return
        path.append(nums[i])        # choose
        go(i + 1, path)
        path.pop()                  # un-choose (backtrack)
        go(i + 1, path)             # skip
    go(0, [])
    return result

print(subsets([1, 2, 3]))   # 8 subsets
```

```mindmap
{
 "center": "Recursive thinking",
 "branches": [
  {"label": "Base case", "children": ["The smallest problem", "Write it first"]},
  {"label": "Smaller problem", "children": ["n → n-1", "List → the rest of the list"]},
  {"label": "Memoization", "children": ["Avoid repeat calls", "lru_cache / dict"]},
  {"label": "Backtracking", "children": ["Choose", "Explore", "Un-choose"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "A formula for writing recursion",
 "body": "1) Write in one line exactly what the function returns. 2) The answer for the smallest input (the base case). 3) Assume you have the answer to the smaller problem: how does it build the bigger one? Dry-run 3-4 calls as a tree on paper."
}
```

## H – Hands-on
**Worked example.** "The sum of a number's digits, with recursion."
```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(4729))   # 22
```

**Your turn.**
1. The sum and max of a list, with recursion.
2. A string palindrome check, with recursion.
3. Fast power: x^n in O(log n) (if n is even, square x^(n/2)).
4. All permutations of "abc" (backtracking).

## J – Summary
- Base case + a recursive case with a smaller problem.
- The call stack; no base case → RecursionError.
- Fibonacci: plain O(2^n), with memoization O(n) (the start of DP).
- Backtracking: choose → explore → un-choose (subsets, permutations).
## O – What's next
Next module: **Linked lists, stacks and queues**.
===cheat-hi===
**Recursion**

- Base case pehle · phir chhoti problem
- Call stack · RecursionError
- Memoization: @lru_cache → O(2^n) se O(n)
- Backtracking: choose → explore → un-choose
- Paper pe call tree dry run
===cheat-en===
**Recursion**

- Base case first · then a smaller problem
- Call stack · RecursionError
- Memoization: @lru_cache → O(2^n) to O(n)
- Backtracking: choose → explore → un-choose
- Dry-run the call tree on paper
===questions===
Q: Recursion mein base case kyun zaroori hai? || Why is a base case essential in recursion?
* Calls ko rokne ke liye, warna RecursionError || To stop the calls, otherwise RecursionError
- Code chhota karne ke liye || To make the code shorter
- Speed badhane ke liye || To increase speed
> Bina base case function khud ko hamesha bulata rahega. || Without a base case the function calls itself forever.

Q: Memoization se Fibonacci ka time complexity? || Fibonacci's time complexity with memoization?
- O(2^n) || O(2^n)
* O(n) || O(n)
- O(n²) || O(n²)
> Har fib(k) ek hi baar calculate hota hai. || Each fib(k) is calculated only once.

Q: Backtracking ka pattern? || The backtracking pattern?
- Sort → search || Sort → search
* Choose → explore → un-choose || Choose → explore → un-choose
- Push → pop || Push → pop
> Ek option chuno, aage badho, wapas aake option hatao aur agla try karo. || Choose an option, go deeper, come back, remove it and try the next.

---
title: 100 interview problems: plan aur strategy
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 400 problems, phir bhi fail
Karthik ne 400 problems solve kiye, par interview mein naya sawaal aaya aur woh atak gaya. Usne random problems ratte the, patterns nahi samjhe the. Uski dost Ananya ne 100 problems pattern-wise kiye, har ek ke baad likha "kaunsa pattern, kyun". Naye sawaal mein bhi pattern pehchan liya aur offer mil gaya.

**Is lesson ke baad aap 100 problems ka pattern-wise plan, ek problem solve karne ka 6-step framework, interview mein bolne ka tareeka, aur campus / coding test ki taiyari seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Kitne problems karun? 500? 1000?"},
  {"character": "guru", "mood": "explaining", "say": "Ginti nahi, patterns. 100 achhe problems, har ek samajh ke."},
  {"character": "chintu", "mood": "surprised", "say": "Aur interview mein chup rehna theek hai?"},
  {"character": "guru", "mood": "happy", "say": "Nahi! Bolke socho. Interviewer aapki soch hire karta hai."}
 ]
}
```

## A – Analogy: gym ka workout plan
Roz random machines pe jaane se body nahi banti. Plan chahiye: chest day, leg day, aur dheere-dheere weight badhana. DSA practice bhi pattern-wise aur level-wise honi chahiye.

## M – Chunk 1: 100 problems ka pattern plan
| Pattern | Problems | Examples |
|---|---|---|
| Arrays aur hashing | 15 | Two Sum, duplicates, anagram groups, top k frequent |
| Two pointers | 8 | Pair sum sorted, container with most water, 3Sum |
| Sliding window | 8 | Max sum k, longest substring without repeat |
| Stack / queue | 8 | Valid parentheses, next greater, min stack |
| Linked list | 8 | Reverse, middle, cycle, merge two lists |
| Binary search | 8 | First / last position, rotated array, sqrt |
| Recursion / backtracking | 10 | Subsets, permutations, combination sum |
| Trees | 12 | Traversals, height, BST validate, LCA |
| Graphs | 8 | Islands, BFS shortest path, course schedule |
| Basic DP | 10 | Climbing stairs, house robber, coin change, LCS |
| Strings / maths | 5 | Palindrome, reverse words, primes, GCD |

Platforms: **LeetCode**, **GeeksforGeeks**, **HackerRank**, **CodeChef** (free problems kaafi).

## M – Chunk 2: Ek problem solve karne ka framework
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "1. Sawaal dobara bolo, input / output aur constraints poochho", "kind": "start"},
  {"id": "b", "label": "2. 2 examples + edge cases haath se"},
  {"id": "c", "label": "3. Brute force aur uska Big-O"},
  {"id": "d", "label": "4. Pattern pehchano, optimise karo"},
  {"id": "e", "label": "5. Saaf code likho, bolte hue"},
  {"id": "f", "label": "6. Dry run + edge cases + final Big-O", "kind": "end"}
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

**Constraints se pattern ka hint:** n ≤ 20 → backtracking chalega; n ≤ 10⁴ → O(n²) chal sakta hai; n ≤ 10⁵ ya zyada → O(n log n) ya O(n) chahiye.

## M – Chunk 3: Basic DP ka idea
DP = recursion + memoization, ya table bharna (bottom-up).
```python
# Climbing stairs: 1 ya 2 step; n steps tak kitne tareeke?
def climb(n):
    a, b = 1, 1          # ways(0), ways(1)
    for _ in range(n - 1):
        a, b = b, a + b
    return b

print(climb(5))   # 8
```
DP kab: "kitne tareeke", "minimum / maximum", aur chhote sub-problems baar-baar repeat hon.

## M – Chunk 4: Interview aur coding test strategy
```mindmap
{
 "center": "Placement taiyari",
 "branches": [
  {"label": "Practice", "children": ["Roz 2-3 problems", "Pattern-wise", "Hafte mein revision"]},
  {"label": "Notes", "children": ["Har problem: pattern + trick", "Galti ka log"]},
  {"label": "Interview", "children": ["Bolke socho", "Clarify karo", "Hint ko accept karo"]},
  {"label": "Coding test", "children": ["Aasaan pehle", "Edge cases", "Time dekhte raho"]}
 ]
}
```

- **12 hafte ka plan:** hafte 1-2 basics + arrays; 3-4 two pointers, window, stack; 5-6 linked list, binary search; 7-8 recursion, trees; 9-10 graphs, DP; 11-12 mixed mock tests.
- **GitHub:** har problem ek file, upar comment mein link, pattern aur Big-O. Recruiter ko consistency dikhti hai.
- **Mock interview:** dost ke saath ya Pramp jaisi free sites; timer lagao.
- **Honest raho:** solution na aaye to brute force batao aur soch share karo. Kisi aur ka code apna batana galat hai.

```callout
{
 "kind": "remember",
 "title": "Galti ka log sabse kaam ka notebook hai",
 "body": "Har galti likho: 'off-by-one in binary search', 'seen set bhool gaya', 'khaali list check nahi kiya'. Interview se pehle sirf yahi log padho. Same galti dobara nahi hogi."
}
```

## H – Haath se karo
**Worked example (framework).** "Array mein sabse lamba consecutive sequence" ([100, 4, 200, 1, 3, 2] → 4):
1. Clarify: sorted nahi, duplicates ho sakte hain. 2. Example: 1,2,3,4 → 4. 3. Brute: sort karo, O(n log n). 4. Pattern: set; sirf sequence ke start (x - 1 set mein nahi) se ginna shuru. 5. Code:
```python
def longest_consecutive(nums):
    s, best = set(nums), 0
    for x in s:
        if x - 1 not in s:
            length = 1
            while x + length in s:
                length += 1
            best = max(best, length)
    return best
```
6. Big-O: O(n) time, O(n) space; edge case: khaali list → 0.

**Aapki baari.**
1. 100 problems ki list banao (upar ki table ke hisaab se) aur ek tracking sheet: problem, pattern, status, galti.
2. Is hafte arrays / hashing ke pehle 10 problems karo, framework ke saath.
3. GitHub repo banao: dsa-100-python.
4. Dost ke saath ek 30-minute mock interview.

## J – Summary
- 100 problems, 11 patterns: ginti se zyada samajh.
- 6-step framework: clarify → examples → brute force → optimise → code → dry run.
- Constraints se pattern; DP = repeat sub-problems + memo / table.
- 12-week plan, GitHub, galti ka log, mock interviews.
## O – Aage kya
Agla lesson: **Mini projects** aur phir **Capstone**: 100 solved problems GitHub pe.
===en===
## S – Story: 400 problems, and still failing
Karthik solved 400 problems, but in the interview a new question came up and he got stuck. He had memorised random problems without understanding the patterns. His friend Ananya did 100 problems pattern by pattern and wrote after each one "which pattern, and why". She spotted the pattern even in a new question and got the offer.

**After this lesson you'll have a pattern-wise plan for 100 problems, a 6-step framework for solving a problem, a way to talk in interviews, and a plan for campus / coding-test prep.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "How many problems should I do? 500? 1000?"},
  {"character": "guru", "mood": "explaining", "say": "Not a count, patterns. 100 good problems, each one understood."},
  {"character": "chintu", "mood": "surprised", "say": "And is it fine to stay quiet in the interview?"},
  {"character": "guru", "mood": "happy", "say": "No! Think aloud. The interviewer hires your thinking."}
 ]
}
```

## A – Analogy: a gym workout plan
Going to random machines every day doesn't build your body. You need a plan: chest day, leg day, and slowly increasing the weight. DSA practice should also go pattern by pattern and level by level.

## M – Chunk 1: The pattern plan for 100 problems
| Pattern | Problems | Examples |
|---|---|---|
| Arrays and hashing | 15 | Two Sum, duplicates, group anagrams, top k frequent |
| Two pointers | 8 | Pair sum sorted, container with most water, 3Sum |
| Sliding window | 8 | Max sum k, longest substring without repeats |
| Stack / queue | 8 | Valid parentheses, next greater, min stack |
| Linked list | 8 | Reverse, middle, cycle, merge two lists |
| Binary search | 8 | First / last position, rotated array, sqrt |
| Recursion / backtracking | 10 | Subsets, permutations, combination sum |
| Trees | 12 | Traversals, height, validate BST, LCA |
| Graphs | 8 | Islands, BFS shortest path, course schedule |
| Basic DP | 10 | Climbing stairs, house robber, coin change, LCS |
| Strings / maths | 5 | Palindrome, reverse words, primes, GCD |

Platforms: **LeetCode**, **GeeksforGeeks**, **HackerRank**, **CodeChef** (plenty of free problems).

## M – Chunk 2: A framework for solving a problem
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "1. Restate the question, ask about input / output and constraints", "kind": "start"},
  {"id": "b", "label": "2. 2 examples + edge cases by hand"},
  {"id": "c", "label": "3. Brute force and its Big-O"},
  {"id": "d", "label": "4. Spot the pattern, optimise"},
  {"id": "e", "label": "5. Write clean code, talking as you go"},
  {"id": "f", "label": "6. Dry run + edge cases + final Big-O", "kind": "end"}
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

**Constraints hint at the pattern:** n ≤ 20 → backtracking works; n ≤ 10⁴ → O(n²) may work; n ≤ 10⁵ or more → you need O(n log n) or O(n).

## M – Chunk 3: The idea of basic DP
DP = recursion + memoization, or filling a table (bottom-up).
```python
# Climbing stairs: 1 or 2 steps; how many ways to reach n steps?
def climb(n):
    a, b = 1, 1          # ways(0), ways(1)
    for _ in range(n - 1):
        a, b = b, a + b
    return b

print(climb(5))   # 8
```
When DP: "how many ways", "minimum / maximum", and small sub-problems that repeat.

## M – Chunk 4: Interview and coding-test strategy
```mindmap
{
 "center": "Placement prep",
 "branches": [
  {"label": "Practice", "children": ["2-3 problems a day", "Pattern by pattern", "Weekly revision"]},
  {"label": "Notes", "children": ["Each problem: pattern + trick", "A mistake log"]},
  {"label": "Interview", "children": ["Think aloud", "Clarify", "Accept hints"]},
  {"label": "Coding test", "children": ["Easy ones first", "Edge cases", "Watch the clock"]}
 ]
}
```

- **A 12-week plan:** weeks 1-2 basics + arrays; 3-4 two pointers, window, stack; 5-6 linked lists, binary search; 7-8 recursion, trees; 9-10 graphs, DP; 11-12 mixed mock tests.
- **GitHub:** one file per problem, with the link, pattern and Big-O in a comment at the top. Recruiters see the consistency.
- **Mock interviews:** with a friend or free sites like Pramp; use a timer.
- **Be honest:** if the solution doesn't come, give the brute force and share your thinking. Passing off someone else's code as yours is wrong.

```callout
{
 "kind": "remember",
 "title": "A mistake log is your most useful notebook",
 "body": "Write down every mistake: 'off-by-one in binary search', 'forgot the seen set', 'didn't check for an empty list'. Before an interview, read only this log. You won't repeat the same mistake."
}
```

## H – Hands-on
**Worked example (the framework).** "The longest consecutive sequence in an array" ([100, 4, 200, 1, 3, 2] → 4):
1. Clarify: not sorted, may have duplicates. 2. Example: 1,2,3,4 → 4. 3. Brute force: sort, O(n log n). 4. Pattern: a set; start counting only from the start of a sequence (x - 1 not in the set). 5. Code:
```python
def longest_consecutive(nums):
    s, best = set(nums), 0
    for x in s:
        if x - 1 not in s:
            length = 1
            while x + length in s:
                length += 1
            best = max(best, length)
    return best
```
6. Big-O: O(n) time, O(n) space; edge case: empty list → 0.

**Your turn.**
1. Make your list of 100 problems (following the table above) and a tracking sheet: problem, pattern, status, mistake.
2. This week, do the first 10 arrays / hashing problems using the framework.
3. Create a GitHub repo: dsa-100-python.
4. A 30-minute mock interview with a friend.

## J – Summary
- 100 problems, 11 patterns: understanding beats counting.
- The 6-step framework: clarify → examples → brute force → optimise → code → dry run.
- Constraints hint at the pattern; DP = repeating sub-problems + memo / table.
- A 12-week plan, GitHub, a mistake log, mock interviews.
## O – What's next
Next lesson: **Mini projects**, then the **Capstone**: 100 solved problems on GitHub.
===cheat-hi===
**100 problems plan**

- 11 patterns: hashing, 2 pointers, window, stack, LL, binary search, recursion, trees, graphs, DP, strings
- Clarify → examples → brute → optimise → code → dry run
- n ≤ 20 backtrack · n ≤ 10⁵ → O(n log n)
- DP = repeat sub-problems + memo
- Galti ka log + GitHub + mocks
===cheat-en===
**100 problems plan**

- 11 patterns: hashing, 2 pointers, window, stack, LL, binary search, recursion, trees, graphs, DP, strings
- Clarify → examples → brute → optimise → code → dry run
- n ≤ 20 backtrack · n ≤ 10⁵ → O(n log n)
- DP = repeating sub-problems + memo
- Mistake log + GitHub + mocks
===questions===
Q: Constraint n ≤ 10⁵ ho to kaunsa solution chahiye? || If the constraint is n ≤ 10⁵, which solution do you need?
- O(n²) chalega || O(n²) is fine
* O(n log n) ya O(n) || O(n log n) or O(n)
- O(2^n) || O(2^n)
> 10⁵ ka square 10¹⁰ hai: time limit mein nahi chalega. || 10⁵ squared is 10¹⁰: it won't fit in the time limit.

Q: Interview mein solution turant na aaye to? || What if the solution doesn't come at once in an interview?
* Brute force batao aur bolke socho || State the brute force and think aloud
- Chup-chap baithe raho || Sit silently
- Kahin se copy karke batao || Copy it from somewhere
> Interviewer aapki soch dekhta hai; brute force se shuru karna sahi hai. || The interviewer watches your thinking; starting with brute force is right.

Q: DP kab use karte hain? || When do you use DP?
- Jab data sorted ho || When the data is sorted
* Jab chhote sub-problems baar-baar repeat hon || When small sub-problems repeat
- Jab graph mein cycle ho || When a graph has a cycle
> Repeat sub-problems ko memo / table se ek baar solve karo. || Solve repeating sub-problems once with a memo / table.

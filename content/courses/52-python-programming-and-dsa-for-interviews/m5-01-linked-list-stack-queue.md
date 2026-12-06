---
title: Linked list, stack aur queue
type: text
minutes: 15
free: false
---
===hi===
## S – Story: browser ka back button
Interview mein Priya se poochha: "Browser ka back button kaise kaam karta hai?" Usne socha, phir kaha: "Har visited page ek stack pe push hota hai; back dabane pe pop." Interviewer muskuraya: agla sawaal "valid parentheses", wahi stack. Yeh data structures roz ke software mein chhupe hain.

**Is lesson ke baad aap stack (LIFO), queue (FIFO), deque, linked list ke node aur pointers, aur in par classic interview problems seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Python mein list hai na, stack ki kya zarurat?"},
  {"character": "guru", "mood": "explaining", "say": "List hi stack ban jaati hai: append aur pop. Bas rule follow karna hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur linked list?"},
  {"character": "guru", "mood": "happy", "say": "Interview favourite. Pointers ki soch usi se aati hai."}
 ]
}
```

## A – Analogy: plates, line aur train
- **Stack** = shaadi mein plates ka dher: upar wali pehle uthti hai (Last In, First Out).
- **Queue** = ticket counter ki line: jo pehle aaya, pehle gaya (First In, First Out).
- **Linked list** = train ke dibbe: har dibba agle se juda; beech mein dibba jodna aasaan, par 10th dibba tak chal ke jaana padta hai.

## M – Chunk 1: Stack
```python
stack = []
stack.append("home")     # push
stack.append("about")
print(stack.pop())       # "about" (sabse upar wala)
print(stack[-1])         # peek: "home"

def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []
    for ch in s:
        if ch in "([{":
            st.append(ch)
        elif not st or st.pop() != pairs[ch]:
            return False
    return not st

print(is_valid("({[]})"), is_valid("(]"))   # True False
```
Use: undo, back button, brackets check, expression evaluate, DFS.

## M – Chunk 2: Queue aur deque
```python
from collections import deque
q = deque()
q.append("A")            # enqueue
q.append("B")
print(q.popleft())       # "A": O(1)
```
List ka `pop(0)` O(n) hai; queue ke liye hamesha `deque`. Use: printer jobs, BFS, request handling.

| Structure | Add | Remove | Python |
|---|---|---|---|
| Stack | push (end) | pop (end) | list: append / pop |
| Queue | enqueue (end) | dequeue (front) | deque: append / popleft |
| Deque | dono end | dono end | deque |

## M – Chunk 3: Linked list
```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

# 1 → 2 → 3
head = Node(1, Node(2, Node(3)))

def print_list(head):
    cur = head
    while cur:
        print(cur.val, end=" → ")
        cur = cur.next
    print("None")

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "head: 1", "kind": "start"},
  {"id": "b", "label": "2"},
  {"id": "c", "label": "3"},
  {"id": "d", "label": "None", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b", "label": "next"},
  {"from": "b", "to": "c", "label": "next"},
  {"from": "c", "to": "d", "label": "next"}
 ]
}
```

| Operation | Array / list | Linked list |
|---|---|---|
| i-th element | O(1) | O(n) |
| Shuru mein jodna | O(n) | O(1) |
| Node pata ho to beech mein jodna | O(n) | O(1) |

## M – Chunk 4: Classic interview patterns
```mindmap
{
 "center": "Linear structures",
 "branches": [
  {"label": "Stack", "children": ["Valid parentheses", "Next greater element", "Min stack"]},
  {"label": "Queue", "children": ["BFS", "Sliding window max (deque)"]},
  {"label": "Linked list", "children": ["Reverse", "Middle node", "Cycle detect"]},
  {"label": "Fast-slow pointers", "children": ["Slow 1 step, fast 2", "Middle aur cycle"]}
 ]
}
```

```python
# Middle node: slow-fast pointers
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow

# Cycle hai? (Floyd)
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False
```

```callout
{
 "kind": "tip",
 "title": "Linked list mein galti se bachna",
 "body": "Hamesha socho: khaali list (head = None), ek node, do node. Pointer badalne se pehle next ko variable mein save karo, warna baaki list kho jaayegi. Paper pe dabbe aur teer bana ke dry run karo."
}
```

## H – Haath se karo
**Worked example.** "Next greater element" ([4, 5, 2, 25] → [5, 25, 25, -1]):
```python
def next_greater(a):
    res = [-1] * len(a)
    st = []                       # indexes
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            res[st.pop()] = x
        st.append(i)
    return res
```

**Aapki baari.**
1. Stack se string reverse karo.
2. Do stacks se ek queue banao.
3. Linked list mein end se n-th node hatao (two pointers).
4. Do sorted linked lists ko merge karo.

## J – Summary
- Stack = LIFO (list append / pop); queue = FIFO (deque append / popleft).
- Linked list: Node(val, next); index O(n), shuru mein jodna O(1).
- Patterns: brackets, next greater, reverse, middle, cycle (fast-slow).
- Edge cases: khaali, ek node; next pehle save karo.
## O – Aage kya
Agla module: **Trees aur graphs ke basics**.
===en===
## S – Story: the browser's back button
In an interview Priya was asked: "How does the browser's back button work?" She thought, then said: "Each visited page is pushed onto a stack; pressing back pops it." The interviewer smiled: the next question was "valid parentheses", the same stack. These data structures hide inside everyday software.

**After this lesson you'll know stacks (LIFO), queues (FIFO), deques, linked-list nodes and pointers, and the classic interview problems on them.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Python has lists, so why do we need stacks?"},
  {"character": "guru", "mood": "explaining", "say": "A list becomes a stack: append and pop. You just follow the rule."},
  {"character": "chintu", "mood": "surprised", "say": "And linked lists?"},
  {"character": "guru", "mood": "happy", "say": "An interview favourite. That's where pointer thinking comes from."}
 ]
}
```

## A – Analogy: plates, a queue and a train
- **Stack** = a pile of plates at a wedding: the top one is taken first (Last In, First Out).
- **Queue** = a ticket counter line: first come, first served (First In, First Out).
- **Linked list** = train coaches: each coach is coupled to the next; adding one in the middle is easy, but you have to walk to reach the 10th coach.

## M – Chunk 1: Stacks
```python
stack = []
stack.append("home")     # push
stack.append("about")
print(stack.pop())       # "about" (the top one)
print(stack[-1])         # peek: "home"

def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []
    for ch in s:
        if ch in "([{":
            st.append(ch)
        elif not st or st.pop() != pairs[ch]:
            return False
    return not st

print(is_valid("({[]})"), is_valid("(]"))   # True False
```
Uses: undo, the back button, bracket checks, evaluating expressions, DFS.

## M – Chunk 2: Queues and deques
```python
from collections import deque
q = deque()
q.append("A")            # enqueue
q.append("B")
print(q.popleft())       # "A": O(1)
```
A list's `pop(0)` is O(n); always use `deque` for queues. Uses: printer jobs, BFS, request handling.

| Structure | Add | Remove | Python |
|---|---|---|---|
| Stack | push (end) | pop (end) | list: append / pop |
| Queue | enqueue (end) | dequeue (front) | deque: append / popleft |
| Deque | both ends | both ends | deque |

## M – Chunk 3: Linked lists
```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

# 1 → 2 → 3
head = Node(1, Node(2, Node(3)))

def print_list(head):
    cur = head
    while cur:
        print(cur.val, end=" → ")
        cur = cur.next
    print("None")

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "head: 1", "kind": "start"},
  {"id": "b", "label": "2"},
  {"id": "c", "label": "3"},
  {"id": "d", "label": "None", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b", "label": "next"},
  {"from": "b", "to": "c", "label": "next"},
  {"from": "c", "to": "d", "label": "next"}
 ]
}
```

| Operation | Array / list | Linked list |
|---|---|---|
| i-th element | O(1) | O(n) |
| Insert at the start | O(n) | O(1) |
| Insert in the middle, node known | O(n) | O(1) |

## M – Chunk 4: Classic interview patterns
```mindmap
{
 "center": "Linear structures",
 "branches": [
  {"label": "Stack", "children": ["Valid parentheses", "Next greater element", "Min stack"]},
  {"label": "Queue", "children": ["BFS", "Sliding window max (deque)"]},
  {"label": "Linked list", "children": ["Reverse", "Middle node", "Detect a cycle"]},
  {"label": "Fast-slow pointers", "children": ["Slow 1 step, fast 2", "Middle and cycle"]}
 ]
}
```

```python
# Middle node: slow-fast pointers
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow

# Is there a cycle? (Floyd)
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False
```

```callout
{
 "kind": "tip",
 "title": "Avoiding linked-list mistakes",
 "body": "Always think about an empty list (head = None), one node, two nodes. Save next in a variable before changing a pointer, or you'll lose the rest of the list. Dry-run with boxes and arrows on paper."
}
```

## H – Hands-on
**Worked example.** "Next greater element" ([4, 5, 2, 25] → [5, 25, 25, -1]):
```python
def next_greater(a):
    res = [-1] * len(a)
    st = []                       # indexes
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            res[st.pop()] = x
        st.append(i)
    return res
```

**Your turn.**
1. Reverse a string with a stack.
2. Build a queue from two stacks.
3. Remove the n-th node from the end of a linked list (two pointers).
4. Merge two sorted linked lists.

## J – Summary
- Stack = LIFO (list append / pop); queue = FIFO (deque append / popleft).
- Linked list: Node(val, next); indexing O(n), inserting at the start O(1).
- Patterns: brackets, next greater, reverse, middle, cycle (fast-slow).
- Edge cases: empty, one node; save next first.
## O – What's next
Next module: **Trees and graph basics**.
===cheat-hi===
**Stack · Queue · Linked list**

- Stack LIFO: append / pop
- Queue FIFO: deque append / popleft (pop(0) nahi)
- Node(val, next) · head
- Reverse: prev, cur, nxt
- Fast-slow: middle aur cycle
===cheat-en===
**Stack · Queue · Linked list**

- Stack LIFO: append / pop
- Queue FIFO: deque append / popleft (not pop(0))
- Node(val, next) · head
- Reverse: prev, cur, nxt
- Fast-slow: middle and cycle
===questions===
Q: Valid parentheses check ke liye kaunsa structure? || Which structure checks valid parentheses?
* Stack || Stack
- Queue || Queue
- Set || Set
> Khulne wala bracket push, band hone pe pop karke match. || Push opening brackets, pop and match on closing ones.

Q: Python mein queue ke liye list.pop(0) kyun nahi? || Why not list.pop(0) for a queue in Python?
- Error deta hai || It raises an error
* O(n) hai; deque.popleft() O(1) hai || It's O(n); deque.popleft() is O(1)
- List mein pop nahi hota || Lists don't have pop
> pop(0) ke baad saare elements khisakte hain. || After pop(0), all elements shift.

Q: Linked list mein cycle kaise detect karte hain? || How do you detect a cycle in a linked list?
- Har node ko print karke || By printing every node
* Slow (1 step) aur fast (2 step) pointer mile to cycle || Slow (1 step) and fast (2 steps) pointers meet if there's a cycle
- List ko sort karke || By sorting the list
> Floyd ka algorithm: cycle ho to fast slow ko pakad leta hai. || Floyd's algorithm: with a cycle, fast catches up with slow.

---
title: Trees aur graphs ke basics
type: text
minutes: 16
free: false
---
===hi===
## S – Story: friend suggestions kaise aate hain?
"People you may know" mein woh log dikhte hain jo aapke dosto ke dost hain. Yeh ek graph hai: har insaan ek node, har dosti ek edge. BFS se 2 kadam door ke log milte hain. Company ka org chart, computer ke folders aur HTML page: yeh sab trees hain. Product companies ke interview mein trees aur graphs ke sawaal pakke aate hain.

**Is lesson ke baad aap binary tree, traversals (inorder, preorder, postorder, level order), BST, graph ko represent karna, aur BFS / DFS seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Trees aur graphs sunke hi darr lagta hai."},
  {"character": "guru", "mood": "explaining", "say": "Tree = folders ke andar folders. Graph = shehar aur sadkein."},
  {"character": "chintu", "mood": "thinking", "say": "Code kitna lamba hoga?"},
  {"character": "guru", "mood": "happy", "say": "Recursion aata hai to 5-6 line. BFS ke liye bas ek queue."}
 ]
}
```

## A – Analogy: family tree aur metro map
Family tree mein upar dada-dadi (root), neeche bachche (children), sabse neeche jinke bachche nahi (leaves). Metro map graph hai: stations (nodes) aur lines (edges); koi bhi station kisi se bhi jud sakta hai, ghoom ke wapas bhi aa sakte ho (cycle).

## M – Chunk 1: Binary tree aur traversals
```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#        1
#       / \
#      2   3
#     / \
#    4   5
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))

def inorder(node):           # left, root, right
    if not node:
        return []
    return inorder(node.left) + [node.val] + inorder(node.right)

def height(node):
    if not node:
        return 0
    return 1 + max(height(node.left), height(node.right))

print(inorder(root))   # [4, 2, 5, 1, 3]
print(height(root))    # 3
```

| Traversal | Order | Example output |
|---|---|---|
| Preorder | root, left, right | 1, 2, 4, 5, 3 |
| Inorder | left, root, right | 4, 2, 5, 1, 3 |
| Postorder | left, right, root | 4, 5, 2, 3, 1 |
| Level order (BFS) | Level by level | 1, 2, 3, 4, 5 |

## M – Chunk 2: Binary Search Tree (BST)
Har node ke left mein chhote, right mein bade values. Isliye search, insert lagbhag O(log n) (balanced ho to). BST ka inorder hamesha sorted aata hai.

```python
def search_bst(node, target):
    while node:
        if target == node.val:
            return True
        node = node.left if target < node.val else node.right
    return False
```

## M – Chunk 3: Graph ko represent karna
```python
# Adjacency list (dict of lists): sabse common
graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"],
}
```
| Term | Matlab |
|---|---|
| Directed / undirected | Edge ek taraf / dono taraf |
| Weighted | Edge pe distance / cost |
| Cycle | Ghoom ke wapas same node |
| Connected component | Aapas mein jude nodes ka group |

## M – Chunk 4: BFS aur DFS
```python
from collections import deque

def bfs(graph, start):
    seen, order = {start}, []
    q = deque([start])
    while q:
        node = q.popleft()
        order.append(node)
        for nb in graph[node]:
            if nb not in seen:
                seen.add(nb)
                q.append(nb)
    return order

def dfs(graph, node, seen=None):
    if seen is None:
        seen = set()
    seen.add(node)
    for nb in graph[node]:
        if nb not in seen:
            dfs(graph, nb, seen)
    return seen

print(bfs(graph, "A"))   # ['A', 'B', 'C', 'D', 'E']
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Start node queue mein, seen mein", "kind": "start"},
  {"id": "b", "label": "Queue se node nikaalo"},
  {"id": "c", "label": "Uske neighbours dekho"},
  {"id": "d", "label": "Jo seen mein nahi: seen + queue mein"},
  {"id": "e", "label": "Queue khaali hone tak repeat", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```mindmap
{
 "center": "BFS ya DFS?",
 "branches": [
  {"label": "BFS (queue)", "children": ["Shortest path (unweighted)", "Level order", "Kitne kadam door"]},
  {"label": "DFS (stack / recursion)", "children": ["Saare raaste", "Connected components", "Cycle detect"]},
  {"label": "Grid problems", "children": ["Number of islands", "4 directions neighbours"]},
  {"label": "Hamesha", "children": ["seen set", "Time O(V + E)"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "seen set bhoolna = infinite loop",
 "body": "Graph mein cycle ho sakti hai. Visited nodes ka set na rakha to BFS / DFS ghoomta rahega. Tree mein cycle nahi hoti, isliye wahan seen ki zarurat nahi. Grid ko bhi graph samjho: har cell ke 4 padosi."
}
```

## H – Haath se karo
**Worked example.** "Number of islands": grid mein 1 = zameen, 0 = paani; jude 1s ke groups gino.
```python
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    def sink(r, c):
        if 0 <= r < rows and 0 <= c < cols and grid[r][c] == "1":
            grid[r][c] = "0"
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                sink(r + dr, c + dc)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count
```

**Aapki baari.**
1. Tree ke saare nodes ka sum aur leaf nodes ki ginti.
2. Level order traversal (queue se), har level alag list mein.
3. Graph mein A se E tak shortest path (kitne edges) BFS se.
4. Check karo ki ek binary tree valid BST hai ya nahi.

## J – Summary
- Tree: root, children, leaves; traversals pre / in / post / level.
- BST: left chhota, right bada; inorder sorted; search ~O(log n).
- Graph: adjacency list; directed, weighted, cycle.
- BFS = queue (shortest path), DFS = recursion / stack; seen set zaroori; O(V + E).
## O – Aage kya
Agla module: **Sorting aur searching**.
===en===
## S – Story: how do friend suggestions work?
"People you may know" shows people who are friends of your friends. That's a graph: each person is a node, each friendship an edge. BFS finds the people 2 steps away. A company org chart, the folders on a computer and an HTML page: these are all trees. Product-company interviews are sure to ask about trees and graphs.

**After this lesson you'll know binary trees, traversals (inorder, preorder, postorder, level order), BSTs, how to represent a graph, and BFS / DFS.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Just hearing 'trees and graphs' scares me."},
  {"character": "guru", "mood": "explaining", "say": "A tree = folders inside folders. A graph = cities and roads."},
  {"character": "chintu", "mood": "thinking", "say": "How long will the code be?"},
  {"character": "guru", "mood": "happy", "say": "If you know recursion, 5-6 lines. For BFS, just a queue."}
 ]
}
```

## A – Analogy: a family tree and a metro map
In a family tree, grandparents are at the top (the root), children below (children), and those with no children at the bottom (leaves). A metro map is a graph: stations (nodes) and lines (edges); any station can connect to any other, and you can loop back (a cycle).

## M – Chunk 1: Binary trees and traversals
```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#        1
#       / \
#      2   3
#     / \
#    4   5
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))

def inorder(node):           # left, root, right
    if not node:
        return []
    return inorder(node.left) + [node.val] + inorder(node.right)

def height(node):
    if not node:
        return 0
    return 1 + max(height(node.left), height(node.right))

print(inorder(root))   # [4, 2, 5, 1, 3]
print(height(root))    # 3
```

| Traversal | Order | Example output |
|---|---|---|
| Preorder | root, left, right | 1, 2, 4, 5, 3 |
| Inorder | left, root, right | 4, 2, 5, 1, 3 |
| Postorder | left, right, root | 4, 5, 2, 3, 1 |
| Level order (BFS) | Level by level | 1, 2, 3, 4, 5 |

## M – Chunk 2: Binary Search Trees (BSTs)
Each node has smaller values on the left and larger on the right. So search and insert take about O(log n) (when balanced). A BST's inorder traversal always comes out sorted.

```python
def search_bst(node, target):
    while node:
        if target == node.val:
            return True
        node = node.left if target < node.val else node.right
    return False
```

## M – Chunk 3: Representing a graph
```python
# Adjacency list (dict of lists): the most common
graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"],
}
```
| Term | Meaning |
|---|---|
| Directed / undirected | Edge goes one way / both ways |
| Weighted | Distance / cost on the edge |
| Cycle | Looping back to the same node |
| Connected component | A group of nodes connected to each other |

## M – Chunk 4: BFS and DFS
```python
from collections import deque

def bfs(graph, start):
    seen, order = {start}, []
    q = deque([start])
    while q:
        node = q.popleft()
        order.append(node)
        for nb in graph[node]:
            if nb not in seen:
                seen.add(nb)
                q.append(nb)
    return order

def dfs(graph, node, seen=None):
    if seen is None:
        seen = set()
    seen.add(node)
    for nb in graph[node]:
        if nb not in seen:
            dfs(graph, nb, seen)
    return seen

print(bfs(graph, "A"))   # ['A', 'B', 'C', 'D', 'E']
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Start node in the queue and in seen", "kind": "start"},
  {"id": "b", "label": "Take a node out of the queue"},
  {"id": "c", "label": "Look at its neighbours"},
  {"id": "d", "label": "Those not in seen: add to seen + queue"},
  {"id": "e", "label": "Repeat until the queue is empty", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```mindmap
{
 "center": "BFS or DFS?",
 "branches": [
  {"label": "BFS (queue)", "children": ["Shortest path (unweighted)", "Level order", "How many steps away"]},
  {"label": "DFS (stack / recursion)", "children": ["All paths", "Connected components", "Detect cycles"]},
  {"label": "Grid problems", "children": ["Number of islands", "4-direction neighbours"]},
  {"label": "Always", "children": ["A seen set", "Time O(V + E)"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Forgetting the seen set = an infinite loop",
 "body": "A graph can have cycles. Without a set of visited nodes, BFS / DFS keeps going round. Trees have no cycles, so they don't need seen. Treat a grid as a graph too: each cell has 4 neighbours."
}
```

## H – Hands-on
**Worked example.** "Number of islands": in a grid, 1 = land, 0 = water; count the groups of connected 1s.
```python
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    def sink(r, c):
        if 0 <= r < rows and 0 <= c < cols and grid[r][c] == "1":
            grid[r][c] = "0"
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                sink(r + dr, c + dc)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count
```

**Your turn.**
1. The sum of all nodes in a tree and the count of leaf nodes.
2. Level-order traversal (with a queue), each level in its own list.
3. The shortest path (number of edges) from A to E in a graph, with BFS.
4. Check whether a binary tree is a valid BST.

## J – Summary
- Trees: root, children, leaves; pre / in / post / level traversals.
- BST: smaller left, larger right; inorder is sorted; search ~O(log n).
- Graphs: adjacency lists; directed, weighted, cycles.
- BFS = queue (shortest path), DFS = recursion / stack; a seen set is essential; O(V + E).
## O – What's next
Next module: **Sorting and searching**.
===cheat-hi===
**Trees · Graphs**

- Pre: root L R · In: L root R · Post: L R root
- BST: left < root < right · inorder = sorted
- Graph: {node: [neighbours]}
- BFS = queue (shortest path) · DFS = recursion
- seen set · O(V + E)
===cheat-en===
**Trees · Graphs**

- Pre: root L R · In: L root R · Post: L R root
- BST: left < root < right · inorder = sorted
- Graph: {node: [neighbours]}
- BFS = queue (shortest path) · DFS = recursion
- seen set · O(V + E)
===questions===
Q: BST ka inorder traversal kaisa hota hai? || What does a BST's inorder traversal look like?
* Sorted (chhote se bada) || Sorted (smallest to largest)
- Random || Random
- Ulta sorted || Reverse sorted
> Left (chhote) → root → right (bade). || Left (smaller) → root → right (larger).

Q: Unweighted graph mein shortest path ke liye? || For the shortest path in an unweighted graph?
- DFS || DFS
* BFS || BFS
- Binary search || Binary search
> BFS level by level chalta hai, isliye pehli baar pahunchna = sabse chhota raasta. || BFS goes level by level, so the first arrival = the shortest path.

Q: Graph traversal mein seen set kyun? || Why a seen set in graph traversal?
* Cycle mein infinite loop rokne ke liye || To stop infinite loops in cycles
- Graph sort karne ke liye || To sort the graph
- Memory bachane ke liye || To save memory
> Jo node dekh liya, dobara queue / stack mein mat daalo. || Don't put a node you've already seen into the queue / stack again.

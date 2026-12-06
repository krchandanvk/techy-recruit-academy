---
title: Mini projects: 2 Python apps
type: task
minutes: 120
free: false
---
===hi===
## S – Project ka goal
Interview mein "koi project dikhao" poochha jaata hai. DSA ke saath 2 chhote, poore Python apps banao jo functions, OOP, data structures aur file handling dikhayein. Dono GitHub pe README ke saath rakho.

## H – Kya karna hai
1. **Project 1: Expense Tracker (command line).**
   - Class `Expense` (date, category, amount, note) aur `Tracker`.
   - Menu: add, list, category-wise total (dict), month-wise total, sabse bade 5 kharche (heapq / sort).
   - Data CSV / JSON file mein save aur load.
   - Galat input pe try / except, crash nahi.
2. **Project 2: Library / Student Management (command line).**
   - Classes: `Book` / `Student`, aur ek manager class.
   - Search: naam se (dict), ID se binary search (sorted list pe).
   - Issue / return history ek stack mein (undo last action), waiting list ek queue (deque) mein.
   - Report: sabse zyada issue hui 3 books.
3. Dono mein: saaf function naam, docstrings, aur kam se kam 5 test cases (`assert` ya pytest).
4. README mein: kya karta hai, kaise chalaayein, kaunse data structures kahan aur kyun, screenshots.

## J – Submit karne se pehle check
- 2 GitHub repos (ya ek repo mein 2 folders), dono `python main.py` se chalte hain.
- Har project mein kam se kam 2 classes aur 3 data structures ka use.
- Tests pass hote hain.
- README mein "data structures used" section aur terminal screenshot.
===en===
## S – Project goal
Interviews ask, "show me a project". Alongside DSA, build 2 small, complete Python apps that show functions, OOP, data structures and file handling. Put both on GitHub with a README.

## H – What to do
1. **Project 1: Expense Tracker (command line).**
   - A class `Expense` (date, category, amount, note) and a `Tracker`.
   - Menu: add, list, category-wise totals (dict), month-wise totals, the 5 biggest expenses (heapq / sort).
   - Save and load the data in a CSV / JSON file.
   - try / except on bad input, no crashes.
2. **Project 2: Library / Student Management (command line).**
   - Classes: `Book` / `Student`, and a manager class.
   - Search: by name (dict), by ID with binary search (on a sorted list).
   - Issue / return history in a stack (undo the last action), a waiting list in a queue (deque).
   - Report: the 3 most-issued books.
3. In both: clear function names, docstrings, and at least 5 test cases (`assert` or pytest).
4. In the README: what it does, how to run it, which data structures are used where and why, screenshots.

## J – Check before you submit
- 2 GitHub repos (or 2 folders in one repo), both run with `python main.py`.
- Each project uses at least 2 classes and 3 data structures.
- Tests pass.
- A "data structures used" section in the README and a terminal screenshot.

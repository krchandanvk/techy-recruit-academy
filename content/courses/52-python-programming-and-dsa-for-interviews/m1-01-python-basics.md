---
title: Python basics: variables, conditions, loops
type: text
minutes: 14
free: true
---
===hi===
## S – Story: pehla coding round
Rohan ka campus placement mein pehla coding round tha: "1 se 100 tak ke numbers mein jo 3 aur 5 dono se divide hon, unka sum." Use logic pata tha, par Python ka syntax yaad nahi tha; 20 minute loop likhne mein chale gaye. Basics pakke hon to aisa sawaal 2 minute ka hai. Is course mein hum basics se 100 interview problems tak chalenge.

**Is lesson ke baad aap Python install / online chalana, variables aur data types, input / output, if-elif-else, for aur while loops, aur ek problem ko code mein todna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "DSA seedha shuru karein? Arrays, trees?"},
  {"character": "guru", "mood": "explaining", "say": "Pehle basics pakke. Loop aur condition mein atke to DSA nahi chalega."},
  {"character": "chintu", "mood": "surprised", "say": "Python hi kyun?"},
  {"character": "guru", "mood": "happy", "say": "Saaf syntax, kam code, aur lagbhag har coding test mein allowed."}
 ]
}
```

## A – Analogy: recipe
Program ek recipe hai: ingredients (variables), "agar namak kam hai to daalo" (condition), "5 minute tak hilate raho" (loop). Computer bina dimaag ke har step ko exactly follow karta hai.

## M – Chunk 1: Setup aur pehla program
- Online: **Google Colab**, **Replit** ya **Programiz online compiler** (koi install nahi).
- Computer pe: python.org se Python 3 + **VS Code**.

```python
name = input("Aapka naam? ")
print("Hello,", name)
age = int(input("Umar? "))   # input hamesha text deta hai; int() se number
print(f"Agle saal aap {age + 1} ke honge")
```

## M – Chunk 2: Data types
| Type | Example | Note |
|---|---|---|
| int | 42 | Poore number |
| float | 3.14 | Decimal |
| str | "Pune" | Text; quotes mein |
| bool | True / False | Condition ka result |
| list | [3, 1, 2] | Order wali, badal sakti hai |
| tuple | (10, 20) | Order wali, badal nahi sakti |
| dict | {"name": "Asha", "age": 21} | Key → value |
| set | {1, 2, 3} | Unique values |

Operators: `+ - * /` , `//` (poora bhaag), `%` (remainder), `**` (power), `==`, `!=`, `and`, `or`, `not`.

## M – Chunk 3: Conditions aur loops
```python
marks = 72
if marks >= 90:
    grade = "A"
elif marks >= 60:
    grade = "B"
else:
    grade = "C"
print(grade)

# for loop: 1 se 100 tak, 3 aur 5 dono se divide
total = 0
for n in range(1, 101):
    if n % 3 == 0 and n % 5 == 0:
        total += n
print(total)   # 315

# while loop: digits ka sum
num, s = 1234, 0
while num > 0:
    s += num % 10
    num //= 10
print(s)   # 10
```

```callout
{
 "kind": "warning",
 "title": "Indentation hi block hai",
 "body": "Python mein { } nahi hote; if, for, def ke baad wali lines 4 space andar honi chahiye. Tab aur space mix mat karo. range(1, 101) mein 101 shaamil nahi hota: range(start, stop) stop se ek pehle ruk jaata hai."
}
```

## M – Chunk 4: Problem ko code mein todna
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Input kya hai? Output kya chahiye?", "kind": "start"},
  {"id": "b", "label": "2-3 chhote examples haath se solve karo"},
  {"id": "c", "label": "Steps likho (pseudo-code)"},
  {"id": "d", "label": "Code likho"},
  {"id": "e", "label": "Edge cases test karo: 0, negative, khaali", "kind": "end"}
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
 "center": "Python basics",
 "branches": [
  {"label": "Data", "children": ["int, float, str, bool", "list, tuple, dict, set"]},
  {"label": "Logic", "children": ["if / elif / else", "and, or, not"]},
  {"label": "Loops", "children": ["for + range", "while", "break, continue"]},
  {"label": "I/O", "children": ["input() → str", "print(f\"...\")"]}
 ]
}
```

## H – Haath se karo
**Worked example.** "Number prime hai ya nahi?"
```python
n = 29
is_prime = n > 1
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        is_prime = False
        break
print(is_prime)   # True
```
Sirf √n tak check karna kaafi hai: isse code tez hota hai.

**Aapki baari.**
1. Ek number lo aur batao even hai ya odd.
2. 1 se N tak ka sum aur factorial (loop se).
3. Ek number ko ulta karo (1234 → 4321).
4. 1 se 50 tak FizzBuzz: 3 se divide → "Fizz", 5 se → "Buzz", dono → "FizzBuzz".

## J – Summary
- Online (Colab / Replit) ya Python 3 + VS Code.
- Types: int, float, str, bool, list, tuple, dict, set; input() text deta hai.
- if-elif-else, for + range, while; indentation = block.
- Problem: input/output → examples → steps → code → edge cases.
## O – Aage kya
Agla module: **Functions aur OOP**.
===en===
## S – Story: the first coding round
Rohan's first campus placement coding round asked: "The sum of numbers from 1 to 100 that are divisible by both 3 and 5." He knew the logic but not the Python syntax; writing the loop took 20 minutes. With solid basics, a question like this takes 2 minutes. In this course we'll go from the basics to 100 interview problems.

**After this lesson you'll be able to run Python (installed or online), use variables and data types, input / output, if-elif-else, for and while loops, and break a problem down into code.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Shall we jump straight into DSA? Arrays, trees?"},
  {"character": "guru", "mood": "explaining", "say": "Solid basics first. If loops and conditions trip you up, DSA won't work."},
  {"character": "chintu", "mood": "surprised", "say": "Why Python?"},
  {"character": "guru", "mood": "happy", "say": "Clean syntax, less code, and allowed in almost every coding test."}
 ]
}
```

## A – Analogy: a recipe
A program is a recipe: ingredients (variables), "if there's too little salt, add some" (a condition), "keep stirring for 5 minutes" (a loop). The computer follows every step exactly, without thinking.

## M – Chunk 1: Setup and a first program
- Online: **Google Colab**, **Replit** or the **Programiz online compiler** (nothing to install).
- On your computer: Python 3 from python.org + **VS Code**.

```python
name = input("Your name? ")
print("Hello,", name)
age = int(input("Age? "))   # input always returns text; int() makes it a number
print(f"Next year you'll be {age + 1}")
```

## M – Chunk 2: Data types
| Type | Example | Note |
|---|---|---|
| int | 42 | Whole numbers |
| float | 3.14 | Decimals |
| str | "Pune" | Text, in quotes |
| bool | True / False | The result of a condition |
| list | [3, 1, 2] | Ordered, can change |
| tuple | (10, 20) | Ordered, can't change |
| dict | {"name": "Asha", "age": 21} | Key → value |
| set | {1, 2, 3} | Unique values |

Operators: `+ - * /` , `//` (whole-number division), `%` (remainder), `**` (power), `==`, `!=`, `and`, `or`, `not`.

## M – Chunk 3: Conditions and loops
```python
marks = 72
if marks >= 90:
    grade = "A"
elif marks >= 60:
    grade = "B"
else:
    grade = "C"
print(grade)

# for loop: 1 to 100, divisible by both 3 and 5
total = 0
for n in range(1, 101):
    if n % 3 == 0 and n % 5 == 0:
        total += n
print(total)   # 315

# while loop: sum of digits
num, s = 1234, 0
while num > 0:
    s += num % 10
    num //= 10
print(s)   # 10
```

```callout
{
 "kind": "warning",
 "title": "Indentation is the block",
 "body": "Python has no { }; the lines after if, for and def must be indented 4 spaces. Don't mix tabs and spaces. range(1, 101) doesn't include 101: range(start, stop) stops one before stop."
}
```

## M – Chunk 4: Breaking a problem into code
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "What's the input? What output is needed?", "kind": "start"},
  {"id": "b", "label": "Solve 2-3 small examples by hand"},
  {"id": "c", "label": "Write the steps (pseudo-code)"},
  {"id": "d", "label": "Write the code"},
  {"id": "e", "label": "Test edge cases: 0, negative, empty", "kind": "end"}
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
 "center": "Python basics",
 "branches": [
  {"label": "Data", "children": ["int, float, str, bool", "list, tuple, dict, set"]},
  {"label": "Logic", "children": ["if / elif / else", "and, or, not"]},
  {"label": "Loops", "children": ["for + range", "while", "break, continue"]},
  {"label": "I/O", "children": ["input() → str", "print(f\"...\")"]}
 ]
}
```

## H – Hands-on
**Worked example.** "Is a number prime?"
```python
n = 29
is_prime = n > 1
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        is_prime = False
        break
print(is_prime)   # True
```
Checking up to √n is enough: it makes the code faster.

**Your turn.**
1. Take a number and say whether it's even or odd.
2. The sum and factorial of 1 to N (with a loop).
3. Reverse a number (1234 → 4321).
4. FizzBuzz for 1 to 50: divisible by 3 → "Fizz", by 5 → "Buzz", both → "FizzBuzz".

## J – Summary
- Online (Colab / Replit) or Python 3 + VS Code.
- Types: int, float, str, bool, list, tuple, dict, set; input() returns text.
- if-elif-else, for + range, while; indentation = the block.
- A problem: input/output → examples → steps → code → edge cases.
## O – What's next
Next module: **Functions and OOP**.
===cheat-hi===
**Python basics**

- int float str bool · list tuple dict set
- input() = str → int()
- if / elif / else · for i in range(a, b) · while
- // poora bhaag · % remainder · ** power
- 4 space indentation
===cheat-en===
**Python basics**

- int float str bool · list tuple dict set
- input() = str → int()
- if / elif / else · for i in range(a, b) · while
- // floor division · % remainder · ** power
- 4-space indentation
===questions===
Q: range(1, 5) kaunse numbers deta hai? || Which numbers does range(1, 5) give?
- 1, 2, 3, 4, 5 || 1, 2, 3, 4, 5
* 1, 2, 3, 4 || 1, 2, 3, 4
- 0, 1, 2, 3, 4 || 0, 1, 2, 3, 4
> Stop value shaamil nahi hoti. || The stop value isn't included.

Q: 17 % 5 ka result? || What is 17 % 5?
* 2 || 2
- 3 || 3
- 3.4 || 3.4
> % remainder deta hai: 17 = 5 × 3 + 2. || % gives the remainder: 17 = 5 × 3 + 2.

Q: input() se aaye "25" ko number banane ke liye? || To turn "25" from input() into a number?
- str("25") || str("25")
* int("25") || int("25")
- bool("25") || bool("25")
> input() hamesha string deta hai; int() se integer. || input() always returns a string; int() makes an integer.

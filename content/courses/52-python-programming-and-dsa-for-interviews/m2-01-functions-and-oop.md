---
title: Functions aur OOP
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 200 line ka copy-paste
Meera ne college project mein GST calculate karne ka code 6 jagah copy-paste kiya. GST rate badla, to 5 jagah update kiya, ek bhool gayi: bill galat. Function banaya hota to ek jagah badalna padta. Interview mein bhi function aur class ka saaf code "good coder" ka pehla sign hai.

**Is lesson ke baad aap functions (parameters, return, default args), scope, lambda, aur OOP ke basics: class, object, __init__, methods, inheritance aur encapsulation seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Same code baar-baar likhna padta hai."},
  {"character": "guru", "mood": "explaining", "say": "Function banao: ek baar likho, kahin bhi bulao."},
  {"character": "chintu", "mood": "surprised", "say": "Aur class kya hai?"},
  {"character": "guru", "mood": "happy", "say": "Data aur uske functions ka ek dabba. Jaise 'Student' jiske paas naam, marks aur average() ho."}
 ]
}
```

## A – Analogy: mixer grinder aur uska design
Function = mixer: kuch daalo (input), button dabao, kuch milta hai (output). Class = mixer ka design / blueprint; object = ek asli mixer jo factory se bana. Ek design se hazaar mixer.

## M – Chunk 1: Functions
```python
def gst_amount(price, rate=18):
    """Price pe GST nikaalta hai."""
    return round(price * rate / 100, 2)

print(gst_amount(1000))       # 180.0 (default rate 18)
print(gst_amount(1000, 5))    # 50.0

def min_max(nums):
    return min(nums), max(nums)   # tuple return

low, high = min_max([4, 9, 1])

square = lambda x: x * x      # chhota, ek line ka function
print(sorted(["pune", "goa", "delhi"], key=len))   # key mein lambda / function
```

| Term | Matlab |
|---|---|
| Parameter | Function ke andar ka naam (price) |
| Argument | Bheji gayi value (1000) |
| return | Result wapas; return ke baad function khatam |
| Default argument | rate=18: na bhejo to yeh |
| Scope | Function ke andar bana variable bahar nahi dikhta |

## M – Chunk 2: Class aur object
```python
class Student:
    school = "TRA Public School"          # class attribute (sabka same)

    def __init__(self, name, marks):      # constructor
        self.name = name                  # instance attribute
        self.marks = marks

    def average(self):
        return sum(self.marks) / len(self.marks)

    def __str__(self):
        return f"{self.name}: {self.average():.1f}"

s1 = Student("Asha", [80, 92, 75])
print(s1)            # Asha: 82.3
print(s1.average())
```
`self` = woh object jis pe method chal raha hai.

## M – Chunk 3: OOP ke 4 pillars
```mindmap
{
 "center": "OOP pillars",
 "branches": [
  {"label": "Encapsulation", "children": ["Data + methods saath", "_private convention"]},
  {"label": "Inheritance", "children": ["Child class parent se le", "super().__init__()"]},
  {"label": "Polymorphism", "children": ["Same method, alag kaam", "Method overriding"]},
  {"label": "Abstraction", "children": ["Andar ki detail chhupao", "Sirf zaroori interface"]}
 ]
}
```

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance           # _ = "andar ka, seedha mat chhuo"

    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("Amount positive hona chahiye")
        self._balance += amt

    def interest(self):
        return 0

class SavingsAccount(Account):            # inheritance
    def __init__(self, owner, balance=0, rate=0.04):
        super().__init__(owner, balance)
        self.rate = rate

    def interest(self):                   # polymorphism (override)
        return self._balance * self.rate

for acc in [Account("Ravi", 5000), SavingsAccount("Neha", 5000)]:
    print(acc.owner, acc.interest())
```

## M – Chunk 4: Errors aur clean code
```python
try:
    n = int(input("Number: "))
    print(100 / n)
except ValueError:
    print("Number likho")
except ZeroDivisionError:
    print("0 se divide nahi")
```

```callout
{
 "kind": "tip",
 "title": "Interview mein clean code",
 "body": "Saaf naam (total_price, na ki tp), ek function = ek kaam, chhote functions, aur docstring. Interviewer code ki readability bhi dekhta hai. Mutable default argument (def f(x=[])) se bacho: har call mein wahi list share hoti hai; x=None likho aur andar list banao."
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Class (blueprint)", "kind": "start"},
  {"id": "b", "label": "__init__ se object bana"},
  {"id": "c", "label": "Object ke attributes (self.name)"},
  {"id": "d", "label": "Methods call (obj.average())", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## H – Haath se karo
**Worked example.** "Function jo list mein se even numbers lautaye."
```python
def evens(nums):
    return [n for n in nums if n % 2 == 0]   # list comprehension

print(evens([1, 2, 3, 4, 6]))   # [2, 4, 6]
```

**Aapki baari.**
1. Function `is_palindrome(s)`: "madam" → True.
2. Function `count_vowels(s)`.
3. Class `Rectangle` (length, width) with `area()` aur `perimeter()`.
4. Class `BankAccount` with deposit, withdraw (balance se zyada nahi) aur `__str__`.

## J – Summary
- def, parameters, return, default args, lambda; scope.
- Class = blueprint, object = instance; __init__, self, methods, __str__.
- OOP: encapsulation, inheritance (super()), polymorphism, abstraction.
- try / except se errors; clean naam aur chhote functions.
## O – Aage kya
Agla module: **Arrays, strings aur hashing**: DSA ki shuruaat.
===en===
## S – Story: 200 lines of copy-paste
In a college project, Meera copy-pasted GST calculation code in 6 places. When the GST rate changed, she updated 5 places and forgot one: the bill was wrong. With a function, she'd have changed one place. In interviews too, clean code with functions and classes is the first sign of a good coder.

**After this lesson you'll know functions (parameters, return, default args), scope, lambdas, and OOP basics: classes, objects, __init__, methods, inheritance and encapsulation.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I keep writing the same code again and again."},
  {"character": "guru", "mood": "explaining", "say": "Make a function: write it once, call it anywhere."},
  {"character": "chintu", "mood": "surprised", "say": "And what's a class?"},
  {"character": "guru", "mood": "happy", "say": "A box holding data and its functions. Like a 'Student' with a name, marks and average()."}
 ]
}
```

## A – Analogy: a mixer grinder and its design
A function = a mixer: put something in (input), press the button, get something out (output). A class = the mixer's design / blueprint; an object = one real mixer made in the factory. One design, a thousand mixers.

## M – Chunk 1: Functions
```python
def gst_amount(price, rate=18):
    """Calculates GST on a price."""
    return round(price * rate / 100, 2)

print(gst_amount(1000))       # 180.0 (default rate 18)
print(gst_amount(1000, 5))    # 50.0

def min_max(nums):
    return min(nums), max(nums)   # returns a tuple

low, high = min_max([4, 9, 1])

square = lambda x: x * x      # a small one-line function
print(sorted(["pune", "goa", "delhi"], key=len))   # a lambda / function as key
```

| Term | Meaning |
|---|---|
| Parameter | The name inside the function (price) |
| Argument | The value passed in (1000) |
| return | Sends the result back; the function ends after return |
| Default argument | rate=18: used if nothing is passed |
| Scope | A variable created inside a function isn't visible outside |

## M – Chunk 2: Classes and objects
```python
class Student:
    school = "TRA Public School"          # class attribute (same for all)

    def __init__(self, name, marks):      # constructor
        self.name = name                  # instance attribute
        self.marks = marks

    def average(self):
        return sum(self.marks) / len(self.marks)

    def __str__(self):
        return f"{self.name}: {self.average():.1f}"

s1 = Student("Asha", [80, 92, 75])
print(s1)            # Asha: 82.3
print(s1.average())
```
`self` = the object the method is running on.

## M – Chunk 3: The 4 pillars of OOP
```mindmap
{
 "center": "OOP pillars",
 "branches": [
  {"label": "Encapsulation", "children": ["Data + methods together", "_private convention"]},
  {"label": "Inheritance", "children": ["A child class takes from its parent", "super().__init__()"]},
  {"label": "Polymorphism", "children": ["Same method, different behaviour", "Method overriding"]},
  {"label": "Abstraction", "children": ["Hide inner details", "Only the needed interface"]}
 ]
}
```

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance           # _ = "internal, don't touch directly"

    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("Amount must be positive")
        self._balance += amt

    def interest(self):
        return 0

class SavingsAccount(Account):            # inheritance
    def __init__(self, owner, balance=0, rate=0.04):
        super().__init__(owner, balance)
        self.rate = rate

    def interest(self):                   # polymorphism (override)
        return self._balance * self.rate

for acc in [Account("Ravi", 5000), SavingsAccount("Neha", 5000)]:
    print(acc.owner, acc.interest())
```

## M – Chunk 4: Errors and clean code
```python
try:
    n = int(input("Number: "))
    print(100 / n)
except ValueError:
    print("Enter a number")
except ZeroDivisionError:
    print("Can't divide by 0")
```

```callout
{
 "kind": "tip",
 "title": "Clean code in interviews",
 "body": "Clear names (total_price, not tp), one function = one job, short functions, and docstrings. Interviewers look at readability too. Avoid mutable default arguments (def f(x=[])): the same list is shared across calls; write x=None and create the list inside."
}
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Class (blueprint)", "kind": "start"},
  {"id": "b", "label": "An object is created with __init__"},
  {"id": "c", "label": "The object's attributes (self.name)"},
  {"id": "d", "label": "Method calls (obj.average())", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## H – Hands-on
**Worked example.** "A function that returns the even numbers from a list."
```python
def evens(nums):
    return [n for n in nums if n % 2 == 0]   # list comprehension

print(evens([1, 2, 3, 4, 6]))   # [2, 4, 6]
```

**Your turn.**
1. A function `is_palindrome(s)`: "madam" → True.
2. A function `count_vowels(s)`.
3. A class `Rectangle` (length, width) with `area()` and `perimeter()`.
4. A class `BankAccount` with deposit, withdraw (not more than the balance) and `__str__`.

## J – Summary
- def, parameters, return, default args, lambda; scope.
- Class = blueprint, object = instance; __init__, self, methods, __str__.
- OOP: encapsulation, inheritance (super()), polymorphism, abstraction.
- try / except for errors; clear names and short functions.
## O – What's next
Next module: **Arrays, strings and hashing**: the start of DSA.
===cheat-hi===
**Functions · OOP**

- def f(a, b=2): return …
- lambda x: x * 2 · sorted(…, key=…)
- class C: def __init__(self, …)
- Inheritance: class B(A) + super().__init__()
- try / except · default arg mein [] nahi
===cheat-en===
**Functions · OOP**

- def f(a, b=2): return …
- lambda x: x * 2 · sorted(…, key=…)
- class C: def __init__(self, …)
- Inheritance: class B(A) + super().__init__()
- try / except · no [] as a default arg
===questions===
Q: Class mein self kya hai? || What is self in a class?
* Woh object jis pe method call hua || The object the method was called on
- Class ka naam || The class name
- Ek global variable || A global variable
> self se object apne attributes aur methods tak pahunchta hai. || Through self, an object reaches its own attributes and methods.

Q: SavingsAccount(Account) kya dikhata hai? || What does SavingsAccount(Account) show?
- Encapsulation || Encapsulation
* Inheritance || Inheritance
- Recursion || Recursion
> Child class parent class ke attributes aur methods leti hai. || The child class takes the parent class's attributes and methods.

Q: def f(x=[]) kyun khatarnak hai? || Why is def f(x=[]) dangerous?
- Syntax error hai || It's a syntax error
* Same list har call mein share hoti hai || The same list is shared across calls
- List khaali nahi ho sakti || The list can't be empty
> Default ek hi baar banta hai; x=None likho aur andar nayi list banao. || The default is created once; write x=None and create a new list inside.

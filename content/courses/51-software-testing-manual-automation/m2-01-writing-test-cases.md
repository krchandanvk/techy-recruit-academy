---
title: Test cases likhna: format aur techniques
type: text
minutes: 16
free: false
---
===hi===
## S – Story: 200 test cases, phir bhi bug
Ek tester ne age field (18-60 saal) ke liye 200 test cases likhe: 18, 19, 20, 21... sab pass. Live hone pe pata chala ki 17 aur 61 bhi accept ho rahe the, aur khaali field pe app crash. Usne beech ke numbers test kiye, **kinare (boundaries)** nahi. Achha tester zyada nahi, **sahi** test cases likhta hai.

**Is lesson ke baad aap professional format mein test case likh paoge, aur equivalence partitioning, boundary value analysis aur decision table se kam test cases mein zyada bugs pakad paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Har possible value test karun? 1 se 1000 tak?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Values ko groups mein baanto, aur kinaron pe zyada dhyan do. Bug wahin chhupte hain."},
  {"character": "chintu", "mood": "surprised", "say": "Kinaron pe kyun?"},
  {"character": "guru", "mood": "happy", "say": "Developer < aur <= mein sabse zyada galti karte hain."}
 ]
}
```

## A – Analogy: nadi pe pul
Pul ki taakat jaanchne ke liye har kilo ka wazan nahi rakhte. Kam wazan, normal wazan, aur **limit ke theek paas aur thoda upar**. Wahi batata hai pul kahan tootega.

## M – Chunk 1: Test case format
| Field | Example |
|---|---|
| Test Case ID | TC_LOGIN_003 |
| Title | Galat password pe error message |
| Precondition | User registered hai (test@x.com) |
| Steps | 1. Login page kholo 2. Email: test@x.com 3. Password: wrong123 4. Login dabao |
| Test data | test@x.com / wrong123 |
| Expected result | "Email ya password galat hai" dikhe; login na ho |
| Actual result | (execution pe bharo) |
| Status | Pass / Fail / Blocked |
| Priority | High |

Achha test case: ek hi cheez check kare, steps itne saaf ki koi bhi chala sake, expected result naapne layak.

## M – Chunk 2: Positive, negative aur techniques
```mindmap
{
 "center": "Test design",
 "branches": [
  {"label": "Positive", "children": ["Sahi input → sahi result"]},
  {"label": "Negative", "children": ["Galat/khaali input → saaf error, crash nahi"]},
  {"label": "Equivalence partitioning", "children": ["Values ko groups mein", "Har group se ek value"]},
  {"label": "Boundary value", "children": ["min-1, min, min+1", "max-1, max, max+1"]},
  {"label": "Decision table", "children": ["Kai conditions ke combinations"]},
  {"label": "Error guessing", "children": ["Experience se: khaali, space, emoji, bahut lamba"]}
 ]
}
```

**Example: Age 18-60**
- Partitions: <18 (invalid), 18-60 (valid), >60 (invalid) → 3 tests (jaise 10, 35, 70)
- Boundaries: 17, 18, 19, 59, 60, 61
- Extra (error guessing): khaali, "abc", -5, 18.5

## M – Chunk 3: Decision table
Rule: "₹500 se upar order **aur** member ho toh free delivery."

| Condition | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Order > ₹500 | Haan | Haan | Nahi | Nahi |
| Member | Haan | Nahi | Haan | Nahi |
| **Free delivery?** | **Haan** | Nahi | Nahi | Nahi |

4 combinations = 4 test cases. Exactly ₹500 pe kya? Boundary ka sawaal developer/BA se poochho.

```callout
{
 "kind": "tip",
 "title": "Traceability",
 "body": "Har test case ko requirement ID se jodo (Requirement Traceability Matrix). Isse dikhta hai koi requirement bina test ke toh nahi reh gayi."
}
```

## H – Hands-on
**Worked example.** Password rule: 8-16 characters, kam se kam 1 number. Tests: 7 chars (fail), 8 (pass), 16 (pass), 17 (fail), 10 chars bina number (fail), khaali (error), sirf spaces (error).

**Aapki baari.** Ek "Mobile number" field ke liye (10 digit, 6-9 se shuru):
1. Partitions aur boundaries likho.
2. 8 test cases upar ke format mein likho (Google Sheet mein), positive + negative dono.
3. Ek decision table banao: "Coupon tabhi chale jab order ₹299 se upar aur pehla order ho."

## J – Summary
- Format: ID, title, precondition, steps, data, expected, actual, status, priority.
- Positive + negative dono; ek test = ek check.
- Equivalence partitioning, boundary value (min±1, max±1), decision table, error guessing.
- Requirement se traceability rakho.
## O – Aage kya
Agla lesson: **Bug reports aur bug life cycle**: severity vs priority. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 200 test cases, still a bug
A tester wrote 200 test cases for an age field (18-60 years): 18, 19, 20, 21... all passed. After launch it turned out 17 and 61 were accepted too, and an empty field crashed the app. He tested the middle values, not the **edges (boundaries)**. A good tester writes the **right** test cases, not more of them.

**After this lesson you'll be able to write test cases in a professional format and catch more bugs with fewer tests using equivalence partitioning, boundary value analysis and decision tables.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Should I test every possible value? 1 to 1000?"},
  {"character": "guru", "mood": "explaining", "say": "No. Split values into groups and focus on the edges. That's where bugs hide."},
  {"character": "chintu", "mood": "surprised", "say": "Why the edges?"},
  {"character": "guru", "mood": "happy", "say": "Developers mix up < and <= more than anything else."}
 ]
}
```

## A – Analogy: a bridge over a river
To test a bridge's strength you don't try every kilo. You try a light load, a normal load, and loads **right at and just above the limit**. That shows where it will break.

## M – Chunk 1: Test case format
| Field | Example |
|---|---|
| Test Case ID | TC_LOGIN_003 |
| Title | Error message on wrong password |
| Precondition | User is registered (test@x.com) |
| Steps | 1. Open the login page 2. Email: test@x.com 3. Password: wrong123 4. Click Login |
| Test data | test@x.com / wrong123 |
| Expected result | "Email or password is incorrect" shows; no login |
| Actual result | (filled during execution) |
| Status | Pass / Fail / Blocked |
| Priority | High |

A good test case checks one thing, has steps clear enough for anyone to run, and a measurable expected result.

## M – Chunk 2: Positive, negative and techniques
```mindmap
{
 "center": "Test design",
 "branches": [
  {"label": "Positive", "children": ["Valid input → correct result"]},
  {"label": "Negative", "children": ["Invalid/empty input → clear error, no crash"]},
  {"label": "Equivalence partitioning", "children": ["Group the values", "One value per group"]},
  {"label": "Boundary value", "children": ["min-1, min, min+1", "max-1, max, max+1"]},
  {"label": "Decision table", "children": ["Combinations of several conditions"]},
  {"label": "Error guessing", "children": ["From experience: empty, spaces, emoji, very long"]}
 ]
}
```

**Example: age 18-60**
- Partitions: <18 (invalid), 18-60 (valid), >60 (invalid) → 3 tests (e.g. 10, 35, 70)
- Boundaries: 17, 18, 19, 59, 60, 61
- Extras (error guessing): empty, "abc", -5, 18.5

## M – Chunk 3: Decision tables
Rule: "Free delivery if the order is above ₹500 **and** the user is a member."

| Condition | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Order > ₹500 | Yes | Yes | No | No |
| Member | Yes | No | Yes | No |
| **Free delivery?** | **Yes** | No | No | No |

4 combinations = 4 test cases. What about exactly ₹500? Ask the developer/BA about the boundary.

```callout
{
 "kind": "tip",
 "title": "Traceability",
 "body": "Link every test case to a requirement ID (a Requirement Traceability Matrix). It shows no requirement was left untested."
}
```

## H – Hands-on
**Worked example.** Password rule: 8-16 characters, at least 1 number. Tests: 7 chars (fail), 8 (pass), 16 (pass), 17 (fail), 10 chars with no number (fail), empty (error), only spaces (error).

**Your turn.** For a "mobile number" field (10 digits, starting with 6-9):
1. Write the partitions and boundaries.
2. Write 8 test cases in the format above (in a Google Sheet), positive and negative.
3. Build a decision table: "The coupon works only if the order is above ₹299 and it's the first order."

## J – Summary
- Format: ID, title, precondition, steps, data, expected, actual, status, priority.
- Both positive and negative; one test = one check.
- Equivalence partitioning, boundary values (min±1, max±1), decision tables, error guessing.
- Keep traceability to requirements.
## O – What's next
Next lesson: **Bug reports and the bug life cycle**: severity vs priority. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Test cases**

- ID · Title · Precondition · Steps · Data · Expected · Actual · Status
- Positive + Negative
- EP: groups se ek-ek value
- BVA: min-1, min, min+1, max-1, max, max+1
- Decision table: conditions ke combinations
- RTM: requirement ↔ test
===cheat-en===
**Test cases**

- ID · Title · Precondition · Steps · Data · Expected · Actual · Status
- Positive + Negative
- EP: one value per group
- BVA: min-1, min, min+1, max-1, max, max+1
- Decision table: combinations of conditions
- RTM: requirement ↔ test
===questions===
Q: Age field 18-60 ke liye boundary values kaunsi hain? || What are the boundary values for an 18-60 age field?
* 17, 18, 19, 59, 60, 61 || 17, 18, 19, 59, 60, 61
- 20, 30, 40, 50 || 20, 30, 40, 50
- 1, 100 || 1, 100
> Har limit ke neeche, upar aur theek limit pe. || Just below, at, and just above each limit.

Q: Do conditions (order > ₹500, member) ke kitne combinations? || How many combinations for two yes/no conditions (order > ₹500, member)?
- 2 || 2
* 4 || 4
- 8 || 8
> 2 × 2 = 4 rules decision table mein. || 2 × 2 = 4 rules in the decision table.

Q: Khaali field pe "Submit" dabana kaunsa test hai? || Clicking "Submit" with an empty field is which kind of test?
- Positive test || A positive test
* Negative test || A negative test
- Performance test || A performance test
> Galat/khaali input pe app ko saaf error dena chahiye, crash nahi. || On invalid/empty input the app should show a clear error, not crash.

---
title: Software testing kya hai: SDLC aur STLC
type: text
minutes: 13
free: true
---
===hi===
## S – Story: sale ke din payment fail
Ek shopping app ne Diwali sale launch ki. Pehle ghante mein hi bug aaya: coupon lagane pe total minus mein chala gaya, aur kuch logon ka order ₹0 mein place ho gaya. Company ka lakhon ka nuksaan hua. Jaanch mein pata chala ki coupon feature launch se ek din pehle bana tha aur kisi ne use test hi nahi kiya. Tester ka kaam yahi hai: **customer se pehle bug dhoondhna**.

**Is lesson ke baad aap samjhoge software testing kyun zaroori hai, SDLC aur STLC ke steps kya hain, aur tester ka role kahan aata hai.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Testing matlab app khol ke idhar-udhar click karna?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Plan karke, likh ke, har cheez check karna, aur jo toote use saaf report karna."},
  {"character": "chintu", "mood": "surprised", "say": "Coding aani chahiye?"},
  {"character": "guru", "mood": "happy", "say": "Manual testing mein nahi. Automation ke liye thodi, woh hum seekhenge."}
 ]
}
```

## A – Analogy: car factory ka quality check
Car banne ke baad seedha showroom nahi jaati. Brakes, lights, AC, darwaze: har cheez checklist se test hoti hai. Jo galat mile, wapas line pe. Software tester wahi quality checker hai, bas cheezein code ki hain.

## M – Chunk 1: Testing kyun?
```mindmap
{
 "center": "Testing kyun",
 "branches": [
  {"label": "Paisa bachana", "children": ["Jaldi pakda bug sasta", "Live pe bug mehnga"]},
  {"label": "Bharosa", "children": ["Users app pe yakeen karein", "Brand ki izzat"]},
  {"label": "Security", "children": ["Data leak rokna", "Payment safe"]},
  {"label": "Quality", "children": ["Requirement ke hisaab se kaam", "Tez aur stable"]}
 ]
}
```

**Testing ke 7 siddhant (short mein):** testing bugs dikhati hai, unka na hona saabit nahi karti; sab kuch test karna namumkin hai (prioritize karo); jaldi testing sasti; bugs kuch modules mein jama hote hain; ek hi test baar-baar chalane se naye bug nahi milte (tests update karo); testing context pe depend karti hai; "bug-free" par galat cheez banana bhi fail hai.

## M – Chunk 2: SDLC (Software Development Life Cycle)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Requirement: kya banana hai", "kind": "start"},
  {"id": "b", "label": "Design: kaise banega"},
  {"id": "c", "label": "Development: coding"},
  {"id": "d", "label": "Testing: sahi bana ya nahi"},
  {"id": "e", "label": "Deployment: live"},
  {"id": "f", "label": "Maintenance: sudhaar, naye features", "kind": "end"}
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

**Models:** Waterfall (ek ke baad ek, badlav mushkil), V-Model (har development step ke saamne ek testing step), **Agile/Scrum** (2-hafte ke sprints mein chhote hisse; aaj zyadatar companies isi mein).

## M – Chunk 3: STLC (Software Testing Life Cycle)
| Step | Tester kya karta hai | Output |
|---|---|---|
| Requirement analysis | Requirement padhna, sawaal poochhna | Doubts list, testable points |
| Test planning | Kya, kaise, kab, kaun test karega | Test plan |
| Test case design | Steps aur expected result likhna | Test cases, test data |
| Environment setup | Test server/app taiyaar | Ready environment |
| Test execution | Tests chalana, bugs report | Bug reports, results |
| Test closure | Summary, seekh | Test summary report |

```callout
{
 "kind": "remember",
 "title": "Shift-left",
 "body": "Tester requirement ke stage se hi judta hai, aakhir mein nahi. Requirement mein galti pakadna sabse sasta hai: wahan ek line badalni hai, baad mein poora code."
}
```

## H – Haath se karo
**Worked example.** Requirement: "User OTP se login karega." Tester ke sawaal: OTP kitne digit? Kitni der valid? Galat OTP kitni baar? Resend kab? Number kis desh ka? Har sawaal ek ya zyada test case banega.

**Aapki baari.**
1. Apne phone ke kisi app (UPI, food delivery) ka ek feature chuno.
2. Uske liye 5 requirement-sawaal likho (jaise upar).
3. Us feature ke liye STLC ke 6 steps mein ek-ek line likho ki aap kya karoge.

## J – Summary
- Testing = customer se pehle bug dhoondhna; paisa, bharosa, security, quality.
- SDLC: requirement → design → development → testing → deployment → maintenance; Agile sabse common.
- STLC: analysis → planning → test cases → environment → execution → closure.
- Shift-left: tester shuru se jude.
## O – Aage kya
Agla lesson: **Testing ke types aur levels**: smoke, regression, UAT aur baaki. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: payments failing on sale day
A shopping app launched its Diwali sale. In the first hour a bug appeared: applying a coupon made the total negative, and some people's orders went through at ₹0. The company lost lakhs. The investigation found the coupon feature was built the day before launch and nobody tested it. A tester's job is exactly this: **find the bug before the customer does**.

**After this lesson you'll understand why software testing matters, the steps of the SDLC and STLC, and where the tester fits in.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Testing means opening the app and clicking around?"},
  {"character": "guru", "mood": "explaining", "say": "No. Plan it, write it down, check everything, and report what breaks clearly."},
  {"character": "chintu", "mood": "surprised", "say": "Do I need to code?"},
  {"character": "guru", "mood": "happy", "say": "Not for manual testing. A little for automation, which we'll learn."}
 ]
}
```

## A – Analogy: quality checks in a car factory
A finished car doesn't go straight to the showroom. Brakes, lights, AC, doors: everything is tested against a checklist. Anything wrong goes back to the line. A software tester is that quality checker, but for code.

## M – Chunk 1: Why test?
```mindmap
{
 "center": "Why test",
 "branches": [
  {"label": "Save money", "children": ["Bugs caught early are cheap", "Bugs in production are costly"]},
  {"label": "Trust", "children": ["Users can rely on the app", "Brand reputation"]},
  {"label": "Security", "children": ["Prevent data leaks", "Safe payments"]},
  {"label": "Quality", "children": ["Works as required", "Fast and stable"]}
 ]
}
```

**The 7 testing principles (in short):** testing shows bugs exist, not that none remain; exhaustive testing is impossible (prioritize); early testing is cheaper; bugs cluster in a few modules; running the same tests repeatedly stops finding new bugs (update tests); testing depends on context; "bug-free" but building the wrong thing is still a failure.

## M – Chunk 2: SDLC (Software Development Life Cycle)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Requirements: what to build", "kind": "start"},
  {"id": "b", "label": "Design: how it will be built"},
  {"id": "c", "label": "Development: coding"},
  {"id": "d", "label": "Testing: built right or not"},
  {"id": "e", "label": "Deployment: live"},
  {"id": "f", "label": "Maintenance: fixes, new features", "kind": "end"}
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

**Models:** Waterfall (one after another, hard to change), V-Model (a testing step opposite each development step), **Agile/Scrum** (small pieces in 2-week sprints; most companies today).

## M – Chunk 3: STLC (Software Testing Life Cycle)
| Step | What the tester does | Output |
|---|---|---|
| Requirement analysis | Read requirements, ask questions | Doubts list, testable points |
| Test planning | What, how, when, who tests | Test plan |
| Test case design | Write steps and expected results | Test cases, test data |
| Environment setup | Prepare the test server/app | Ready environment |
| Test execution | Run tests, report bugs | Bug reports, results |
| Test closure | Summary, lessons | Test summary report |

```callout
{
 "kind": "remember",
 "title": "Shift-left",
 "body": "Testers join at the requirements stage, not at the end. Catching a mistake in requirements is cheapest: you change one line there, not the whole code later."
}
```

## H – Hands-on
**Worked example.** Requirement: "Users log in with an OTP." Tester's questions: how many digits? Valid for how long? How many wrong attempts allowed? When can it be resent? Which countries' numbers? Each question becomes one or more test cases.

**Your turn.**
1. Pick a feature from an app on your phone (UPI, food delivery).
2. Write 5 requirement questions for it (like the ones above).
3. For that feature, write one line per STLC step on what you'd do.

## J – Summary
- Testing = finding bugs before customers; money, trust, security, quality.
- SDLC: requirements → design → development → testing → deployment → maintenance; Agile is most common.
- STLC: analysis → planning → test cases → environment → execution → closure.
- Shift-left: testers join from the start.
## O – What's next
Next lesson: **Types and levels of testing**: smoke, regression, UAT and more. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Testing basics**

- Tester = customer se pehle bug
- SDLC: Req → Design → Dev → Test → Deploy → Maintain
- Waterfall · V-Model · Agile/Scrum
- STLC: Analysis → Plan → Cases → Env → Execute → Closure
- Shift-left: shuru se testing
===cheat-en===
**Testing basics**

- Tester = bugs before customers
- SDLC: Req → Design → Dev → Test → Deploy → Maintain
- Waterfall · V-Model · Agile/Scrum
- STLC: Analysis → Plan → Cases → Env → Execute → Closure
- Shift-left: test from the start
===questions===
Q: STLC mein test cases kis step mein likhe jaate hain? || In the STLC, which step produces test cases?
- Test closure || Test closure
* Test case design || Test case design
- Deployment || Deployment
> Planning ke baad test case design mein steps aur expected result likhte hain. || After planning, test case design writes steps and expected results.

Q: "Shift-left testing" ka matlab? || What does "shift-left testing" mean?
* Testing ko project ke shuru (requirement) se jodna || Bringing testing in from the start (requirements)
- Sirf launch ke baad test || Testing only after launch
- Left hand se test || Testing with the left hand
> Jaldi pakdi galti sasti padti hai. || Mistakes caught early cost less.

Q: Aaj zyadatar companies kaunsa development model use karti hain? || Which development model do most companies use today?
- Waterfall || Waterfall
* Agile / Scrum || Agile / Scrum
- Koi nahi || None
> Agile mein chhote sprints mein kaam hota hai. || Agile delivers work in short sprints.

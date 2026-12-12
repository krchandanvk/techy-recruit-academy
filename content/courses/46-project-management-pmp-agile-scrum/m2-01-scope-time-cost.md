---
title: Scope, time aur cost: WBS, schedule, budget
type: text
minutes: 15
free: false
---
===hi===
## S – Story: "website" ka matlab kya tha?
Client ne bola "website chahiye". Agency ne 5 pages ka design bana diya. Client: "Payment gateway, blog, admin panel kahan hai?" Dono ne "website" alag samjha. Agle project mein agency ne pehle WBS banaya: har deliverable chhote kaam mein toota, client ne sign kiya. Wahi "website" project bina ladai ke time pe gaya.

**Is lesson ke baad aap scope statement, WBS, estimation, critical path, Gantt chart, budget aur Earned Value ke basics seekhoge.**

## A – Analogy: ghar ka naksha
Ghar banane se pehle naksha (scope), kaam ka order (schedule: pehle neev, phir deewar) aur kharcha (budget) tay hota hai. Bina naksha ke mistri jo samjhe wahi banega.

## M – Chunk 1: Scope aur WBS
- **Scope statement:** kya banega, kya **nahi** banega (out of scope), acceptance criteria.
- **WBS (Work Breakdown Structure):** poore kaam ko deliverables aur work packages mein todna.
- **100% rule:** WBS mein poora kaam aaye, faltu kuch nahi.
- **Scope creep:** bina approval ke kaam badhna; ilaaj: change control.

```mindmap
{
 "center": "Website project (WBS)",
 "branches": [
  {"label": "1 Design", "children": ["1.1 Wireframes", "1.2 UI screens"]},
  {"label": "2 Development", "children": ["2.1 Frontend", "2.2 Payment", "2.3 Admin"]},
  {"label": "3 Content", "children": ["3.1 Copy", "3.2 Images"]},
  {"label": "4 Testing", "children": ["4.1 QA", "4.2 UAT"]},
  {"label": "5 Launch", "children": ["5.1 Deploy", "5.2 Training"]}
 ]
}
```

## M – Chunk 2: Schedule
- Activities ki list, dependencies (A ke baad B), duration estimate.
- **Estimation:** analogous (pichhle project jaisa), parametric (₹ / sq ft), three-point: (O + 4M + P) ÷ 6 (PERT).
- **Critical path:** sabse lamba raasta; isme der = project mein der. Baaki activities mein **float** (chhoot) hota hai.
- **Gantt chart:** time line pe bars; milestones diamond.
- Schedule compress: **crashing** (zyada log / paisa), **fast tracking** (kaam parallel; risk badhta hai).

## M – Chunk 3: Cost aur budget
| Term | Matlab |
|---|---|
| Cost estimate | Har work package ka kharcha |
| Budget | Total + contingency reserve (jaane-pehchaane risks) |
| Management reserve | Anjaane risks ke liye (sponsor control) |
| Cost baseline | Approved budget, time ke saath |

## M – Chunk 4: Earned Value (basics)
- **PV** (Planned Value): ab tak kitna kaam hona chahiye tha (₹ mein).
- **EV** (Earned Value): sach mein kitna kaam hua (₹ mein).
- **AC** (Actual Cost): kitna kharch hua.
- **CPI = EV ÷ AC** (1 se kam = budget se zyada kharch); **SPI = EV ÷ PV** (1 se kam = peeche).

```callout
{"kind": "example", "title": "EVM example", "body": "Budget ₹10 lakh. Aaj tak plan: 50% (PV ₹5 L). Hua: 40% (EV ₹4 L). Kharch: ₹5 L (AC). CPI = 4/5 = 0.8 (over budget), SPI = 4/5 = 0.8 (peeche)."}
```

## H – Haath se karo
1. Pichhle lesson ke project ka scope statement likho (in / out / acceptance).
2. 3 level ka WBS banao (kam se kam 15 work packages).
3. 10 activities ki dependencies aur duration (three-point) likho; critical path dhoondho.
4. Google Sheets / ProjectLibre mein Gantt chart banao.
5. Budget + contingency banao aur ek EVM example calculate karo (CPI, SPI).

## J – Summary
- Scope statement (in / out), WBS (100% rule), change control.
- Dependencies, PERT estimate, critical path, float, Gantt; crashing / fast tracking.
- Cost estimates, budget, contingency vs management reserve.
- EVM: PV, EV, AC; CPI = EV/AC, SPI = EV/PV.

## O – Aage kya
Har plan ke saath "kya galat ho sakta hai": agla lesson risk management.
===en===
## S – Story: what did "website" mean?
The client said "we need a website". The agency designed 5 pages. The client: "Where are the payment gateway, blog and admin panel?" They had understood "website" differently. On the next project the agency built a WBS first: every deliverable broken into small tasks, signed by the client. The same kind of "website" project finished on time with no arguments.

**After this lesson you'll learn the basics of scope statements, WBS, estimation, the critical path, Gantt charts, budgets and Earned Value.**

## A – Analogy: a house plan
Before building a house you settle the plan (scope), the order of work (schedule: foundation first, then walls) and the cost (budget). Without a plan, the mason builds whatever he understood.

## M – Chunk 1: Scope and the WBS
- **Scope statement:** what will be built, what will **not** be (out of scope), acceptance criteria.
- **WBS (Work Breakdown Structure):** breaking the whole job into deliverables and work packages.
- **The 100% rule:** the WBS covers all the work, and nothing extra.
- **Scope creep:** work growing without approval; the cure is change control.

```mindmap
{
 "center": "Website project (WBS)",
 "branches": [
  {"label": "1 Design", "children": ["1.1 Wireframes", "1.2 UI screens"]},
  {"label": "2 Development", "children": ["2.1 Frontend", "2.2 Payments", "2.3 Admin"]},
  {"label": "3 Content", "children": ["3.1 Copy", "3.2 Images"]},
  {"label": "4 Testing", "children": ["4.1 QA", "4.2 UAT"]},
  {"label": "5 Launch", "children": ["5.1 Deploy", "5.2 Training"]}
 ]
}
```

## M – Chunk 2: The schedule
- A list of activities, dependencies (B after A), duration estimates.
- **Estimation:** analogous (like a past project), parametric (₹ / sq ft), three-point: (O + 4M + P) ÷ 6 (PERT).
- **Critical path:** the longest path; a delay on it = a project delay. Other activities have **float** (slack).
- **Gantt chart:** bars on a timeline; milestones as diamonds.
- Compressing the schedule: **crashing** (more people / money), **fast tracking** (work in parallel; more risk).

## M – Chunk 3: Cost and budget
| Term | Meaning |
|---|---|
| Cost estimate | The cost of each work package |
| Budget | The total + a contingency reserve (known risks) |
| Management reserve | For unknown risks (sponsor-controlled) |
| Cost baseline | The approved budget over time |

## M – Chunk 4: Earned Value (basics)
- **PV** (Planned Value): how much work should be done by now (in ₹).
- **EV** (Earned Value): how much work is actually done (in ₹).
- **AC** (Actual Cost): how much has been spent.
- **CPI = EV ÷ AC** (below 1 = over budget); **SPI = EV ÷ PV** (below 1 = behind schedule).

```callout
{"kind": "example", "title": "An EVM example", "body": "Budget ₹10 lakh. Planned so far: 50% (PV ₹5 L). Done: 40% (EV ₹4 L). Spent: ₹5 L (AC). CPI = 4/5 = 0.8 (over budget), SPI = 4/5 = 0.8 (behind)."}
```

## H – Hands-on
1. Write a scope statement for last lesson's project (in / out / acceptance).
2. Build a 3-level WBS (at least 15 work packages).
3. Write dependencies and durations (three-point) for 10 activities; find the critical path.
4. Make a Gantt chart in Google Sheets / ProjectLibre.
5. Build a budget + contingency and calculate an EVM example (CPI, SPI).

## J – Summary
- Scope statement (in / out), WBS (100% rule), change control.
- Dependencies, PERT estimates, critical path, float, Gantt; crashing / fast tracking.
- Cost estimates, budget, contingency vs management reserve.
- EVM: PV, EV, AC; CPI = EV/AC, SPI = EV/PV.

## O – What's next
With every plan comes "what could go wrong": next lesson is risk management.
===cheat-hi===
**Scope, time, cost**

- Scope: in / out / acceptance · WBS (100% rule)
- Scope creep → change control
- PERT = (O + 4M + P) ÷ 6
- Critical path = sabse lamba, float 0
- Crashing (zyada resource) · fast tracking (parallel)
- CPI = EV / AC · SPI = EV / PV (<1 = problem)
===cheat-en===
**Scope, time, cost**

- Scope: in / out / acceptance · WBS (100% rule)
- Scope creep → change control
- PERT = (O + 4M + P) ÷ 6
- Critical path = the longest, float 0
- Crashing (more resources) · fast tracking (parallel)
- CPI = EV / AC · SPI = EV / PV (<1 = a problem)
===questions===
Q: Optimistic 4, most likely 6, pessimistic 14 din. PERT estimate? || Optimistic 4, most likely 6, pessimistic 14 days. The PERT estimate?
- 6 din || 6 days
* 7 din || 7 days
- 8 din || 8 days
> (4 + 4×6 + 14) ÷ 6 = 42 ÷ 6 = 7. || (4 + 4×6 + 14) ÷ 6 = 42 ÷ 6 = 7.

Q: EV ₹4 L, AC ₹5 L. CPI aur matlab? || EV ₹4 L, AC ₹5 L. The CPI and what it means?
* 0.8: budget se zyada kharch || 0.8: over budget
- 1.25: budget se kam kharch || 1.25: under budget
- 1: bilkul sahi || 1: exactly on budget
> CPI = EV ÷ AC; 1 se kam = har ₹1 pe ₹0.80 ka kaam. || CPI = EV ÷ AC; below 1 means ₹0.80 of work per ₹1 spent.

Q: Critical path ki activity mein 2 din der. Project pe asar? || An activity on the critical path is 2 days late. The effect on the project?
- Koi asar nahi || No effect
* Project bhi 2 din late (agar kuch na kiya) || The project is also 2 days late (unless you act)
- Project jaldi khatam || The project finishes early
> Critical path pe float zero hota hai. || The critical path has zero float.

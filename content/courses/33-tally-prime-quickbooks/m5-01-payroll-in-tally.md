---
title: Payroll in Tally: employees, salary, PF aur ESI basics
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 30 employees ki Excel sheet
Ek factory ka accountant har mahine 30 employees ki salary Excel mein banata tha: attendance, overtime, PF, ESI, advance katauti. Ek formula galat hua, aur 3 mahine tak 8 logon ka PF kam kata. Inspection mein penalty lagi. Tally Payroll mein pay heads ek baar sahi set ho jaayein toh har mahine calculation aur payslip apne aap.

**Is lesson ke baad aap Tally mein payroll on kar paoge, employees aur pay heads bana paoge, attendance aur salary voucher daal paoge, aur PF/ESI ka basic hisaab samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Salary toh bas basic plus HRA hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Earnings, deductions, aur employer ka contribution. Har ek ek 'pay head' hai."},
  {"character": "chintu", "mood": "surprised", "say": "PF ka percentage yaad rakhna padega?"},
  {"character": "guru", "mood": "happy", "say": "Ek baar pay head mein set karo, Tally har mahine laga dega."}
 ]
}
```

## A – Analogy: thali ka bill
Thali mein dal, sabzi, roti (earnings) jodte hain. Coupon/discount (deductions) ghatate hain. Aur restaurant ka service charge alag (employer contribution). Payslip yahi bill hai.

## M – Chunk 1: Payroll setup
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "F11 → Maintain Payroll: Yes (statutory bhi on)", "kind": "start"},
  {"id": "b", "label": "Employee Groups (Office, Factory) + Employees (DOJ, PAN, UAN, bank)"},
  {"id": "c", "label": "Attendance types: Present days, Overtime hours"},
  {"id": "d", "label": "Pay Heads: earnings, deductions, employer contributions"},
  {"id": "e", "label": "Salary Details: group/employee ke pay heads aur amount", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: Pay heads aur statutory
```mindmap
{
 "center": "Pay heads",
 "branches": [
  {"label": "Earnings", "children": ["Basic, DA", "HRA, conveyance", "Overtime, bonus"]},
  {"label": "Employee deductions", "children": ["PF (employee share)", "ESI (employee share)", "Professional Tax, TDS", "Salary advance"]},
  {"label": "Employer contributions", "children": ["PF (employer share: EPF + EPS)", "ESI (employer share)", "Admin charges"]}
 ]
}
```

**PF/ESI ka basic (aam niyam, confirm karte raho):**
| | Employee | Employer |
|---|---|---|
| EPF | Basic + DA ka 12% | 12% (EPS 8.33% + EPF 3.67%, wage ceiling ke hisaab se) |
| ESI | 0.75% gross | 3.25% gross (gross ek limit tak ho tab lagu) |

```callout
{
 "kind": "warning",
 "title": "Rates aur wage definition badal sakte hain",
 "body": "PF ceiling, ESI limit, professional tax (state-wise) aur naye labour codes ke baad 'wages' ki definition: yeh sab sarkar badal sakti hai. Salary structure set karne se pehle HR/CA se current niyam confirm karo."
}
```

## M – Chunk 3: Har mahine ka kaam
| Step | Voucher / report |
|---|---|
| Attendance daalo | Attendance voucher (Ctrl+F5) |
| Salary process | Payroll voucher (Ctrl+F4) → auto-fill employees |
| Salary payment | Payment voucher (bank se) |
| PF/ESI jama | Payment voucher (statutory dues) |
| Reports | Pay Slip, Pay Sheet, Attendance Sheet, PF/ESI reports |

## H – Hands-on
**Worked example.** Employee "Amit", Basic ₹12,000, HRA ₹4,000, 26 working days mein 24 present. Earnings (pro-rata attendance pe) → PF employee 12% of earned basic, ESI 0.75% of gross (agar limit ke andar), PT state ke hisaab se → net pay. Employer PF aur ESI alag kharche ki tarah.

**Aapki baari.**
1. Practice company mein payroll on karo, 2 employee groups aur 4 employees banao.
2. Basic, HRA, PF (employee + employer), ESI pay heads banao aur salary details bharo.
3. Ek mahine ka attendance aur payroll voucher daalo; ek employee ka payslip nikalo.

## J – Summary
- F11 payroll on → groups, employees → attendance types → pay heads → salary details.
- Pay heads: earnings, employee deductions, employer contributions.
- PF/ESI ka basic hisaab; rates, limits aur wage definition HR/CA se confirm.
- Monthly: attendance (Ctrl+F5) → payroll (Ctrl+F4) → payment → payslip.
## O – Aage kya
Agla module: **Reports aur bank reconciliation**: Trial Balance, P&L, Balance Sheet. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 30 employees in an Excel sheet
A factory accountant built salaries for 30 employees in Excel every month: attendance, overtime, PF, ESI, advance deductions. One formula broke, and for 3 months 8 people's PF was under-deducted. An inspection brought a penalty. In Tally Payroll, once pay heads are set correctly, monthly calculations and payslips happen automatically.

**After this lesson you'll be able to turn on payroll in Tally, create employees and pay heads, enter attendance and salary vouchers, and understand the basics of PF/ESI.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Salary is just basic plus HRA, right?"},
  {"character": "guru", "mood": "explaining", "say": "Earnings, deductions, and the employer's contribution. Each one is a 'pay head'."},
  {"character": "chintu", "mood": "surprised", "say": "Do I have to remember PF percentages?"},
  {"character": "guru", "mood": "happy", "say": "Set them once in the pay head, and Tally applies them every month."}
 ]
}
```

## A – Analogy: a thali bill
Add up the dal, sabzi and roti (earnings). Subtract the coupon (deductions). The restaurant's service charge is separate (employer contribution). A payslip is that bill.

## M – Chunk 1: Payroll setup
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "F11 → Maintain Payroll: Yes (statutory too)", "kind": "start"},
  {"id": "b", "label": "Employee Groups (Office, Factory) + Employees (DOJ, PAN, UAN, bank)"},
  {"id": "c", "label": "Attendance types: Present days, Overtime hours"},
  {"id": "d", "label": "Pay Heads: earnings, deductions, employer contributions"},
  {"id": "e", "label": "Salary Details: pay heads and amounts per group/employee", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: Pay heads and statutory deductions
```mindmap
{
 "center": "Pay heads",
 "branches": [
  {"label": "Earnings", "children": ["Basic, DA", "HRA, conveyance", "Overtime, bonus"]},
  {"label": "Employee deductions", "children": ["PF (employee share)", "ESI (employee share)", "Professional Tax, TDS", "Salary advance"]},
  {"label": "Employer contributions", "children": ["PF (employer share: EPF + EPS)", "ESI (employer share)", "Admin charges"]}
 ]
}
```

**PF/ESI basics (common rules; keep confirming):**
| | Employee | Employer |
|---|---|---|
| EPF | 12% of Basic + DA | 12% (EPS 8.33% + EPF 3.67%, subject to the wage ceiling) |
| ESI | 0.75% of gross | 3.25% of gross (applies when gross is within a limit) |

```callout
{
 "kind": "warning",
 "title": "Rates and the wage definition can change",
 "body": "The PF ceiling, ESI limit, professional tax (state-wise) and the definition of 'wages' under the new labour codes can all be changed by the government. Confirm current rules with HR or a CA before setting salary structures."
}
```

## M – Chunk 3: The monthly routine
| Step | Voucher / report |
|---|---|
| Enter attendance | Attendance voucher (Ctrl+F5) |
| Process salary | Payroll voucher (Ctrl+F4) → auto-fill employees |
| Pay salaries | Payment voucher (from the bank) |
| Deposit PF/ESI | Payment voucher (statutory dues) |
| Reports | Pay Slip, Pay Sheet, Attendance Sheet, PF/ESI reports |

## H – Hands-on
**Worked example.** Employee "Amit", Basic ₹12,000, HRA ₹4,000, present 24 of 26 working days. Earnings (pro-rata by attendance) → employee PF at 12% of earned basic, ESI at 0.75% of gross (if within the limit), PT by state → net pay. Employer PF and ESI are booked as separate expenses.

**Your turn.**
1. Turn on payroll in your practice company and create 2 employee groups and 4 employees.
2. Create Basic, HRA, PF (employee + employer) and ESI pay heads and fill in salary details.
3. Enter one month's attendance and payroll voucher; print one employee's payslip.

## J – Summary
- F11 payroll on → groups, employees → attendance types → pay heads → salary details.
- Pay heads: earnings, employee deductions, employer contributions.
- PF/ESI basics; confirm rates, limits and the wage definition with HR/CA.
- Monthly: attendance (Ctrl+F5) → payroll (Ctrl+F4) → payment → payslips.
## O – What's next
Next module: **Reports and bank reconciliation**: Trial Balance, P&L, Balance Sheet. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Payroll**

- F11 → payroll · groups · employees · pay heads · salary details
- Earnings · employee deductions · employer contributions
- EPF 12% + 12% · ESI 0.75% + 3.25% (limits confirm karo)
- Ctrl+F5 attendance · Ctrl+F4 payroll
- Pay Slip · Pay Sheet
===cheat-en===
**Payroll**

- F11 → payroll · groups · employees · pay heads · salary details
- Earnings · employee deductions · employer contributions
- EPF 12% + 12% · ESI 0.75% + 3.25% (confirm limits)
- Ctrl+F5 attendance · Ctrl+F4 payroll
- Pay Slip · Pay Sheet
===questions===
Q: Employer ka PF contribution kis type ka pay head hai? || What type of pay head is the employer's PF contribution?
- Earnings || Earnings
- Employee deduction || Employee deduction
* Employer's statutory contribution || Employer's statutory contribution
> Yeh employee ki salary se nahi katta, company ka kharcha hai. || It isn't deducted from salary; it's the company's expense.

Q: Tally mein salary process karne ka voucher? || Which voucher processes salaries in Tally?
* Payroll voucher (Ctrl+F4) || Payroll voucher (Ctrl+F4)
- Contra (F4) || Contra (F4)
- Credit note || Credit note
> Payroll voucher pay heads ke hisaab se salary calculate karta hai. || The payroll voucher calculates salary from the pay heads.

Q: Payroll set karne se pehle PF/ESI ke current rates kahan confirm karein? || Where should you confirm current PF/ESI rates before setting payroll?
- Purane Excel se || An old Excel file
* HR/CA ya official notifications se || HR/CA or official notifications
- Andaze se || By guessing
> Rates, limits aur wage definition badal sakte hain. || Rates, limits and the wage definition can change.

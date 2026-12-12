---
title: Objects, fields aur relationships
type: text
minutes: 15
free: false
---
===hi===
## S – Story: ek candidate, 5 jobs
Ek agency ne Salesforce mein "Candidate" object banaya aur usme ek "Job" text field rakha. Problem: ek candidate 5 jobs ke liye apply karta hai; har baar purana job overwrite. Admin ne sahi data model banaya: Candidate, Job, aur beech mein "Application" (junction object). Ab har candidate ki har job application ka stage alag track hota. Data model sahi ho to reports khud bolne lagti hain.

**Is lesson ke baad aap standard vs custom objects, field types, formula aur roll-up fields, lookup vs master-detail, junction objects, record types, validation rules aur Schema Builder samjhoge.**

## A – Analogy: school ka register
Students ek register, classes doosra, aur "enrollment" teesra (kaun student kis class mein). Ek student kai classes mein, ek class mein kai students. Wahi many-to-many: junction object.

## M – Chunk 1: Objects aur fields
- **Standard objects:** Account, Contact, Lead, Opportunity, Case...
- **Custom objects:** aapke business ke liye (API name `__c` se khatam: `Candidate__c`).
- Field types: Text, Number, Currency, Percent, Date / DateTime, Picklist, Multi-select picklist, Checkbox, Email, Phone, URL, Lookup, Master-Detail, **Formula**, **Roll-Up Summary**, Long Text Area.
- Picklist mein fixed values = saaf reports; free text kam rakho.

## M – Chunk 2: Relationships
| | Lookup | Master-Detail |
|---|---|---|
| Joda | Dheela | Mazboot |
| Parent delete | Child bacha rehta hai (option) | Child bhi delete |
| Sharing / owner | Child ka apna | Parent se aata hai |
| Roll-up summary | Nahi (standard mein) | Haan (COUNT, SUM, MIN, MAX) |
| Required | Optional | Hamesha required |
**Many-to-many:** junction object jiske do master-detail (jaise Application: Candidate + Job).

```mindmap
{
 "center": "Recruitment data model",
 "branches": [
  {"label": "Account (Client)", "children": ["Contacts", "Jobs"]},
  {"label": "Job__c", "children": ["Lookup: Account", "Status, openings"]},
  {"label": "Candidate__c", "children": ["Skills, experience", "Resume link"]},
  {"label": "Application__c", "children": ["Master-detail: Job + Candidate", "Stage"]}
 ]
}
```

## M – Chunk 3: Formula, roll-up aur validation
- **Formula field:** dusre fields se calculate (jaise `Expected_CTC__c - Current_CTC__c`, ya `TODAY() - Applied_Date__c`).
- **Roll-up summary:** master pe children ka COUNT / SUM (jaise Job pe "Total Applications").
- **Validation rule:** galat data save hone se roke; formula TRUE ho to error.

```text
AND(
  ISPICKVAL(Stage__c, "Offered"),
  ISBLANK(Offered_CTC__c)
)
Error: "Offer stage mein Offered CTC bharna zaroori hai."
```

```callout
{"kind": "warning", "title": "Field banane se pehle socho", "body": "Field ka naam, type aur API name baad mein badalna mushkil (reports, flows, integrations toot sakte hain). Pehle data model kaagaz / Schema Builder pe banao, phir Setup mein."}
```

## M – Chunk 4: Record types, layouts aur Schema Builder
- **Record types:** ek object ke alag processes (jaise Job: "Permanent" vs "Contract") ke alag picklist values aur layouts.
- **Page layouts / Dynamic Forms:** kaun se fields kahan dikhen.
- **Schema Builder:** objects aur relationships ka visual diagram.

## H – Haath se karo
1. Recruitment data model kaagaz pe banao: Account (client), Job__c, Candidate__c, Application__c.
2. Org mein teeno custom objects banao, tabs ke saath.
3. Job → Account lookup; Application pe Job aur Candidate ke master-detail (junction).
4. 2 formula fields, 1 roll-up summary (Job pe applications count), 1 validation rule banao.
5. Schema Builder ka screenshot lo aur 10 test records daalo.

## J – Summary
- Standard + custom objects (`__c`); sahi field type, picklists.
- Lookup (dheela) vs master-detail (mazboot, roll-up); junction = many-to-many.
- Formula, roll-up summary, validation rules.
- Record types, page layouts, Schema Builder; pehle design, phir build.

## O – Aage kya
Ab mini project: apne recruitment objects ke saath ek custom app.
===en===
## S – Story: one candidate, 5 jobs
An agency created a "Candidate" object in Salesforce with a "Job" text field. The problem: a candidate applies for 5 jobs, and each time the old job gets overwritten. The admin built the right data model: Candidate, Job, and an "Application" in between (a junction object). Now every application by every candidate has its own tracked stage. Get the data model right and the reports start speaking for themselves.

**After this lesson you'll understand standard vs custom objects, field types, formula and roll-up fields, lookup vs master-detail, junction objects, record types, validation rules and Schema Builder.**

## A – Analogy: a school register
Students in one register, classes in another, and "enrolment" in a third (which student is in which class). One student takes many classes; one class has many students. That's many-to-many: a junction object.

## M – Chunk 1: Objects and fields
- **Standard objects:** Account, Contact, Lead, Opportunity, Case...
- **Custom objects:** for your business (API names end in `__c`: `Candidate__c`).
- Field types: Text, Number, Currency, Percent, Date / DateTime, Picklist, Multi-select picklist, Checkbox, Email, Phone, URL, Lookup, Master-Detail, **Formula**, **Roll-Up Summary**, Long Text Area.
- Fixed picklist values = clean reports; keep free text to a minimum.

## M – Chunk 2: Relationships
| | Lookup | Master-Detail |
|---|---|---|
| Link | Loose | Tight |
| Parent deleted | The child can survive (option) | The child is deleted too |
| Sharing / owner | The child's own | Inherited from the parent |
| Roll-up summary | No (on standard setups) | Yes (COUNT, SUM, MIN, MAX) |
| Required | Optional | Always required |
**Many-to-many:** a junction object with two master-details (e.g. Application: Candidate + Job).

```mindmap
{
 "center": "Recruitment data model",
 "branches": [
  {"label": "Account (Client)", "children": ["Contacts", "Jobs"]},
  {"label": "Job__c", "children": ["Lookup: Account", "Status, openings"]},
  {"label": "Candidate__c", "children": ["Skills, experience", "Resume link"]},
  {"label": "Application__c", "children": ["Master-detail: Job + Candidate", "Stage"]}
 ]
}
```

## M – Chunk 3: Formulas, roll-ups and validation
- **Formula field:** calculated from other fields (e.g. `Expected_CTC__c - Current_CTC__c`, or `TODAY() - Applied_Date__c`).
- **Roll-up summary:** COUNT / SUM of children on the master (e.g. "Total Applications" on Job).
- **Validation rule:** stops bad data being saved; an error when the formula is TRUE.

```text
AND(
  ISPICKVAL(Stage__c, "Offered"),
  ISBLANK(Offered_CTC__c)
)
Error: "Offered CTC is required at the Offer stage."
```

```callout
{"kind": "warning", "title": "Think before creating a field", "body": "A field's name, type and API name are hard to change later (reports, flows and integrations can break). Design the data model on paper / in Schema Builder first, then in Setup."}
```

## M – Chunk 4: Record types, layouts and Schema Builder
- **Record types:** different processes on one object (e.g. Job: "Permanent" vs "Contract") with different picklist values and layouts.
- **Page layouts / Dynamic Forms:** which fields show where.
- **Schema Builder:** a visual diagram of objects and relationships.

## H – Hands-on
1. Draw the recruitment data model on paper: Account (client), Job__c, Candidate__c, Application__c.
2. Create the three custom objects in your org, with tabs.
3. A Job → Account lookup; master-details from Application to Job and Candidate (the junction).
4. Create 2 formula fields, 1 roll-up summary (application count on Job) and 1 validation rule.
5. Screenshot Schema Builder and add 10 test records.

## J – Summary
- Standard + custom objects (`__c`); the right field types, picklists.
- Lookup (loose) vs master-detail (tight, roll-ups); junction = many-to-many.
- Formulas, roll-up summaries, validation rules.
- Record types, page layouts, Schema Builder; design first, then build.

## O – What's next
Now a mini project: a custom app with your recruitment objects.
===cheat-hi===
**Objects aur fields**

- Custom object / field API name: `__c`
- Picklist > free text (saaf reports)
- Lookup: dheela · Master-detail: mazboot, cascade delete, roll-up
- Junction object = many-to-many (2 master-details)
- Formula · Roll-up summary (COUNT / SUM / MIN / MAX) · Validation rule
- Record types · page layouts · Schema Builder
===cheat-en===
**Objects and fields**

- Custom object / field API names: `__c`
- Picklists > free text (clean reports)
- Lookup: loose · Master-detail: tight, cascade delete, roll-ups
- Junction object = many-to-many (2 master-details)
- Formula · Roll-up summary (COUNT / SUM / MIN / MAX) · Validation rule
- Record types · page layouts · Schema Builder
===questions===
Q: Ek candidate kai jobs mein, ek job mein kai candidates. Kaise model karein? || One candidate in many jobs, one job with many candidates. How do you model it?
- Candidate pe ek Job text field || A Job text field on Candidate
* Junction object (Application) do master-detail ke saath || A junction object (Application) with two master-details
- Sirf ek object || A single object
> Many-to-many ke liye junction object. || Many-to-many needs a junction object.

Q: Parent pe children ka count chahiye (jaise Job pe applications). Kaunsa field? || You need a count of children on the parent (e.g. applications on Job). Which field?
* Roll-up summary (master-detail pe) || A roll-up summary (on master-detail)
- Text field || A text field
- URL field || A URL field
> Roll-up summary master-detail relationship pe kaam karta hai. || Roll-up summaries work on master-detail relationships.

Q: "Offered" stage pe Offered CTC khali ho to save rokna. Kya banayein? || Block saving at the "Offered" stage if Offered CTC is blank. What do you build?
- Report || A report
* Validation rule || A validation rule
- List view || A list view
> Validation rule ka formula TRUE hone pe error dikhta hai. || The validation rule shows an error when its formula is TRUE.

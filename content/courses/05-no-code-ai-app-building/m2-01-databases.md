---
title: Databases: app ka data sahi tareeke se
type: text
minutes: 13
free: false
---
===hi===
## S – Story: ek table mein sab kuch
Ek startup ne apni booking app ka saara data ek hi table mein rakha: customer ka naam, phone, har booking, payment, sab ek row mein. 2 bookings wale customer ki do rows, phone number badla to ek row mein update, doosri mein purana. Reports galat, refunds galat. Unhone data ko alag tables mein toda: Users, Bookings, Payments, rishton ke saath. Galtiyan band.

**Is lesson ke baad aap tables, fields, data types, relationships, no-code databases (Airtable, Supabase, Bubble DB) aur privacy rules samjhoge.**

## A – Analogy: school ki almirah
Ek almirah mein sab kuch thoons do to kuch nahi milega. Alag drawers (tables) mein rakho: students, classes, fees, aur har cheez pe label (fields). Rishta: "is student ki fees" wala label.

## M – Chunk 1: Tables, fields, types
| Concept | Example |
|---|---|
| Table | Users, Bookings, Payments |
| Field (column) | name, email, booking_date |
| Record (row) | Ek user / ek booking |
| Data types | text, number, date, yes/no, file, option set, link to another table |
| Unique ID | Har record ka apna ID |

## M – Chunk 2: Relationships
```mindmap
{
 "center": "Tuition app data model",
 "branches": [
  {"label": "Users", "children": ["Role: student / teacher", "Email, phone"]},
  {"label": "Classes", "children": ["Teacher (link)", "Subject, time"]},
  {"label": "Enrollments", "children": ["Student + Class (links)"]},
  {"label": "Homework", "children": ["Class (link)", "File, due date"]},
  {"label": "Payments", "children": ["Student (link)", "Amount, status"]}
 ]
}
```
- One-to-many: ek teacher, kai classes.
- Many-to-many: student ↔ class: beech mein **Enrollments** table.

## M – Chunk 3: Platforms ka database
| Platform | Database |
|---|---|
| Bubble | Built-in database (data types + privacy rules) |
| Glide / Softr | Google Sheets / Airtable / built-in tables |
| FlutterFlow | Firebase Firestore ya Supabase |
| Lovable / Bolt | Aksar Supabase (Postgres) |
| Airtable | Spreadsheet jaisa DB + API |

```callout
{"kind": "warning", "title": "Privacy rules pehle din se", "body": "Default mein kai platforms pe data galat setting se sabko dikh sakta hai. Bubble privacy rules / Supabase Row Level Security (RLS) lagao: har user sirf apna data dekhe. Phone, address, payments jaisi cheezein kabhi public nahi."}
```

## M – Chunk 4: Data quality
- Option sets / dropdowns: free text kam (jaise status: pending / paid / failed).
- Required fields aur validation (email format).
- Dates ek format mein; time zone (IST) dhyaan.
- Test data alag; asli data ka backup / export.

## H – Haath se karo
1. Apne app idea ke liye 4-5 tables aur unke fields kaagaz pe likho.
2. One-to-many aur many-to-many relationships mark karo.
3. Airtable ya Supabase free mein tables banao aur 20 dummy records daalo.
4. Ek privacy rule / RLS policy likho: user sirf apne records dekhe.
5. Ek view / filter banao: "aaj ke due homework".

## J – Summary
- Tables, fields, records, types, IDs.
- One-to-many, many-to-many (junction table).
- Bubble DB, Firebase, Supabase, Airtable: platform ke hisaab se.
- Privacy rules / RLS, option sets, validation, backups.

## O – Aage kya
Ab app ko dimaag do: AI API connect karna.
===en===
## S – Story: everything in one table
A startup kept all its booking app's data in a single table: the customer's name, phone, every booking, payment, all in one row. A customer with 2 bookings had two rows; when the phone number changed, one row was updated and the other kept the old one. Reports were wrong, refunds were wrong. They split the data into separate tables: Users, Bookings, Payments, with relationships. The errors stopped.

**After this lesson you'll understand tables, fields, data types, relationships, no-code databases (Airtable, Supabase, Bubble DB) and privacy rules.**

## A – Analogy: the school cupboard
Stuff everything into one cupboard and you'll find nothing. Use separate drawers (tables): students, classes, fees, with a label on everything (fields). A relationship is the label saying "this student's fees".

## M – Chunk 1: Tables, fields, types
| Concept | Example |
|---|---|
| Table | Users, Bookings, Payments |
| Field (column) | name, email, booking_date |
| Record (row) | One user / one booking |
| Data types | text, number, date, yes/no, file, option set, link to another table |
| Unique ID | Every record's own ID |

## M – Chunk 2: Relationships
```mindmap
{
 "center": "Tuition app data model",
 "branches": [
  {"label": "Users", "children": ["Role: student / teacher", "Email, phone"]},
  {"label": "Classes", "children": ["Teacher (link)", "Subject, time"]},
  {"label": "Enrollments", "children": ["Student + Class (links)"]},
  {"label": "Homework", "children": ["Class (link)", "File, due date"]},
  {"label": "Payments", "children": ["Student (link)", "Amount, status"]}
 ]
}
```
- One-to-many: one teacher, many classes.
- Many-to-many: student ↔ class: an **Enrollments** table in between.

## M – Chunk 3: Platform databases
| Platform | Database |
|---|---|
| Bubble | Built-in database (data types + privacy rules) |
| Glide / Softr | Google Sheets / Airtable / built-in tables |
| FlutterFlow | Firebase Firestore or Supabase |
| Lovable / Bolt | Often Supabase (Postgres) |
| Airtable | A spreadsheet-like DB + API |

```callout
{"kind": "warning", "title": "Privacy rules from day one", "body": "On many platforms a wrong default setting can expose data to everyone. Set Bubble privacy rules / Supabase Row Level Security (RLS): each user sees only their own data. Phone numbers, addresses and payments are never public."}
```

## M – Chunk 4: Data quality
- Option sets / dropdowns: less free text (e.g. status: pending / paid / failed).
- Required fields and validation (email format).
- Dates in one format; mind the time zone (IST).
- Keep test data separate; back up / export real data.

## H – Hands-on
1. Write 4-5 tables and their fields on paper for your app idea.
2. Mark the one-to-many and many-to-many relationships.
3. Create the tables in Airtable or Supabase (free) and add 20 dummy records.
4. Write a privacy rule / RLS policy: users see only their own records.
5. Create a view / filter: "homework due today".

## J – Summary
- Tables, fields, records, types, IDs.
- One-to-many, many-to-many (a junction table).
- Bubble DB, Firebase, Supabase, Airtable: depending on the platform.
- Privacy rules / RLS, option sets, validation, backups.

## O – What's next
Now give the app a brain: connecting an AI API.
===cheat-hi===
**Databases**

- Table · field · record · type · unique ID
- One-to-many · many-to-many (junction table)
- Bubble DB · Firebase · Supabase (Postgres) · Airtable
- Privacy rules / RLS: user sirf apna data
- Option sets · required · validation · IST dates
- Test data alag · backup
===cheat-en===
**Databases**

- Table · field · record · type · unique ID
- One-to-many · many-to-many (junction table)
- Bubble DB · Firebase · Supabase (Postgres) · Airtable
- Privacy rules / RLS: users see only their own data
- Option sets · required · validation · IST dates
- Separate test data · backups
===questions===
Q: Student kai classes mein, class mein kai students. Kaise model karein? || A student in many classes, a class with many students. How do you model it?
- Ek hi table || A single table
* Beech mein Enrollments (junction) table || An Enrollments (junction) table in between
- Har student ki alag table || A separate table per student
> Many-to-many ke liye junction table. || Many-to-many needs a junction table.

Q: Supabase mein "har user sirf apna data dekhe" kaise? || How do you make "each user sees only their own data" in Supabase?
* Row Level Security (RLS) policies || Row Level Security (RLS) policies
- Colour badal ke || By changing the colour
- Kuch nahi karna || No action needed
> RLS database level pe access rokta hai. || RLS restricts access at the database level.

Q: Payment status ke liye best field type? || The best field type for payment status?
- Free text || Free text
* Option set / dropdown (pending, paid, failed) || An option set / dropdown (pending, paid, failed)
- Image || An image
> Fixed values se reports saaf. || Fixed values keep reports clean.

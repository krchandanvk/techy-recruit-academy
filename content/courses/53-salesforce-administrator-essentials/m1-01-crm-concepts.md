---
title: CRM concepts: customer ka poora hisaab ek jagah
type: text
minutes: 12
free: true
---
===hi===
## S – Story: Excel ki 14 files
Ek recruitment agency ke 8 recruiters apni-apni Excel mein candidates aur clients rakhte the. Ek hi candidate 3 recruiters ne alag clients ko bhej diya; client naraaz. Ek recruiter ne naukri chhodi, uski file ke saath 400 contacts gaye. Agency ne Salesforce liya: ek jagah sab, kaun kab kisse baat kiya, kaunsa candidate kis stage pe. Duplicates band, manager ko live dashboard. CRM software nahi, business ki yaaddasht hai.

**Is lesson ke baad aap CRM kya hai, Salesforce ka ecosystem, admin ka kaam, aur ek free Developer Edition org banana samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Excel mein sab hai na, CRM ki kya zaroorat?"},
  {"character": "guru", "mood": "thinking", "say": "8 log, 14 files, kaunsi latest hai?"},
  {"character": "chintu", "mood": "surprised", "say": "Hmm... pata nahi."},
  {"character": "guru", "mood": "explaining", "say": "CRM = ek sach, sab ke liye, history ke saath."}
 ]
}
```

## A – Analogy: dukaan ka purana khata vs smart register
Purane khate mein sirf udhaar likha hota tha. Smart register batata hai grahak kab aaya, kya khareeda, kab phir aayega, kise call karna hai. CRM wahi smart register hai.

## M – Chunk 1: CRM aur Salesforce
- **CRM:** customers, leads, deals, support cases, activities: ek system mein.
- **Salesforce:** cloud CRM platform; products: Sales Cloud, Service Cloud, Marketing Cloud, Experience Cloud, Data Cloud, Agentforce (AI agents).
- Sab ek **org** (aapka Salesforce instance) mein; browser se, mobile app se.
- Saal mein 3 releases (Spring, Summer, Winter): naye features aate rehte hain.

## M – Chunk 2: Admin ka kaam
```mindmap
{
 "center": "Salesforce Admin",
 "branches": [
  {"label": "Users", "children": ["Naye users", "Login help", "Access"]},
  {"label": "Data model", "children": ["Objects, fields", "Page layouts"]},
  {"label": "Security", "children": ["Profiles, permission sets", "Sharing"]},
  {"label": "Automation", "children": ["Flows", "Approvals"]},
  {"label": "Data", "children": ["Import, cleanup", "Duplicates"]},
  {"label": "Reports", "children": ["Reports", "Dashboards"]}
 ]
}
```
Admin = "no-code / low-code" se business ki zaroorat ko system mein badalna. Developer Apex / LWC code likhta hai; admin configuration.

## M – Chunk 3: Standard objects aur sales process
| Object | Kya hai |
|---|---|
| Lead | Naya interested insaan / company (abhi qualify nahi) |
| Account | Company / customer |
| Contact | Account ka insaan |
| Opportunity | Deal (stage, amount, close date) |
| Case | Support request |
| Activity | Task, event, call, email |
Lead **convert** hone pe Account + Contact + (optional) Opportunity banta hai.

```callout
{"kind": "tip", "title": "Free org aur Trailhead", "body": "developer.salesforce.com pe free Developer Edition org banao: poora Salesforce, practice ke liye. Trailhead (free) pe 'Admin Beginner' trail aur badges: resume mein Trailhead profile link daalo."}
```

## M – Chunk 4: Kaise sochna hai
- Pehle business process samjho (whiteboard pe), phir Salesforce mein banao.
- Standard feature pehle (clicks), custom baad mein, code sabse aakhir mein.
- Har change pehle sandbox / test org mein.

## H – Haath se karo
1. Free Developer Edition org banao aur login karo.
2. Trailhead account banao aur org connect karo; "Salesforce Platform Basics" module poora karo.
3. Ek recruitment agency ka process likho: client lead → client account → job → candidate → submission → placement.
4. Standard objects mein se kaunse use honge aur kya custom banana padega, list karo.
5. Ek Lead banao aur convert karo; dekho kya-kya bana.

## J – Summary
- CRM = customers aur deals ki ek jagah history.
- Salesforce clouds, org, 3 releases / saal.
- Admin: users, data model, security, automation, data, reports.
- Lead → Account, Contact, Opportunity; clicks pehle, code baad mein.

## O – Aage kya
Agle lesson mein Salesforce mein ghoomna: apps, tabs, list views, Setup.
===en===
## S – Story: 14 Excel files
A recruitment agency's 8 recruiters each kept candidates and clients in their own Excel files. Three recruiters sent the same candidate to different clients; the client was upset. One recruiter quit, and 400 contacts left with her file. The agency moved to Salesforce: everything in one place, who spoke to whom and when, which candidate is at which stage. Duplicates stopped and the manager got a live dashboard. A CRM isn't software; it's the business's memory.

**After this lesson you'll understand what a CRM is, the Salesforce ecosystem, an admin's job, and how to create a free Developer Edition org.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "It's all in Excel, why do we need a CRM?"},
  {"character": "guru", "mood": "thinking", "say": "8 people, 14 files: which one is the latest?"},
  {"character": "chintu", "mood": "surprised", "say": "Hmm... no idea."},
  {"character": "guru", "mood": "explaining", "say": "CRM = one truth, for everyone, with history."}
 ]
}
```

## A – Analogy: an old ledger vs a smart register
An old shop ledger only recorded credit. A smart register tells you when a customer came, what they bought, when they'll be back, whom to call. A CRM is that smart register.

## M – Chunk 1: CRM and Salesforce
- **CRM:** customers, leads, deals, support cases and activities in one system.
- **Salesforce:** a cloud CRM platform; products include Sales Cloud, Service Cloud, Marketing Cloud, Experience Cloud, Data Cloud and Agentforce (AI agents).
- Everything lives in one **org** (your Salesforce instance); in a browser or the mobile app.
- 3 releases a year (Spring, Summer, Winter): new features keep arriving.

## M – Chunk 2: The admin's job
```mindmap
{
 "center": "Salesforce Admin",
 "branches": [
  {"label": "Users", "children": ["New users", "Login help", "Access"]},
  {"label": "Data model", "children": ["Objects, fields", "Page layouts"]},
  {"label": "Security", "children": ["Profiles, permission sets", "Sharing"]},
  {"label": "Automation", "children": ["Flows", "Approvals"]},
  {"label": "Data", "children": ["Imports, clean-up", "Duplicates"]},
  {"label": "Reports", "children": ["Reports", "Dashboards"]}
 ]
}
```
Admin = turning business needs into the system with no-code / low-code. Developers write Apex / LWC code; admins configure.

## M – Chunk 3: Standard objects and the sales process
| Object | What it is |
|---|---|
| Lead | A new interested person / company (not yet qualified) |
| Account | A company / customer |
| Contact | A person at an account |
| Opportunity | A deal (stage, amount, close date) |
| Case | A support request |
| Activity | Tasks, events, calls, emails |
**Converting** a lead creates an Account + Contact + (optionally) an Opportunity.

```callout
{"kind": "tip", "title": "A free org and Trailhead", "body": "Create a free Developer Edition org at developer.salesforce.com: full Salesforce, for practice. Do the 'Admin Beginner' trail and earn badges on Trailhead (free): put your Trailhead profile link on your resume."}
```

## M – Chunk 4: How to think
- Understand the business process first (on a whiteboard), then build it in Salesforce.
- Standard features first (clicks), custom later, code last.
- Every change goes to a sandbox / test org first.

## H – Hands-on
1. Create a free Developer Edition org and log in.
2. Create a Trailhead account, connect your org, and complete the "Salesforce Platform Basics" module.
3. Write out a recruitment agency's process: client lead → client account → job → candidate → submission → placement.
4. List which standard objects you'll use and what must be custom.
5. Create a Lead and convert it; see what gets created.

## J – Summary
- CRM = one place for the history of customers and deals.
- Salesforce clouds, the org, 3 releases a year.
- Admin: users, data model, security, automation, data, reports.
- Lead → Account, Contact, Opportunity; clicks first, code later.

## O – What's next
Next lesson: finding your way around Salesforce: apps, tabs, list views, Setup.
===cheat-hi===
**CRM concepts**

- CRM = customers + leads + deals + cases + activities, ek jagah
- Clouds: Sales · Service · Marketing · Experience · Data · Agentforce
- Org = aapka instance · 3 releases / saal
- Admin: users · data model · security · automation · data · reports
- Lead → convert → Account + Contact + Opportunity
- Free Developer Edition + Trailhead
===cheat-en===
**CRM concepts**

- CRM = customers + leads + deals + cases + activities, in one place
- Clouds: Sales · Service · Marketing · Experience · Data · Agentforce
- Org = your instance · 3 releases / year
- Admin: users · data model · security · automation · data · reports
- Lead → convert → Account + Contact + Opportunity
- Free Developer Edition + Trailhead
===questions===
Q: Lead convert karne pe kya banta hai? || What does converting a lead create?
* Account, Contact aur (optional) Opportunity || An Account, a Contact and (optionally) an Opportunity
- Sirf Case || Only a Case
- Report || A report
> Qualified lead customer records mein badal jaata hai. || A qualified lead becomes customer records.

Q: Salesforce admin aam taur pe kaise kaam karta hai? || How does a Salesforce admin usually work?
- Sirf Apex code || Only Apex code
* Clicks / configuration (no-code, low-code) || Clicks / configuration (no-code, low-code)
- Hardware repair || Hardware repair
> Code developer ka kaam; admin configuration. || Code is the developer's job; admins configure.

Q: Practice ke liye free Salesforce org kahan milta hai? || Where do you get a free Salesforce org for practice?
- Kahin nahi, sirf paid || Nowhere, paid only
* Developer Edition (developer.salesforce.com) / Trailhead playground || Developer Edition (developer.salesforce.com) / a Trailhead playground
- Google Play || Google Play
> Free orgs mein poori practice ho sakti hai. || Free orgs allow full practice.

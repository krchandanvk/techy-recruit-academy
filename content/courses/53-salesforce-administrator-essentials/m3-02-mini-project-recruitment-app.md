---
title: Mini project: Recruitment app (data model)
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Apne free Developer Edition org mein ek "Recruitment" Lightning app banao: clients, jobs, candidates aur applications ke saath, sahi relationships aur data quality rules.

## H – Kya karna hai
1. **Data model:** Account (Client), Contact (client SPOC), Job__c (lookup Account), Candidate__c, Application__c (junction: Job + Candidate).
2. **Fields (kam se kam):** Job: status, openings, location, CTC range, record types (Permanent / Contract); Candidate: email, phone, skills (multi-select), experience, current / expected CTC, resume URL; Application: stage picklist, applied date, offered CTC.
3. **Formulas / roll-ups:** CTC hike %, days since applied, applications count on Job.
4. **Validation rules:** 2 (jaise Offered stage pe offered CTC zaroori; email format).
5. **UI:** Recruitment Lightning app, tabs, page layouts, Path on Application stage, 2 list views.
6. **Test data:** 5 clients, 8 jobs, 20 candidates, 30 applications (dummy).

## J – Submit karne se pehle check
- Schema Builder screenshot + app ke 5 screenshots + 1-page data model note.
- API names saaf (`Job__c`, `Stage__c`); field help text bhara.
- Sirf dummy data; asli candidates ki personal info nahi.
- Validation rules test karke dikhaya (error screenshot).
===en===
## S – Project goal
Build a "Recruitment" Lightning app in your free Developer Edition org: with clients, jobs, candidates and applications, proper relationships and data-quality rules.

## H – What to do
1. **Data model:** Account (Client), Contact (client SPOC), Job__c (lookup to Account), Candidate__c, Application__c (junction: Job + Candidate).
2. **Fields (at least):** Job: status, openings, location, CTC range, record types (Permanent / Contract); Candidate: email, phone, skills (multi-select), experience, current / expected CTC, resume URL; Application: stage picklist, applied date, offered CTC.
3. **Formulas / roll-ups:** CTC hike %, days since applied, application count on Job.
4. **Validation rules:** 2 (e.g. offered CTC required at the Offered stage; email format).
5. **UI:** the Recruitment Lightning app, tabs, page layouts, a Path on the Application stage, 2 list views.
6. **Test data:** 5 clients, 8 jobs, 20 candidates, 30 applications (dummy).

## J – Check before you submit
- A Schema Builder screenshot + 5 screenshots of the app + a 1-page data model note.
- Clean API names (`Job__c`, `Stage__c`); field help text filled in.
- Dummy data only; no real candidates' personal information.
- Validation rules tested and shown (error screenshots).

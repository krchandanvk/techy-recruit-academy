---
title: Capstone: Recruitment CRM org (objects, flow, dashboard)
type: task
minutes: 600
free: false
---
===hi===
## S – Project ka goal
Ek recruitment agency ke liye poora Salesforce CRM apne free Developer Edition org mein banao: data model se security, automation aur dashboards tak. Yahi aapka Salesforce Admin interview demo aur portfolio hai.

## H – Kya karna hai
1. **Requirements doc (1 page):** agency ka process (client → job → candidate → application → placement), users (Head, Manager, Recruiter, Intern), 10 user stories.
2. **Data model:** Account (Client), Contact, Job__c, Candidate__c, Application__c (junction), Placement__c (optional); record types (Permanent / Contract); formulas, roll-ups, 3+ validation rules; duplicate rule on Candidate email.
3. **UI:** Recruitment Lightning app, page layouts / Dynamic Forms, Path on Application stage with guidance, list views, Kanban.
4. **Security:** role hierarchy, OWD Private (Candidate, Application), permission sets / groups, FLS (CTC hidden from Intern), 1 sharing rule; Login As se test.
5. **Automation (Flows):** before-save (CTC band), after-save (Interview stage → task + client email), scheduled (7 din idle reminder), screen flow (quick add), ek approval (budget se zyada offer).
6. **Data:** 50+ dummy candidates Data Import Wizard se (CSV saaf karke), 20 jobs, 80 applications.
7. **Reports aur dashboards:** custom report type, 6 reports (summary, matrix, cross filter, bucket, formula), 2 dashboards (Recruiter dynamic, Manager funnel) + subscription.
8. **Docs + demo:** solution document (objects, automation, security decisions aur kyun), 5-minute screen-recorded demo, Trailhead profile link.

## J – Submit karne se pehle check
- Demo video + solution document + screenshots (Schema Builder, flows, dashboards) + Trailhead link.
- Har flow Debug se tested; validation rules ka error demo.
- Sirf dummy data; koi asli candidate / client ki personal info nahi.
- Naming saaf (API names, flow names + descriptions).
- LinkedIn post: "Salesforce mein Recruitment CRM banaya": 3 screenshots.
===en===
## S – Project goal
Build a complete Salesforce CRM for a recruitment agency in your free Developer Edition org: from the data model to security, automation and dashboards. This is your Salesforce Admin interview demo and portfolio.

## H – What to do
1. **Requirements doc (1 page):** the agency's process (client → job → candidate → application → placement), users (Head, Manager, Recruiter, Intern), 10 user stories.
2. **Data model:** Account (Client), Contact, Job__c, Candidate__c, Application__c (junction), Placement__c (optional); record types (Permanent / Contract); formulas, roll-ups, 3+ validation rules; a duplicate rule on Candidate email.
3. **UI:** the Recruitment Lightning app, page layouts / Dynamic Forms, a Path with guidance on the Application stage, list views, Kanban.
4. **Security:** role hierarchy, OWD Private (Candidate, Application), permission sets / groups, FLS (CTC hidden from the Intern), 1 sharing rule; test with Login As.
5. **Automation (Flows):** before-save (CTC band), after-save (Interview stage → task + client email), scheduled (7-day idle reminder), a screen flow (quick add), one approval (offers over budget).
6. **Data:** 50+ dummy candidates via the Data Import Wizard (after cleaning the CSV), 20 jobs, 80 applications.
7. **Reports and dashboards:** a custom report type, 6 reports (summary, matrix, cross filter, bucket, formula), 2 dashboards (a dynamic Recruiter dashboard, a Manager funnel) + a subscription.
8. **Docs + demo:** a solution document (objects, automation, security decisions and why), a 5-minute screen-recorded demo, your Trailhead profile link.

## J – Check before you submit
- The demo video + solution document + screenshots (Schema Builder, flows, dashboards) + Trailhead link.
- Every flow tested with Debug; a demo of the validation-rule errors.
- Dummy data only; no real candidates' / clients' personal information.
- Clean naming (API names, flow names + descriptions).
- A LinkedIn post: "Built a Recruitment CRM in Salesforce": 3 screenshots.

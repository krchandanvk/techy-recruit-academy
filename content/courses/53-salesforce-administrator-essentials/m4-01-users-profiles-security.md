---
title: Users, profiles aur security
type: text
minutes: 15
free: false
---
===hi===
## S – Story: intern ne salary dekh li
Ek company mein naye intern ko "System Administrator" profile de diya gaya, "taaki koi problem na aaye". Hafte bhar mein usne galti se 300 opportunity records delete kiye aur sabki offered CTC bhi dekh li. Recycle Bin se records wapas aaye, bharosa nahi. Admin ne least privilege lagaya: intern ko sirf zaroori objects, CTC field hidden, delete band. Security ka niyam: zaroorat jitna, utna hi access.

**Is lesson ke baad aap users aur licenses, profiles vs permission sets, org-wide defaults, role hierarchy, sharing rules, field-level security aur login security samjhoge.**

## A – Analogy: office ki chabiyan
Har employee ko building ki entry (login), apne floor ki chabi (object access), kuch almariyon ki (records), aur kuch files dekhne ki ijazat (fields). Chairman ki master key sabko nahi milti.

## M – Chunk 1: Security ki layers
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Org: login, IP ranges, MFA", "kind": "start"},
  {"id": "b", "label": "Object: kaun object CRUD (create, read, edit, delete)"},
  {"id": "c", "label": "Field: field-level security (dikhe / edit)"},
  {"id": "d", "label": "Record: OWD → role hierarchy → sharing rules → manual", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Profiles, permission sets, groups
| | Kya deta hai |
|---|---|
| Profile | Har user ka ek; basic access (object, apps, login hours) |
| Permission set | Extra permissions, kai users ko, profile badle bina |
| Permission set group | Kai permission sets ka bundle (ek role ke liye) |
| Role | Record visibility upar ki taraf (manager team ke records dekhe) |
| Public group / queue | Users ka group (sharing, case / lead assignment) |
Best practice: minimum-access profile + permission sets se extra (Salesforce bhi isi taraf badh raha hai).

## M – Chunk 3: Record-level sharing
- **Org-Wide Defaults (OWD):** sabse restrictive base: Private, Public Read Only, Public Read/Write.
- **Role hierarchy:** upar wale neeche walon ke records dekh sakte hain.
- **Sharing rules:** owner ya criteria ke hisaab se groups / roles ko access kholna.
- **Manual sharing / teams:** case-by-case.
- Niyam: OWD se band karo, baaki tools se kholo (access kabhi OWD se kam nahi hota).

```callout
{"kind": "warning", "title": "System Administrator profile", "body": "'Sab chal jaayega' ke liye admin profile dena sabse badi security galti hai: delete, export, setup sab khul jaata hai. Admin access sirf asli admins ko, aur MFA ke saath."}
```

## M – Chunk 4: Users aur login security
- User banana: naam, email, username (globally unique, email format), license, profile, role.
- Deactivate karo (delete nahi hota); freeze turant rok ke liye.
- **MFA** Salesforce logins ke liye zaroori; login IP ranges, login hours, session settings.
- **Login History** aur **Setup Audit Trail:** kisne kab kya badla.
- Password reset, "Login As" (support ke liye, permission ke saath).

## H – Haath se karo
1. 3 users banao (dummy emails): Recruiter, Recruitment Manager, Intern.
2. Role hierarchy: Head → Manager → Recruiter; OWD Candidate = Private.
3. Ek permission set "Delete Applications" banao aur sirf Manager ko do.
4. Candidate ke Current / Expected CTC fields Intern ke liye hidden (FLS).
5. Ek sharing rule: "Contract" jobs sab recruiters ko read-only. Login As se test karo.

## J – Summary
- Layers: org → object → field → record.
- Profile (base) + permission sets (extra) + role (visibility).
- OWD restrictive, phir role hierarchy / sharing rules se kholo.
- MFA, deactivate / freeze, Login History, Setup Audit Trail; least privilege.

## O – Aage kya
Ab automation: Flows se repetitive kaam apne aap.
===en===
## S – Story: the intern saw the salaries
At one company, a new intern was given the "System Administrator" profile "so there'd be no problems". Within a week he accidentally deleted 300 opportunity records and saw everyone's offered CTC. The records came back from the Recycle Bin; the trust didn't. The admin applied least privilege: the intern got only the objects he needed, the CTC field hidden, delete switched off. The security rule: as much access as needed, and no more.

**After this lesson you'll understand users and licences, profiles vs permission sets, org-wide defaults, the role hierarchy, sharing rules, field-level security and login security.**

## A – Analogy: office keys
Every employee gets building entry (login), a key to their floor (object access), to some cupboards (records), and permission to see some files (fields). Not everyone gets the chairman's master key.

## M – Chunk 1: The layers of security
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Org: login, IP ranges, MFA", "kind": "start"},
  {"id": "b", "label": "Object: who can CRUD (create, read, edit, delete)"},
  {"id": "c", "label": "Field: field-level security (visible / editable)"},
  {"id": "d", "label": "Record: OWD → role hierarchy → sharing rules → manual", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Profiles, permission sets, groups
| | What it gives |
|---|---|
| Profile | One per user; base access (objects, apps, login hours) |
| Permission set | Extra permissions, for many users, without changing the profile |
| Permission set group | A bundle of permission sets (for a role) |
| Role | Record visibility upwards (managers see their team's records) |
| Public group / queue | A group of users (sharing, case / lead assignment) |
Best practice: a minimum-access profile + permission sets for anything extra (Salesforce is moving this way too).

## M – Chunk 3: Record-level sharing
- **Org-Wide Defaults (OWD):** the most restrictive baseline: Private, Public Read Only, Public Read/Write.
- **Role hierarchy:** people higher up can see the records of those below.
- **Sharing rules:** open access to groups / roles by owner or criteria.
- **Manual sharing / teams:** case by case.
- The rule: lock down with OWD, open up with the other tools (access never drops below the OWD).

```callout
{"kind": "warning", "title": "The System Administrator profile", "body": "Giving the admin profile 'so everything works' is the biggest security mistake: delete, export and Setup all open up. Admin access is for real admins only, with MFA."}
```

## M – Chunk 4: Users and login security
- Creating a user: name, email, username (globally unique, email format), licence, profile, role.
- Deactivate users (you can't delete them); freeze for an immediate block.
- **MFA** is required for Salesforce logins; login IP ranges, login hours, session settings.
- **Login History** and the **Setup Audit Trail:** who changed what, when.
- Password resets, "Login As" (for support, with permission).

## H – Hands-on
1. Create 3 users (dummy emails): Recruiter, Recruitment Manager, Intern.
2. Role hierarchy: Head → Manager → Recruiter; set the Candidate OWD to Private.
3. Create a "Delete Applications" permission set and give it to the Manager only.
4. Hide the Candidate Current / Expected CTC fields from the Intern (FLS).
5. A sharing rule: "Contract" jobs read-only for all recruiters. Test with Login As.

## J – Summary
- Layers: org → object → field → record.
- Profile (base) + permission sets (extra) + role (visibility).
- Restrictive OWD, then open up with the role hierarchy / sharing rules.
- MFA, deactivate / freeze, Login History, Setup Audit Trail; least privilege.

## O – What's next
Now automation: let Flows do repetitive work automatically.
===cheat-hi===
**Users aur security**

- Layers: org → object (CRUD) → field (FLS) → record
- Profile (ek) + permission sets (extra) + PS groups
- OWD: Private / Public Read Only / Public Read/Write
- Role hierarchy upar dekhta · sharing rules kholte
- Users deactivate (delete nahi) · freeze
- MFA · Login History · Setup Audit Trail · least privilege
===cheat-en===
**Users and security**

- Layers: org → object (CRUD) → field (FLS) → record
- Profile (one) + permission sets (extra) + PS groups
- OWD: Private / Public Read Only / Public Read/Write
- Role hierarchy sees upward · sharing rules open access
- Deactivate users (no delete) · freeze
- MFA · Login History · Setup Audit Trail · least privilege
===questions===
Q: Kuch users ko ek extra permission deni hai, profile badle bina. Kya use karein? || You need to give some users one extra permission without changing their profile. What do you use?
* Permission set || A permission set
- Naya OWD || A new OWD
- Report || A report
> Permission sets profile ke upar extra access dete hain. || Permission sets grant extra access on top of the profile.

Q: Record-level security ka sabse restrictive base kaunsa hai? || What's the most restrictive baseline for record-level security?
- Sharing rules || Sharing rules
* Org-Wide Defaults (OWD) || Org-Wide Defaults (OWD)
- Page layouts || Page layouts
> OWD se band, baaki tools se kholo. || Lock down with the OWD, open up with the other tools.

Q: Employee ne company chhodi. User ka kya karein? || An employee has left. What do you do with their user?
- Delete karo || Delete it
* Deactivate karo (turant rokna ho to pehle freeze) || Deactivate it (freeze first for an immediate block)
- Kuch nahi || Nothing
> Salesforce users delete nahi hote; deactivate hote hain. || Salesforce users can't be deleted; they're deactivated.

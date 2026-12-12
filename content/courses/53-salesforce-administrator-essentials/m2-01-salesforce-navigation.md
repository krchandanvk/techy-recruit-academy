---
title: Salesforce navigation: apps, list views aur Setup
type: text
minutes: 11
free: false
---
===hi===
## S – Story: "mujhe mera data nahi dikhta"
Ek sales team ke naye member ne roz 20 minute apne leads dhoondhne mein lagaye: wo "All Leads" list mein 9,000 records scroll karta tha. Admin ne 5 minute mein ek list view banaya: "My Open Leads - This Week", aur ek Lightning app mein sirf zaroori tabs. Ab roz ka kaam ek click pe. Achha admin logon ka time bachata hai.

**Is lesson ke baad aap Lightning Experience, apps aur tabs, record page, list views, global search, Setup aur Object Manager samjhoge.**

## A – Analogy: mall ke floors aur dukaanein
Salesforce ek mall hai: **app** ek floor (Sales, Service), **tabs** dukaanein (Leads, Accounts), **list view** dukaan ki shelf jo aapke kaam ka maal dikhaye, aur **Setup** mall ka control room.

## M – Chunk 1: Lightning Experience ke hisse
| Hissa | Kaam |
|---|---|
| App Launcher (9 dots) | Apps aur items dhoondho |
| Navigation bar | App ke tabs |
| Global search | Kisi bhi record ko dhoondho |
| Record page | Details, related lists, activity, Chatter |
| Utility bar | Notes, history, softphone (app ke hisaab se) |
| Gear icon → Setup | Admin settings |

## M – Chunk 2: List views aur Kanban
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Object tab kholo (jaise Leads)", "kind": "start"},
  {"id": "b", "label": "New list view: naam + kaun dekh sakta hai"},
  {"id": "c", "label": "Filters: owner, status, date"},
  {"id": "d", "label": "Columns chuno + sort"},
  {"id": "e", "label": "Table / Kanban / chart view", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Kanban view (jaise opportunity stages) pe drag-drop se stage badalta hai.

## M – Chunk 3: Setup aur Object Manager
- **Setup Home:** Quick Find box se koi bhi setting (Users, Profiles, Flows...).
- **Object Manager:** har object ke fields, page layouts, record types, validation rules, buttons.
- **Lightning App Builder:** record / home / app pages drag-drop se design.
- **App Manager:** naya Lightning app: naam, logo, tabs, utility bar, kis profile ko dikhe.

```callout
{"kind": "remember", "title": "Setup ki aadat", "body": "Quick Find box hi admin ka sabse tez dost hai: 'users', 'profiles', 'flows', 'object manager' type karo. Menu mein ghoomne se 5 guna tez."}
```

## M – Chunk 4: Record page aur productivity
- **Related lists:** account ke contacts, opportunities, cases.
- **Activity timeline:** tasks, calls, emails.
- **Path:** stages ka visual aur har stage ki guidance.
- **Dynamic Forms:** fields ko conditions pe dikhana / chhupana.
- Favorites (star) aur recent items: roz ke records tez.

## H – Haath se karo
1. App Launcher se Sales app kholo aur har tab ka kaam likho.
2. Leads pe "My Open Leads - This Week" list view banao.
3. Opportunities ka Kanban view stage ke hisaab se banao.
4. Setup → Object Manager → Account kholo aur fields, page layouts dekho.
5. App Manager se "Recruitment" naam ka Lightning app banao (Accounts, Contacts, Reports tabs).

## J – Summary
- App Launcher, nav bar, global search, record page, utility bar.
- List views (filters, columns, sharing), Kanban.
- Setup: Quick Find, Object Manager, Lightning App Builder, App Manager.
- Path, Dynamic Forms, favorites: users ki productivity.

## O – Aage kya
Ab data model ka dil: objects, fields aur relationships.
===en===
## S – Story: "I can't see my data"
A new sales team member spent 20 minutes a day hunting for his leads: he scrolled through 9,000 records in "All Leads". In 5 minutes the admin built a list view, "My Open Leads - This Week", and a Lightning app with only the tabs he needed. Now his daily work is one click away. A good admin saves people's time.

**After this lesson you'll understand Lightning Experience, apps and tabs, record pages, list views, global search, Setup and Object Manager.**

## A – Analogy: a mall's floors and shops
Salesforce is a mall: an **app** is a floor (Sales, Service), **tabs** are shops (Leads, Accounts), a **list view** is the shelf showing what you need, and **Setup** is the mall's control room.

## M – Chunk 1: Parts of Lightning Experience
| Part | Job |
|---|---|
| App Launcher (9 dots) | Find apps and items |
| Navigation bar | The app's tabs |
| Global search | Find any record |
| Record page | Details, related lists, activity, Chatter |
| Utility bar | Notes, history, softphone (depends on the app) |
| Gear icon → Setup | Admin settings |

## M – Chunk 2: List views and Kanban
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Open an object tab (e.g. Leads)", "kind": "start"},
  {"id": "b", "label": "New list view: name + who can see it"},
  {"id": "c", "label": "Filters: owner, status, date"},
  {"id": "d", "label": "Choose columns + sort"},
  {"id": "e", "label": "Table / Kanban / chart view", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
In a Kanban view (e.g. opportunity stages), drag and drop changes the stage.

## M – Chunk 3: Setup and Object Manager
- **Setup Home:** find any setting from the Quick Find box (Users, Profiles, Flows...).
- **Object Manager:** each object's fields, page layouts, record types, validation rules, buttons.
- **Lightning App Builder:** design record / home / app pages by drag and drop.
- **App Manager:** a new Lightning app: name, logo, tabs, utility bar, which profiles see it.

```callout
{"kind": "remember", "title": "The Setup habit", "body": "The Quick Find box is an admin's fastest friend: type 'users', 'profiles', 'flows', 'object manager'. Five times faster than clicking through menus."}
```

## M – Chunk 4: The record page and productivity
- **Related lists:** an account's contacts, opportunities, cases.
- **Activity timeline:** tasks, calls, emails.
- **Path:** a visual of the stages and guidance for each stage.
- **Dynamic Forms:** show / hide fields based on conditions.
- Favorites (star) and recent items: faster access to daily records.

## H – Hands-on
1. Open the Sales app from the App Launcher and write down each tab's job.
2. Create a "My Open Leads - This Week" list view on Leads.
3. Create a Kanban view of Opportunities by stage.
4. Open Setup → Object Manager → Account and look at its fields and page layouts.
5. Use App Manager to create a Lightning app called "Recruitment" (Accounts, Contacts, Reports tabs).

## J – Summary
- App Launcher, nav bar, global search, record pages, utility bar.
- List views (filters, columns, sharing), Kanban.
- Setup: Quick Find, Object Manager, Lightning App Builder, App Manager.
- Path, Dynamic Forms, favorites: user productivity.

## O – What's next
Now the heart of the data model: objects, fields and relationships.
===cheat-hi===
**Navigation**

- App Launcher · nav bar · global search · utility bar
- List view: filters + columns + kaun dekhe · Kanban
- Setup → Quick Find (sabse tez)
- Object Manager: fields, layouts, record types, validation rules
- Lightning App Builder · App Manager
- Path · Dynamic Forms · favorites
===cheat-en===
**Navigation**

- App Launcher · nav bar · global search · utility bar
- List views: filters + columns + who sees them · Kanban
- Setup → Quick Find (the fastest)
- Object Manager: fields, layouts, record types, validation rules
- Lightning App Builder · App Manager
- Path · Dynamic Forms · favorites
===questions===
Q: Kisi object ke fields aur page layouts kahan badalte hain? || Where do you change an object's fields and page layouts?
* Setup → Object Manager || Setup → Object Manager
- Global search || Global search
- Chatter || Chatter
> Object Manager har object ki configuration ka ghar hai. || Object Manager is home to every object's configuration.

Q: User ko sirf uske open leads ek click mein dikhane ka tareeka? || How do you show a user only their open leads in one click?
- Naya object || A new object
* Filtered list view (My + Open) || A filtered list view (My + Open)
- Data export || A data export
> List view filters aur columns se roz ka kaam aasaan. || List-view filters and columns make daily work easy.

Q: Opportunities ko stage ke hisaab se drag-drop karne wala view? || The view that lets you drag and drop Opportunities by stage?
- Report || A report
* Kanban view || The Kanban view
- Setup Audit Trail || Setup Audit Trail
> Kanban mein card drag karne se stage update hota hai. || Dragging a card in Kanban updates the stage.

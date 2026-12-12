---
title: Reports aur dashboards
type: text
minutes: 13
free: false
---
===hi===
## S – Story: Monday ki Excel meeting
Har Monday recruitment head 3 ghante Excel jodti thi: kitne submissions, kitne interviews, kis client ke saath kya chal raha. Admin ne ek dashboard banaya: funnel (applied → interview → offer → joined), recruiter-wise submissions, client-wise open jobs, aur 7 din se atki applications. Dashboard har subah auto-refresh aur email. Monday meeting 3 ghante se 30 minute.

**Is lesson ke baad aap report types, report formats, filters aur grouping, summary formulas, dashboards, dynamic dashboards aur scheduling seekhoge.**

## A – Analogy: car ka dashboard
Gaadi chalate waqt engine khol ke nahi dekhte; dashboard pe speed, fuel, warning lights. Salesforce dashboard business ka speedometer hai.

## M – Chunk 1: Report types aur formats
- **Report type:** kaunse objects aur relationships (jaise "Jobs with Applications"); custom report types bhi bana sakte ho.
- Formats:
| Format | Kab |
|---|---|
| Tabular | Simple list (export, list) |
| Summary | Group by rows (jaise recruiter-wise) + subtotals |
| Matrix | Rows + columns group (recruiter × stage) |
| Joined | Alag report types ek saath (blocks) |

## M – Chunk 2: Report banana
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Sawaal likho: 'Is mahine recruiter-wise submissions?'", "kind": "start"},
  {"id": "b", "label": "Report type chuno"},
  {"id": "c", "label": "Filters: date range, stage, owner"},
  {"id": "d", "label": "Group rows / columns + summaries"},
  {"id": "e", "label": "Chart + save in shared folder", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Summary formula** (jaise conversion % = offers ÷ interviews), **row-level formula**, **bucket fields** (CTC ko bands mein), **cross filters** ("Jobs without Applications").

## M – Chunk 3: Dashboards
- Components: chart (bar, donut, funnel, line), gauge, metric, table.
- Har component ka source ek report.
- **Running user:** dashboard kis user ke access se data dikhaye; **dynamic dashboard** (dekhne wale ka apna access) jab har manager ko apni team dikhni ho.
- Filters dashboard pe (client, region).
- **Subscribe / schedule:** roz / hafte email.

```callout
{"kind": "tip", "title": "Ek dashboard, ek sawaal-set", "body": "Har audience ka alag dashboard: Recruiter (mere candidates), Manager (team funnel), Leadership (revenue, placements). 6-9 components se zyada nahi; sabse zaroori number upar left."}
```

## M – Chunk 4: Data quality ke bina reports jhooth
- Required fields, picklists, validation rules (module 3) = saaf reports.
- Duplicate rules aur matching rules: duplicate leads / contacts roko.
- Data Import Wizard (50,000 tak) / Data Loader (zyada records) se import; pehle CSV saaf karo.
- Report folders pe sharing: kaun dekhe / edit kare.

## H – Haath se karo
1. Custom report type banao: Jobs with Applications (with or without).
2. 4 reports: recruiter-wise submissions (summary), recruiter × stage (matrix), jobs without applications (cross filter), CTC bands (bucket).
3. Ek summary formula: offer conversion %.
4. "Recruitment Manager" dashboard: funnel, bar, metric, table (6 components) + client filter.
5. Dashboard subscription set karo (har Monday 9 baje).

## J – Summary
- Report types (standard / custom); tabular, summary, matrix, joined.
- Filters, grouping, summary / row-level formulas, buckets, cross filters.
- Dashboards: components, running user / dynamic, filters, subscriptions.
- Saaf data (validation, duplicates, import tools) = sachchi reports.

## O – Aage kya
Aakhri module: Salesforce Platform Administrator exam prep aur admin interviews.
===en===
## S – Story: the Monday Excel meeting
Every Monday the head of recruitment spent 3 hours stitching Excel together: how many submissions, how many interviews, what's happening with each client. The admin built a dashboard: a funnel (applied → interview → offer → joined), submissions by recruiter, open jobs by client, and applications stuck for 7 days. It refreshes and emails itself every morning. The Monday meeting went from 3 hours to 30 minutes.

**After this lesson you'll learn report types, report formats, filters and grouping, summary formulas, dashboards, dynamic dashboards and scheduling.**

## A – Analogy: a car dashboard
While driving you don't open the engine; the dashboard shows speed, fuel and warning lights. A Salesforce dashboard is the business's speedometer.

## M – Chunk 1: Report types and formats
- **Report type:** which objects and relationships (e.g. "Jobs with Applications"); you can build custom report types too.
- Formats:
| Format | When |
|---|---|
| Tabular | A simple list (exports, lists) |
| Summary | Group by rows (e.g. by recruiter) + subtotals |
| Matrix | Group by rows + columns (recruiter × stage) |
| Joined | Different report types together (blocks) |

## M – Chunk 2: Building a report
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Write the question: 'Submissions by recruiter this month?'", "kind": "start"},
  {"id": "b", "label": "Choose the report type"},
  {"id": "c", "label": "Filters: date range, stage, owner"},
  {"id": "d", "label": "Group rows / columns + summaries"},
  {"id": "e", "label": "Chart + save in a shared folder", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Summary formulas** (e.g. conversion % = offers ÷ interviews), **row-level formulas**, **bucket fields** (CTC in bands), **cross filters** ("Jobs without Applications").

## M – Chunk 3: Dashboards
- Components: charts (bar, donut, funnel, line), gauges, metrics, tables.
- Each component's source is a report.
- **Running user:** whose access the dashboard shows data with; a **dynamic dashboard** (the viewer's own access) when each manager should see their own team.
- Filters on the dashboard (client, region).
- **Subscribe / schedule:** daily / weekly emails.

```callout
{"kind": "tip", "title": "One dashboard, one set of questions", "body": "A separate dashboard for each audience: Recruiter (my candidates), Manager (team funnel), Leadership (revenue, placements). No more than 6-9 components; the most important number top left."}
```

## M – Chunk 4: Without data quality, reports lie
- Required fields, picklists, validation rules (module 3) = clean reports.
- Duplicate rules and matching rules: stop duplicate leads / contacts.
- Import with the Data Import Wizard (up to 50,000) / Data Loader (more records); clean the CSV first.
- Sharing on report folders: who can view / edit.

## H – Hands-on
1. Create a custom report type: Jobs with Applications (with or without).
2. 4 reports: submissions by recruiter (summary), recruiter × stage (matrix), jobs without applications (cross filter), CTC bands (bucket).
3. A summary formula: offer conversion %.
4. A "Recruitment Manager" dashboard: funnel, bar, metric, table (6 components) + a client filter.
5. Set up a dashboard subscription (every Monday at 9).

## J – Summary
- Report types (standard / custom); tabular, summary, matrix, joined.
- Filters, grouping, summary / row-level formulas, buckets, cross filters.
- Dashboards: components, running user / dynamic, filters, subscriptions.
- Clean data (validation, duplicates, import tools) = truthful reports.

## O – What's next
The last module: Salesforce Platform Administrator exam prep and admin interviews.
===cheat-hi===
**Reports aur dashboards**

- Report type = objects + relationships (custom bhi)
- Tabular · Summary · Matrix · Joined
- Summary formula · row-level formula · bucket · cross filter
- Dashboard: components ka source = report
- Running user vs dynamic dashboard · filters · subscriptions
- Import Wizard (50k tak) · Data Loader · duplicate rules
===cheat-en===
**Reports and dashboards**

- Report type = objects + relationships (custom too)
- Tabular · Summary · Matrix · Joined
- Summary formula · row-level formula · bucket · cross filter
- Dashboards: each component's source = a report
- Running user vs dynamic dashboard · filters · subscriptions
- Import Wizard (up to 50k) · Data Loader · duplicate rules
===questions===
Q: Recruiter × stage (rows aur columns dono) group chahiye. Kaunsa format? || You need recruiter × stage (both rows and columns) grouped. Which format?
- Tabular || Tabular
* Matrix || Matrix
- Joined || Joined
> Matrix rows aur columns dono pe group karta hai. || Matrix groups on both rows and columns.

Q: "Jobs jinke koi applications nahi" kaise dhoondhein? || How do you find "jobs with no applications"?
* Cross filter (Jobs without Applications) || A cross filter (Jobs without Applications)
- Bucket field || A bucket field
- Validation rule || A validation rule
> Cross filter "with / without" related records pe filter karta hai. || Cross filters filter on "with / without" related records.

Q: Har manager ko dashboard pe sirf apni team ka data dikhe. Kya use karein? || Each manager should see only their own team's data on the dashboard. What do you use?
- Har manager ka alag export || A separate export for each manager
* Dynamic dashboard (viewer ka access) || A dynamic dashboard (the viewer's access)
- Public link || A public link
> Dynamic dashboard dekhne wale ki visibility se data dikhata hai. || A dynamic dashboard shows data with the viewer's visibility.

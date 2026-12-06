---
title: Tableau aur Looker Studio
type: text
minutes: 13
free: false
---
===hi===
## S – Story: teen companies, teen tools
Ritu ne do interviews diye: ek MNC mein "Tableau aata hai?", ek startup mein "Looker Studio mein Google Ads ka dashboard bana sakte ho?" Usne socha har tool alag hai. Phir samjha: concepts same hain (dimensions, measures, filters, charts), sirf button alag. Ek tool achhe se aata ho to doosra 1-2 hafte mein.

**Is lesson ke baad aap Tableau aur Looker Studio ke basics, dimensions vs measures, calculated fields, filters aur teeno tools (Power BI, Tableau, Looker Studio) mein kab kya chunna hai, yeh seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Teen tools? Main to pagal ho jaunga!"},
  {"character": "guru", "mood": "explaining", "say": "Concept same: dimension, measure, filter, chart. Sirf interface alag."},
  {"character": "chintu", "mood": "thinking", "say": "To kaunsa pehle?"},
  {"character": "guru", "mood": "happy", "say": "Jo aapke target job mein maanga ja raha hai. Baaki baad mein aasaan."}
 ]
}
```

## A – Analogy: alag company ki car
Maruti chalani aati hai to Hyundai bhi chal jaati hai: steering, brake, gear same; bas buttons idhar-udhar. BI tools bhi aise hi hain.

## M – Chunk 1: Teeno tools ki tulna
| Point | Power BI | Tableau | Looker Studio |
|---|---|---|---|
| Kaun banata hai | Microsoft | Salesforce | Google |
| Free option | Desktop (Windows) | Tableau Public (dashboards public hote hain) | Poora free (Google account) |
| Strength | Excel / Microsoft companies, DAX | Sundar visuals, drag-drop exploration | Google Sheets, GA4, Google Ads se seedha |
| Kahan zyada | Corporates, IT services | Analytics firms, MNCs | Marketing, startups, agencies |

## M – Chunk 2: Common concepts
```mindmap
{
 "center": "BI concepts",
 "branches": [
  {"label": "Dimension", "children": ["Category / text", "City, product, date"]},
  {"label": "Measure / metric", "children": ["Number jo jodte hain", "Sales, orders"]},
  {"label": "Calculated field", "children": ["Profit %", "IF / CASE"]},
  {"label": "Filter / control", "children": ["Date range", "Dropdown"]}
 ]
}
```

## M – Chunk 3: Tableau basics
- **Connect:** Excel / CSV / database.
- **Sheet:** dimensions ko Rows / Columns pe drag, measures se bars; **Show Me** chart suggest karta hai.
- **Marks card:** colour, size, label, tooltip.
- **Calculated field:** `SUM([Profit]) / SUM([Sales])` = Profit Ratio.
- **Dashboard:** kai sheets ek jagah + filters + actions; **Story** = slides jaisa flow.
- Tableau Public pe portfolio publish karo (sirf public / dummy data).

## M – Chunk 4: Looker Studio basics
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "lookerstudio.google.com pe blank report", "kind": "start"},
  {"id": "b", "label": "Data source jodo: Google Sheets / GA4 / CSV"},
  {"id": "c", "label": "Scorecards, time series, bar, table add karo"},
  {"id": "d", "label": "Date range control + dropdown filter"},
  {"id": "e", "label": "Share link (view access) ya schedule email", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Calculated field example: `CASE WHEN Revenue >= 50000 THEN "High" ELSE "Normal" END`.

```callout
{
 "kind": "warning",
 "title": "Share karne se pehle data check karo",
 "body": "Tableau Public pe publish ki gayi har cheez duniya dekh sakti hai. Looker Studio link 'anyone with link' pe ho to bhi bahar ja sakta hai. Company ya customers ka data kabhi public mat karo; portfolio ke liye public / dummy dataset use karo."
}
```

## H – Haath se karo
**Worked example (Looker Studio).** Ek Google Sheet mein 3 mahine ki dummy sales (date, city, product, revenue, orders) → Looker Studio mein connect → 3 scorecards (Revenue, Orders, AOV = Revenue / Orders calculated field) → time series (revenue by date) → bar (city) → date range control.

**Aapki baari.**
1. Looker Studio mein upar wala dashboard banao.
2. Tableau Public install karo aur superstore data pe ek sheet + ek dashboard banao.
3. Apne target jobs (Naukri / LinkedIn) mein 20 JDs dekho: Power BI, Tableau, Looker kitni baar aaya, gino.

## J – Summary
- Concepts same: dimension, measure, calculated field, filter.
- Power BI = Microsoft / corporates; Tableau = visuals / analytics firms; Looker Studio = free, Google ecosystem.
- Tableau: Rows / Columns, Marks, Show Me, dashboards, Story.
- Looker Studio: data source, scorecards, controls, share; public data hi publish karo.
## O – Aage kya
Agla lesson: **Mini project**: apna pehla dashboard.
===en===
## S – Story: three companies, three tools
Ritu had two interviews: an MNC asked, "Do you know Tableau?" and a startup asked, "Can you build a Google Ads dashboard in Looker Studio?" She thought every tool was different. Then she realised: the concepts are the same (dimensions, measures, filters, charts), only the buttons differ. Know one tool well and you'll pick up another in 1-2 weeks.

**After this lesson you'll know the basics of Tableau and Looker Studio, dimensions vs measures, calculated fields, filters, and when to choose which of the three tools (Power BI, Tableau, Looker Studio).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Three tools? I'll go mad!"},
  {"character": "guru", "mood": "explaining", "say": "Same concepts: dimension, measure, filter, chart. Just a different interface."},
  {"character": "chintu", "mood": "thinking", "say": "So which first?"},
  {"character": "guru", "mood": "happy", "say": "Whichever your target jobs ask for. The rest come easier later."}
 ]
}
```

## A – Analogy: a car from another brand
If you can drive a Maruti, you can drive a Hyundai: steering, brakes and gears are the same; only the buttons move around. BI tools are the same.

## M – Chunk 1: Comparing the three tools
| Point | Power BI | Tableau | Looker Studio |
|---|---|---|---|
| Made by | Microsoft | Salesforce | Google |
| Free option | Desktop (Windows) | Tableau Public (dashboards are public) | Completely free (Google account) |
| Strength | Excel / Microsoft companies, DAX | Beautiful visuals, drag-and-drop exploration | Direct from Google Sheets, GA4, Google Ads |
| Most common at | Corporates, IT services | Analytics firms, MNCs | Marketing, startups, agencies |

## M – Chunk 2: Common concepts
```mindmap
{
 "center": "BI concepts",
 "branches": [
  {"label": "Dimension", "children": ["Category / text", "City, product, date"]},
  {"label": "Measure / metric", "children": ["Numbers you add up", "Sales, orders"]},
  {"label": "Calculated field", "children": ["Profit %", "IF / CASE"]},
  {"label": "Filter / control", "children": ["Date range", "Dropdown"]}
 ]
}
```

## M – Chunk 3: Tableau basics
- **Connect:** Excel / CSV / a database.
- **Sheet:** drag dimensions onto Rows / Columns, measures make the bars; **Show Me** suggests charts.
- **Marks card:** colour, size, label, tooltip.
- **Calculated field:** `SUM([Profit]) / SUM([Sales])` = Profit Ratio.
- **Dashboard:** several sheets together + filters + actions; a **Story** = a slide-like flow.
- Publish your portfolio on Tableau Public (public / dummy data only).

## M – Chunk 4: Looker Studio basics
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A blank report at lookerstudio.google.com", "kind": "start"},
  {"id": "b", "label": "Add a data source: Google Sheets / GA4 / CSV"},
  {"id": "c", "label": "Add scorecards, a time series, a bar, a table"},
  {"id": "d", "label": "A date range control + dropdown filter"},
  {"id": "e", "label": "Share a link (view access) or schedule an email", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
A calculated field example: `CASE WHEN Revenue >= 50000 THEN "High" ELSE "Normal" END`.

```callout
{
 "kind": "warning",
 "title": "Check the data before sharing",
 "body": "Anything published to Tableau Public can be seen by the whole world. A Looker Studio link set to 'anyone with the link' can also leak. Never make company or customer data public; use public / dummy datasets for your portfolio."
}
```

## H – Hands-on
**Worked example (Looker Studio).** Put 3 months of dummy sales (date, city, product, revenue, orders) in a Google Sheet → connect it in Looker Studio → 3 scorecards (Revenue, Orders, AOV = a Revenue / Orders calculated field) → a time series (revenue by date) → a bar (city) → a date range control.

**Your turn.**
1. Build the dashboard above in Looker Studio.
2. Install Tableau Public and build one sheet + one dashboard on the superstore data.
3. Look at 20 JDs for your target jobs (Naukri / LinkedIn) and count how often Power BI, Tableau and Looker appear.

## J – Summary
- Same concepts: dimension, measure, calculated field, filter.
- Power BI = Microsoft / corporates; Tableau = visuals / analytics firms; Looker Studio = free, Google ecosystem.
- Tableau: Rows / Columns, Marks, Show Me, dashboards, Story.
- Looker Studio: data source, scorecards, controls, share; publish only public data.
## O – What's next
Next lesson: **Mini project**: your first dashboard.
===cheat-hi===
**Tableau · Looker Studio**

- Dimension (category) · Measure (number)
- Power BI = corporates · Tableau = visuals · Looker = free, Google
- Tableau: Rows / Columns · Marks · Show Me · Story
- Looker: data source → scorecards → controls → share
- Public pe sirf dummy / public data
===cheat-en===
**Tableau · Looker Studio**

- Dimension (category) · Measure (number)
- Power BI = corporates · Tableau = visuals · Looker = free, Google
- Tableau: Rows / Columns · Marks · Show Me · Story
- Looker: data source → scorecards → controls → share
- Only dummy / public data in public
===questions===
Q: "City" aur "Product" BI mein kya hain? || What are "City" and "Product" in BI?
* Dimensions || Dimensions
- Measures || Measures
- Filters || Filters
> Dimension category / text hai; measure jodne wala number. || A dimension is a category / text; a measure is a number you add up.

Q: Google Sheets aur GA4 se free dashboard ke liye best? || Best for a free dashboard from Google Sheets and GA4?
- Tableau Desktop || Tableau Desktop
* Looker Studio || Looker Studio
- Excel || Excel
> Looker Studio free hai aur Google sources se seedha judta hai. || Looker Studio is free and connects directly to Google sources.

Q: Tableau Public pe kaunsa data publish karna theek hai? || Which data is fine to publish on Tableau Public?
- Company ka sales data || Company sales data
* Public ya dummy dataset || A public or dummy dataset
- Customers ki list || A customer list
> Tableau Public pe sab kuch duniya dekh sakti hai. || The whole world can see everything on Tableau Public.

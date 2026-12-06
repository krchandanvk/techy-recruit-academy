---
title: Cloud computing kya hai: IaaS, PaaS, SaaS
type: text
minutes: 13
free: true
---
===hi===
## S – Story: Diwali sale aur server crash
Ek chhoti e-commerce company ne apne office mein 2 server rakhe the. Diwali sale ke din traffic 20 guna ho gaya, website crash, aur 3 ghante ki sale doob gayi. Agle saal unhone website AWS pe daali. Sale ke din system ne apne aap server badha diye, aur sale ke baad ghata diye. Bill sirf utne ka aaya jitna use hua. Na naya hardware khareeda, na raat bhar jaage.

**Is lesson ke baad aap cloud computing ka matlab, uske 6 bade fayde, aur IaaS / PaaS / SaaS ka farq simple examples se samjha paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cloud matlab aasmaan mein data rakha hai?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Data kisi company ke bade data center mein hai. Aap internet se kiraye pe computer use karte ho."},
  {"character": "chintu", "mood": "surprised", "say": "Kiraye pe? Jaise Ola?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Gaadi khareedni nahi padti, jitna chalao utna bill."}
 ]
}
```

## A – Analogy: bijli ka connection
Pehle factory waale apna generator lagaate the. Ab bijli company se connection lete hain: jitni units use ki, utna bill. Cloud bhi wahi hai: server, storage, database "utility" ki tarah, internet pe, **pay-as-you-go**.

## M – Chunk 1: Cloud computing ki definition aur fayde
Cloud computing = internet ke zariye IT resources (server, storage, database, software) **on-demand** lena aur **jitna use utna pay** karna.

```mindmap
{
 "center": "Cloud ke fayde",
 "branches": [
  {"label": "Upfront kharcha nahi", "children": ["Capex → Opex", "Hardware nahi khareedna"]},
  {"label": "Scale up/down", "children": ["Demand ke hisaab se", "Guess nahi karna"]},
  {"label": "Speed", "children": ["Minutes mein server", "Jaldi experiment"]},
  {"label": "Economies of scale", "children": ["AWS bada khareedta hai", "Aapko sasta milta hai"]},
  {"label": "Global", "children": ["Duniya bhar ke Regions", "Minutes mein deploy"]},
  {"label": "Data center ka jhanjhat nahi", "children": ["Bijli, AC, security AWS ki"]}
 ]
}
```

**Capex vs Opex:** Capex = pehle bada kharcha (server khareedna). Opex = chalte-chalte kharcha (mahine ka bill). Cloud capex ko opex mein badalta hai.

## M – Chunk 2: IaaS, PaaS, SaaS
| Model | Aap kya sambhalte ho | Example | Analogy |
|---|---|---|---|
| IaaS | OS, app, data | Amazon EC2 (virtual server) | Khaali flat kiraye pe: furniture aapka |
| PaaS | Sirf app aur data | AWS Elastic Beanstalk | Furnished flat: bas saaman lao |
| SaaS | Sirf use karte ho | Gmail, Zoom, Salesforce | Hotel room: sab taiyaar |

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "IaaS: zyada control", "kind": "start"},
  {"id": "b", "label": "PaaS: beech mein"},
  {"id": "c", "label": "SaaS: zyada aasaan", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

## M – Chunk 3: Deployment models
- **Public cloud:** AWS, Azure, Google Cloud; sab kuch provider ke data center mein.
- **On-premises (private):** apne data center mein, apni zimmedari.
- **Hybrid:** kuch on-premises, kuch cloud (jaise purana banking system office mein, naya mobile app cloud pe).

```callout
{
 "kind": "remember",
 "title": "Exam tip",
 "body": "AWS Cloud Practitioner exam mein 'cloud ke fayde' aur 'IaaS/PaaS/SaaS' pe kai sawaal aate hain. Keyword pakdo: 'no upfront cost', 'stop guessing capacity', 'go global in minutes'."
}
```

## H – Haath se karo
**Worked example.** College fest ki website: sirf 3 din bahut traffic, baaki saal kam. On-premises mein poore saal bada server rakhna padta. Cloud mein 3 din scale up, phir down: kam kharcha.

**Aapki baari.**
1. Apne phone ke 5 apps likho aur har ek ko IaaS/PaaS/SaaS mein daalo (zyadatar SaaS honge).
2. Ek business socho jiska traffic ek mausam mein badhta hai. 3 line mein likho cloud usse kaise bachayega.
3. Capex aur opex ka ek-ek example apni zindagi se likho.

## J – Summary
- Cloud = on-demand IT resources, internet pe, pay-as-you-go.
- 6 fayde: no upfront, scale, speed, economies of scale, global, no data center hassle.
- IaaS (EC2) → PaaS (Beanstalk) → SaaS (Gmail): control kam, aasaani zyada.
- Deployment: public, on-premises, hybrid.
## O – Aage kya
Agla lesson: **AWS global infrastructure**: Regions, Availability Zones aur Edge locations. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the Diwali sale crash
A small e-commerce company kept 2 servers in its office. On Diwali sale day traffic jumped 20x, the site crashed and 3 hours of sales were lost. The next year they moved the site to AWS. On sale day the system added servers automatically and removed them afterwards. The bill covered only what was used. No new hardware, no all-nighters.

**After this lesson you'll be able to explain cloud computing, its 6 big benefits, and the difference between IaaS, PaaS and SaaS with simple examples.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cloud means data is stored in the sky?"},
  {"character": "guru", "mood": "explaining", "say": "No. It's in a company's big data center. You rent computers over the internet."},
  {"character": "chintu", "mood": "surprised", "say": "Rent? Like a cab?"},
  {"character": "guru", "mood": "happy", "say": "Yes. You don't buy the car; you pay for the ride."}
 ]
}
```

## A – Analogy: an electricity connection
Factories once ran their own generators. Now they take a connection from the power company and pay for the units used. Cloud works the same way: servers, storage and databases as a utility over the internet, **pay-as-you-go**.

## M – Chunk 1: Definition and benefits
Cloud computing = getting IT resources (servers, storage, databases, software) **on demand** over the internet and **paying only for what you use**.

```mindmap
{
 "center": "Cloud benefits",
 "branches": [
  {"label": "No upfront cost", "children": ["Capex → Opex", "No hardware to buy"]},
  {"label": "Scale up/down", "children": ["Match demand", "Stop guessing capacity"]},
  {"label": "Speed", "children": ["Servers in minutes", "Experiment faster"]},
  {"label": "Economies of scale", "children": ["AWS buys big", "You pay less"]},
  {"label": "Global", "children": ["Regions worldwide", "Deploy in minutes"]},
  {"label": "No data center hassle", "children": ["Power, cooling, security are AWS's"]}
 ]
}
```

**Capex vs Opex:** Capex = a big upfront spend (buying servers). Opex = ongoing spend (a monthly bill). Cloud turns capex into opex.

## M – Chunk 2: IaaS, PaaS, SaaS
| Model | What you manage | Example | Analogy |
|---|---|---|---|
| IaaS | OS, app, data | Amazon EC2 (virtual server) | An empty rented flat: your furniture |
| PaaS | Just app and data | AWS Elastic Beanstalk | A furnished flat: bring your things |
| SaaS | You just use it | Gmail, Zoom, Salesforce | A hotel room: everything ready |

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "IaaS: more control", "kind": "start"},
  {"id": "b", "label": "PaaS: in between"},
  {"id": "c", "label": "SaaS: easiest", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

## M – Chunk 3: Deployment models
- **Public cloud:** AWS, Azure, Google Cloud; everything in the provider's data centers.
- **On-premises (private):** in your own data center, your responsibility.
- **Hybrid:** some on-premises, some cloud (e.g. an old banking system in-house, a new mobile app in the cloud).

```callout
{
 "kind": "remember",
 "title": "Exam tip",
 "body": "The AWS Cloud Practitioner exam asks several questions on cloud benefits and IaaS/PaaS/SaaS. Watch for keywords: 'no upfront cost', 'stop guessing capacity', 'go global in minutes'."
}
```

## H – Hands-on
**Worked example.** A college fest website: heavy traffic for 3 days, little the rest of the year. On-premises you'd keep a big server all year. In the cloud you scale up for 3 days, then down: lower cost.

**Your turn.**
1. List 5 apps on your phone and label each IaaS, PaaS or SaaS (most will be SaaS).
2. Think of a business whose traffic peaks in one season. In 3 lines, explain how cloud saves it money.
3. Write one capex and one opex example from your own life.

## J – Summary
- Cloud = on-demand IT resources over the internet, pay-as-you-go.
- 6 benefits: no upfront cost, scale, speed, economies of scale, global reach, no data center hassle.
- IaaS (EC2) → PaaS (Beanstalk) → SaaS (Gmail): less control, more convenience.
- Deployment: public, on-premises, hybrid.
## O – What's next
Next lesson: **AWS global infrastructure**: Regions, Availability Zones and Edge locations. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Cloud basics**

- Cloud = on-demand + pay-as-you-go
- Capex → Opex
- IaaS: EC2 · PaaS: Beanstalk · SaaS: Gmail
- Public · On-premises · Hybrid
- Keywords: no upfront, stop guessing capacity, go global
===cheat-en===
**Cloud basics**

- Cloud = on-demand + pay-as-you-go
- Capex → Opex
- IaaS: EC2 · PaaS: Beanstalk · SaaS: Gmail
- Public · On-premises · Hybrid
- Keywords: no upfront cost, stop guessing capacity, go global
===questions===
Q: Amazon EC2 kis cloud model ka example hai? || Amazon EC2 is an example of which cloud model?
* IaaS || IaaS
- PaaS || PaaS
- SaaS || SaaS
> EC2 virtual server deta hai; OS aur app aap sambhalte ho. || EC2 provides a virtual server; you manage the OS and apps.

Q: Cloud ka kaunsa fayda "capacity ka andaza lagana band karo" se juda hai? || Which cloud benefit matches "stop guessing capacity"?
- Data center security || Data center security
* Demand ke hisaab se scale up/down || Scaling up and down with demand
- SaaS software || SaaS software
> Cloud mein zaroorat ke hisaab se resources badha-ghata sakte ho. || In the cloud you can add or remove resources as needed.

Q: Kuch systems office ke data center mein aur kuch AWS pe hain. Yeh kaunsa model hai? || Some systems are in the office data center and some on AWS. Which model is this?
- Public || Public
- SaaS || SaaS
* Hybrid || Hybrid
> On-premises + cloud ka mel hybrid kehlata hai. || A mix of on-premises and cloud is called hybrid.

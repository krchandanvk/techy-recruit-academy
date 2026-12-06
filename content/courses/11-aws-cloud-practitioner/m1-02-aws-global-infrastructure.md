---
title: AWS global infrastructure: Regions, AZs, Edge locations
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek building mein aag
Ek company ka poora app ek hi data center mein chalta tha. Ek din wahan bijli ki badi kharabi hui, aur app 6 ghante band raha. Doosri company ne apna app ek AWS Region ke **do alag Availability Zones** mein chalaya tha. Ek AZ mein dikkat aayi, traffic apne aap doosre AZ pe chala gaya. Customers ko pata bhi nahi chala.

**Is lesson ke baad aap Region, Availability Zone aur Edge location ka farq samjhoge, aur sahi Region chunne ke 4 factor bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "AWS ka data center kahan hai? Ek hi jagah?"},
  {"character": "guru", "mood": "explaining", "say": "Duniya bhar mein Regions hain, har Region mein kai alag-alag Availability Zones."},
  {"character": "priya", "mood": "surprised", "say": "India mein bhi?"},
  {"character": "guru", "mood": "happy", "say": "Haan, Mumbai aur Hyderabad mein Regions hain."}
 ]
}
```

## A – Analogy: bank ki branches
Ek bank ke alag-alag shehar mein zonal office hain (Region). Har shehar mein kai branches alag-alag ilaakon mein (AZ), taaki ek branch band ho toh doosri chalti rahe. Aur har gali mein ATM (Edge location) jahan se jaldi cash milta hai.

## M – Chunk 1: Teen building blocks
```mindmap
{
 "center": "AWS Global Infrastructure",
 "branches": [
  {"label": "Region", "children": ["Geographic area (jaise Mumbai)", "Kai AZs se bana", "Data Region se bahar apne aap nahi jaata"]},
  {"label": "Availability Zone (AZ)", "children": ["Ek ya zyada data centers", "Alag bijli, network", "AZs aapas mein fast network se jude"]},
  {"label": "Edge location", "children": ["Users ke paas", "CloudFront (CDN) cache", "Route 53 DNS"]}
 ]
}
```

- **High availability:** app ko kam se kam **2 AZs** mein chalao. Ek AZ band ho toh doosra chalta rahe.
- **Disaster recovery:** bahut zaroori data/app ka backup doosre Region mein.
- **Edge locations:** CloudFront content (images, videos) users ke paas cache karta hai, isliye website tez khulti hai.

## M – Chunk 2: Region kaise chunein
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Compliance: kya data desh mein rehna zaroori hai?", "kind": "start"},
  {"id": "b", "label": "Latency: users ke sabse paas kaun sa Region?"},
  {"id": "c", "label": "Service availability: chahiye wali service us Region mein hai?"},
  {"id": "d", "label": "Pricing: Region ke hisaab se daam alag", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Example: Indian bank ka app, customers India mein, aur regulations kehte hain data India mein rahe → **Mumbai (ap-south-1)** ya **Hyderabad (ap-south-2)**.

```callout
{
 "kind": "tip",
 "title": "Console mein Region dhyan se dekho",
 "body": "AWS Console ke upar right corner mein Region dikhta hai. Naye log aksar galti se US Region mein resource bana dete hain, phir dhoondhte rehte hain. Hamesha kaam shuru karne se pehle Region check karo."
}
```

## M – Chunk 3: Global vs Regional services
| Type | Example | Matlab |
|---|---|---|
| Global | IAM, Route 53, CloudFront | Ek baar banao, poori duniya mein |
| Regional | S3 buckets, Lambda, RDS | Region chunke banate ho |
| AZ-level | EC2 instance, EBS volume | Ek khaas AZ mein rehta hai |

## H – Haath se karo
**Worked example.** Ek US-based video app jiske users India aur US dono mein hain: main app US Region mein, aur CloudFront se videos dono deshon ke users ke paas Edge locations se tez.

**Aapki baari.**
1. 3 alag businesses socho (Indian hospital, global gaming app, Pune ki local shop ki website) aur har ek ke liye Region chuno, 4 factors ke saath.
2. Likho: app ko 2 AZs mein kyun chalana chahiye.
3. Free AWS account ho toh Console mein Region list kholo aur India ke Regions dhoondho.

## J – Summary
- Region = geographic area; har Region mein kai AZs.
- AZ = ek ya zyada alag data centers; high availability ke liye 2+ AZs.
- Edge location = users ke paas cache (CloudFront).
- Region chunne ke 4 factor: compliance, latency, service availability, pricing.
## O – Aage kya
Agla lesson: **Mini project**: apna AWS account safe tareeke se set up karna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a fire in one building
One company ran its whole app in a single data center. One day a major power failure there took the app down for 6 hours. Another company ran its app across **two Availability Zones** in an AWS Region. When one AZ had trouble, traffic moved to the other automatically. Customers never noticed.

**After this lesson you'll understand the difference between a Region, an Availability Zone and an Edge location, and know 4 factors for choosing a Region.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Where is AWS's data center? Just one place?"},
  {"character": "guru", "mood": "explaining", "say": "There are Regions worldwide, and each has several separate Availability Zones."},
  {"character": "priya", "mood": "surprised", "say": "In India too?"},
  {"character": "guru", "mood": "happy", "say": "Yes, there are Regions in Mumbai and Hyderabad."}
 ]
}
```

## A – Analogy: bank branches
A bank has zonal offices in different cities (Regions). Each city has several branches in different areas (AZs), so if one closes the others keep working. And there are ATMs on every street (Edge locations) for quick cash.

## M – Chunk 1: Three building blocks
```mindmap
{
 "center": "AWS Global Infrastructure",
 "branches": [
  {"label": "Region", "children": ["A geographic area (e.g. Mumbai)", "Made of several AZs", "Data doesn't leave a Region on its own"]},
  {"label": "Availability Zone (AZ)", "children": ["One or more data centers", "Separate power, networking", "AZs linked by fast networks"]},
  {"label": "Edge location", "children": ["Close to users", "CloudFront (CDN) cache", "Route 53 DNS"]}
 ]
}
```

- **High availability:** run apps in at least **2 AZs**. If one AZ goes down, the other keeps running.
- **Disaster recovery:** back up critical data or apps to another Region.
- **Edge locations:** CloudFront caches content (images, videos) near users, so sites load faster.

## M – Chunk 2: Choosing a Region
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Compliance: must data stay in the country?", "kind": "start"},
  {"id": "b", "label": "Latency: which Region is closest to users?"},
  {"id": "c", "label": "Service availability: is the service you need there?"},
  {"id": "d", "label": "Pricing: prices differ by Region", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

Example: an Indian bank's app with Indian customers, where regulations require data to stay in India → **Mumbai (ap-south-1)** or **Hyderabad (ap-south-2)**.

```callout
{
 "kind": "tip",
 "title": "Watch the Region in the Console",
 "body": "The AWS Console shows the Region at the top right. Beginners often create resources in a US Region by mistake and then can't find them. Always check the Region before you start."
}
```

## M – Chunk 3: Global vs Regional services
| Type | Example | Meaning |
|---|---|---|
| Global | IAM, Route 53, CloudFront | Create once, works worldwide |
| Regional | S3 buckets, Lambda, RDS | You pick a Region when creating |
| AZ-level | EC2 instance, EBS volume | Lives in one specific AZ |

## H – Hands-on
**Worked example.** A US-based video app with users in India and the US: the main app runs in a US Region, and CloudFront serves videos quickly to both countries from Edge locations.

**Your turn.**
1. Pick a Region for 3 businesses (an Indian hospital, a global gaming app, a Pune shop's website), using the 4 factors.
2. Write why an app should run in 2 AZs.
3. If you have a free AWS account, open the Region list in the Console and find India's Regions.

## J – Summary
- Region = a geographic area; each has several AZs.
- AZ = one or more separate data centers; use 2+ AZs for high availability.
- Edge location = a cache near users (CloudFront).
- 4 factors for choosing a Region: compliance, latency, service availability, pricing.
## O – What's next
Next lesson: **Mini project**: setting up your AWS account safely. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Global infra**

- Region → kai AZs → data centers
- 2+ AZs = high availability
- Edge location = CloudFront cache
- Region chuno: compliance · latency · services · price
- India: Mumbai (ap-south-1), Hyderabad (ap-south-2)
- Global: IAM, Route 53, CloudFront
===cheat-en===
**Global infra**

- Region → several AZs → data centers
- 2+ AZs = high availability
- Edge location = CloudFront cache
- Choose a Region: compliance · latency · services · price
- India: Mumbai (ap-south-1), Hyderabad (ap-south-2)
- Global: IAM, Route 53, CloudFront
===questions===
Q: High availability ke liye app ko kaise chalana chahiye? || How should you run an app for high availability?
- Ek AZ mein ek bade server pe || On one big server in one AZ
* Kam se kam 2 Availability Zones mein || In at least 2 Availability Zones
- Sirf Edge location pe || Only at an Edge location
> Ek AZ band ho toh doosra AZ chalta rehta hai. || If one AZ fails, the other keeps running.

Q: CloudFront content users ke paas kahan cache karta hai? || Where does CloudFront cache content near users?
- Availability Zones || Availability Zones
* Edge locations || Edge locations
- IAM || IAM
> Edge locations users ke paas hoti hain, isliye content tez milta hai. || Edge locations are close to users, so content loads faster.

Q: Region chunte waqt kaunsa factor sabse pehle check karna chahiye agar kanoon data desh mein rakhne ko kehta hai? || When law requires data to stay in the country, which Region factor comes first?
* Compliance || Compliance
- Pricing || Pricing
- Console ka rang || The Console's colour
> Kanoon ka paalan sabse pehle; phir latency, services aur price. || Legal compliance comes first; then latency, services and price.

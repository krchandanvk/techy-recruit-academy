---
title: Cloud concepts: cloud kya hai aur kyun
type: text
minutes: 13
free: true
---
===hi===
## S – Story: Diwali sale aur server crash
Ek Jaipur ki online saree dukaan ne Diwali sale chalayi. Office mein rakha ek server 2,000 logon pe hi baith gaya; 6 ghante site band. Agle saal unhone website cloud pe daali: sale ke 3 din apne aap 10 server, baaki saal 1. Bill sirf utna jitna use kiya. Cloud ka matlab: zaroorat ke hisaab se computer kiraye pe.

**Is lesson ke baad aap cloud computing, shared responsibility, public / private / hybrid cloud, IaaS / PaaS / SaaS, aur cloud ke fayde (high availability, scalability, elasticity) samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cloud matlab aasmaan mein data?"},
  {"character": "guru", "mood": "happy", "say": "Nahi! Kisi aur ke bade data centre mein computer, kiraye pe."},
  {"character": "chintu", "mood": "surprised", "say": "Jitna use, utna bill?"},
  {"character": "guru", "mood": "explaining", "say": "Haan: consumption-based model. Yahi AZ-900 ka pehla topic."}
 ]
}
```

## A – Analogy: bijli ka connection
Pehle factories apna generator chalati thin (apna server room). Ab grid se bijli lete hain aur meter ke hisaab se bill (cloud). Generator ki maintenance aapki nahi.

## M – Chunk 1: Cloud models
| Model | Kya | Example |
|---|---|---|
| Public cloud | Provider ke shared data centres, internet se | Azure, AWS, Google Cloud |
| Private cloud | Sirf ek organisation ke liye | Bank ka apna data centre |
| Hybrid cloud | Dono jude hue | Sensitive data on-premises, website cloud pe |
| Multi-cloud | Kai providers | Azure + AWS |
Azure Arc: hybrid / multi-cloud resources ko Azure se manage karna.

## M – Chunk 2: IaaS, PaaS, SaaS aur shared responsibility
```mindmap
{
 "center": "Service types",
 "branches": [
  {"label": "IaaS", "children": ["Virtual machines", "Aap OS + apps sambhalte"]},
  {"label": "PaaS", "children": ["App Service, Azure SQL", "Aap sirf app + data"]},
  {"label": "SaaS", "children": ["Microsoft 365, Outlook", "Aap sirf data + users"]},
  {"label": "Hamesha aapka", "children": ["Data, accounts, devices", "Access ka control"]}
 ]
}
```
**Shared responsibility:** physical data centre, network, hardware hamesha provider ka; data, identities aur devices hamesha customer ke. IaaS mein customer ki zimmedari sabse zyada, SaaS mein sabse kam.

## M – Chunk 3: Cloud ke fayde
| Fayda | Matlab |
|---|---|
| High availability | Service zyada se zyada time chalti rahe (SLA) |
| Scalability | Zaroorat pe resources badhana: vertical (bada VM) / horizontal (zyada VMs) |
| Elasticity | Load ke hisaab se apne aap badhna-ghatna |
| Reliability | Failure se recover (regions, backups) |
| Predictability | Performance aur cost ka andaaza |
| Security & governance | Policies, compliance tools |
| Manageability | Portal, CLI, automation, monitoring |

## M – Chunk 4: CapEx vs OpEx aur consumption model
- **CapEx:** pehle bada kharcha (server khareedna).
- **OpEx:** use ke hisaab se monthly kharcha (cloud).
- **Consumption-based:** sirf jo use kiya uska bill; band VM ka compute bill nahi (storage ka lagta hai).

```callout
{"kind": "tip", "title": "AZ-900 tip", "body": "Exam scenarios mein shabd pehchano: 'load ke hisaab se apne aap' = elasticity; 'bada VM' = vertical scaling; 'zyada VMs' = horizontal scaling; 'OS patching customer ki' = IaaS."}
```

## H – Haath se karo
1. Microsoft Learn pe free "Azure Fundamentals" learning path shuru karo aur pehla module poora karo.
2. 6 services ko IaaS / PaaS / SaaS mein classify karo (VM, App Service, Microsoft 365, Azure SQL, Outlook, Azure Functions).
3. Ek dukaan / college ke liye public, private ya hybrid: kaunsa aur kyun, 3 lines.
4. Shared responsibility ki table banao: IaaS, PaaS, SaaS mein kaun kya sambhalta hai.
5. Diwali sale scenario mein scalability vs elasticity ka fark apne shabdon mein likho.

## J – Summary
- Cloud = internet pe kiraye ka computing; consumption-based.
- Public, private, hybrid, multi-cloud; Azure Arc.
- IaaS → PaaS → SaaS: customer ki zimmedari kam hoti jaati hai; data hamesha customer ka.
- HA, scalability, elasticity, reliability; CapEx vs OpEx.

## O – Aage kya
Ab Azure ke andar: regions, compute, networking aur storage services.
===en===
## S – Story: the Diwali sale and the server crash
An online saree shop in Jaipur ran a Diwali sale. The single server in its office collapsed at just 2,000 visitors; the site was down for 6 hours. The next year they moved the website to the cloud: 10 servers automatically during the 3 sale days, 1 for the rest of the year. The bill covered only what they used. Cloud means renting computers according to need.

**After this lesson you'll understand cloud computing, shared responsibility, public / private / hybrid cloud, IaaS / PaaS / SaaS, and the cloud's benefits (high availability, scalability, elasticity).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cloud means data up in the sky?"},
  {"character": "guru", "mood": "happy", "say": "No! Computers in someone else's big data centre, rented."},
  {"character": "chintu", "mood": "surprised", "say": "Pay for what you use?"},
  {"character": "guru", "mood": "explaining", "say": "Yes: the consumption-based model. That's AZ-900's first topic."}
 ]
}
```

## A – Analogy: an electricity connection
Factories used to run their own generators (their own server rooms). Now they take power from the grid and pay by the meter (the cloud). Maintaining the generator isn't their job.

## M – Chunk 1: Cloud models
| Model | What | Example |
|---|---|---|
| Public cloud | The provider's shared data centres, over the internet | Azure, AWS, Google Cloud |
| Private cloud | For one organisation only | A bank's own data centre |
| Hybrid cloud | Both connected | Sensitive data on-premises, the website in the cloud |
| Multi-cloud | Several providers | Azure + AWS |
Azure Arc: managing hybrid / multi-cloud resources from Azure.

## M – Chunk 2: IaaS, PaaS, SaaS and shared responsibility
```mindmap
{
 "center": "Service types",
 "branches": [
  {"label": "IaaS", "children": ["Virtual machines", "You manage the OS + apps"]},
  {"label": "PaaS", "children": ["App Service, Azure SQL", "You manage just the app + data"]},
  {"label": "SaaS", "children": ["Microsoft 365, Outlook", "You manage just data + users"]},
  {"label": "Always yours", "children": ["Data, accounts, devices", "Control of access"]}
 ]
}
```
**Shared responsibility:** the physical data centre, network and hardware are always the provider's; data, identities and devices are always the customer's. The customer's responsibility is greatest in IaaS and least in SaaS.

## M – Chunk 3: Benefits of the cloud
| Benefit | Meaning |
|---|---|
| High availability | The service stays up as much as possible (SLA) |
| Scalability | Adding resources as needed: vertical (a bigger VM) / horizontal (more VMs) |
| Elasticity | Growing and shrinking automatically with load |
| Reliability | Recovering from failure (regions, backups) |
| Predictability | Forecasting performance and cost |
| Security & governance | Policies, compliance tools |
| Manageability | Portal, CLI, automation, monitoring |

## M – Chunk 4: CapEx vs OpEx and the consumption model
- **CapEx:** a big upfront spend (buying servers).
- **OpEx:** monthly spend by usage (the cloud).
- **Consumption-based:** you're billed only for what you use; a stopped VM isn't billed for compute (storage is still billed).

```callout
{"kind": "tip", "title": "An AZ-900 tip", "body": "Spot the keywords in exam scenarios: 'automatically with load' = elasticity; 'a bigger VM' = vertical scaling; 'more VMs' = horizontal scaling; 'the customer patches the OS' = IaaS."}
```

## H – Hands-on
1. Start the free "Azure Fundamentals" learning path on Microsoft Learn and finish the first module.
2. Classify 6 services as IaaS / PaaS / SaaS (VM, App Service, Microsoft 365, Azure SQL, Outlook, Azure Functions).
3. Public, private or hybrid for a shop / college: which and why, in 3 lines.
4. Build a shared-responsibility table: who manages what in IaaS, PaaS and SaaS.
5. Write the difference between scalability and elasticity for the Diwali-sale scenario in your own words.

## J – Summary
- Cloud = rented computing over the internet; consumption-based.
- Public, private, hybrid, multi-cloud; Azure Arc.
- IaaS → PaaS → SaaS: the customer's responsibility shrinks; data is always the customer's.
- HA, scalability, elasticity, reliability; CapEx vs OpEx.

## O – What's next
Now inside Azure: regions, compute, networking and storage services.
===cheat-hi===
**Cloud concepts**

- Public · private · hybrid · multi-cloud · Azure Arc
- IaaS (VM) · PaaS (App Service, Azure SQL) · SaaS (Microsoft 365)
- Data, identities, devices = hamesha customer ke
- HA · scalability (vertical / horizontal) · elasticity · reliability
- CapEx (pehle kharcha) vs OpEx (use ke hisaab se)
- Consumption-based: jitna use, utna bill
===cheat-en===
**Cloud concepts**

- Public · private · hybrid · multi-cloud · Azure Arc
- IaaS (VM) · PaaS (App Service, Azure SQL) · SaaS (Microsoft 365)
- Data, identities, devices = always the customer's
- HA · scalability (vertical / horizontal) · elasticity · reliability
- CapEx (upfront) vs OpEx (by usage)
- Consumption-based: pay for what you use
===questions===
Q: Virtual machine ka OS patch karna kiski zimmedari hai? || Whose job is it to patch a virtual machine's OS?
* Customer ki (IaaS) || The customer's (IaaS)
- Microsoft ki || Microsoft's
- Kisi ki nahi || Nobody's
> IaaS mein OS aur apps customer sambhalta hai. || In IaaS the customer manages the OS and apps.

Q: Load badhne pe resources apne aap badhein aur ghatne pe kam hon. Yeh kya hai? || Resources grow automatically with load and shrink when it falls. What is this?
- CapEx || CapEx
* Elasticity || Elasticity
- Private cloud || Private cloud
> Elasticity = automatic scale up / down. || Elasticity = automatic scaling up / down.

Q: Microsoft 365 kis service type ka example hai? || Microsoft 365 is an example of which service type?
- IaaS || IaaS
- PaaS || PaaS
* SaaS || SaaS
> Ready software, browser / app se use; customer sirf data + users sambhalta. || Ready software used through a browser / app; the customer manages only data + users.

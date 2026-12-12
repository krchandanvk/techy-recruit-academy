---
title: Pricing, cost management aur SLA
type: text
minutes: 12
free: false
---
===hi===
## S – Story: band nahi kiya VM
Ek student ne practice ke liye ek bada VM banaya aur weekend pe band karna bhool gaya. Free credits 2 din mein khatam. Agli baar usne budget alert (₹500 pe email), auto-shutdown raat 9 baje, aur chhota VM size chuna. Cloud mein kharcha samajhna utna hi zaroori jitna tech.

**Is lesson ke baad aap Azure cost ko kya affect karta hai, Pricing Calculator, TCO Calculator, Cost Management + budgets, reservations, savings plans, Hybrid Benefit aur SLA / composite SLA samjhoge.**

## A – Analogy: mobile ka plan
Prepaid / postpaid, data jitna use, roaming alag, aur yearly plan sasta. Azure bhi: pay-as-you-go, reserved (1-3 saal commit = discount), region ke hisaab se alag rate.

## M – Chunk 1: Cost ko kya affect karta hai
```mindmap
{
 "center": "Azure cost",
 "branches": [
  {"label": "Resource type aur size", "children": ["VM size, storage tier"]},
  {"label": "Consumption", "children": ["Ghante, GB, transactions"]},
  {"label": "Region", "children": ["Har region ka rate alag"]},
  {"label": "Network", "children": ["Data bahar jaana (egress)"]},
  {"label": "Discounts", "children": ["Reservations, savings plans", "Hybrid Benefit"]}
 ]
}
```
Data Azure mein aana (ingress) aam taur pe free; bahar jaana (egress) aur regions ke beech transfer pe charge.

## M – Chunk 2: Calculators aur cost tools
| Tool | Kab |
|---|---|
| Pricing Calculator | Naye setup ka monthly estimate |
| TCO Calculator | On-premises vs Azure kharcha compare |
| Cost Management + Billing | Asli kharcha, analysis, budgets, alerts |
| Tags | Department / project wise cost |
| Advisor | Kam use wale resources band / chhote karne ke sujhaav |

## M – Chunk 3: Bachat ke tareeke
- **Azure Reservations:** 1 ya 3 saal ka commit, kaafi discount (steady workloads).
- **Savings plan for compute:** fixed hourly spend commit, flexible services.
- **Azure Hybrid Benefit:** pehle se maujood Windows Server / SQL licenses ka use.
- **Spot VMs:** bacha hua capacity sasta, par kabhi bhi wapas le sakte (batch jobs).
- Right-sizing, auto-shutdown, sahi storage tier.

```callout
{"kind": "warning", "title": "Lab ke baad cleanup", "body": "Har lab ke baad resource group delete karo. Budget alert pehle din lagao. Free / student credits ki shartein (kitna, kitne din) Microsoft ki site pe dekh lo: shartein badalti rehti hain."}
```

## M – Chunk 4: SLA
- **SLA:** Microsoft ka uptime wada (jaise 99.9%, 99.95%, 99.99%) aur na milne pe service credit.
- Zones / zyada instances se SLA behtar.
- **Composite SLA:** do services jo ek doosre pe nirbhar hain: SLA multiply. 99.95% × 99.99% ≈ 99.94%.
- Free / preview services pe aksar SLA nahi.

| Uptime | Saal mein downtime (lagbhag) |
|---|---|
| 99.9% | ~8.8 ghante |
| 99.95% | ~4.4 ghante |
| 99.99% | ~53 minute |

## H – Haath se karo
1. Pricing Calculator mein: 1 small VM + 100 GB Blob (Hot) + VNet ka Central India estimate banao.
2. Same setup South India / West India mein compare karo.
3. Cost Management mein ₹500 ka budget aur 80% pe alert banao.
4. Apne lab VM pe auto-shutdown set karo.
5. Ek composite SLA calculate karo: App Service (99.95%) + Azure SQL (99.99%).

## J – Summary
- Cost: type / size, consumption, region, egress, discounts.
- Pricing Calculator (estimate), TCO (on-prem vs cloud), Cost Management (asli kharcha + budgets).
- Reservations, savings plans, Hybrid Benefit, Spot, right-sizing.
- SLA aur composite SLA (multiply).

## O – Aage kya
Aakhri lesson: AZ-900 exam strategy aur mock tests.
===en===
## S – Story: the VM that wasn't stopped
A student created a large VM for practice and forgot to stop it over the weekend. The free credits were gone in 2 days. Next time he set a budget alert (an email at ₹500), auto-shutdown at 9 pm, and chose a small VM size. Understanding cost in the cloud matters as much as the tech.

**After this lesson you'll understand what affects Azure costs, the Pricing Calculator, the TCO Calculator, Cost Management + budgets, reservations, savings plans, Hybrid Benefit and SLAs / composite SLAs.**

## A – Analogy: a mobile plan
Prepaid / postpaid, pay for the data you use, roaming extra, and a yearly plan is cheaper. Azure is the same: pay-as-you-go, reserved (a 1-3 year commitment = a discount), and different rates by region.

## M – Chunk 1: What affects cost
```mindmap
{
 "center": "Azure cost",
 "branches": [
  {"label": "Resource type and size", "children": ["VM size, storage tier"]},
  {"label": "Consumption", "children": ["Hours, GB, transactions"]},
  {"label": "Region", "children": ["Rates differ by region"]},
  {"label": "Network", "children": ["Data going out (egress)"]},
  {"label": "Discounts", "children": ["Reservations, savings plans", "Hybrid Benefit"]}
 ]
}
```
Data coming into Azure (ingress) is usually free; data going out (egress) and transfer between regions are charged.

## M – Chunk 2: Calculators and cost tools
| Tool | When |
|---|---|
| Pricing Calculator | A monthly estimate for a new setup |
| TCO Calculator | Comparing on-premises vs Azure costs |
| Cost Management + Billing | Actual spend, analysis, budgets, alerts |
| Tags | Cost by department / project |
| Advisor | Suggestions to stop / shrink underused resources |

## M – Chunk 3: Ways to save
- **Azure Reservations:** a 1- or 3-year commitment for a big discount (steady workloads).
- **Savings plan for compute:** commit to a fixed hourly spend, flexible across services.
- **Azure Hybrid Benefit:** use existing Windows Server / SQL licences.
- **Spot VMs:** cheap spare capacity that can be taken back any time (batch jobs).
- Right-sizing, auto-shutdown, the right storage tier.

```callout
{"kind": "warning", "title": "Clean up after labs", "body": "Delete the resource group after every lab. Set a budget alert on day one. Check the terms of free / student credits (how much, for how many days) on Microsoft's site: they keep changing."}
```

## M – Chunk 4: SLAs
- **SLA:** Microsoft's uptime promise (e.g. 99.9%, 99.95%, 99.99%) and a service credit if it's missed.
- Zones / more instances give a better SLA.
- **Composite SLA:** for two services that depend on each other, multiply the SLAs. 99.95% × 99.99% ≈ 99.94%.
- Free / preview services often have no SLA.

| Uptime | Downtime per year (approx.) |
|---|---|
| 99.9% | ~8.8 hours |
| 99.95% | ~4.4 hours |
| 99.99% | ~53 minutes |

## H – Hands-on
1. In the Pricing Calculator, estimate 1 small VM + 100 GB Blob (Hot) + a VNet in Central India.
2. Compare the same setup in South India / West India.
3. Create a ₹500 budget with an alert at 80% in Cost Management.
4. Set auto-shutdown on your lab VM.
5. Calculate a composite SLA: App Service (99.95%) + Azure SQL (99.99%).

## J – Summary
- Cost: type / size, consumption, region, egress, discounts.
- Pricing Calculator (estimates), TCO (on-prem vs cloud), Cost Management (actual spend + budgets).
- Reservations, savings plans, Hybrid Benefit, Spot, right-sizing.
- SLAs and composite SLAs (multiply).

## O – What's next
The last lesson: AZ-900 exam strategy and mock tests.
===cheat-hi===
**Pricing aur SLA**

- Cost: type / size · consumption · region · egress · discounts
- Pricing Calculator (estimate) · TCO (on-prem vs Azure) · Cost Management (asli + budgets)
- Reservations (1 / 3 saal) · savings plan · Hybrid Benefit · Spot
- Ingress free · egress charged
- SLA 99.9 / 99.95 / 99.99 · composite = multiply
- Budget alert + auto-shutdown + cleanup
===cheat-en===
**Pricing and SLAs**

- Cost: type / size · consumption · region · egress · discounts
- Pricing Calculator (estimates) · TCO (on-prem vs Azure) · Cost Management (actuals + budgets)
- Reservations (1 / 3 yrs) · savings plan · Hybrid Benefit · Spot
- Ingress free · egress charged
- SLA 99.9 / 99.95 / 99.99 · composite = multiply
- Budget alert + auto-shutdown + clean-up
===questions===
Q: On-premises data centre vs Azure ka total kharcha compare karne ka tool? || The tool to compare total costs of an on-premises data centre vs Azure?
- Pricing Calculator || Pricing Calculator
* TCO Calculator || TCO Calculator
- Service Health || Service Health
> TCO = total cost of ownership comparison. || TCO = total cost of ownership comparison.

Q: Steady workload 3 saal chalega. Sabse badi bachat? || A steady workload will run for 3 years. The biggest saving?
* Azure Reservation (3-year) || An Azure Reservation (3-year)
- Pay-as-you-go || Pay-as-you-go
- Zyada regions || More regions
> Lambe commitment pe zyada discount. || Longer commitments get bigger discounts.

Q: Service A ka SLA 99.9% aur B ka 99.9%, dono zaroori. Composite SLA? || Service A's SLA is 99.9% and B's 99.9%, both required. The composite SLA?
- 99.9% || 99.9%
* Lagbhag 99.8% || About 99.8%
- 100% || 100%
> 0.999 × 0.999 ≈ 0.998: composite hamesha kam. || 0.999 × 0.999 ≈ 0.998: a composite is always lower.

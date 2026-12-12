---
title: Governance: policies, locks, tags aur compliance
type: text
minutes: 13
free: false
---
===hi===
## S – Story: galti se delete hua production
Ek company ke intern ne "test" resource group samajh ke production resource group delete kar diya: website 5 ghante band, backup se wapas. Uske baad admin ne production pe **delete lock** lagaya, policy banayi ki resources sirf India regions mein banein, aur har resource pe tags (owner, environment, cost-centre). Governance = galtiyon aur bekaabu kharche se pehle hi rok.

**Is lesson ke baad aap Azure Policy, resource locks, tags, Microsoft Purview, Service Trust Portal, aur management tools (portal, Cloud Shell, CLI, PowerShell, ARM / Bicep, Azure Arc, Advisor, Monitor) samjhoge.**

## A – Analogy: society ke niyam
Society ke niyam (policy): "gate 11 baje band", "parking sirf apni jagah". Lock: main switchboard pe taala. Tags: har flat ke bahar naam ki plate. Isse sab vyavasthit rehta hai.

## M – Chunk 1: Azure Policy, locks, tags
| Tool | Kya karta | Example |
|---|---|---|
| Azure Policy | Niyam enforce / audit | "Sirf Central / South India regions", "VM size limit" |
| Initiative | Policies ka group | ISO / CIS compliance set |
| Resource lock | Delete / change rokta | CanNotDelete, ReadOnly |
| Tags | Name-value labels | env=prod, owner=finance |
Locks Owner pe bhi laagu: delete karne ke liye pehle lock hatana padta hai.

## M – Chunk 2: Compliance aur data governance
```mindmap
{
 "center": "Trust aur compliance",
 "branches": [
  {"label": "Microsoft Purview", "children": ["Data catalog, classification", "Risk aur compliance"]},
  {"label": "Service Trust Portal", "children": ["Audit reports", "Compliance documents"]},
  {"label": "Defender for Cloud", "children": ["Regulatory compliance dashboard"]},
  {"label": "Policy initiatives", "children": ["Built-in standards"]}
 ]
}
```

## M – Chunk 3: Azure ko manage karne ke tools
- **Azure portal:** browser GUI.
- **Cloud Shell:** browser mein Bash / PowerShell, tools pehle se installed.
- **Azure CLI** (`az ...`) aur **Azure PowerShell** (`New-AzVM ...`).
- **Infrastructure as Code:** ARM templates (JSON), **Bicep** (aasaan syntax), Terraform.
- **Azure Arc:** on-premises / doosre clouds ke servers, Kubernetes ko Azure se manage.

```bash
az group create --name rg-az900-lab --location centralindia
az storage account create --name staz900lab$RANDOM --resource-group rg-az900-lab --sku Standard_LRS
```

## M – Chunk 4: Monitoring tools
| Tool | Kaam |
|---|---|
| Azure Advisor | Cost, security, reliability, performance recommendations |
| Azure Service Health | Azure ki outages / maintenance jo aapko affect karein |
| Azure Monitor | Metrics, logs (Log Analytics), alerts, Application Insights |

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Resources galti se delete na hon' = lock; 'sirf kuch regions mein resources' = Azure Policy; 'cost kis department ka' = tags; 'Azure outage mujhe affect kar raha?' = Service Health; 'sudhaar ke sujhaav' = Advisor."}
```

## H – Haath se karo
1. Apne lab resource group pe CanNotDelete lock lagao aur delete try karo.
2. Built-in policy "Allowed locations" assign karo (sirf Central India) aur doosre region mein resource banane ki koshish karo.
3. 3 resources pe tags (env, owner) lagao aur tag se filter karo.
4. Cloud Shell kholo aur CLI se ek resource group + storage account banao.
5. Advisor aur Service Health kholo; 3 recommendations note karo.

## J – Summary
- Policy (niyam), initiatives, locks (CanNotDelete / ReadOnly), tags.
- Purview, Service Trust Portal, compliance dashboard.
- Portal, Cloud Shell, CLI, PowerShell, ARM / Bicep, Arc.
- Advisor, Service Health, Monitor (Log Analytics, alerts, App Insights).

## O – Aage kya
Ab paisa: Azure pricing, cost tools aur SLA.
===en===
## S – Story: production deleted by mistake
A company intern deleted the production resource group, thinking it was the "test" one: the website was down for 5 hours and restored from backup. Afterwards the admin put a **delete lock** on production, created a policy that resources can only be created in Indian regions, and tagged every resource (owner, environment, cost centre). Governance = stopping mistakes and runaway costs before they happen.

**After this lesson you'll understand Azure Policy, resource locks, tags, Microsoft Purview, the Service Trust Portal, and the management tools (portal, Cloud Shell, CLI, PowerShell, ARM / Bicep, Azure Arc, Advisor, Monitor).**

## A – Analogy: housing-society rules
Society rules (policy): "gate closes at 11", "park only in your own spot". A lock: a padlock on the main switchboard. Tags: a nameplate outside every flat. They keep everything orderly.

## M – Chunk 1: Azure Policy, locks, tags
| Tool | What it does | Example |
|---|---|---|
| Azure Policy | Enforces / audits rules | "Only Central / South India regions", "a VM size limit" |
| Initiative | A group of policies | An ISO / CIS compliance set |
| Resource lock | Prevents deletion / changes | CanNotDelete, ReadOnly |
| Tags | Name-value labels | env=prod, owner=finance |
Locks apply even to Owners: to delete, the lock must be removed first.

## M – Chunk 2: Compliance and data governance
```mindmap
{
 "center": "Trust and compliance",
 "branches": [
  {"label": "Microsoft Purview", "children": ["Data catalogue, classification", "Risk and compliance"]},
  {"label": "Service Trust Portal", "children": ["Audit reports", "Compliance documents"]},
  {"label": "Defender for Cloud", "children": ["Regulatory compliance dashboard"]},
  {"label": "Policy initiatives", "children": ["Built-in standards"]}
 ]
}
```

## M – Chunk 3: Tools for managing Azure
- **Azure portal:** the browser GUI.
- **Cloud Shell:** Bash / PowerShell in the browser, with tools pre-installed.
- **Azure CLI** (`az ...`) and **Azure PowerShell** (`New-AzVM ...`).
- **Infrastructure as Code:** ARM templates (JSON), **Bicep** (simpler syntax), Terraform.
- **Azure Arc:** manage on-premises / other-cloud servers and Kubernetes from Azure.

```bash
az group create --name rg-az900-lab --location centralindia
az storage account create --name staz900lab$RANDOM --resource-group rg-az900-lab --sku Standard_LRS
```

## M – Chunk 4: Monitoring tools
| Tool | Job |
|---|---|
| Azure Advisor | Cost, security, reliability and performance recommendations |
| Azure Service Health | Azure outages / maintenance that affect you |
| Azure Monitor | Metrics, logs (Log Analytics), alerts, Application Insights |

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'Stop resources being deleted by mistake' = a lock; 'resources only in certain regions' = Azure Policy; 'which department is the cost from' = tags; 'is an Azure outage affecting me?' = Service Health; 'suggestions for improvement' = Advisor."}
```

## H – Hands-on
1. Put a CanNotDelete lock on your lab resource group and try deleting it.
2. Assign the built-in "Allowed locations" policy (Central India only) and try creating a resource in another region.
3. Tag 3 resources (env, owner) and filter by tag.
4. Open Cloud Shell and create a resource group + storage account with the CLI.
5. Open Advisor and Service Health; note 3 recommendations.

## J – Summary
- Policy (rules), initiatives, locks (CanNotDelete / ReadOnly), tags.
- Purview, the Service Trust Portal, the compliance dashboard.
- Portal, Cloud Shell, CLI, PowerShell, ARM / Bicep, Arc.
- Advisor, Service Health, Monitor (Log Analytics, alerts, App Insights).

## O – What's next
Now money: Azure pricing, cost tools and SLAs.
===cheat-hi===
**Governance**

- Azure Policy (niyam) · initiative (policies ka group)
- Locks: CanNotDelete · ReadOnly (Owner pe bhi)
- Tags: env, owner, cost-centre
- Purview · Service Trust Portal
- Portal · Cloud Shell · CLI · PowerShell · ARM / Bicep · Arc
- Advisor (sujhaav) · Service Health (outages) · Monitor (metrics, logs, alerts)
===cheat-en===
**Governance**

- Azure Policy (rules) · initiative (a group of policies)
- Locks: CanNotDelete · ReadOnly (apply to Owners too)
- Tags: env, owner, cost-centre
- Purview · Service Trust Portal
- Portal · Cloud Shell · CLI · PowerShell · ARM / Bicep · Arc
- Advisor (suggestions) · Service Health (outages) · Monitor (metrics, logs, alerts)
===questions===
Q: Production resources galti se delete na hon, iske liye? || To stop production resources being deleted by mistake?
* Resource lock (CanNotDelete) || A resource lock (CanNotDelete)
- Tag || A tag
- Blob tier || A blob tier
> Lock delete ko rokta hai, Owner ke liye bhi. || A lock prevents deletion, even for Owners.

Q: "Resources sirf India regions mein bane" enforce karne ka tool? || The tool to enforce "resources only in Indian regions"?
- Azure Advisor || Azure Advisor
* Azure Policy || Azure Policy
- Cloud Shell || Cloud Shell
> Policy allowed locations jaise niyam lagati hai. || Policy applies rules such as allowed locations.

Q: Azure ki koi outage aapki services ko affect kar rahi hai, kahan dekhein? || Where do you check whether an Azure outage is affecting your services?
- Azure Advisor || Azure Advisor
* Azure Service Health || Azure Service Health
- Microsoft Purview || Microsoft Purview
> Service Health aapke resources pe asar wali incidents dikhata hai. || Service Health shows incidents affecting your resources.

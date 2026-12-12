---
title: Azure architecture aur core services
type: text
minutes: 15
free: false
---
===hi===
## S – Story: ek region band, app chalu
Ek fintech app Central India region mein chal raha tha, aur ek din wahan ek availability zone mein power issue hua. Unka app 3 zones mein faila tha aur data doosre region mein replicate: users ko pata bhi nahi chala. Ek competitor ka app sirf ek VM pe tha: 4 ghante band. Azure ki architecture samajhna = downtime se bachna.

**Is lesson ke baad aap regions, availability zones, resource groups, subscriptions, aur core services: compute (VMs, App Service, containers, Functions), networking (VNet, VPN, ExpressRoute), storage (Blob, Files, redundancy) samjhoge.**

## A – Analogy: bank ki branches
Bank ki kai sheher mein branches (regions), har sheher mein alag building (zones). Ek building mein bijli gayi to doosri chalti hai. Aapka khata (data) kai jagah safe.

## M – Chunk 1: Physical aur management structure
```mindmap
{
 "center": "Azure structure",
 "branches": [
  {"label": "Physical", "children": ["Regions (jaise Central India)", "Availability zones", "Region pairs"]},
  {"label": "Management", "children": ["Management groups", "Subscriptions", "Resource groups", "Resources"]}
 ]
}
```
- **Region:** ek geographic area mein data centres; India mein Central India (Pune), South India (Chennai), West India (Mumbai) waghaira.
- **Availability zones:** ek region ke andar alag power / cooling / network wale data centres.
- **Resource group:** related resources ka folder; delete karo to andar sab delete.
- **Subscription:** billing aur access ki boundary.

## M – Chunk 2: Compute
| Service | Kab |
|---|---|
| Virtual Machines | Poora control (IaaS) |
| VM Scale Sets | Kai same VMs, auto-scale |
| Azure Virtual Desktop | Cloud se Windows desktop |
| App Service | Web apps / APIs (PaaS) |
| Container Instances / AKS | Containers / Kubernetes |
| Azure Functions | Serverless: event pe code, per execution bill |

## M – Chunk 3: Networking
- **Virtual Network (VNet):** cloud mein aapka private network; subnets.
- **VNet peering:** do VNets jodna.
- **VPN Gateway:** office se Azure tak encrypted connection internet pe.
- **ExpressRoute:** private dedicated connection (internet ke bina).
- **Azure DNS**, public / private endpoints.

## M – Chunk 4: Storage
| Type | Kya |
|---|---|
| Blob | Files / images / videos / backups (object storage) |
| Azure Files | Shared folder (SMB / NFS) |
| Queue | Messages |
| Table | Simple NoSQL |
| Disk | VM ke disks |
Access tiers: Hot, Cool, Cold, Archive (kam use = sasta store, mehenga access).
Redundancy: LRS (ek data centre), ZRS (zones), GRS (doosre region), GZRS.
Migration: Azure Migrate, Data Box; file transfer: AzCopy, Storage Explorer.

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Sabse sasta, kabhi kabhi access, backup' = Archive tier; 'region fail hone pe bhi data' = GRS / GZRS; 'office se private connection bina internet' = ExpressRoute; 'event pe chhota code, server manage nahi' = Azure Functions."}
```

## H – Haath se karo
1. Azure free account / Azure for Students (eligibility aur credits terms dekho) banao.
2. Portal mein ek resource group banao (naam: rg-az900-lab, region: Central India).
3. Ek storage account banao, ek container mein file upload karo, tier badal ke dekho.
4. Ek VNet + 2 subnets banao.
5. Har service (VM, App Service, Functions, Blob, Files, VPN, ExpressRoute) ka ek-line use-case likho.

## J – Summary
- Regions, zones, region pairs; management groups → subscriptions → resource groups → resources.
- Compute: VMs, scale sets, App Service, containers / AKS, Functions.
- Networking: VNet, peering, VPN Gateway, ExpressRoute, DNS.
- Storage: Blob, Files, Queue, Table, Disk; tiers; LRS / ZRS / GRS.

## O – Aage kya
Kaun Azure mein login karega aur kya kar sakega: identity aur security (Entra ID).
===en===
## S – Story: one zone down, the app still running
A fintech app ran in the Central India region, and one day an availability zone there had a power issue. Their app was spread across 3 zones and its data replicated to another region: users didn't even notice. A competitor's app ran on a single VM: down for 4 hours. Understanding Azure's architecture = avoiding downtime.

**After this lesson you'll understand regions, availability zones, resource groups, subscriptions, and the core services: compute (VMs, App Service, containers, Functions), networking (VNet, VPN, ExpressRoute) and storage (Blob, Files, redundancy).**

## A – Analogy: a bank's branches
A bank has branches in many cities (regions) and separate buildings in each city (zones). If one building loses power, another keeps working. Your account (data) is safe in several places.

## M – Chunk 1: Physical and management structure
```mindmap
{
 "center": "Azure structure",
 "branches": [
  {"label": "Physical", "children": ["Regions (e.g. Central India)", "Availability zones", "Region pairs"]},
  {"label": "Management", "children": ["Management groups", "Subscriptions", "Resource groups", "Resources"]}
 ]
}
```
- **Region:** data centres in one geographic area; in India, Central India (Pune), South India (Chennai), West India (Mumbai) and others.
- **Availability zones:** data centres within a region with separate power / cooling / networking.
- **Resource group:** a folder of related resources; delete it and everything inside is deleted.
- **Subscription:** the boundary for billing and access.

## M – Chunk 2: Compute
| Service | When |
|---|---|
| Virtual Machines | Full control (IaaS) |
| VM Scale Sets | Many identical VMs, auto-scaling |
| Azure Virtual Desktop | Windows desktops from the cloud |
| App Service | Web apps / APIs (PaaS) |
| Container Instances / AKS | Containers / Kubernetes |
| Azure Functions | Serverless: code on events, billed per execution |

## M – Chunk 3: Networking
- **Virtual Network (VNet):** your private network in the cloud; subnets.
- **VNet peering:** connecting two VNets.
- **VPN Gateway:** an encrypted connection from the office to Azure over the internet.
- **ExpressRoute:** a private dedicated connection (not over the internet).
- **Azure DNS**, public / private endpoints.

## M – Chunk 4: Storage
| Type | What |
|---|---|
| Blob | Files / images / videos / backups (object storage) |
| Azure Files | Shared folders (SMB / NFS) |
| Queue | Messages |
| Table | Simple NoSQL |
| Disk | VM disks |
Access tiers: Hot, Cool, Cold, Archive (rarely used = cheap to store, expensive to access).
Redundancy: LRS (one data centre), ZRS (zones), GRS (another region), GZRS.
Migration: Azure Migrate, Data Box; file transfer: AzCopy, Storage Explorer.

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'Cheapest, rarely accessed, backups' = the Archive tier; 'data survives a region failure' = GRS / GZRS; 'a private office connection without the internet' = ExpressRoute; 'small code on events, no servers to manage' = Azure Functions."}
```

## H – Hands-on
1. Create an Azure free account / Azure for Students account (check the eligibility and credit terms).
2. Create a resource group in the portal (name: rg-az900-lab, region: Central India).
3. Create a storage account, upload a file to a container, and try changing the tier.
4. Create a VNet + 2 subnets.
5. Write a one-line use case for each service (VM, App Service, Functions, Blob, Files, VPN, ExpressRoute).

## J – Summary
- Regions, zones, region pairs; management groups → subscriptions → resource groups → resources.
- Compute: VMs, scale sets, App Service, containers / AKS, Functions.
- Networking: VNet, peering, VPN Gateway, ExpressRoute, DNS.
- Storage: Blob, Files, Queue, Table, Disk; tiers; LRS / ZRS / GRS.

## O – What's next
Who logs in to Azure and what they can do: identity and security (Entra ID).
===cheat-hi===
**Azure services**

- Region · availability zones · region pairs
- Management group → subscription → resource group → resource
- Compute: VM · Scale Sets · App Service · AKS · Functions (serverless)
- Network: VNet · peering · VPN Gateway (internet) · ExpressRoute (private)
- Storage: Blob · Files · Queue · Table · Disk
- Tiers: Hot / Cool / Cold / Archive · LRS / ZRS / GRS / GZRS
===cheat-en===
**Azure services**

- Region · availability zones · region pairs
- Management group → subscription → resource group → resource
- Compute: VM · Scale Sets · App Service · AKS · Functions (serverless)
- Network: VNet · peering · VPN Gateway (internet) · ExpressRoute (private)
- Storage: Blob · Files · Queue · Table · Disk
- Tiers: Hot / Cool / Cold / Archive · LRS / ZRS / GRS / GZRS
===questions===
Q: Office se Azure tak private connection jo internet se nahi jaata? || A private connection from the office to Azure that doesn't go over the internet?
- VPN Gateway || VPN Gateway
* ExpressRoute || ExpressRoute
- Blob storage || Blob storage
> VPN internet pe encrypted; ExpressRoute dedicated private. || VPN is encrypted over the internet; ExpressRoute is dedicated and private.

Q: Kabhi-kabhi access hone wale purane backups ke liye sabse sasta tier? || The cheapest tier for old, rarely accessed backups?
* Archive || Archive
- Hot || Hot
- Premium || Premium
> Archive store mein sabse sasta, access mein dheema / mehenga. || Archive is cheapest to store, slow / expensive to access.

Q: Resource group delete karne pe kya hota hai? || What happens when you delete a resource group?
- Kuch nahi || Nothing
* Uske andar ke saare resources delete || All the resources inside it are deleted
- Sirf naam badalta || Only the name changes
> Resource group lifecycle boundary hai. || A resource group is a lifecycle boundary.

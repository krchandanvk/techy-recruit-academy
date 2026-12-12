---
title: Networking: VPC, firewall aur load balancing
type: text
minutes: 14
free: false
---
===hi===
## S – Story: database internet pe khula
Ek college project ki database VM pe firewall rule tha: port 3306 "0.0.0.0/0" ke liye open. Bots ne 2 din mein password guess kar liya. Fix: database ko **private subnet** mein, sirf app VMs ke service account / tag se access, internet ke liye **Cloud NAT**, aur bahar ki taraf sirf **HTTPS load balancer**. Network design = security ka pehla parda.

**Is lesson ke baad aap VPC, subnets, firewall rules, routes, Cloud NAT, VPC peering / Shared VPC, Cloud VPN / Interconnect, load balancers aur Cloud DNS samjhoge.**

## A – Analogy: gated society
VPC = society, subnets = blocks, firewall = gate guard ke niyam, Cloud NAT = ek common gate se bahar jaana (bahar wale andar nahi), load balancer = reception jo visitors ko sahi flat bheje.

## M – Chunk 1: VPC basics
- GCP VPC **global** hai; subnets **regional** (jaise asia-south1 mein 10.10.0.0/24).
- Auto mode (har region mein subnet) vs **custom mode** (production ke liye behtar).
- Private Google Access: bina public IP ke Google APIs tak pahunch.
```bash
gcloud compute networks create app-vpc --subnet-mode=custom
gcloud compute networks subnets create web-sn --network=app-vpc \
  --region=asia-south1 --range=10.10.0.0/24
```

## M – Chunk 2: Firewall rules
| Field | Matlab |
|---|---|
| Direction | Ingress / egress |
| Priority | Kam number = pehle (0-65535) |
| Action | Allow / deny |
| Targets | Saare VMs, network tags, service accounts |
| Source | IP ranges, tags, service accounts |
Default: ingress deny, egress allow (implied rules). SSH ke liye sirf 35.235.240.0/20 (IAP range) allow karna achha pattern.

## M – Chunk 3: Connectivity
```mindmap
{
 "center": "Connectivity",
 "branches": [
  {"label": "VPC ke beech", "children": ["VPC peering", "Shared VPC (host + service projects)"]},
  {"label": "On-prem tak", "children": ["Cloud VPN (HA VPN)", "Dedicated / Partner Interconnect"]},
  {"label": "Internet out", "children": ["Cloud NAT"]},
  {"label": "Naam", "children": ["Cloud DNS (public / private zones)"]}
 ]
}
```

## M – Chunk 4: Load balancing
| Load balancer | Kab |
|---|---|
| Global external Application LB (HTTP/S) | Web apps, SSL, URL routing, Cloud CDN, Cloud Armor |
| Regional external Application LB | Ek region tak seemit |
| External / internal passthrough Network LB | TCP / UDP |
| Internal Application LB | Andar ki services ke beech |

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Kai regions ke users, ek IP, HTTPS' = global external Application LB; 'private VMs ko updates download karne hain, inbound nahi' = Cloud NAT; 'on-prem se high bandwidth private link' = Interconnect; 'kai projects ek central network share karein' = Shared VPC."}
```

## H – Haath se karo
1. Custom VPC + asia-south1 aur asia-south2 mein ek-ek subnet banao.
2. Firewall: HTTP sirf tag http-server pe, SSH sirf IAP range se.
3. Ek private VM (bina external IP) + Cloud NAT; VM se `apt update` chalao.
4. Do VMs ke instance group ke aage HTTP load balancer lagao.
5. Network diagram banao (subnets, firewall, LB, NAT).

## J – Summary
- VPC global, subnets regional; custom mode; Private Google Access.
- Firewall: direction, priority, tags / service accounts; implied rules.
- Peering, Shared VPC, VPN, Interconnect, Cloud NAT, Cloud DNS.
- Load balancer types aur kab kaunsa.

## O – Aage kya
Mini project: ek network + VM + load balancer setup.
===en===
## S – Story: the database open to the internet
A college project's database VM had a firewall rule opening port 3306 to "0.0.0.0/0". Bots guessed the password within 2 days. The fix: put the database in a **private subnet**, allow access only from the app VMs' service account / tag, use **Cloud NAT** for outbound internet, and expose only an **HTTPS load balancer**. Network design is security's first curtain.

**After this lesson you'll understand VPCs, subnets, firewall rules, routes, Cloud NAT, VPC peering / Shared VPC, Cloud VPN / Interconnect, load balancers and Cloud DNS.**

## A – Analogy: a gated society
VPC = the society, subnets = blocks, firewall = the gate guard's rules, Cloud NAT = going out through one common gate (outsiders can't come in), load balancer = reception sending visitors to the right flat.

## M – Chunk 1: VPC basics
- A GCP VPC is **global**; subnets are **regional** (e.g. 10.10.0.0/24 in asia-south1).
- Auto mode (a subnet in every region) vs **custom mode** (better for production).
- Private Google Access: reach Google APIs without a public IP.
```bash
gcloud compute networks create app-vpc --subnet-mode=custom
gcloud compute networks subnets create web-sn --network=app-vpc \
  --region=asia-south1 --range=10.10.0.0/24
```

## M – Chunk 2: Firewall rules
| Field | Meaning |
|---|---|
| Direction | Ingress / egress |
| Priority | Lower number = evaluated first (0-65535) |
| Action | Allow / deny |
| Targets | All VMs, network tags, service accounts |
| Source | IP ranges, tags, service accounts |
Default: ingress denied, egress allowed (implied rules). Allowing SSH only from 35.235.240.0/20 (the IAP range) is a good pattern.

## M – Chunk 3: Connectivity
```mindmap
{
 "center": "Connectivity",
 "branches": [
  {"label": "Between VPCs", "children": ["VPC peering", "Shared VPC (host + service projects)"]},
  {"label": "To on-prem", "children": ["Cloud VPN (HA VPN)", "Dedicated / Partner Interconnect"]},
  {"label": "Internet out", "children": ["Cloud NAT"]},
  {"label": "Names", "children": ["Cloud DNS (public / private zones)"]}
 ]
}
```

## M – Chunk 4: Load balancing
| Load balancer | When |
|---|---|
| Global external Application LB (HTTP/S) | Web apps, SSL, URL routing, Cloud CDN, Cloud Armor |
| Regional external Application LB | Limited to one region |
| External / internal passthrough Network LB | TCP / UDP |
| Internal Application LB | Between internal services |

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'Users in many regions, one IP, HTTPS' = the global external Application LB; 'private VMs need to download updates, no inbound' = Cloud NAT; 'a high-bandwidth private link from on-prem' = Interconnect; 'many projects share one central network' = Shared VPC."}
```

## H – Hands-on
1. Create a custom VPC + one subnet each in asia-south1 and asia-south2.
2. Firewall: HTTP only to the http-server tag, SSH only from the IAP range.
3. A private VM (no external IP) + Cloud NAT; run `apt update` from the VM.
4. Put an HTTP load balancer in front of an instance group of two VMs.
5. Draw a network diagram (subnets, firewall, LB, NAT).

## J – Summary
- VPCs are global, subnets regional; custom mode; Private Google Access.
- Firewalls: direction, priority, tags / service accounts; implied rules.
- Peering, Shared VPC, VPN, Interconnect, Cloud NAT, Cloud DNS.
- Load balancer types and when to use which.

## O – What's next
A mini project: a network + VMs + load balancer setup.
===cheat-hi===
**Networking**

- VPC global · subnets regional · custom mode
- Firewall: ingress / egress · priority · tags / service accounts
- Implied: ingress deny, egress allow · SSH sirf IAP range
- Cloud NAT (out only) · Private Google Access
- Peering · Shared VPC · HA VPN · Interconnect · Cloud DNS
- Global external Application LB (HTTPS, CDN, Armor)
===cheat-en===
**Networking**

- VPC global · subnets regional · custom mode
- Firewall: ingress / egress · priority · tags / service accounts
- Implied: ingress denied, egress allowed · SSH only from the IAP range
- Cloud NAT (outbound only) · Private Google Access
- Peering · Shared VPC · HA VPN · Interconnect · Cloud DNS
- Global external Application LB (HTTPS, CDN, Armor)
===questions===
Q: Bina external IP wale VMs ko internet se updates download karne hain? || VMs without external IPs need to download updates from the internet?
* Cloud NAT || Cloud NAT
- Cloud DNS || Cloud DNS
- VPC peering || VPC peering
> NAT outbound deta hai, inbound nahi kholta. || NAT gives outbound access without opening inbound.

Q: GCP mein subnet ka scope? || The scope of a subnet in GCP?
- Global || Global
* Regional || Regional
- Zonal || Zonal
> VPC global, subnet regional. || The VPC is global, subnets are regional.

Q: Duniya bhar ke users ke liye ek IP pe HTTPS web app? || An HTTPS web app on one IP for users worldwide?
- Internal passthrough Network LB || An internal passthrough Network LB
* Global external Application Load Balancer || A global external Application Load Balancer
- Cloud VPN || Cloud VPN
> Global Application LB anycast IP aur HTTPS deta hai. || The global Application LB provides an anycast IP and HTTPS.

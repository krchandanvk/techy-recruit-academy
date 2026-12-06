---
title: VPC aur networking: subnets, security groups, Route 53, CloudFront
type: text
minutes: 15
free: false
---
===hi===
## S – Story: database internet pe khula
Ek startup ne jaldi mein database server public subnet mein daal diya aur port sabke liye khol diya. Kuch dinon mein bots ne password guess karne ki koshish shuru kar di. Senior engineer ne setup badla: website servers **public subnet** mein, database **private subnet** mein, aur database ka security group sirf web servers se connection maanta hai. Ab database internet se dikhta hi nahi.

**Is lesson ke baad aap VPC, public/private subnet, internet gateway, NAT, security group vs NACL, aur Route 53 / CloudFront ka kaam samjha paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "VPC kya hai? Koi naya server?"},
  {"character": "guru", "mood": "explaining", "say": "VPC AWS ke andar aapka apna private network hai. Usme kaun bahar se aa sake, aap tay karte ho."},
  {"character": "chintu", "mood": "surprised", "say": "Jaise society ki boundary wall?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Aur subnets uske andar ke alag blocks."}
 ]
}
```

## A – Analogy: gated society
VPC = gated society. Main gate = Internet Gateway. Front ke flats jinke darwaze road pe khulte hain = public subnet (web servers). Andar ke flats = private subnet (database). Har flat ka apna taala = security group. Har block ke gate pe guard = NACL. Society ka address book = Route 53.

## M – Chunk 1: VPC ke hisse
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Internet", "kind": "start"},
  {"id": "b", "label": "Internet Gateway (VPC ka main gate)"},
  {"id": "c", "label": "Public subnet: web server / load balancer"},
  {"id": "d", "label": "Private subnet: database, app servers"},
  {"id": "e", "label": "NAT Gateway: private se bahar updates, andar nahi", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **VPC:** ek Region mein; IP range (CIDR) aap chunte ho.
- **Subnet:** VPC ka hissa, **ek AZ** mein.
- **Route table:** traffic kahan jaye.
- **Public subnet** = route table mein internet gateway ka raasta. **Private** = nahi.

## M – Chunk 2: Security group vs NACL
| | Security group | Network ACL |
|---|---|---|
| Level | Instance (ENI) | Subnet |
| Rules | Sirf Allow | Allow aur Deny |
| State | **Stateful** (jawab apne aap allow) | **Stateless** (aana-jaana dono likho) |
| Default | Inbound sab band, outbound khula | Default NACL sab allow |

```callout
{
 "kind": "remember",
 "title": "Yaad rakhne ka tareeka",
 "body": "Security group = flat ka taala (instance), sirf 'allow' list, aur yaad rakhta hai kaun andar gaya (stateful). NACL = block ka guard (subnet), 'allow' aur 'deny' dono, par yaad nahi rakhta (stateless)."
}
```

## M – Chunk 3: Bahar se connect aur DNS
```mindmap
{
 "center": "Networking services",
 "branches": [
  {"label": "Route 53", "children": ["DNS: domain → IP", "Domain kharidna", "Health checks, routing"]},
  {"label": "CloudFront", "children": ["CDN", "Edge locations se tez content", "DDoS protection (Shield) ke saath"]},
  {"label": "Office se AWS", "children": ["Site-to-Site VPN (internet pe encrypted)", "Direct Connect (private dedicated line)"]},
  {"label": "VPC se VPC", "children": ["VPC Peering", "Transit Gateway"]}
 ]
}
```

- **VPN:** jaldi set up, internet ke upar encrypted tunnel.
- **Direct Connect:** dedicated private connection; consistent speed, zyada setup time.

## H – Hands-on
**Worked example.** 3-tier app:
- Public subnet (2 AZ): Application Load Balancer
- Private subnet (2 AZ): app EC2 (Auto Scaling)
- Private subnet (2 AZ): RDS database
- App security group: sirf ALB se port 80/443; DB security group: sirf app SG se port 3306
- Domain Route 53 pe, static images CloudFront se

**Aapki baari.**
1. Upar ka 3-tier diagram kaagaz pe banao, har subnet ka public/private likho.
2. Web server aur database ke security group rules likho (port aur source).
3. Ek bank ke liye: office se AWS tak VPN ya Direct Connect? Kaaran likho.

## J – Summary
- VPC = apna private network; subnet = ek AZ mein uska hissa.
- Internet Gateway route = public subnet; database private subnet mein.
- Security group: instance level, allow-only, stateful. NACL: subnet level, allow+deny, stateless.
- Route 53 = DNS, CloudFront = CDN, VPN/Direct Connect = office se jodna.
## O – Aage kya
Agla lesson: **Databases aur baaki core services**: RDS, DynamoDB, Lambda, CloudWatch. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a database open to the internet
A startup, in a hurry, put its database server in a public subnet and opened its port to everyone. Within days, bots began guessing passwords. A senior engineer changed the setup: web servers in a **public subnet**, the database in a **private subnet**, and the database's security group accepting connections only from the web servers. Now the database isn't visible from the internet at all.

**After this lesson you'll be able to explain VPCs, public/private subnets, internet gateways, NAT, security groups vs NACLs, and what Route 53 and CloudFront do.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "What's a VPC? A new server?"},
  {"character": "guru", "mood": "explaining", "say": "A VPC is your own private network inside AWS. You decide who can get in from outside."},
  {"character": "chintu", "mood": "surprised", "say": "Like a housing society's boundary wall?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. And subnets are the blocks inside it."}
 ]
}
```

## A – Analogy: a gated society
VPC = a gated society. The main gate = Internet Gateway. Front flats with doors onto the road = public subnet (web servers). Inner flats = private subnet (database). Each flat's lock = security group. The guard at each block's gate = NACL. The society's address book = Route 53.

## M – Chunk 1: Parts of a VPC
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Internet", "kind": "start"},
  {"id": "b", "label": "Internet Gateway (the VPC's main gate)"},
  {"id": "c", "label": "Public subnet: web server / load balancer"},
  {"id": "d", "label": "Private subnet: database, app servers"},
  {"id": "e", "label": "NAT Gateway: private resources reach out for updates; nothing comes in", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **VPC:** lives in one Region; you choose its IP range (CIDR).
- **Subnet:** part of a VPC, in **one AZ**.
- **Route table:** where traffic goes.
- **Public subnet** = its route table has a route to the internet gateway. **Private** = it doesn't.

## M – Chunk 2: Security group vs NACL
| | Security group | Network ACL |
|---|---|---|
| Level | Instance (ENI) | Subnet |
| Rules | Allow only | Allow and Deny |
| State | **Stateful** (replies allowed automatically) | **Stateless** (write rules both ways) |
| Default | All inbound blocked, outbound open | Default NACL allows all |

```callout
{
 "kind": "remember",
 "title": "How to remember it",
 "body": "Security group = the flat's lock (instance), an 'allow' list only, and it remembers who went in (stateful). NACL = the block's guard (subnet), both 'allow' and 'deny', but no memory (stateless)."
}
```

## M – Chunk 3: Connecting in and DNS
```mindmap
{
 "center": "Networking services",
 "branches": [
  {"label": "Route 53", "children": ["DNS: domain → IP", "Buy domains", "Health checks, routing"]},
  {"label": "CloudFront", "children": ["CDN", "Fast content from Edge locations", "With DDoS protection (Shield)"]},
  {"label": "Office to AWS", "children": ["Site-to-Site VPN (encrypted over internet)", "Direct Connect (private dedicated line)"]},
  {"label": "VPC to VPC", "children": ["VPC Peering", "Transit Gateway"]}
 ]
}
```

- **VPN:** quick to set up, an encrypted tunnel over the internet.
- **Direct Connect:** a dedicated private connection; consistent speed, longer setup.

## H – Hands-on
**Worked example.** A 3-tier app:
- Public subnets (2 AZs): Application Load Balancer
- Private subnets (2 AZs): app EC2s (Auto Scaling)
- Private subnets (2 AZs): RDS database
- App security group: ports 80/443 only from the ALB; DB security group: port 3306 only from the app SG
- Domain on Route 53, static images via CloudFront

**Your turn.**
1. Draw the 3-tier diagram on paper and label each subnet public or private.
2. Write the security group rules for the web server and the database (port and source).
3. For a bank: VPN or Direct Connect from the office to AWS? Give the reason.

## J – Summary
- VPC = your private network; a subnet = part of it in one AZ.
- A route to the Internet Gateway = public subnet; keep databases private.
- Security group: instance level, allow-only, stateful. NACL: subnet level, allow + deny, stateless.
- Route 53 = DNS, CloudFront = CDN, VPN/Direct Connect = link to your office.
## O – What's next
Next lesson: **Databases and other core services**: RDS, DynamoDB, Lambda, CloudWatch. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**VPC + networking**

- VPC (Region) → subnet (ek AZ)
- IGW route = public subnet; DB private mein
- NAT: private se bahar jaana
- SG: instance, allow-only, stateful
- NACL: subnet, allow+deny, stateless
- Route 53 DNS · CloudFront CDN · VPN / Direct Connect
===cheat-en===
**VPC + networking**

- VPC (Region) → subnet (one AZ)
- IGW route = public subnet; DB stays private
- NAT: private resources reach out
- SG: instance, allow-only, stateful
- NACL: subnet, allow + deny, stateless
- Route 53 DNS · CloudFront CDN · VPN / Direct Connect
===questions===
Q: Kaun sa stateless hai aur Deny rules allow karta hai? || Which is stateless and supports Deny rules?
- Security group || Security group
* Network ACL || Network ACL
- Route 53 || Route 53
> NACL subnet level pe hai, allow+deny dono, aur stateless. || NACLs work at subnet level, support allow and deny, and are stateless.

Q: Database ko kahan rakhna chahiye? || Where should a database go?
- Public subnet mein, port sabke liye khula || In a public subnet with the port open to all
* Private subnet mein, sirf app servers se access || In a private subnet, reachable only from app servers
- Edge location pe || At an Edge location
> Private subnet internet se seedha dikhta nahi; security group sirf app SG ko allow kare. || A private subnet isn't directly reachable; the SG should allow only the app SG.

Q: Domain naam ko IP address se jodne wali AWS service? || Which AWS service maps domain names to IP addresses?
* Route 53 || Route 53
- CloudFront || CloudFront
- Direct Connect || Direct Connect
> Route 53 AWS ki DNS service hai. || Route 53 is AWS's DNS service.

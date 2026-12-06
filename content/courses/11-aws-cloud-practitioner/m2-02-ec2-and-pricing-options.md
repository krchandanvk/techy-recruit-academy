---
title: EC2: virtual server, scaling aur pricing options
type: text
minutes: 15
free: false
---
===hi===
## S – Story: ek hi server, teen bill
Teen startups ka same app tha. Pehle ne EC2 **On-Demand** pe chalaya, poora saal, aur sabse zyada bill diya. Doosre ne dekha server 24x7 chalna hi hai, toh **1-saal ka Savings Plan** liya aur kaafi sasta pada. Teesre ne raat ki video-processing jobs **Spot** instances pe daali, jo bahut saste the, aur agar AWS beech mein instance wapas le le toh job dobara chal jaati. Same server, alag pricing, bahut alag bill.

**Is lesson ke baad aap EC2 instance launch karne ke hisse, instance types, Auto Scaling + Load Balancer, aur 4 pricing options mein sahi option chun paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "EC2 matlab bas ek computer kiraye pe?"},
  {"character": "guru", "mood": "explaining", "say": "Haan, par kiraya lene ke kai tarike hain: ghante ke hisaab, saal bhar ka contract, ya bacha hua sasta."},
  {"character": "chintu", "mood": "surprised", "say": "Bacha hua sasta?"},
  {"character": "guru", "mood": "happy", "say": "Spot instance. Bahut sasta, par AWS kabhi bhi wapas le sakta hai."}
 ]
}
```

## A – Analogy: hotel room booking
- On-Demand = walk-in booking, jab chahiye, full rate.
- Savings Plan / Reserved = saal bhar ka corporate contract, bada discount.
- Spot = last-minute khaali room bahut sasta, par hotel zaroorat pe nikaal sakta hai.
- Dedicated Host = poori floor sirf aapke liye.

## M – Chunk 1: EC2 launch ke hisse
```mindmap
{
 "center": "EC2 Instance",
 "branches": [
  {"label": "AMI", "children": ["OS + software ka template", "Amazon Linux, Ubuntu, Windows"]},
  {"label": "Instance type", "children": ["CPU, RAM ka size", "t/m general, c compute, r memory"]},
  {"label": "Storage", "children": ["EBS volume (disk)", "AZ mein rehta hai"]},
  {"label": "Security group", "children": ["Virtual firewall", "Kaunse port khule (22, 80, 443)"]},
  {"label": "Key pair", "children": ["SSH login ke liye", "Private key safe rakho"]}
 ]
}
```

| Family | Kab | Example |
|---|---|---|
| General purpose (t, m) | Website, chhote apps | Blog, company site |
| Compute optimized (c) | CPU-heavy | Video encoding, gaming servers |
| Memory optimized (r, x) | Bada RAM | In-memory databases |
| Storage optimized (i, d) | Tez disk I/O | Data warehouses |
| Accelerated (p, g) | GPU | ML training |

## M – Chunk 2: Scaling: Auto Scaling + ELB
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Users", "kind": "start"},
  {"id": "b", "label": "Elastic Load Balancer: traffic baantna"},
  {"id": "c", "label": "Auto Scaling group: 2-10 EC2, kai AZs mein"},
  {"id": "d", "label": "CPU zyada → aur instances, kam → ghatao", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- **Elasticity:** demand ke saath apne aap badhna-ghatna.
- **ELB** unhealthy instance pe traffic nahi bhejta.

## M – Chunk 3: Pricing options
| Option | Discount (lagbhag) | Kab chunein |
|---|---|---|
| On-Demand | Koi nahi | Chhota/unpredictable kaam, testing |
| Savings Plans | Bada (1 ya 3 saal commitment) | Lagataar chalne wala workload, flexibility ke saath |
| Reserved Instances | Bada (1 ya 3 saal) | Fix instance type, steady workload |
| Spot | Sabse bada (90% tak) | Ruk sakne wala kaam: batch, testing, rendering |
| Dedicated Hosts | Mehnga | Licensing/compliance ke liye physical server |

```callout
{
 "kind": "warning",
 "title": "Spot ka niyam",
 "body": "AWS Spot instance ko 2 minute ki warning dekar wapas le sakta hai. Isliye database ya payment jaisa zaroori kaam Spot pe mat chalao."
}
```

**Billing tip:** EC2 band (stop) karne pe compute ka bill rukta hai, par EBS disk ka bill chalta rehta hai. Kaam khatam ho toh terminate karo aur bache volumes delete karo.

## H – Haath se karo
**Worked example.**
- Company website 24x7, 3 saal chalegi → Savings Plan/Reserved
- Har mahine 2 din ka load test → On-Demand
- Raat bhar photo resize job jo ruk ke dobara chal sakti hai → Spot
- Software license physical server pe bandha → Dedicated Host

**Aapki baari.**
1. 4 workloads socho aur har ek ke liye pricing option chuno, ek line ka kaaran.
2. Ek e-commerce site ka diagram banao: users → ELB → Auto Scaling (2 AZ).
3. Security group mein website ke liye kaunse port khologe, aur SSH (22) kiske liye?

## J – Summary
- EC2 launch: AMI, instance type, EBS, security group, key pair.
- Auto Scaling + ELB = elasticity + high availability.
- On-Demand (flexible), Savings/Reserved (commitment, sasta), Spot (sabse sasta, ruk sakta), Dedicated (compliance).
- Stop pe bhi EBS ka bill; kaam khatam toh terminate.
## O – Aage kya
Agla lesson: **S3 aur storage**: files, backups aur static websites. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: one server, three bills
Three startups ran the same app. The first used EC2 **On-Demand** all year and paid the most. The second saw the server had to run 24x7, bought a **1-year Savings Plan**, and paid much less. The third put its overnight video-processing jobs on **Spot** instances, which were very cheap; if AWS took an instance back mid-job, the job simply restarted. Same server, different pricing, very different bills.

**After this lesson you'll know the parts of an EC2 launch, instance types, Auto Scaling + Load Balancing, and how to pick among the 4 pricing options.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "EC2 is just renting a computer?"},
  {"character": "guru", "mood": "explaining", "say": "Yes, but there are several ways to rent: by the hour, a yearly contract, or cheap spare capacity."},
  {"character": "chintu", "mood": "surprised", "say": "Cheap spare capacity?"},
  {"character": "guru", "mood": "happy", "say": "Spot instances. Very cheap, but AWS can take them back anytime."}
 ]
}
```

## A – Analogy: booking a hotel room
- On-Demand = walk-in booking, whenever you want, full rate.
- Savings Plan / Reserved = a year-long corporate contract, big discount.
- Spot = a last-minute empty room, very cheap, but the hotel can move you out if needed.
- Dedicated Host = a whole floor just for you.

## M – Chunk 1: Parts of an EC2 launch
```mindmap
{
 "center": "EC2 Instance",
 "branches": [
  {"label": "AMI", "children": ["OS + software template", "Amazon Linux, Ubuntu, Windows"]},
  {"label": "Instance type", "children": ["CPU and RAM size", "t/m general, c compute, r memory"]},
  {"label": "Storage", "children": ["EBS volume (disk)", "Lives in one AZ"]},
  {"label": "Security group", "children": ["A virtual firewall", "Which ports are open (22, 80, 443)"]},
  {"label": "Key pair", "children": ["For SSH login", "Keep the private key safe"]}
 ]
}
```

| Family | When | Example |
|---|---|---|
| General purpose (t, m) | Websites, small apps | Blog, company site |
| Compute optimized (c) | CPU-heavy | Video encoding, game servers |
| Memory optimized (r, x) | Large RAM | In-memory databases |
| Storage optimized (i, d) | Fast disk I/O | Data warehouses |
| Accelerated (p, g) | GPU | ML training |

## M – Chunk 2: Scaling: Auto Scaling + ELB
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Users", "kind": "start"},
  {"id": "b", "label": "Elastic Load Balancer: spreads traffic"},
  {"id": "c", "label": "Auto Scaling group: 2-10 EC2 across AZs"},
  {"id": "d", "label": "High CPU → add instances; low → remove", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- **Elasticity:** growing and shrinking automatically with demand.
- **ELB** stops sending traffic to unhealthy instances.

## M – Chunk 3: Pricing options
| Option | Discount (approx.) | When to choose it |
|---|---|---|
| On-Demand | None | Short or unpredictable work, testing |
| Savings Plans | Large (1 or 3-year commitment) | Steady workloads, with flexibility |
| Reserved Instances | Large (1 or 3 years) | A fixed instance type, steady workload |
| Spot | Largest (up to 90%) | Interruptible work: batch, testing, rendering |
| Dedicated Hosts | Expensive | Physical servers for licensing/compliance |

```callout
{
 "kind": "warning",
 "title": "The Spot rule",
 "body": "AWS can reclaim a Spot instance with a 2-minute warning. Don't run critical work like databases or payments on Spot."
}
```

**Billing tip:** stopping an EC2 instance stops compute charges, but EBS disk charges continue. When you're done, terminate and delete leftover volumes.

## H – Hands-on
**Worked example.**
- Company website, 24x7 for 3 years → Savings Plan/Reserved
- A 2-day load test each month → On-Demand
- An overnight photo-resize job that can restart → Spot
- Software licence tied to a physical server → Dedicated Host

**Your turn.**
1. Think of 4 workloads and pick a pricing option for each, with a one-line reason.
2. Draw an e-commerce diagram: users → ELB → Auto Scaling (2 AZs).
3. Which ports would you open in the security group for a website, and who should get SSH (22)?

## J – Summary
- EC2 launch: AMI, instance type, EBS, security group, key pair.
- Auto Scaling + ELB = elasticity + high availability.
- On-Demand (flexible), Savings/Reserved (commitment, cheaper), Spot (cheapest, interruptible), Dedicated (compliance).
- EBS is billed even when stopped; terminate when done.
## O – What's next
Next lesson: **S3 and storage**: files, backups and static websites. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**EC2**

- AMI · instance type · EBS · security group · key pair
- ELB + Auto Scaling = elasticity
- On-Demand: flexible · Savings/Reserved: 1-3 saal, sasta
- Spot: 90% tak sasta, 2 min warning
- Dedicated Host: licensing/compliance
- Stop ≠ free: EBS ka bill chalta hai
===cheat-en===
**EC2**

- AMI · instance type · EBS · security group · key pair
- ELB + Auto Scaling = elasticity
- On-Demand: flexible · Savings/Reserved: 1-3 years, cheaper
- Spot: up to 90% off, 2-min warning
- Dedicated Host: licensing/compliance
- Stopped ≠ free: EBS is still billed
===questions===
Q: Raat ki batch job jo beech mein ruk ke dobara chal sakti hai. Sabse sasta option? || An overnight batch job that can be interrupted and restarted. Cheapest option?
- On-Demand || On-Demand
- Dedicated Host || Dedicated Host
* Spot Instances || Spot Instances
> Spot sabse sasta hai aur ruk sakne wale kaam ke liye sahi. || Spot is the cheapest and suits interruptible work.

Q: Website 3 saal 24x7 chalegi. Kaunsa option paisa bachayega? || A website will run 24x7 for 3 years. Which option saves money?
* Savings Plan ya Reserved Instances || A Savings Plan or Reserved Instances
- On-Demand || On-Demand
- Spot || Spot
> Lambe, steady workload pe commitment se bada discount milta hai. || Long, steady workloads get big discounts with a commitment.

Q: EC2 ke liye "virtual firewall" kya hai? || What is the "virtual firewall" for EC2?
- AMI || AMI
* Security group || Security group
- Key pair || Key pair
> Security group tay karta hai kaunse port aur IP se traffic aa sakta hai. || A security group controls which ports and IPs can send traffic.

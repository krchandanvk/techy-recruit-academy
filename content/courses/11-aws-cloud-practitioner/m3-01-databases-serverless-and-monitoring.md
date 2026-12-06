---
title: Databases, serverless aur monitoring: RDS, DynamoDB, Lambda, CloudWatch
type: text
minutes: 15
free: false
---
===hi===
## S – Story: raat 2 baje ka backup
Ek company apne EC2 pe khud MySQL chalati thi. Backup, patching, disk full: sab ek engineer ke sir. Ek raat disk bhar gayi, site down, aur engineer ko 2 baje uthna pada. Unhone database **Amazon RDS** pe shift kiya: automatic backups, patching, aur Multi-AZ standby. Saath hi image resize ka code **Lambda** pe daala jo sirf upload hone pe chalta hai. Server sambhalne ka kaam kam, raatein shaant.

**Is lesson ke baad aap sahi database service chun paoge (RDS, Aurora, DynamoDB), serverless (Lambda) samjhoge, aur CloudWatch vs CloudTrail ka farq bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Database EC2 pe khud kyun na chalayein?"},
  {"character": "guru", "mood": "explaining", "say": "Chala sakte ho, par backup, patch, failover sab aapka. RDS yeh kaam AWS ko de deta hai."},
  {"character": "priya", "mood": "surprised", "say": "Aur serverless matlab server hi nahi?"},
  {"character": "guru", "mood": "happy", "say": "Server hai, par aapko dikhta aur sambhalna nahi padta. Code do, AWS chalayega."}
 ]
}
```

## A – Analogy: khana banana vs restaurant
EC2 pe database = ghar pe khud khana: sabzi, gas, bartan sab aapka. RDS = tiffin service: khana aata hai, aap bas khaate ho. Lambda = Swiggy: jab bhookh lage tab order, jitna khaya utna bill.

## M – Chunk 1: Database services
| Service | Type | Kab |
|---|---|---|
| Amazon RDS | Relational (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server) | Tables, SQL, transactions (orders, banking) |
| Amazon Aurora | Relational, AWS ka high-performance (MySQL/PostgreSQL compatible) | Bada scale, zyada speed |
| Amazon DynamoDB | NoSQL key-value, serverless | Bahut tez, bahut scale (gaming, carts, sessions) |
| Amazon ElastiCache | In-memory cache | Baar-baar padha jaane wala data tez |
| Amazon Redshift | Data warehouse | Analytics, reports pe bade queries |

- **Multi-AZ (RDS):** doosre AZ mein standby; failure pe apne aap switch (availability).
- **Read replicas:** padhne ka load baantna (performance).
- **Managed** = AWS backup, patching, hardware sambhalta hai; aap data aur queries.

## M – Chunk 2: Serverless aur compute options
```mindmap
{
 "center": "Compute options",
 "branches": [
  {"label": "EC2", "children": ["Poora control", "Server aap sambhalo"]},
  {"label": "Lambda", "children": ["Event pe code chale", "Ms ke hisaab se bill", "15 min tak ek run"]},
  {"label": "Containers", "children": ["ECS / EKS", "Fargate = serverless containers"]},
  {"label": "Beanstalk / Lightsail", "children": ["Beanstalk: code do, infra AWS", "Lightsail: simple VPS, fixed price"]}
 ]
}
```

Lambda example: S3 mein photo upload → Lambda chala → thumbnail bana → wapas S3. Koi server 24x7 nahi chal raha.

## M – Chunk 3: Monitoring aur audit
| Service | Sawaal ka jawab |
|---|---|
| CloudWatch | "System kaisa chal raha hai?" CPU, memory metrics, logs, alarms |
| CloudTrail | "Kisne kya kiya, kab?" API calls ka audit log |
| AWS Config | "Resources ki setting kya thi, rules follow ho rahe?" |
| Trusted Advisor | Cost, security, performance ke best-practice checks |

```callout
{
 "kind": "remember",
 "title": "CloudWatch vs CloudTrail",
 "body": "CloudWatch = health/performance (CPU 90% pe alarm). CloudTrail = audit (kis user ne S3 bucket delete kiya). Exam mein yeh pair bahut aata hai."
}
```

Aur: **SNS** (notifications/pub-sub), **SQS** (message queue, systems ko alag rakhna), **EventBridge** (events se kaam trigger).

## H – Haath se karo
**Worked example.** Food delivery app:
- Orders, payments → RDS (Multi-AZ)
- Live rider location, cart → DynamoDB
- Order confirm hone pe SMS/email → Lambda + SNS
- CPU alarm aur logs → CloudWatch; kisne security group badla → CloudTrail

**Aapki baari.**
1. Ek college ERP ke liye 4 kaam likho aur har ek ke liye service chuno (RDS/DynamoDB/Lambda/S3).
2. 3 situations likho jahan CloudWatch chahiye aur 2 jahan CloudTrail.
3. Ek event-driven flow banao: "X hua → Lambda → Y".

## J – Summary
- Relational + SQL → RDS/Aurora; NoSQL tez scale → DynamoDB; analytics → Redshift.
- RDS Multi-AZ = availability; read replica = performance.
- Lambda = event-driven serverless, use ke hisaab se bill; Fargate = serverless containers.
- CloudWatch = monitoring; CloudTrail = audit; Trusted Advisor = best-practice checks.
## O – Aage kya
Agla lesson: **Security aur shared responsibility model**: AWS ki zimmedari kya, aapki kya. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the 2 am backup
A company ran MySQL on its own EC2. Backups, patching, a full disk: all on one engineer. One night the disk filled up, the site went down, and the engineer was up at 2 am. They moved the database to **Amazon RDS**: automatic backups, patching and a Multi-AZ standby. They also moved image-resize code to **Lambda**, which runs only when a file is uploaded. Less server work, calmer nights.

**After this lesson you'll be able to choose the right database (RDS, Aurora, DynamoDB), understand serverless (Lambda), and explain CloudWatch vs CloudTrail.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Why not run the database ourselves on EC2?"},
  {"character": "guru", "mood": "explaining", "say": "You can, but backups, patches and failover are all yours. RDS hands that work to AWS."},
  {"character": "priya", "mood": "surprised", "say": "And serverless means no server at all?"},
  {"character": "guru", "mood": "happy", "say": "There are servers, but you don't see or manage them. You give the code; AWS runs it."}
 ]
}
```

## A – Analogy: cooking vs a restaurant
A database on EC2 = cooking at home: vegetables, gas, dishes all yours. RDS = a tiffin service: food arrives, you just eat. Lambda = Swiggy: order when hungry, pay for what you eat.

## M – Chunk 1: Database services
| Service | Type | When |
|---|---|---|
| Amazon RDS | Relational (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server) | Tables, SQL, transactions (orders, banking) |
| Amazon Aurora | AWS's high-performance relational (MySQL/PostgreSQL compatible) | Large scale, more speed |
| Amazon DynamoDB | Serverless NoSQL key-value | Very fast at huge scale (gaming, carts, sessions) |
| Amazon ElastiCache | In-memory cache | Speeds up frequently read data |
| Amazon Redshift | Data warehouse | Big analytics and reporting queries |

- **Multi-AZ (RDS):** a standby in another AZ; automatic failover (availability).
- **Read replicas:** spread the read load (performance).
- **Managed** = AWS handles backups, patching and hardware; you handle data and queries.

## M – Chunk 2: Serverless and compute options
```mindmap
{
 "center": "Compute options",
 "branches": [
  {"label": "EC2", "children": ["Full control", "You manage the server"]},
  {"label": "Lambda", "children": ["Code runs on events", "Billed by the millisecond", "Up to 15 min per run"]},
  {"label": "Containers", "children": ["ECS / EKS", "Fargate = serverless containers"]},
  {"label": "Beanstalk / Lightsail", "children": ["Beanstalk: give code, AWS runs infra", "Lightsail: simple VPS, fixed price"]}
 ]
}
```

Lambda example: photo uploaded to S3 → Lambda runs → thumbnail created → saved back to S3. No server running 24x7.

## M – Chunk 3: Monitoring and audit
| Service | Question it answers |
|---|---|
| CloudWatch | "How is the system running?" CPU/memory metrics, logs, alarms |
| CloudTrail | "Who did what, and when?" An audit log of API calls |
| AWS Config | "What was this resource's configuration; are rules followed?" |
| Trusted Advisor | Best-practice checks for cost, security, performance |

```callout
{
 "kind": "remember",
 "title": "CloudWatch vs CloudTrail",
 "body": "CloudWatch = health/performance (alarm when CPU hits 90%). CloudTrail = audit (which user deleted the S3 bucket). This pair comes up often in the exam."
}
```

Also: **SNS** (notifications/pub-sub), **SQS** (message queues that decouple systems), **EventBridge** (trigger work from events).

## H – Hands-on
**Worked example.** A food delivery app:
- Orders, payments → RDS (Multi-AZ)
- Live rider location, carts → DynamoDB
- SMS/email on order confirmation → Lambda + SNS
- CPU alarms and logs → CloudWatch; who changed a security group → CloudTrail

**Your turn.**
1. List 4 tasks for a college ERP and pick a service for each (RDS/DynamoDB/Lambda/S3).
2. Write 3 situations that need CloudWatch and 2 that need CloudTrail.
3. Design an event-driven flow: "X happens → Lambda → Y".

## J – Summary
- Relational + SQL → RDS/Aurora; fast-scaling NoSQL → DynamoDB; analytics → Redshift.
- RDS Multi-AZ = availability; read replicas = performance.
- Lambda = event-driven serverless, billed per use; Fargate = serverless containers.
- CloudWatch = monitoring; CloudTrail = audit; Trusted Advisor = best-practice checks.
## O – What's next
Next lesson: **Security and the shared responsibility model**: what AWS is responsible for, and what you are. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Databases + more**

- RDS/Aurora = relational SQL · DynamoDB = NoSQL serverless
- Redshift = warehouse · ElastiCache = cache
- Multi-AZ = availability · Read replica = performance
- Lambda = event pe code, 15 min max
- CloudWatch = monitor · CloudTrail = audit
- SNS notify · SQS queue
===cheat-en===
**Databases + more**

- RDS/Aurora = relational SQL · DynamoDB = serverless NoSQL
- Redshift = warehouse · ElastiCache = cache
- Multi-AZ = availability · Read replica = performance
- Lambda = code on events, 15 min max
- CloudWatch = monitor · CloudTrail = audit
- SNS notify · SQS queue
===questions===
Q: "Kis user ne kal S3 bucket delete kiya?" yeh kahan dekhenge? || Where would you check "which user deleted the S3 bucket yesterday?"
- CloudWatch || CloudWatch
* CloudTrail || CloudTrail
- DynamoDB || DynamoDB
> CloudTrail API calls ka audit log rakhta hai. || CloudTrail keeps an audit log of API calls.

Q: Serverless NoSQL database jo bahut bade scale pe milliseconds mein jawab de? || A serverless NoSQL database that responds in milliseconds at huge scale?
* DynamoDB || DynamoDB
- RDS for MySQL || RDS for MySQL
- Redshift || Redshift
> DynamoDB serverless key-value NoSQL hai. || DynamoDB is a serverless key-value NoSQL database.

Q: RDS mein "Multi-AZ" ka main fayda kya hai? || What's the main benefit of RDS Multi-AZ?
- Queries tez karna || Faster queries
* Ek AZ fail hone pe standby se chalte rehna (availability) || Staying up via a standby if one AZ fails (availability)
- Bill kam karna || Lower bills
> Multi-AZ availability ke liye; performance ke liye read replicas. || Multi-AZ is for availability; read replicas are for performance.

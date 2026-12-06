---
title: Security aur shared responsibility model
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "AWS ne hack hone diya!"
Ek company ka customer data leak hua. Manager ne kaha "AWS pe tha, AWS ki galti." Jaanch mein pata chala: S3 bucket ki public access setting unhone khud on ki thi, aur files encrypt nahi thi. AWS ka data center, hardware aur network bilkul safe tha. Galti **customer ki side** ki thi. Isi ko samjhata hai **shared responsibility model**.

**Is lesson ke baad aap bata paoge security mein AWS ki zimmedari kya hai aur customer ki kya, aur main security services (Shield, WAF, KMS, GuardDuty, Inspector, Artifact) kab use hoti hain.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cloud pe daal diya toh security AWS ki, na?"},
  {"character": "guru", "mood": "explaining", "say": "Aadhi. Building ka taala AWS ka, par flat ka darwaza khula chhoda toh aapki galti."},
  {"character": "chintu", "mood": "surprised", "say": "Toh line kahan khinchi hai?"},
  {"character": "guru", "mood": "happy", "say": "AWS: cloud KI security. Aap: cloud MEIN security."}
 ]
}
```

## A – Analogy: kiraye ka flat
Building ki boundary, lift, bijli ki wiring aur gate pe guard = makaan maalik (AWS). Flat ke andar ka taala, kaun chaabi le jaaye, qeemti saaman locker mein = kirayedaar (aap).

## M – Chunk 1: Shared responsibility model
```mindmap
{
 "center": "Shared Responsibility",
 "branches": [
  {"label": "AWS: security OF the cloud", "children": ["Data centers ki physical security", "Hardware, network", "Virtualization layer", "Managed services ka infra"]},
  {"label": "Customer: security IN the cloud", "children": ["Data aur encryption", "IAM: kisko kya access", "OS patching (EC2 pe)", "Security groups, firewall settings", "App ka code"]}
 ]
}
```

**Service ke hisaab se badalta hai:**
| Service | Customer ki zimmedari |
|---|---|
| EC2 (IaaS) | OS patch, software, security group, data |
| RDS (managed) | Data, access, settings; OS/DB patching AWS |
| S3 / DynamoDB | Data, access policies, encryption settings |
| Lambda | Code aur permissions |

Jitni zyada managed service, utni kam customer ki zimmedari, par **data aur access hamesha aapka**.

## M – Chunk 2: Security services
| Service | Kaam |
|---|---|
| AWS Shield | DDoS se bachav (Standard free, Advanced paid) |
| AWS WAF | Web app firewall: SQL injection, bad bots, IP block |
| AWS KMS | Encryption keys banana aur sambhalna |
| Amazon GuardDuty | Account mein shaky activity pakadna (threat detection) |
| Amazon Inspector | EC2/containers mein vulnerabilities scan |
| Amazon Macie | S3 mein sensitive data (PII) dhoondhna |
| AWS Secrets Manager | Passwords/API keys safe rakhna, rotate karna |
| AWS Artifact | AWS ki compliance reports (ISO, SOC) download |
| Security Hub | Sab security findings ek jagah |

## M – Chunk 3: Encryption aur compliance
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Data at rest: S3, EBS, RDS pe encryption (KMS keys)", "kind": "start"},
  {"id": "b", "label": "Data in transit: HTTPS/TLS (certificates: ACM)"},
  {"id": "c", "label": "Access: IAM least privilege + MFA"},
  {"id": "d", "label": "Monitor: CloudTrail, GuardDuty, Security Hub", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Compliance report chahiye?",
 "body": "Client ya auditor AWS ka ISO/SOC certificate maange toh AWS Artifact se download karo. Yaad rakho: AWS compliant hai iska matlab yeh nahi ki aapka app apne aap compliant hai; apni side aapko poori karni hai."
}
```

## H – Hands-on
**Worked example.** Ek hospital EC2 + S3 pe patient reports rakhta hai:
- AWS: data center, hardware, network
- Hospital: EC2 ka OS patch, S3 private + encrypted (KMS), IAM sirf doctors/staff, HTTPS, CloudTrail on, Macie se PII scan

**Aapki baari.**
1. 8 kaam likho (jaise "hard disk ka physical destruction", "EC2 OS update", "S3 bucket policy") aur har ek ke aage AWS ya Customer likho.
2. 4 khatre likho (DDoS, SQL injection, leaked password, open bucket) aur har ek ke liye AWS service.
3. Ek line mein "security OF vs IN the cloud" apne shabdon mein samjhao.

## J – Summary
- AWS = security **of** the cloud (physical, hardware, network, infra).
- Customer = security **in** the cloud (data, IAM, OS patch on EC2, settings, code).
- Managed service = customer ka kaam kam, par data aur access hamesha customer ka.
- Shield (DDoS), WAF (web attacks), KMS (keys), GuardDuty (threats), Inspector (vulnerabilities), Macie (PII), Artifact (compliance reports).
## O – Aage kya
Agla module: **Billing, pricing aur support plans**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "AWS let us get hacked!"
A company's customer data leaked. The manager said, "It was on AWS, so it's AWS's fault." The investigation showed the company had turned on public access for the S3 bucket itself, and the files weren't encrypted. AWS's data centers, hardware and network were perfectly secure. The mistake was on the **customer's side**. The **shared responsibility model** explains exactly this.

**After this lesson you'll be able to say what AWS is responsible for in security and what the customer is, and when to use the main security services (Shield, WAF, KMS, GuardDuty, Inspector, Artifact).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Once it's in the cloud, security is AWS's job, right?"},
  {"character": "guru", "mood": "explaining", "say": "Half of it. The building's lock is AWS's, but if you leave your flat's door open, that's on you."},
  {"character": "chintu", "mood": "surprised", "say": "So where's the line?"},
  {"character": "guru", "mood": "happy", "say": "AWS: security OF the cloud. You: security IN the cloud."}
 ]
}
```

## A – Analogy: a rented flat
The building's boundary, lift, electrical wiring and gate guard = the landlord (AWS). The flat's lock, who gets keys, and valuables in a locker = the tenant (you).

## M – Chunk 1: The shared responsibility model
```mindmap
{
 "center": "Shared Responsibility",
 "branches": [
  {"label": "AWS: security OF the cloud", "children": ["Physical data center security", "Hardware, network", "Virtualization layer", "Infrastructure of managed services"]},
  {"label": "Customer: security IN the cloud", "children": ["Data and encryption", "IAM: who gets what access", "OS patching (on EC2)", "Security groups, firewall settings", "Application code"]}
 ]
}
```

**It varies by service:**
| Service | Customer's responsibility |
|---|---|
| EC2 (IaaS) | OS patches, software, security groups, data |
| RDS (managed) | Data, access, settings; AWS patches the OS/DB |
| S3 / DynamoDB | Data, access policies, encryption settings |
| Lambda | Code and permissions |

The more managed the service, the less the customer handles, but **data and access are always yours**.

## M – Chunk 2: Security services
| Service | Job |
|---|---|
| AWS Shield | DDoS protection (Standard free, Advanced paid) |
| AWS WAF | Web app firewall: SQL injection, bad bots, IP blocking |
| AWS KMS | Create and manage encryption keys |
| Amazon GuardDuty | Detect suspicious activity in the account (threat detection) |
| Amazon Inspector | Scan EC2/containers for vulnerabilities |
| Amazon Macie | Find sensitive data (PII) in S3 |
| AWS Secrets Manager | Store and rotate passwords/API keys |
| AWS Artifact | Download AWS compliance reports (ISO, SOC) |
| Security Hub | All security findings in one place |

## M – Chunk 3: Encryption and compliance
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Data at rest: encryption on S3, EBS, RDS (KMS keys)", "kind": "start"},
  {"id": "b", "label": "Data in transit: HTTPS/TLS (certificates: ACM)"},
  {"id": "c", "label": "Access: IAM least privilege + MFA"},
  {"id": "d", "label": "Monitor: CloudTrail, GuardDuty, Security Hub", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Need a compliance report?",
 "body": "If a client or auditor asks for AWS's ISO/SOC certificates, download them from AWS Artifact. Remember: AWS being compliant doesn't make your app compliant automatically; you must complete your side."
}
```

## H – Hands-on
**Worked example.** A hospital stores patient reports on EC2 + S3:
- AWS: data center, hardware, network
- Hospital: EC2 OS patches, S3 private + encrypted (KMS), IAM for doctors/staff only, HTTPS, CloudTrail on, Macie PII scans

**Your turn.**
1. List 8 tasks (e.g. "physically destroying hard disks", "EC2 OS update", "S3 bucket policy") and mark each AWS or Customer.
2. List 4 threats (DDoS, SQL injection, leaked password, open bucket) and an AWS service for each.
3. Explain "security OF vs IN the cloud" in one line in your own words.

## J – Summary
- AWS = security **of** the cloud (physical, hardware, network, infrastructure).
- Customer = security **in** the cloud (data, IAM, OS patches on EC2, settings, code).
- Managed services mean less customer work, but data and access always stay with the customer.
- Shield (DDoS), WAF (web attacks), KMS (keys), GuardDuty (threats), Inspector (vulnerabilities), Macie (PII), Artifact (compliance reports).
## O – What's next
Next module: **Billing, pricing and support plans**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Shared responsibility**

- AWS: OF the cloud (physical, hardware, network)
- Customer: IN the cloud (data, IAM, EC2 OS patch, SG, code)
- Shield = DDoS · WAF = web attacks · KMS = keys
- GuardDuty = threats · Inspector = vulnerabilities · Macie = PII
- Artifact = compliance reports
===cheat-en===
**Shared responsibility**

- AWS: OF the cloud (physical, hardware, network)
- Customer: IN the cloud (data, IAM, EC2 OS patches, SGs, code)
- Shield = DDoS · WAF = web attacks · KMS = keys
- GuardDuty = threats · Inspector = vulnerabilities · Macie = PII
- Artifact = compliance reports
===questions===
Q: EC2 instance ke operating system ko patch karna kiski zimmedari hai? || Whose job is patching an EC2 instance's operating system?
- AWS || AWS
* Customer || The customer
- Dono ki nahi || Neither
> EC2 IaaS hai; OS customer sambhalta hai. || EC2 is IaaS; the customer manages the OS.

Q: AWS ka ISO/SOC compliance report kahan se milega? || Where do you get AWS's ISO/SOC compliance reports?
- CloudWatch || CloudWatch
- GuardDuty || GuardDuty
* AWS Artifact || AWS Artifact
> Artifact AWS ki compliance reports ka portal hai. || Artifact is AWS's portal for compliance reports.

Q: Website pe SQL injection aur bad bots rokne ke liye kaunsi service? || Which service blocks SQL injection and bad bots on a website?
* AWS WAF || AWS WAF
- AWS KMS || AWS KMS
- Amazon Macie || Amazon Macie
> WAF web application firewall hai jo HTTP requests filter karta hai. || WAF is a web application firewall that filters HTTP requests.

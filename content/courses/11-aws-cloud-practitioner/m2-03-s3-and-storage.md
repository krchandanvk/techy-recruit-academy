---
title: S3 aur storage: buckets, storage classes, EBS vs EFS
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 7 saal ke bill wale documents
Ek CA firm ko kanoon ke hisaab se clients ke documents saalon tak rakhne the, par 1 saal ke baad koi unhe khole bhi nahi. Sab kuch mehnge S3 Standard mein pada tha. Unhone **lifecycle rule** lagaya: 30 din baad Standard-IA, 1 saal baad Glacier Deep Archive. Storage bill bahut kam ho gaya, aur zaroorat padne pe file kuch ghanton mein wapas mil jaati hai.

**Is lesson ke baad aap S3 bucket aur object samjhoge, sahi storage class chun paoge, aur S3, EBS, EFS ka farq bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "S3 matlab Google Drive jaisa?"},
  {"character": "guru", "mood": "explaining", "say": "Kuch-kuch. S3 object storage hai: files rakho, link se nikaalo, bina limit ke."},
  {"character": "priya", "mood": "surprised", "say": "Sab files ek hi rate pe?"},
  {"character": "guru", "mood": "happy", "say": "Nahi. Roz wali files mehngi class, purani files bahut sasti class mein."}
 ]
}
```

## A – Analogy: ghar ka saaman
Roz ke kapde almirah mein (S3 Standard). Mausam badalne wale kapde upar loft mein (Standard-IA). Purane documents bank ke locker mein, nikaalne mein time lagta hai par sasta (Glacier Deep Archive).

## M – Chunk 1: S3 basics
- **Bucket:** container; naam **poori duniya mein unique**; ek Region mein banta hai.
- **Object:** file + metadata; ek object 5 TB tak.
- **Durability:** S3 bahut zyada durable hai (11 nines, 99.999999999%), data kai AZs mein copy hota hai (One Zone class ko chhodke).
- **Security:** Block Public Access default mein on; bucket policy aur IAM se access; encryption by default.
- **Versioning:** galti se delete/overwrite hone pe purana version wapas.
- **Static website hosting:** HTML/CSS/JS files se website (capstone mein karenge).

## M – Chunk 2: Storage classes
| Class | Kab | Note |
|---|---|---|
| S3 Standard | Roz use hone wala data | Sabse tez, mehnga |
| S3 Intelligent-Tiering | Pata nahi kitna use hoga | Apne aap sasti tier mein shift |
| S3 Standard-IA | Kabhi-kabhi use, par turant chahiye | Storage sasta, retrieval pe charge |
| S3 One Zone-IA | Dobara ban sakne wala data | Sirf ek AZ, aur sasta |
| S3 Glacier Instant Retrieval | Archive, par milliseconds mein chahiye | Quarterly use |
| S3 Glacier Flexible Retrieval | Archive, minutes-ghante chalega | Backups |
| S3 Glacier Deep Archive | Saalon ke liye, kabhi-kabhar | Sabse sasta, ghante lagte hain |

**Lifecycle rules** se objects apne aap ek class se doosri mein ya delete ho jaate hain.

## M – Chunk 3: S3 vs EBS vs EFS
```mindmap
{
 "center": "AWS Storage",
 "branches": [
  {"label": "S3 (object)", "children": ["Files, images, backups", "Internet/API se access", "Unlimited"]},
  {"label": "EBS (block)", "children": ["EC2 ki hard disk", "Ek AZ mein", "Ek instance se jud ke"]},
  {"label": "EFS (file)", "children": ["Shared folder", "Kai EC2 ek saath", "Linux, apne aap badhta"]},
  {"label": "Instance store", "children": ["Temporary disk", "Instance band → data gaya"]}
 ]
}
```

Aur bhi: **Storage Gateway** (on-premises ko S3 se jodna), **Snow family** (bahut bada data physical device se AWS bhejna), **AWS Backup** (ek jagah se backups).

```callout
{
 "kind": "remember",
 "title": "Exam ke keywords",
 "body": "'Long-term archive, sabse sasta' → Glacier Deep Archive. 'Access pattern pata nahi' → Intelligent-Tiering. 'Kai EC2 ek file system share karein' → EFS. 'EC2 ki boot disk' → EBS."
}
```

## H – Haath se karo
**Worked example.** Photo-sharing app:
- Nayi upload photos → S3 Standard
- 90 din purani → Standard-IA (lifecycle)
- Original high-res backup → Glacier Flexible Retrieval
- App servers ka shared config → EFS

**Aapki baari.**
1. 5 tarah ka data socho (jaise salary slips, website images, CCTV footage) aur har ek ke liye storage class chuno.
2. Ek lifecycle rule likho: kab kis class mein, kab delete.
3. S3, EBS aur EFS ka ek-ek real example likho.

## J – Summary
- S3 = object storage: bucket (unique naam) + objects (5 TB tak), bahut durable.
- Block Public Access default on; versioning se recovery.
- Storage class access ke hisaab se; lifecycle rules se paisa bachao.
- S3 = object, EBS = EC2 ki disk (ek AZ), EFS = shared file system.
## O – Aage kya
Agla lesson: **VPC aur networking**: cloud mein apna private network. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: documents kept for 7 years
A CA firm had to keep client documents for years by law, but after a year nobody opened them. Everything sat in expensive S3 Standard. They added a **lifecycle rule**: Standard-IA after 30 days, Glacier Deep Archive after 1 year. The storage bill dropped sharply, and a file can still be restored within hours if needed.

**After this lesson you'll understand S3 buckets and objects, choose the right storage class, and explain the difference between S3, EBS and EFS.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Is S3 like Google Drive?"},
  {"character": "guru", "mood": "explaining", "say": "Somewhat. S3 is object storage: store files, fetch them by link or API, with no size limit."},
  {"character": "priya", "mood": "surprised", "say": "All files at one price?"},
  {"character": "guru", "mood": "happy", "say": "No. Everyday files in a pricier class, old files in a very cheap one."}
 ]
}
```

## A – Analogy: things at home
Everyday clothes go in the wardrobe (S3 Standard). Off-season clothes go up in the loft (Standard-IA). Old documents go in a bank locker: slow to retrieve but cheap (Glacier Deep Archive).

## M – Chunk 1: S3 basics
- **Bucket:** a container; its name must be **globally unique**; created in one Region.
- **Object:** a file + metadata; up to 5 TB each.
- **Durability:** S3 is extremely durable (11 nines, 99.999999999%); data is copied across multiple AZs (except One Zone classes).
- **Security:** Block Public Access is on by default; access via bucket policies and IAM; encryption by default.
- **Versioning:** recover the old version after an accidental delete or overwrite.
- **Static website hosting:** a website from HTML/CSS/JS files (you'll do this in the capstone).

## M – Chunk 2: Storage classes
| Class | When | Note |
|---|---|---|
| S3 Standard | Data used daily | Fastest, priciest |
| S3 Intelligent-Tiering | Unknown access pattern | Moves to cheaper tiers automatically |
| S3 Standard-IA | Used rarely but needed instantly | Cheaper storage, retrieval fee |
| S3 One Zone-IA | Data you can recreate | One AZ only, even cheaper |
| S3 Glacier Instant Retrieval | Archive needed in milliseconds | Quarterly access |
| S3 Glacier Flexible Retrieval | Archive, minutes to hours is fine | Backups |
| S3 Glacier Deep Archive | Kept for years, rarely accessed | Cheapest, takes hours |

**Lifecycle rules** move objects between classes or delete them automatically.

## M – Chunk 3: S3 vs EBS vs EFS
```mindmap
{
 "center": "AWS Storage",
 "branches": [
  {"label": "S3 (object)", "children": ["Files, images, backups", "Access over internet/API", "Unlimited"]},
  {"label": "EBS (block)", "children": ["EC2's hard disk", "In one AZ", "Attached to an instance"]},
  {"label": "EFS (file)", "children": ["A shared folder", "Many EC2s at once", "Linux, grows automatically"]},
  {"label": "Instance store", "children": ["Temporary disk", "Instance stops → data gone"]}
 ]
}
```

Also: **Storage Gateway** (connects on-premises to S3), the **Snow family** (ship huge data to AWS on a physical device), **AWS Backup** (backups in one place).

```callout
{
 "kind": "remember",
 "title": "Exam keywords",
 "body": "'Long-term archive, cheapest' → Glacier Deep Archive. 'Unknown access pattern' → Intelligent-Tiering. 'Many EC2s share a file system' → EFS. 'EC2 boot disk' → EBS."
}
```

## H – Hands-on
**Worked example.** A photo-sharing app:
- New uploads → S3 Standard
- After 90 days → Standard-IA (lifecycle)
- Original high-res backups → Glacier Flexible Retrieval
- Shared config for app servers → EFS

**Your turn.**
1. Think of 5 kinds of data (e.g. salary slips, website images, CCTV footage) and pick a storage class for each.
2. Write a lifecycle rule: which class when, and when to delete.
3. Give one real example each for S3, EBS and EFS.

## J – Summary
- S3 = object storage: buckets (unique names) + objects (up to 5 TB), extremely durable.
- Block Public Access is on by default; versioning enables recovery.
- Pick storage classes by access; save money with lifecycle rules.
- S3 = object, EBS = EC2's disk (one AZ), EFS = shared file system.
## O – What's next
Next lesson: **VPC and networking**: your own private network in the cloud. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**S3 + storage**

- Bucket naam globally unique · object 5 TB tak
- Standard → IA → Glacier → Deep Archive (sasta hota jaata)
- Intelligent-Tiering = pattern pata nahi
- Lifecycle rules = auto shift/delete
- S3 object · EBS block (EC2 disk) · EFS shared file
===cheat-en===
**S3 + storage**

- Bucket names globally unique · objects up to 5 TB
- Standard → IA → Glacier → Deep Archive (cheaper each step)
- Intelligent-Tiering = unknown pattern
- Lifecycle rules = automatic move/delete
- S3 object · EBS block (EC2 disk) · EFS shared file
===questions===
Q: 10 saal ke liye rakhne wala data jo shayad hi kabhi khule. Sabse sasti class? || Data kept for 10 years and almost never opened. Cheapest class?
- S3 Standard || S3 Standard
- S3 Standard-IA || S3 Standard-IA
* S3 Glacier Deep Archive || S3 Glacier Deep Archive
> Deep Archive sabse sasta hai; retrieval mein ghante lag sakte hain. || Deep Archive is cheapest; retrieval can take hours.

Q: Kai EC2 instances ko ek shared file system chahiye. Kaunsi service? || Several EC2 instances need a shared file system. Which service?
- EBS || EBS
* EFS || EFS
- S3 Glacier || S3 Glacier
> EFS ek saath kai instances se mount ho sakta hai. || EFS can be mounted by many instances at once.

Q: S3 bucket naam ke baare mein kya sahi hai? || What's true about S3 bucket names?
* Poori duniya mein unique hona chahiye || They must be globally unique
- Har account mein "data" naam rakh sakte ho || Every account can use the name "data"
- Naam ki zaroorat nahi || No name is needed
> Bucket naam global namespace mein hote hain. || Bucket names live in a global namespace.

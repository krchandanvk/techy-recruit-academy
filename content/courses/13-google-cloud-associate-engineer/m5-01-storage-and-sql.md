---
title: Storage aur databases: Cloud Storage, Cloud SQL aur aage
type: text
minutes: 14
free: false
---
===hi===
## S – Story: galat database, bada bill
Ek analytics startup ne 2 TB logs Cloud SQL mein daale aur har report ke liye bade queries chalaye: database dheema, bill bada. Sahi design: raw logs **Cloud Storage** mein (lifecycle se purane Coldline / Archive), analysis **BigQuery** mein, aur app ka transactional data **Cloud SQL** mein. Har kaam ka apna store.

**Is lesson ke baad aap Cloud Storage (classes, lifecycle, access), Persistent Disk / Filestore, aur databases (Cloud SQL, Spanner, Firestore, Bigtable, BigQuery) mein se sahi chunna seekhoge.**

## A – Analogy: ghar ka saamaan
Roz ka saamaan rasoi mein (Standard), kabhi kabhi ka store room mein (Nearline / Coldline), purane documents bank locker mein (Archive). Hisaab ki diary (Cloud SQL) aur saal bhar ka analysis register (BigQuery) alag.

## M – Chunk 1: Cloud Storage
| Class | Kab | Minimum storage duration |
|---|---|---|
| Standard | Roz access | Nahi |
| Nearline | Mahine mein ~ek baar | 30 din |
| Coldline | Quarter mein ~ek baar | 90 din |
| Archive | Saal mein ~ek baar se kam | 365 din |
- Location: region (asia-south1), dual-region, multi-region.
- **Lifecycle rules:** X din baad class badlo / delete.
- **Object versioning**, retention policies.
- Access: **uniform bucket-level access** + IAM; signed URLs temporary sharing ke liye; public access prevention.
```bash
gcloud storage buckets create gs://my-logs-12345 --location=asia-south1 --uniform-bucket-level-access
gcloud storage cp report.csv gs://my-logs-12345/
```

## M – Chunk 2: Block aur file storage
- **Persistent Disk / Hyperdisk:** VM disks; zonal ya regional; snapshots.
- **Local SSD:** bahut tez, temporary (VM band = data gaya).
- **Filestore:** managed NFS shared files.

## M – Chunk 3: Database chunna
```mindmap
{
 "center": "Kaunsa database?",
 "branches": [
  {"label": "Cloud SQL", "children": ["MySQL / PostgreSQL / SQL Server", "Regional, transactional apps"]},
  {"label": "AlloyDB / Spanner", "children": ["AlloyDB: high-perf PostgreSQL", "Spanner: global, horizontal scale"]},
  {"label": "Firestore", "children": ["NoSQL documents, mobile / web apps"]},
  {"label": "Bigtable", "children": ["Bahut bada, low-latency, IoT / time series"]},
  {"label": "BigQuery", "children": ["Analytics data warehouse, SQL"]},
  {"label": "Memorystore", "children": ["Redis cache"]}
 ]
}
```

## M – Chunk 4: Cloud SQL operations
- High availability (regional, standby doosre zone mein), automated backups, point-in-time recovery.
- Read replicas: reads ka load baantna.
- Private IP + Cloud SQL Auth Proxy / connectors; public IP pe authorized networks se bachein.
- Maintenance windows aur flags.

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Backups 7 saal rakhne, kabhi kabhi padhne' = Archive + lifecycle; 'MySQL app, managed, HA' = Cloud SQL HA; 'global, strongly consistent relational' = Spanner; 'petabytes pe SQL analytics' = BigQuery; 'mobile app documents' = Firestore."}
```

## H – Haath se karo
1. Bucket banao (asia-south1, uniform access), file upload karo.
2. Lifecycle rule: 30 din baad Nearline, 365 din baad delete.
3. Ek file ka 10-minute signed URL banao.
4. Chhota Cloud SQL (PostgreSQL) instance private IP ke saath; backup on.
5. BigQuery public dataset pe ek query chalao aur "bytes processed" note karo. Phir cleanup.

## J – Summary
- Storage classes + minimum durations, locations, lifecycle, versioning, IAM, signed URLs.
- Persistent Disk, Local SSD, Filestore.
- Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery, Memorystore.
- Cloud SQL: HA, backups, PITR, replicas, private IP.

## O – Aage kya
Sab chal raha hai, par pata kaise chale? Monitoring aur logging.
===en===
## S – Story: the wrong database, a big bill
An analytics startup put 2 TB of logs into Cloud SQL and ran big queries for every report: the database slowed down and the bill grew. The right design: raw logs in **Cloud Storage** (older ones moved to Coldline / Archive by lifecycle rules), analysis in **BigQuery**, and the app's transactional data in **Cloud SQL**. Every job has its own store.

**After this lesson you'll learn Cloud Storage (classes, lifecycle, access), Persistent Disk / Filestore, and choosing the right database (Cloud SQL, Spanner, Firestore, Bigtable, BigQuery).**

## A – Analogy: things at home
Everyday things in the kitchen (Standard), occasional things in the store room (Nearline / Coldline), old documents in a bank locker (Archive). The accounts diary (Cloud SQL) and the year-long analysis register (BigQuery) are separate.

## M – Chunk 1: Cloud Storage
| Class | When | Minimum storage duration |
|---|---|---|
| Standard | Accessed daily | None |
| Nearline | About once a month | 30 days |
| Coldline | About once a quarter | 90 days |
| Archive | Less than once a year | 365 days |
- Location: region (asia-south1), dual-region, multi-region.
- **Lifecycle rules:** change class / delete after X days.
- **Object versioning**, retention policies.
- Access: **uniform bucket-level access** + IAM; signed URLs for temporary sharing; public access prevention.
```bash
gcloud storage buckets create gs://my-logs-12345 --location=asia-south1 --uniform-bucket-level-access
gcloud storage cp report.csv gs://my-logs-12345/
```

## M – Chunk 2: Block and file storage
- **Persistent Disk / Hyperdisk:** VM disks; zonal or regional; snapshots.
- **Local SSD:** very fast, temporary (stop the VM = data gone).
- **Filestore:** managed NFS for shared files.

## M – Chunk 3: Choosing a database
```mindmap
{
 "center": "Which database?",
 "branches": [
  {"label": "Cloud SQL", "children": ["MySQL / PostgreSQL / SQL Server", "Regional, transactional apps"]},
  {"label": "AlloyDB / Spanner", "children": ["AlloyDB: high-performance PostgreSQL", "Spanner: global, horizontal scale"]},
  {"label": "Firestore", "children": ["NoSQL documents, mobile / web apps"]},
  {"label": "Bigtable", "children": ["Very large, low latency, IoT / time series"]},
  {"label": "BigQuery", "children": ["Analytics data warehouse, SQL"]},
  {"label": "Memorystore", "children": ["Redis cache"]}
 ]
}
```

## M – Chunk 4: Cloud SQL operations
- High availability (regional, a standby in another zone), automated backups, point-in-time recovery.
- Read replicas: spreading the read load.
- Private IP + the Cloud SQL Auth Proxy / connectors; avoid public IP with authorized networks.
- Maintenance windows and flags.

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'Keep backups 7 years, rarely read' = Archive + lifecycle; 'a MySQL app, managed, HA' = Cloud SQL HA; 'global, strongly consistent relational' = Spanner; 'SQL analytics on petabytes' = BigQuery; 'mobile app documents' = Firestore."}
```

## H – Hands-on
1. Create a bucket (asia-south1, uniform access) and upload a file.
2. Lifecycle rule: Nearline after 30 days, delete after 365 days.
3. Create a 10-minute signed URL for a file.
4. A small Cloud SQL (PostgreSQL) instance with a private IP; backups on.
5. Run a query on a BigQuery public dataset and note the "bytes processed". Then clean up.

## J – Summary
- Storage classes + minimum durations, locations, lifecycle, versioning, IAM, signed URLs.
- Persistent Disk, Local SSD, Filestore.
- Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery, Memorystore.
- Cloud SQL: HA, backups, PITR, replicas, private IP.

## O – What's next
Everything is running, but how do you know? Monitoring and logging.
===cheat-hi===
**Storage aur SQL**

- Standard · Nearline (30d) · Coldline (90d) · Archive (365d)
- Lifecycle · versioning · uniform access · signed URL
- PD / Hyperdisk · Local SSD (temporary) · Filestore (NFS)
- Cloud SQL · AlloyDB · Spanner (global) · Firestore · Bigtable · BigQuery · Memorystore
- Cloud SQL: HA · backups · PITR · read replicas · private IP
===cheat-en===
**Storage and SQL**

- Standard · Nearline (30d) · Coldline (90d) · Archive (365d)
- Lifecycle · versioning · uniform access · signed URLs
- PD / Hyperdisk · Local SSD (temporary) · Filestore (NFS)
- Cloud SQL · AlloyDB · Spanner (global) · Firestore · Bigtable · BigQuery · Memorystore
- Cloud SQL: HA · backups · PITR · read replicas · private IP
===questions===
Q: Compliance backups saal mein ek baar se kam padhne hain. Class? || Compliance backups read less than once a year. Which class?
- Standard || Standard
* Archive || Archive
- Nearline || Nearline
> Archive sabse sasta storage, lambi retention. || Archive is the cheapest storage, for long retention.

Q: Global users, strongly consistent relational database, horizontal scale? || A strongly consistent relational database for global users with horizontal scale?
* Cloud Spanner || Cloud Spanner
- Firestore || Firestore
- Memorystore || Memorystore
> Spanner global relational scale deta hai. || Spanner provides global relational scale.

Q: Kisi ko 10 minute ke liye private file dikhani hai, IAM account diye bina? || Share a private file with someone for 10 minutes without giving them an IAM account?
- Bucket public karo || Make the bucket public
* Signed URL || A signed URL
- Lifecycle rule || A lifecycle rule
> Signed URL time-limited access deta hai. || A signed URL gives time-limited access.

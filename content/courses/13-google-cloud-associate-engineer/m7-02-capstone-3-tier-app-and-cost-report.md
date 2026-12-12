---
title: Capstone: GCP pe 3-tier app + cost report
type: task
minutes: 600
free: false
---
===hi===
## S – Project ka goal
Ek 3-tier web app (frontend / app / database) GCP pe deploy karo, security aur monitoring ke saath, aur ek monthly cost report banao: jaise ek Associate Cloud Engineer client ke liye karta hai.

## H – Kya karna hai
1. **Design:** architecture diagram (LB → app tier → Cloud SQL), region (asia-south1) aur kyun; dev / prod projects ka plan.
2. **IAM:** groups / test users ko predefined roles; app ke liye dedicated service account; koi key file nahi.
3. **Network:** custom VPC, private subnets, Cloud NAT, firewall (least access).
4. **App tier:** ya to MIG (Compute Engine) ya Cloud Run / GKE Autopilot: ek chuno aur trade-off likho.
5. **Database:** Cloud SQL (private IP, backups, PITR); app Auth Proxy / connector se connect.
6. **Static files:** Cloud Storage bucket (uniform access, lifecycle rule).
7. **Ops:** uptime check, error-rate alert, dashboard, log sink to BigQuery.
8. **Cost report:** Pricing Calculator se monthly estimate + asli billing report (screenshot); 3 bachat ke sujhaav (Spot / committed use / right-size / storage class).
9. **Docs + cleanup:** README (setup steps, gcloud / Terraform commands), screenshots, aur sab delete.

## J – Submit karne se pehle check
- Diagram + README + cost report (PDF / doc / GitHub).
- Koi public database IP nahi; SSH 0.0.0.0/0 pe nahi; basic roles nahi.
- Koi key / password repo ya screenshots mein nahi.
- Budget alert aur cleanup ka proof.
===en===
## S – Project goal
Deploy a 3-tier web app (frontend / app / database) on GCP with security and monitoring, and produce a monthly cost report: the way an Associate Cloud Engineer does it for a client.

## H – What to do
1. **Design:** an architecture diagram (LB → app tier → Cloud SQL), the region (asia-south1) and why; a plan for dev / prod projects.
2. **IAM:** predefined roles for groups / test users; a dedicated service account for the app; no key files.
3. **Network:** a custom VPC, private subnets, Cloud NAT, firewall (least access).
4. **App tier:** either a MIG (Compute Engine) or Cloud Run / GKE Autopilot: choose one and write down the trade-offs.
5. **Database:** Cloud SQL (private IP, backups, PITR); the app connects via the Auth Proxy / a connector.
6. **Static files:** a Cloud Storage bucket (uniform access, a lifecycle rule).
7. **Ops:** an uptime check, an error-rate alert, a dashboard, a log sink to BigQuery.
8. **Cost report:** a monthly estimate from the Pricing Calculator + the actual billing report (screenshot); 3 saving ideas (Spot / committed use / right-sizing / storage class).
9. **Docs + clean-up:** a README (setup steps, gcloud / Terraform commands), screenshots, and delete everything.

## J – Check before you submit
- Diagram + README + cost report (PDF / doc / GitHub).
- No public database IP; no SSH on 0.0.0.0/0; no basic roles.
- No keys / passwords in the repo or screenshots.
- Proof of the budget alert and clean-up.

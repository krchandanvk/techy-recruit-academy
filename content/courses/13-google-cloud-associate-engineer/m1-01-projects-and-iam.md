---
title: Projects aur IAM: GCP ki neev
type: text
minutes: 14
free: true
---
===hi===
## S – Story: sabko Owner bana diya
Ek startup ne GCP pe kaam shuru kiya aur jaldi ke chakkar mein 8 developers ko project ka **Owner** bana diya. Ek intern ne test ke liye galti se production Cloud SQL instance delete kar diya, aur ek purane laptop pe service account key file GitHub pe chali gayi. Fix: folders aur alag projects (dev / prod), groups ko predefined roles, service accounts bina key files ke, aur billing budget alerts. GCP mein sab kuch project aur IAM se shuru hota hai.

**Is lesson ke baad aap resource hierarchy, projects, billing, IAM roles, service accounts, aur gcloud / Cloud Shell samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sabko Owner de do, kaam jaldi hoga!"},
  {"character": "guru", "mood": "surprised", "say": "Aur galti bhi jaldi hogi. Least privilege yaad rakho."},
  {"character": "chintu", "mood": "thinking", "say": "To kaunsa role dein?"},
  {"character": "guru", "mood": "explaining", "say": "Kaam ke hisaab se predefined role, group ko, sahi level pe."}
 ]
}
```

## A – Analogy: company ka office building
Organization = poori company, folders = departments ki floors, projects = har team ka cabin, resources = cabin ka saamaan. IAM = kaun kis darwaze ki chaabi rakhta hai.

## M – Chunk 1: Resource hierarchy
```mindmap
{
 "center": "GCP hierarchy",
 "branches": [
  {"label": "Organization", "children": ["Company domain (Cloud Identity / Workspace)", "Org policies"]},
  {"label": "Folders", "children": ["Departments / environments"]},
  {"label": "Projects", "children": ["Project ID (unique, permanent)", "APIs enable", "Billing link"]},
  {"label": "Resources", "children": ["VMs, buckets, SQL, GKE"]}
 ]
}
```
IAM policies upar se neeche inherit hoti hain. Organization policies (jaise "sirf asia-south1 / asia-south2 regions", "public IP wale VM nahi") constraints lagati hain.

## M – Chunk 2: IAM roles
| Type | Example | Kab |
|---|---|---|
| Basic | Owner, Editor, Viewer | Bahut broad: production mein bachein |
| Predefined | roles/compute.instanceAdmin.v1, roles/storage.objectViewer | Zyada tar kaam ke liye |
| Custom | Apni permissions ki list | Jab predefined zyada / kam ho |
- **Principals:** Google account, Google group, service account, domain.
- Roles groups ko do, individuals ko nahi: joiner / leaver aasaan.
- **Service account:** apps / VMs ki identity. Key files (JSON) se bachein; attached service account, Workload Identity use karo.

## M – Chunk 3: Billing aur quotas
- Billing account → projects linked. **Budgets & alerts** (50%, 90%, 100%).
- Billing export to BigQuery: detailed cost analysis.
- Quotas: har region / service ki limits; zaroorat pe increase request.
- Free tier aur free trial credits: shartein Google ki site pe check karo.

## M – Chunk 4: gcloud aur Cloud Shell
```bash
gcloud config set project my-project-id
gcloud projects add-iam-policy-binding my-project-id \
  --member="group:devs@example.com" --role="roles/compute.instanceAdmin.v1"
gcloud services enable compute.googleapis.com
gcloud iam service-accounts create app-sa --display-name="App SA"
```
Cloud Shell: browser mein ready Linux + gcloud + kubectl + 5 GB home.

```callout
{"kind": "warning", "title": "Key files kabhi Git mein nahi", "body": "Service account JSON key = password. Use karna pade to secret manager mein, rotate karo. Behtar: VM / GKE pe attached service account aur Workload Identity Federation, key ki zaroorat hi nahi."}
```

## H – Haath se karo
1. Free trial / free tier ke saath account banao aur ek project banao (name + ID note karo).
2. ₹500 ka budget aur 50 / 90 / 100% alerts lagao.
3. Ek test Google account ko sirf Viewer do aur check karo wo kya kar sakta hai.
4. Cloud Shell se ek service account banao aur use roles/storage.objectViewer do.
5. Compute aur Storage APIs gcloud se enable karo.

## J – Summary
- Organization → folders → projects → resources; IAM inherit.
- Basic vs predefined vs custom roles; groups ko do; least privilege.
- Service accounts, key files se bachav.
- Billing, budgets, export, quotas; gcloud aur Cloud Shell.

## O – Aage kya
Ab pehla server: Compute Engine.
===en===
## S – Story: everyone was made Owner
A startup started on GCP and, in a hurry, made 8 developers **Owners** of the project. An intern deleted the production Cloud SQL instance by mistake while testing, and a service account key file from an old laptop ended up on GitHub. The fix: folders and separate projects (dev / prod), predefined roles granted to groups, service accounts without key files, and billing budget alerts. Everything in GCP starts with projects and IAM.

**After this lesson you'll understand the resource hierarchy, projects, billing, IAM roles, service accounts, and gcloud / Cloud Shell.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Make everyone Owner, work will go faster!"},
  {"character": "guru", "mood": "surprised", "say": "And mistakes will happen faster too. Remember least privilege."},
  {"character": "chintu", "mood": "thinking", "say": "So which role do we give?"},
  {"character": "guru", "mood": "explaining", "say": "A predefined role for the job, to a group, at the right level."}
 ]
}
```

## A – Analogy: the company's office building
Organization = the whole company, folders = department floors, projects = each team's cabin, resources = what's in the cabin. IAM = who holds the key to which door.

## M – Chunk 1: Resource hierarchy
```mindmap
{
 "center": "GCP hierarchy",
 "branches": [
  {"label": "Organization", "children": ["Company domain (Cloud Identity / Workspace)", "Org policies"]},
  {"label": "Folders", "children": ["Departments / environments"]},
  {"label": "Projects", "children": ["Project ID (unique, permanent)", "Enable APIs", "Billing link"]},
  {"label": "Resources", "children": ["VMs, buckets, SQL, GKE"]}
 ]
}
```
IAM policies are inherited from top to bottom. Organization policies (e.g. "only the asia-south1 / asia-south2 regions", "no VMs with public IPs") apply constraints.

## M – Chunk 2: IAM roles
| Type | Example | When |
|---|---|---|
| Basic | Owner, Editor, Viewer | Very broad: avoid in production |
| Predefined | roles/compute.instanceAdmin.v1, roles/storage.objectViewer | For most work |
| Custom | Your own list of permissions | When predefined gives too much / too little |
- **Principals:** Google accounts, Google groups, service accounts, domains.
- Grant roles to groups, not individuals: joiners / leavers are easy.
- **Service account:** the identity of apps / VMs. Avoid key files (JSON); use attached service accounts and Workload Identity.

## M – Chunk 3: Billing and quotas
- Billing account → linked projects. **Budgets & alerts** (50%, 90%, 100%).
- Billing export to BigQuery: detailed cost analysis.
- Quotas: limits per region / service; request increases when needed.
- Free tier and free trial credits: check the terms on Google's site.

## M – Chunk 4: gcloud and Cloud Shell
```bash
gcloud config set project my-project-id
gcloud projects add-iam-policy-binding my-project-id \
  --member="group:devs@example.com" --role="roles/compute.instanceAdmin.v1"
gcloud services enable compute.googleapis.com
gcloud iam service-accounts create app-sa --display-name="App SA"
```
Cloud Shell: a ready Linux box in the browser + gcloud + kubectl + a 5 GB home directory.

```callout
{"kind": "warning", "title": "Never put key files in Git", "body": "A service account JSON key = a password. If you must use one, keep it in a secret manager and rotate it. Better: attached service accounts on VMs / GKE and Workload Identity Federation, so no key is needed at all."}
```

## H – Hands-on
1. Create an account with the free trial / free tier and create a project (note its name + ID).
2. Set a ₹500 budget with 50 / 90 / 100% alerts.
3. Give a test Google account only Viewer and check what it can do.
4. Create a service account from Cloud Shell and grant it roles/storage.objectViewer.
5. Enable the Compute and Storage APIs with gcloud.

## J – Summary
- Organization → folders → projects → resources; IAM is inherited.
- Basic vs predefined vs custom roles; grant to groups; least privilege.
- Service accounts; avoid key files.
- Billing, budgets, export, quotas; gcloud and Cloud Shell.

## O – What's next
Now the first server: Compute Engine.
===cheat-hi===
**Projects aur IAM**

- Org → folders → projects → resources (IAM inherit)
- Org policies: regions, public IP jaise constraints
- Basic (Owner / Editor / Viewer) · predefined · custom
- Groups ko roles · least privilege
- Service accounts · key files se bachein · Workload Identity
- Budgets + alerts · billing export BigQuery · quotas
===cheat-en===
**Projects and IAM**

- Org → folders → projects → resources (IAM inherited)
- Org policies: constraints such as regions, public IPs
- Basic (Owner / Editor / Viewer) · predefined · custom
- Roles to groups · least privilege
- Service accounts · avoid key files · Workload Identity
- Budgets + alerts · billing export to BigQuery · quotas
===questions===
Q: Production mein developers ko kaunsa role type dena behtar? || Which type of role is best for developers in production?
- Owner (basic) || Owner (basic)
* Kaam ke hisaab se predefined role || A predefined role for the job
- Koi role nahi, sabko key file || No role, a key file for everyone
> Predefined roles least privilege dete hain. || Predefined roles give least privilege.

Q: Ek VM pe chal rahe app ko Cloud Storage padhna hai. Best tareeka? || An app on a VM needs to read Cloud Storage. The best way?
* VM pe attached service account with storage.objectViewer || An attached service account on the VM with storage.objectViewer
- Developer ka password code mein || The developer's password in the code
- JSON key Git mein || A JSON key in Git
> Attached service account se key file ki zaroorat nahi. || An attached service account needs no key file.

Q: IAM role folder level pe diya. Uske andar ke projects pe? || An IAM role is granted at the folder level. What about the projects inside it?
- Laagu nahi hota || It doesn't apply
* Inherit hota hai || It's inherited
- Sirf billing pe || Only on billing
> Hierarchy mein policies neeche inherit hoti hain. || Policies are inherited down the hierarchy.

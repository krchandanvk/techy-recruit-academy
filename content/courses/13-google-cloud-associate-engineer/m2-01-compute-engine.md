---
title: Compute Engine: VMs aur autoscaling
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ek VM, sale ka din
Ek ticket-booking site ek hi bade VM pe chalti thi. Concert tickets khulte hi CPU 100% aur site band. Unhone **instance template** banaya, **managed instance group (MIG)** with autoscaling (CPU 60% pe naye VMs), aur aage **load balancer**. Agli sale mein 2 se 12 VMs apne aap, phir wapas 2. Ek VM pe bharosa = ek point of failure.

**Is lesson ke baad aap machine types, disks, images, VM banana, SSH / OS Login, instance templates, MIGs, autoscaling, aur Spot VMs samjhoge.**

## A – Analogy: cab company
Ek driver (ek VM) pe poori company nahi chalti. Template = driver ki training, MIG = driver pool jo demand pe badhta hai, dispatcher = load balancer.

## M – Chunk 1: VM ke parts
| Cheez | Options |
|---|---|
| Region / zone | Jaise asia-south1 (Mumbai) -a/-b/-c, asia-south2 (Delhi) |
| Machine type | e2 (sasta, general), n2 / n4, c3 (compute), m (memory); custom |
| Boot disk | Image (Debian, Ubuntu, Windows), size, type (balanced, SSD) |
| Persistent Disk | Zonal / regional; snapshots se backup |
| Network | VPC, subnet, internal / external IP, firewall tags |
| Identity | Service account + scopes |

## M – Chunk 2: VM banana aur access
```bash
gcloud compute instances create web-1 \
  --zone=asia-south1-a --machine-type=e2-small \
  --image-family=debian-12 --image-project=debian-cloud \
  --tags=http-server
gcloud compute ssh web-1 --zone=asia-south1-a
```
- **OS Login:** IAM se SSH access (roles/compute.osLogin), keys manually nahi baantne.
- **IAP TCP forwarding:** bina public IP ke SSH.
- Startup scripts: VM boot pe software install.

## M – Chunk 3: Templates, MIGs, autoscaling
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Instance template (machine type, image, startup script)", "kind": "start"},
  {"id": "b", "label": "Managed instance group (regional = kai zones)"},
  {"id": "c", "label": "Autoscaling policy (CPU / LB load / schedule)"},
  {"id": "d", "label": "Health check: kharab VM auto-recreate (autohealing)"},
  {"id": "e", "label": "Load balancer ke peeche", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Rolling updates: naya template dheere dheere laagu.

## M – Chunk 4: Cost options
- **Spot VMs:** bahut saste, Google kabhi bhi rok sakta (batch, CI jobs).
- **Committed use discounts** (1 / 3 saal) aur sustained use discounts (kuch machine types pe apne aap).
- Right-sizing recommendations (Recommender).
- Band VM pe compute charge nahi, disk ka lagta hai.

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Load ke hisaab se VMs badhein, kharab VM khud badle' = MIG + autoscaling + autohealing; 'sasta, interrupt ho sakta hai' = Spot; 'bina SSH keys baante IAM se access' = OS Login."}
```

## H – Haath se karo
1. asia-south1 mein ek e2-small VM banao, Nginx install karo (startup script).
2. OS Login on karo aur gcloud compute ssh se login.
3. Disk ka snapshot lo.
4. Instance template + regional MIG (min 1, max 3, CPU 60%) banao.
5. Ek VM delete karke dekho MIG use wapas banata hai ya nahi. Phir sab cleanup.

## J – Summary
- Zone / region, machine families, disks, images, service accounts.
- gcloud se VM, OS Login, IAP, startup scripts.
- Template → MIG → autoscaling + autohealing → load balancer.
- Spot, committed use, right-sizing.

## O – Aage kya
Containers ka zamaana: GKE basics.
===en===
## S – Story: one VM on sale day
A ticket-booking site ran on a single big VM. The moment concert tickets opened, CPU hit 100% and the site went down. They built an **instance template**, a **managed instance group (MIG)** with autoscaling (new VMs at 60% CPU), and a **load balancer** in front. At the next sale it went from 2 to 12 VMs automatically, then back to 2. Relying on one VM = one point of failure.

**After this lesson you'll understand machine types, disks, images, creating VMs, SSH / OS Login, instance templates, MIGs, autoscaling and Spot VMs.**

## A – Analogy: a cab company
A whole company can't run on one driver (one VM). Template = driver training, MIG = a driver pool that grows with demand, dispatcher = the load balancer.

## M – Chunk 1: Parts of a VM
| Thing | Options |
|---|---|
| Region / zone | E.g. asia-south1 (Mumbai) -a/-b/-c, asia-south2 (Delhi) |
| Machine type | e2 (cheap, general), n2 / n4, c3 (compute), m (memory); custom |
| Boot disk | Image (Debian, Ubuntu, Windows), size, type (balanced, SSD) |
| Persistent Disk | Zonal / regional; backups via snapshots |
| Network | VPC, subnet, internal / external IP, firewall tags |
| Identity | Service account + scopes |

## M – Chunk 2: Creating and accessing a VM
```bash
gcloud compute instances create web-1 \
  --zone=asia-south1-a --machine-type=e2-small \
  --image-family=debian-12 --image-project=debian-cloud \
  --tags=http-server
gcloud compute ssh web-1 --zone=asia-south1-a
```
- **OS Login:** SSH access through IAM (roles/compute.osLogin), no hand-distributed keys.
- **IAP TCP forwarding:** SSH without a public IP.
- Startup scripts: install software when the VM boots.

## M – Chunk 3: Templates, MIGs, autoscaling
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Instance template (machine type, image, startup script)", "kind": "start"},
  {"id": "b", "label": "Managed instance group (regional = several zones)"},
  {"id": "c", "label": "Autoscaling policy (CPU / LB load / schedule)"},
  {"id": "d", "label": "Health check: bad VMs auto-recreated (autohealing)"},
  {"id": "e", "label": "Behind a load balancer", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Rolling updates: a new template applied gradually.

## M – Chunk 4: Cost options
- **Spot VMs:** very cheap, but Google can stop them at any time (batch, CI jobs).
- **Committed use discounts** (1 / 3 years) and sustained use discounts (automatic on some machine types).
- Right-sizing recommendations (Recommender).
- A stopped VM isn't charged for compute, but its disk is.

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'VMs grow with load and bad VMs replace themselves' = MIG + autoscaling + autohealing; 'cheap, can be interrupted' = Spot; 'access via IAM without handing out SSH keys' = OS Login."}
```

## H – Hands-on
1. Create an e2-small VM in asia-south1 and install Nginx (startup script).
2. Turn on OS Login and log in with gcloud compute ssh.
3. Take a snapshot of the disk.
4. Create an instance template + regional MIG (min 1, max 3, 60% CPU).
5. Delete a VM and see whether the MIG recreates it. Then clean everything up.

## J – Summary
- Zones / regions, machine families, disks, images, service accounts.
- VMs with gcloud, OS Login, IAP, startup scripts.
- Template → MIG → autoscaling + autohealing → load balancer.
- Spot, committed use, right-sizing.

## O – What's next
The age of containers: GKE basics.
===cheat-hi===
**Compute Engine**

- Zone (asia-south1-a) · machine types e2 / n2 / c3 · custom
- Boot disk · persistent disk · snapshots
- OS Login · IAP SSH · startup scripts
- Template → MIG (regional) → autoscaling + autohealing
- Spot (sasta, interrupt) · committed use · right-sizing
- Band VM: disk ka bill chalu
===cheat-en===
**Compute Engine**

- Zone (asia-south1-a) · machine types e2 / n2 / c3 · custom
- Boot disk · persistent disk · snapshots
- OS Login · IAP SSH · startup scripts
- Template → MIG (regional) → autoscaling + autohealing
- Spot (cheap, interruptible) · committed use · right-sizing
- Stopped VM: disk still billed
===questions===
Q: Kharab VM apne aap replace ho aur load pe VMs badhein? || Bad VMs replaced automatically and VMs added under load?
- Ek bada VM || One big VM
* Managed instance group + autoscaling + health check || A managed instance group + autoscaling + a health check
- Snapshot || A snapshot
> MIG autohealing aur autoscaling dono deta hai. || A MIG provides both autohealing and autoscaling.

Q: Raat ki batch job, interrupt ho jaaye to dobara chala sakte. Sasta option? || An overnight batch job that can be rerun if interrupted. The cheap option?
* Spot VMs || Spot VMs
- Committed use 3 saal || A 3-year committed use
- Sole-tenant node || A sole-tenant node
> Spot sabse sasta, interruptible workloads ke liye. || Spot is cheapest, for interruptible workloads.

Q: SSH access IAM se control karna, keys manually nahi? || Control SSH access through IAM rather than manual keys?
- Startup script || A startup script
* OS Login || OS Login
- Cloud NAT || Cloud NAT
> OS Login Linux login ko IAM roles se jodta hai. || OS Login ties Linux logins to IAM roles.

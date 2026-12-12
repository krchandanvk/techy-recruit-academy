---
title: GKE basics: Kubernetes on Google Cloud
type: text
minutes: 15
free: false
---
===hi===
## S – Story: "mere laptop pe to chalta hai"
Ek team ka app developer ke laptop pe chalta tha par server pe library versions alag hone se crash. Unhone app ko **container** mein pack kiya (Docker image, Artifact Registry mein), aur **GKE Autopilot** pe deploy kiya: replicas, rolling updates, auto-restart. Ab har jagah same container, aur release ek command mein.

**Is lesson ke baad aap containers, Kubernetes ke objects (Pod, Deployment, Service), GKE Standard vs Autopilot, kubectl, aur Cloud Run se fark samjhoge.**

## A – Analogy: shipping container
Pehle har maal alag dibbe mein, har port pe alag tareeke se utarta tha. Standard container aaya to har jahaz / truck pe same tareeke se. Kubernetes = port ka manager jo containers ko sahi jagah rakhta, girne pe dobara uthata.

## M – Chunk 1: Kubernetes objects
| Object | Kaam |
|---|---|
| Pod | Ek ya zyada containers ka sabse chhota unit |
| Deployment | Kitne replicas, rolling update, rollback |
| Service | Pods tak stable network address (ClusterIP, LoadBalancer) |
| Ingress / Gateway | HTTP(S) routing, external load balancer |
| ConfigMap / Secret | Config aur secrets |
| Namespace | Cluster ke andar alag hisse |

## M – Chunk 2: GKE modes
| Mode | Matlab |
|---|---|
| Autopilot | Google nodes sambhalta; aap pods ke resources ka bill |
| Standard | Node pools aap sambhalte (machine types, autoscaling) |
Regional cluster = control plane + nodes kai zones mein. Private cluster = nodes pe public IP nahi.

## M – Chunk 3: Deploy flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Dockerfile se image build (Cloud Build)", "kind": "start"},
  {"id": "b", "label": "Artifact Registry mein push"},
  {"id": "c", "label": "GKE cluster + kubectl credentials"},
  {"id": "d", "label": "kubectl create deployment / apply YAML"},
  {"id": "e", "label": "Service type LoadBalancer se expose", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
```bash
gcloud container clusters create-auto demo --region=asia-south1
gcloud container clusters get-credentials demo --region=asia-south1
kubectl create deployment hello --image=us-docker.pkg.dev/google-samples/containers/gke/hello-app:1.0
kubectl scale deployment hello --replicas=3
kubectl expose deployment hello --type=LoadBalancer --port=80 --target-port=8080
kubectl get pods,svc
```

## M – Chunk 4: GKE vs Cloud Run vs App Engine
- **Cloud Run:** ek container, serverless, request pe scale (zero tak). Simple web / API ke liye sabse aasaan.
- **GKE:** kai services, full Kubernetes control, complex workloads.
- **App Engine:** code deploy (standard / flexible), purana PaaS.
- **Cloud Run functions:** chhote event-driven functions.

```callout
{"kind": "tip", "title": "Exam pattern", "body": "'Container, koi cluster manage nahi, zero tak scale' = Cloud Run; 'Kubernetes chahiye par nodes manage nahi' = GKE Autopilot; 'node machine types ka control' = GKE Standard."}
```

## H – Haath se karo
1. Cloud Shell mein ek Autopilot cluster banao (asia-south1).
2. Sample hello-app deploy karo, 3 replicas.
3. LoadBalancer Service se expose karke browser mein kholo.
4. Ek pod delete karo aur dekho naya ban jaata hai.
5. Same image Cloud Run pe deploy karo aur dono ka fark 5 lines mein likho. Phir cluster delete.

## J – Summary
- Containers + images (Artifact Registry).
- Pod, Deployment, Service, Ingress, ConfigMap / Secret, Namespace.
- Autopilot vs Standard; regional / private clusters; kubectl.
- Cloud Run (serverless containers) vs GKE vs App Engine.

## O – Aage kya
Ye sab network pe chalte hain: VPC, firewall aur load balancing.
===en===
## S – Story: "it works on my laptop"
A team's app ran on the developer's laptop but crashed on the server because library versions differed. They packaged the app in a **container** (a Docker image, in Artifact Registry) and deployed it on **GKE Autopilot**: replicas, rolling updates, auto-restart. Now the same container runs everywhere, and a release is one command.

**After this lesson you'll understand containers, Kubernetes objects (Pod, Deployment, Service), GKE Standard vs Autopilot, kubectl, and how it differs from Cloud Run.**

## A – Analogy: the shipping container
Goods used to come in all kinds of boxes, unloaded differently at every port. Standard containers made every ship / truck handle them the same way. Kubernetes = the port manager that puts containers in the right place and picks them up again when they fall.

## M – Chunk 1: Kubernetes objects
| Object | Job |
|---|---|
| Pod | The smallest unit: one or more containers |
| Deployment | How many replicas, rolling updates, rollback |
| Service | A stable network address for pods (ClusterIP, LoadBalancer) |
| Ingress / Gateway | HTTP(S) routing, external load balancer |
| ConfigMap / Secret | Config and secrets |
| Namespace | Separate sections within a cluster |

## M – Chunk 2: GKE modes
| Mode | Meaning |
|---|---|
| Autopilot | Google manages the nodes; you pay for pod resources |
| Standard | You manage node pools (machine types, autoscaling) |
Regional cluster = control plane + nodes across several zones. Private cluster = no public IPs on the nodes.

## M – Chunk 3: The deploy flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Build an image from a Dockerfile (Cloud Build)", "kind": "start"},
  {"id": "b", "label": "Push to Artifact Registry"},
  {"id": "c", "label": "GKE cluster + kubectl credentials"},
  {"id": "d", "label": "kubectl create deployment / apply YAML"},
  {"id": "e", "label": "Expose with a Service of type LoadBalancer", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
```bash
gcloud container clusters create-auto demo --region=asia-south1
gcloud container clusters get-credentials demo --region=asia-south1
kubectl create deployment hello --image=us-docker.pkg.dev/google-samples/containers/gke/hello-app:1.0
kubectl scale deployment hello --replicas=3
kubectl expose deployment hello --type=LoadBalancer --port=80 --target-port=8080
kubectl get pods,svc
```

## M – Chunk 4: GKE vs Cloud Run vs App Engine
- **Cloud Run:** one container, serverless, scales per request (down to zero). The easiest for simple web apps / APIs.
- **GKE:** many services, full Kubernetes control, complex workloads.
- **App Engine:** deploy code (standard / flexible), the older PaaS.
- **Cloud Run functions:** small event-driven functions.

```callout
{"kind": "tip", "title": "Exam patterns", "body": "'A container, no cluster to manage, scales to zero' = Cloud Run; 'need Kubernetes but not managing nodes' = GKE Autopilot; 'control over node machine types' = GKE Standard."}
```

## H – Hands-on
1. Create an Autopilot cluster from Cloud Shell (asia-south1).
2. Deploy the sample hello-app with 3 replicas.
3. Expose it with a LoadBalancer Service and open it in the browser.
4. Delete a pod and watch a new one appear.
5. Deploy the same image to Cloud Run and write the difference in 5 lines. Then delete the cluster.

## J – Summary
- Containers + images (Artifact Registry).
- Pod, Deployment, Service, Ingress, ConfigMap / Secret, Namespace.
- Autopilot vs Standard; regional / private clusters; kubectl.
- Cloud Run (serverless containers) vs GKE vs App Engine.

## O – What's next
All of this runs on the network: VPCs, firewalls and load balancing.
===cheat-hi===
**GKE basics**

- Image → Artifact Registry → GKE
- Pod · Deployment (replicas, rollout) · Service · Ingress · ConfigMap / Secret
- Autopilot (nodes Google ke) vs Standard (node pools aapke)
- Regional · private cluster
- kubectl get / apply / scale / expose / rollout undo
- Cloud Run = serverless container · GKE = full Kubernetes
===cheat-en===
**GKE basics**

- Image → Artifact Registry → GKE
- Pod · Deployment (replicas, rollout) · Service · Ingress · ConfigMap / Secret
- Autopilot (Google's nodes) vs Standard (your node pools)
- Regional · private cluster
- kubectl get / apply / scale / expose / rollout undo
- Cloud Run = serverless container · GKE = full Kubernetes
===questions===
Q: Ek container web API, koi cluster manage nahi, traffic na ho to zero cost ke paas? || A single container web API, no cluster to manage, near-zero cost with no traffic?
* Cloud Run || Cloud Run
- GKE Standard || GKE Standard
- Compute Engine MIG || A Compute Engine MIG
> Cloud Run zero tak scale karta hai. || Cloud Run scales to zero.

Q: Pods tak stable network address kaunsa object deta hai? || Which object gives pods a stable network address?
- Deployment || Deployment
* Service || Service
- ConfigMap || ConfigMap
> Pods badalte rehte hain; Service ka address stable. || Pods come and go; the Service address stays stable.

Q: Kubernetes chahiye par nodes ki maintenance nahi karni? || You need Kubernetes but don't want to maintain nodes?
- GKE Standard || GKE Standard
* GKE Autopilot || GKE Autopilot
- App Engine flexible || App Engine flexible
> Autopilot mein nodes Google manage karta hai. || In Autopilot Google manages the nodes.

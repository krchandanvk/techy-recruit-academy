---
title: Kubernetes: containers ko scale aur manage karna
type: text
minutes: 17
free: false
---
===hi===
## S – Story: sale wale din 10 guna traffic
Ek fashion site pe sale wale din traffic 10 guna. Pehle 3 servers pe containers haath se chalaate the: ek crash hua to raat bhar uthaana pada. Kubernetes pe aane ke baad: traffic badha to pods apne aap badhe, ek pod crash hua to Kubernetes ne naya chala diya, aur naya version bina downtime ke roll out hua.

**Is lesson ke baad aap Kubernetes kyun, cluster ka architecture, Pod / Deployment / Service / Ingress, ConfigMap aur Secret, kubectl commands, scaling aur rolling update seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Docker hai na, Kubernetes kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Docker ek container chalata hai. Kubernetes sau containers ko kai servers pe sambhalta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Crash hone pe khud theek karta hai?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Aap 'desired state' batao, K8s use banaye rakhta hai."}
 ]
}
```

## A – Analogy: orchestra ka conductor
Har musician (container) apna instrument bajata hai. Conductor (Kubernetes) tay karta hai kaun kab, kitne log, aur koi beemar pade to replacement. Aap sirf sheet music (YAML) dete ho.

## M – Chunk 1: Architecture
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "kubectl / CI: YAML apply", "kind": "start"},
  {"id": "b", "label": "Control plane: API server, scheduler, etcd"},
  {"id": "c", "label": "Worker nodes (servers) pe kubelet"},
  {"id": "d", "label": "Pods (containers) chalte hain"},
  {"id": "e", "label": "Service / Ingress se users tak traffic", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Object | Kaam |
|---|---|
| Pod | Sabse chhoti unit: ek ya zyada containers |
| Deployment | Kitne pods (replicas), kaunsi image, rolling update |
| Service | Pods ko ek stable naam / IP; load balance |
| Ingress | Bahar se HTTP traffic (domain, path) andar |
| ConfigMap / Secret | Config aur passwords, image ke bahar |
| Namespace | Cluster ke andar alag hisse (dev, staging) |

## M – Chunk 2: Deployment aur Service YAML
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  selector:
    matchLabels: { app: myapp }
  template:
    metadata:
      labels: { app: myapp }
    spec:
      containers:
        - name: web
          image: myuser/myapp:1.0
          ports:
            - containerPort: 3000
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits: { cpu: "500m", memory: "256Mi" }
          readinessProbe:
            httpGet: { path: /health, port: 3000 }
---
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  selector: { app: myapp }
  ports:
    - port: 80
      targetPort: 3000
```

## M – Chunk 3: kubectl commands
```bash
kubectl apply -f k8s/              # YAML lagao
kubectl get pods,svc,deploy
kubectl describe pod <name>        # events, errors
kubectl logs -f <pod>
kubectl exec -it <pod> -- sh
kubectl scale deploy myapp --replicas=5
kubectl set image deploy/myapp web=myuser/myapp:1.1   # rolling update
kubectl rollout status deploy/myapp
kubectl rollout undo deploy/myapp                       # rollback
kubectl port-forward svc/myapp 8080:80
```

## M – Chunk 4: Scaling, health aur troubleshooting
```mindmap
{
 "center": "K8s production basics",
 "branches": [
  {"label": "Health", "children": ["readinessProbe", "livenessProbe"]},
  {"label": "Resources", "children": ["requests / limits", "OOMKilled se bacho"]},
  {"label": "Scaling", "children": ["HPA (CPU pe)", "Cluster autoscaler"]},
  {"label": "Config", "children": ["ConfigMap", "Secret (base64, encrypt karo)"]}
 ]
}
```

| Status | Matlab | Kya check karein |
|---|---|---|
| ImagePullBackOff | Image nahi mili | Naam / tag, registry login |
| CrashLoopBackOff | Container baar-baar crash | `kubectl logs`, env vars, command |
| Pending | Node pe jagah nahi | Resources, node count |
| OOMKilled | Memory limit paar | limits badhao / memory leak |

```callout
{
 "kind": "tip",
 "title": "Practice kahan karein",
 "body": "Laptop pe minikube ya kind (Kubernetes in Docker), ya Killercoda jaise free browser labs. Managed Kubernetes (EKS, AKS, GKE) ka bill chalta rehta hai: practice ke baad cluster delete karo. CKAD / CKA certifications job mein madad karte hain."
}
```

## H – Haath se karo
**Worked example.** `minikube start` → mini project ki image use karke upar wala Deployment + Service apply → `kubectl get pods` (3 pods) → ek pod delete karo aur dekho naya ban gaya → `kubectl set image` se 1.1 → `rollout status` → `rollout undo`.

**Aapki baari.**
1. minikube / kind install karo ya Killercoda lab kholo.
2. Apne app ka Deployment (3 replicas) + Service + ConfigMap banao.
3. Scale 3 → 5 → 2 karo; ek pod delete karke self-healing dekho.
4. Galat image tag daal ke ImagePullBackOff dekho, `describe` se debug karo, phir rollback.

## J – Summary
- K8s = containers ka orchestrator: self-healing, scaling, rolling updates.
- Control plane + worker nodes; Pod, Deployment, Service, Ingress, ConfigMap, Secret, Namespace.
- kubectl: apply, get, describe, logs, exec, scale, set image, rollout undo.
- Probes, requests / limits, HPA; common errors: ImagePullBackOff, CrashLoopBackOff, Pending, OOMKilled.
## O – Aage kya
Agla module: **Terraform basics**.
===en===
## S – Story: 10 times the traffic on sale day
On sale day, a fashion site got 10 times its normal traffic. Previously they ran containers by hand on 3 servers: when one crashed, someone was up all night. After moving to Kubernetes: when traffic rose, pods scaled up automatically; when a pod crashed, Kubernetes started a new one; and the new version rolled out with no downtime.

**After this lesson you'll understand why Kubernetes, the cluster architecture, Pods / Deployments / Services / Ingress, ConfigMaps and Secrets, kubectl commands, scaling and rolling updates.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "We have Docker, so why Kubernetes?"},
  {"character": "guru", "mood": "explaining", "say": "Docker runs a container. Kubernetes manages hundreds of containers across many servers."},
  {"character": "chintu", "mood": "surprised", "say": "It fixes itself when something crashes?"},
  {"character": "guru", "mood": "happy", "say": "Yes. You declare the 'desired state'; K8s keeps it that way."}
 ]
}
```

## A – Analogy: an orchestra conductor
Each musician (container) plays their instrument. The conductor (Kubernetes) decides who plays when, how many players, and finds a replacement if someone falls ill. You just provide the sheet music (YAML).

## M – Chunk 1: Architecture
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "kubectl / CI: apply YAML", "kind": "start"},
  {"id": "b", "label": "Control plane: API server, scheduler, etcd"},
  {"id": "c", "label": "kubelet on worker nodes (servers)"},
  {"id": "d", "label": "Pods (containers) run"},
  {"id": "e", "label": "Traffic reaches users via Service / Ingress", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Object | Job |
|---|---|
| Pod | The smallest unit: one or more containers |
| Deployment | How many pods (replicas), which image, rolling updates |
| Service | A stable name / IP for pods; load balancing |
| Ingress | HTTP traffic from outside (domain, path) coming in |
| ConfigMap / Secret | Config and passwords, outside the image |
| Namespace | Separate sections within a cluster (dev, staging) |

## M – Chunk 2: Deployment and Service YAML
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  selector:
    matchLabels: { app: myapp }
  template:
    metadata:
      labels: { app: myapp }
    spec:
      containers:
        - name: web
          image: myuser/myapp:1.0
          ports:
            - containerPort: 3000
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits: { cpu: "500m", memory: "256Mi" }
          readinessProbe:
            httpGet: { path: /health, port: 3000 }
---
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  selector: { app: myapp }
  ports:
    - port: 80
      targetPort: 3000
```

## M – Chunk 3: kubectl commands
```bash
kubectl apply -f k8s/              # apply the YAML
kubectl get pods,svc,deploy
kubectl describe pod <name>        # events, errors
kubectl logs -f <pod>
kubectl exec -it <pod> -- sh
kubectl scale deploy myapp --replicas=5
kubectl set image deploy/myapp web=myuser/myapp:1.1   # rolling update
kubectl rollout status deploy/myapp
kubectl rollout undo deploy/myapp                       # rollback
kubectl port-forward svc/myapp 8080:80
```

## M – Chunk 4: Scaling, health and troubleshooting
```mindmap
{
 "center": "K8s production basics",
 "branches": [
  {"label": "Health", "children": ["readinessProbe", "livenessProbe"]},
  {"label": "Resources", "children": ["requests / limits", "Avoid OOMKilled"]},
  {"label": "Scaling", "children": ["HPA (on CPU)", "Cluster autoscaler"]},
  {"label": "Config", "children": ["ConfigMap", "Secret (base64; encrypt it)"]}
 ]
}
```

| Status | Meaning | What to check |
|---|---|---|
| ImagePullBackOff | The image wasn't found | Name / tag, registry login |
| CrashLoopBackOff | The container keeps crashing | `kubectl logs`, env vars, command |
| Pending | No room on a node | Resources, node count |
| OOMKilled | Went over the memory limit | Raise limits / a memory leak |

```callout
{
 "kind": "tip",
 "title": "Where to practise",
 "body": "minikube or kind (Kubernetes in Docker) on your laptop, or free browser labs like Killercoda. Managed Kubernetes (EKS, AKS, GKE) keeps billing: delete the cluster after practice. CKAD / CKA certifications help in jobs."
}
```

## H – Hands-on
**Worked example.** `minikube start` → apply the Deployment + Service above using your mini-project image → `kubectl get pods` (3 pods) → delete one pod and watch a new one appear → `kubectl set image` to 1.1 → `rollout status` → `rollout undo`.

**Your turn.**
1. Install minikube / kind or open a Killercoda lab.
2. Create a Deployment (3 replicas) + Service + ConfigMap for your app.
3. Scale 3 → 5 → 2; delete a pod and watch it self-heal.
4. Use a wrong image tag to see ImagePullBackOff, debug it with `describe`, then roll back.

## J – Summary
- K8s = an orchestrator for containers: self-healing, scaling, rolling updates.
- Control plane + worker nodes; Pod, Deployment, Service, Ingress, ConfigMap, Secret, Namespace.
- kubectl: apply, get, describe, logs, exec, scale, set image, rollout undo.
- Probes, requests / limits, HPA; common errors: ImagePullBackOff, CrashLoopBackOff, Pending, OOMKilled.
## O – What's next
Next module: **Terraform basics**.
===cheat-hi===
**Kubernetes**

- Pod · Deployment (replicas) · Service · Ingress · ConfigMap / Secret
- kubectl apply -f · get · describe · logs · exec
- scale --replicas · set image · rollout undo
- Probes · requests / limits · HPA
- ImagePullBackOff · CrashLoopBackOff · Pending · OOMKilled
===cheat-en===
**Kubernetes**

- Pod · Deployment (replicas) · Service · Ingress · ConfigMap / Secret
- kubectl apply -f · get · describe · logs · exec
- scale --replicas · set image · rollout undo
- Probes · requests / limits · HPA
- ImagePullBackOff · CrashLoopBackOff · Pending · OOMKilled
===questions===
Q: Kitne pods chalenge aur kaunsi image, yeh kaunsa object tay karta hai? || Which object decides how many pods run and which image?
- Service || Service
* Deployment || Deployment
- Namespace || Namespace
> Deployment replicas aur rolling updates sambhalta hai. || A Deployment manages replicas and rolling updates.

Q: Pod CrashLoopBackOff mein hai. Pehla kadam? || A pod is in CrashLoopBackOff. The first step?
* kubectl logs aur describe se error dekho || Check the error with kubectl logs and describe
- Cluster delete karo || Delete the cluster
- Replicas 100 karo || Set replicas to 100
> Logs batate hain container kyun crash ho raha hai. || Logs show why the container is crashing.

Q: Naya version kharab nikla. Jaldi wapas kaise? || The new version turned out bad. How do you go back quickly?
- Naya cluster banao || Build a new cluster
* kubectl rollout undo deploy/myapp || kubectl rollout undo deploy/myapp
- Pods ko ek-ek delete || Delete pods one by one
> rollout undo pichhle version pe le jaata hai. || rollout undo takes you to the previous version.

---
title: Capstone: full CI/CD pipeline: code → Docker → K8s
type: task
minutes: 480
free: false
---
===hi===
## S – Project ka goal
Ek app ka poora DevOps setup banao: Git workflow, Docker image, CI/CD pipeline, Kubernetes deployment, monitoring aur Terraform. Yeh aapka DevOps portfolio ka main project hai; interview mein architecture diagram ke saath samjhaoge.

## H – Kya karna hai
1. **App:** mini project wala app (ya naya) with `/health` aur `/metrics` endpoints aur 3+ unit tests.
2. **Git:** main pe branch protection, feature branches, PRs, saaf commits.
3. **Docker:** optimised Dockerfile (multi-stage, non-root), .dockerignore.
4. **CI (GitHub Actions):** har PR pe lint + tests; main pe image build, scan (jaise Trivy) aur registry push, tag = git SHA.
5. **CD:** image ko Kubernetes (minikube / kind ya free-tier cloud) pe deploy: Deployment (3 replicas, probes, requests / limits), Service, ConfigMap, Secret; rolling update aur rollback ka demo.
6. **Terraform:** kam se kam ek cloud resource (jaise bucket / registry) code se; state Git mein nahi.
7. **Monitoring:** Prometheus + Grafana dashboard (golden signals) aur ek alert rule.
8. **Docs:** README mein architecture diagram, setup steps, pipeline ka screenshot, runbook aur ek dummy incident ka postmortem.
9. **Cleanup:** cloud resources practice ke baad destroy; billing alert on.

## J – Submit karne se pehle check
- GitHub repo: app, Dockerfile, .github/workflows, k8s/ manifests, terraform/, monitoring/, README.
- PR pe CI chalne aur main pe deploy hone ka screenshot / short screen recording.
- Rollback demo (kubectl rollout undo) ka screenshot.
- Koi secret, key ya tfstate repo mein nahi; .env.example diya hua.
- LinkedIn pe architecture diagram ke saath 5-line project summary.
===en===
## S – Project goal
Build a complete DevOps setup for an app: Git workflow, Docker image, CI/CD pipeline, Kubernetes deployment, monitoring and Terraform. This is the main project in your DevOps portfolio; in interviews you'll walk through it with an architecture diagram.

## H – What to do
1. **App:** the mini-project app (or a new one) with `/health` and `/metrics` endpoints and 3+ unit tests.
2. **Git:** branch protection on main, feature branches, PRs, clean commits.
3. **Docker:** an optimised Dockerfile (multi-stage, non-root), a .dockerignore.
4. **CI (GitHub Actions):** lint + tests on every PR; on main, build the image, scan it (such as with Trivy) and push to a registry, tag = git SHA.
5. **CD:** deploy the image to Kubernetes (minikube / kind or a free-tier cloud): a Deployment (3 replicas, probes, requests / limits), Service, ConfigMap, Secret; a demo of a rolling update and rollback.
6. **Terraform:** at least one cloud resource (such as a bucket / registry) from code; state not in Git.
7. **Monitoring:** a Prometheus + Grafana dashboard (golden signals) and one alert rule.
8. **Docs:** an architecture diagram, setup steps, a pipeline screenshot, a runbook and a postmortem of a dummy incident in the README.
9. **Cleanup:** destroy cloud resources after practice; billing alert on.

## J – Check before you submit
- A GitHub repo: app, Dockerfile, .github/workflows, k8s/ manifests, terraform/, monitoring/, README.
- A screenshot / short screen recording of CI running on a PR and deploying on main.
- A screenshot of the rollback demo (kubectl rollout undo).
- No secrets, keys or tfstate in the repo; a .env.example provided.
- A 5-line project summary with the architecture diagram on LinkedIn.

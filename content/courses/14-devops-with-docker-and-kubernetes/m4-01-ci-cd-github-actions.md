---
title: CI/CD: GitHub Actions se automatic build aur deploy
type: text
minutes: 15
free: false
---
===hi===
## S – Story: mahine ka "release day" khatam
Ek company mahine mein ek baar release karti thi: poori raat, 40 steps ka manual checklist, aur aksar rollback. CI/CD lagne ke baad har pull request pe tests apne aap chalte hain, main mein merge hote hi Docker image banti hai aur staging pe deploy. Ab din mein kai chhote, safe releases.

**Is lesson ke baad aap CI vs CD, pipeline ke stages, GitHub Actions ki workflow file, secrets, Docker image build-push, aur deployment strategies (rolling, blue-green, canary) seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Har baar test aur deploy main haath se karta hoon."},
  {"character": "guru", "mood": "explaining", "say": "Robot ko karne do: har push pe test, merge pe deploy."},
  {"character": "chintu", "mood": "surprised", "say": "Aur agar test fail?"},
  {"character": "guru", "mood": "happy", "say": "To merge hi nahi hoga. Galti production tak pahunchegi hi nahi."}
 ]
}
```

## A – Analogy: factory ka quality gate
Car factory mein har stage pe check: welding, paint, brakes. Ek bhi check fail to car aage nahi badhti. CI/CD pipeline software ki assembly line hai jismein har stage ek gate hai.

## M – Chunk 1: Pipeline ke stages
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Push / PR", "kind": "start"},
  {"id": "b", "label": "Lint + unit tests"},
  {"id": "c", "label": "Build Docker image"},
  {"id": "d", "label": "Security scan"},
  {"id": "e", "label": "Push to registry"},
  {"id": "f", "label": "Deploy staging → (approval) → production", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```
| Term | Matlab |
|---|---|
| Continuous Integration | Har PR pe build + test |
| Continuous Delivery | Hamesha release-ready; production pe manual approval |
| Continuous Deployment | Tests pass → production pe apne aap |

Tools: **GitHub Actions**, GitLab CI, Jenkins, Azure DevOps, CircleCI.

## M – Chunk 2: GitHub Actions workflow
```yaml
# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test

  docker:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKERHUB_USER }}
          password: ${{ secrets.DOCKERHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: myuser/myapp:${{ github.sha }}
```
**Secrets** repo ke Settings → Secrets mein; workflow file mein kabhi plain text nahi.

## M – Chunk 3: Deployment strategies
| Strategy | Kaise | Faayda / risk |
|---|---|---|
| Recreate | Purana band, naya chalu | Aasaan, downtime |
| Rolling | Ek-ek instance badlo | No downtime, rollback dheema |
| Blue-green | Do environment; traffic switch | Turant rollback, double cost |
| Canary | 5% users ko naya version, phir badhao | Kam risk, monitoring zaroori |

```mindmap
{
 "center": "Achhi pipeline",
 "branches": [
  {"label": "Tez", "children": ["Cache dependencies", "Parallel jobs"]},
  {"label": "Safe", "children": ["Branch protection", "Required checks", "Prod approval"]},
  {"label": "Traceable", "children": ["Image tag = git SHA", "Release notes"]},
  {"label": "Rollback", "children": ["Pichla image tag ready", "1-click revert"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Branch protection on karo",
 "body": "GitHub mein main branch pe rule lagao: PR zaroori, kam se kam 1 review, CI checks pass hona zaroori. Image ko git SHA se tag karo taaki pata ho production pe kaunsa code chal raha hai, aur rollback = pichla tag deploy."
}
```

## H – Haath se karo
**Worked example.** Mini project repo mein upar wali `ci.yml` jodo → ek PR kholo jismein ek test jaan-boojh ke fail ho → PR pe laal cross dekho → test theek karo → hara tick → merge → Actions tab mein Docker job chalti dekho → Docker Hub pe naya tag.

**Aapki baari.**
1. Apne app mein 3 unit tests likho (`npm test` / `pytest`).
2. GitHub Actions workflow banao: test → build → push.
3. Docker Hub token GitHub Secrets mein daalo.
4. main pe branch protection: PR + passing checks zaroori.

## J – Summary
- CI = har PR pe build + test; CD = release-ready / auto deploy.
- Stages: lint/test → build → scan → push → deploy (staging → prod).
- GitHub Actions: on, jobs, steps, needs; secrets vault mein.
- Strategies: rolling, blue-green, canary; SHA tags, branch protection, rollback plan.
## O – Aage kya
Agla module: **Kubernetes**.
===en===
## S – Story: the end of the monthly "release day"
A company released once a month: an all-nighter, a 40-step manual checklist, and frequent rollbacks. After CI/CD, tests run automatically on every pull request, and as soon as code merges into main a Docker image is built and deployed to staging. Now there are several small, safe releases a day.

**After this lesson you'll understand CI vs CD, pipeline stages, a GitHub Actions workflow file, secrets, building and pushing Docker images, and deployment strategies (rolling, blue-green, canary).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I test and deploy by hand every time."},
  {"character": "guru", "mood": "explaining", "say": "Let a robot do it: test on every push, deploy on merge."},
  {"character": "chintu", "mood": "surprised", "say": "And if a test fails?"},
  {"character": "guru", "mood": "happy", "say": "Then it won't merge. The mistake never reaches production."}
 ]
}
```

## A – Analogy: a factory's quality gate
In a car factory there's a check at each stage: welding, paint, brakes. If any check fails, the car doesn't move on. A CI/CD pipeline is software's assembly line where every stage is a gate.

## M – Chunk 1: Pipeline stages
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Push / PR", "kind": "start"},
  {"id": "b", "label": "Lint + unit tests"},
  {"id": "c", "label": "Build Docker image"},
  {"id": "d", "label": "Security scan"},
  {"id": "e", "label": "Push to registry"},
  {"id": "f", "label": "Deploy staging → (approval) → production", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```
| Term | Meaning |
|---|---|
| Continuous Integration | Build + test on every PR |
| Continuous Delivery | Always release-ready; manual approval for production |
| Continuous Deployment | Tests pass → straight to production |

Tools: **GitHub Actions**, GitLab CI, Jenkins, Azure DevOps, CircleCI.

## M – Chunk 2: A GitHub Actions workflow
```yaml
# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test

  docker:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKERHUB_USER }}
          password: ${{ secrets.DOCKERHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: myuser/myapp:${{ github.sha }}
```
**Secrets** go in the repo's Settings → Secrets; never in plain text in a workflow file.

## M – Chunk 3: Deployment strategies
| Strategy | How | Benefit / risk |
|---|---|---|
| Recreate | Stop the old, start the new | Simple, has downtime |
| Rolling | Replace instances one by one | No downtime, slow rollback |
| Blue-green | Two environments; switch traffic | Instant rollback, double cost |
| Canary | New version to 5% of users, then increase | Low risk, needs monitoring |

```mindmap
{
 "center": "A good pipeline",
 "branches": [
  {"label": "Fast", "children": ["Cache dependencies", "Parallel jobs"]},
  {"label": "Safe", "children": ["Branch protection", "Required checks", "Prod approval"]},
  {"label": "Traceable", "children": ["Image tag = git SHA", "Release notes"]},
  {"label": "Rollback", "children": ["Previous image tag ready", "1-click revert"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Turn on branch protection",
 "body": "In GitHub, add a rule on the main branch: PRs required, at least 1 review, CI checks must pass. Tag images with the git SHA so you know what code is running in production, and rollback = deploy the previous tag."
}
```

## H – Hands-on
**Worked example.** Add the `ci.yml` above to your mini-project repo → open a PR in which one test deliberately fails → see the red cross on the PR → fix the test → green tick → merge → watch the Docker job run in the Actions tab → a new tag on Docker Hub.

**Your turn.**
1. Write 3 unit tests for your app (`npm test` / `pytest`).
2. Create a GitHub Actions workflow: test → build → push.
3. Put the Docker Hub token in GitHub Secrets.
4. Branch protection on main: PRs + passing checks required.

## J – Summary
- CI = build + test on every PR; CD = release-ready / auto-deploy.
- Stages: lint/test → build → scan → push → deploy (staging → prod).
- GitHub Actions: on, jobs, steps, needs; secrets in the vault.
- Strategies: rolling, blue-green, canary; SHA tags, branch protection, a rollback plan.
## O – What's next
Next module: **Kubernetes**.
===cheat-hi===
**CI/CD**

- PR → test → build → scan → push → deploy
- .github/workflows/*.yml: on · jobs · steps · needs
- ${{ secrets.X }} · plain text nahi
- Rolling · Blue-green · Canary
- Tag = git SHA · branch protection · rollback
===cheat-en===
**CI/CD**

- PR → test → build → scan → push → deploy
- .github/workflows/*.yml: on · jobs · steps · needs
- ${{ secrets.X }} · never plain text
- Rolling · Blue-green · Canary
- Tag = git SHA · branch protection · rollback
===questions===
Q: Continuous Delivery aur Continuous Deployment mein fark? || The difference between Continuous Delivery and Continuous Deployment?
* Delivery mein production pe manual approval; Deployment mein apne aap || Delivery has manual approval for production; Deployment goes automatically
- Dono same || They're the same
- Deployment mein tests nahi || Deployment has no tests
> Dono mein pipeline same, aakhri step ka approval alag. || The pipeline is the same; the final step's approval differs.

Q: Docker Hub password workflow mein kaise dein? || How do you give the Docker Hub password in a workflow?
- YAML file mein seedha likho || Write it directly in the YAML file
* GitHub Secrets mein rakho aur ${{ secrets.NAME }} se use karo || Store it in GitHub Secrets and use ${{ secrets.NAME }}
- README mein || In the README
> Secrets kabhi code mein plain text nahi. || Secrets are never plain text in code.

Q: 5% users ko pehle naya version dena kaunsi strategy? || Giving the new version to 5% of users first is which strategy?
- Recreate || Recreate
* Canary || Canary
- Blue-green || Blue-green
> Canary chhote group pe test karke dheere badhata hai. || Canary tests on a small group and expands gradually.

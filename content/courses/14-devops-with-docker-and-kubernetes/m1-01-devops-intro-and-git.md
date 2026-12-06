---
title: DevOps kya hai aur Git
type: text
minutes: 14
free: true
---
===hi===
## S – Story: "mere laptop pe to chal raha tha"
Ek startup mein developer Kunal ne Friday shaam naya feature production pe daala: kisi ka code overwrite, server crash, weekend barbaad. Problem tech nahi, process thi: code ka version control nahi, testing manual, deploy haath se. DevOps yahi theek karta hai: code, test, build aur deploy ko automated, chhota aur safe banana.

**Is lesson ke baad aap DevOps ka matlab aur lifecycle, CI / CD ka idea, Git ke basic commands, branching aur pull request flow seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "DevOps ek tool hai? Jenkins ya Docker?"},
  {"character": "guru", "mood": "explaining", "say": "DevOps ek tareeka hai: dev aur ops saath, automation se tez aur safe release."},
  {"character": "chintu", "mood": "surprised", "say": "Shuruaat kahan se?"},
  {"character": "guru", "mood": "happy", "say": "Git se. Har cheez ka version, har badlav ka record."}
 ]
}
```

## A – Analogy: restaurant ki kitchen line
Achhe restaurant mein order, cooking, plating aur serving ek line mein chalte hain, har step ka standard aur checking. Agar har cook apne tareeke se kare to gadbad. DevOps software ki kitchen line hai.

## M – Chunk 1: DevOps lifecycle
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Plan", "kind": "start"},
  {"id": "b", "label": "Code (Git)"},
  {"id": "c", "label": "Build + Test (CI)"},
  {"id": "d", "label": "Release + Deploy (CD)"},
  {"id": "e", "label": "Operate (Docker, K8s)"},
  {"id": "f", "label": "Monitor + feedback", "kind": "end"}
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
| CI (Continuous Integration) | Har commit pe apne aap build + test |
| CD (Continuous Delivery / Deployment) | Test pass → staging / production pe apne aap deploy |
| IaC (Infrastructure as Code) | Servers ko code (Terraform) se banana |
| Observability | Logs, metrics, alerts se system ki sehat dekhna |

## M – Chunk 2: Git basics
```bash
git config --global user.name "Asha"
git config --global user.email "asha@example.com"

git init                       # naya repo
git clone <repo-url>           # existing repo copy
git status                     # kya badla
git add app.py                 # stage
git commit -m "Add login API"  # snapshot
git log --oneline              # history
git push origin main           # GitHub pe bhejo
git pull                       # naya code lao
```

## M – Chunk 3: Branching aur pull request
```mindmap
{
 "center": "Git workflow",
 "branches": [
  {"label": "main", "children": ["Hamesha deployable", "Direct push nahi"]},
  {"label": "feature branch", "children": ["git switch -c feature/login", "Chhote commits"]},
  {"label": "Pull request", "children": ["Code review", "CI checks pass"]},
  {"label": "Merge", "children": ["main mein", "Branch delete"]}
 ]
}
```
```bash
git switch -c feature/login
# ... code ...
git add . && git commit -m "Login form validation"
git push -u origin feature/login
# GitHub pe Pull Request → review → merge
```
**Merge conflict:** do logon ne same line badli. File kholo, `<<<<<<<` markers ke beech sahi code rakho, phir add + commit.

## M – Chunk 4: Achhi Git aadatein
- Chhote, matlab wale commits: "Fix null check in payment" (na ki "changes").
- `.gitignore` mein `node_modules/`, `.env`, logs.
- **Kabhi password / API key commit mat karo.** Galti se ho jaaye to key turant badlo (history se bhi hatana padta hai).
- Har project mein README: kaise chalaayein.

```callout
{
 "kind": "warning",
 "title": "Secrets Git mein nahi",
 "body": ".env file aur keys ko .gitignore mein daalo. Public repo mein leaked AWS key se kuch hi minute mein bada bill aa sakta hai. CI / CD mein secrets ke liye GitHub Secrets jaisa vault use karo."
}
```

## H – Haath se karo
**Worked example.** GitHub pe "devops-practice" repo banao → clone → `app.py` mein "Hello" → commit → push → nayi branch `feature/greeting` → badlav → PR → merge.

**Aapki baari.**
1. GitHub account aur repo banao; README aur .gitignore ke saath.
2. 5 commits karo saaf messages ke saath.
3. Ek feature branch banao, PR kholo aur khud review karke merge karo.
4. Jaan-boojh ke merge conflict banao (do branches mein same line) aur solve karo.

## J – Summary
- DevOps = dev + ops + automation; lifecycle: plan → code → CI → CD → operate → monitor.
- Git: init, clone, status, add, commit, push, pull, log.
- Branch → PR → review + CI → merge; main hamesha deployable.
- Chhote commits, .gitignore, secrets kabhi commit nahi.
## O – Aage kya
Agla module: **Linux refresh**.
===en===
## S – Story: "it was working on my laptop"
At a startup, developer Kunal pushed a new feature to production on a Friday evening: someone's code got overwritten, the server crashed, the weekend was ruined. The problem wasn't the tech; it was the process: no version control, manual testing, manual deploys. DevOps fixes exactly this: making code, testing, building and deploying automated, small and safe.

**After this lesson you'll understand what DevOps means and its lifecycle, the idea of CI / CD, basic Git commands, and the branching and pull-request flow.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Is DevOps a tool? Jenkins or Docker?"},
  {"character": "guru", "mood": "explaining", "say": "DevOps is a way of working: dev and ops together, fast and safe releases through automation."},
  {"character": "chintu", "mood": "surprised", "say": "Where do I start?"},
  {"character": "guru", "mood": "happy", "say": "With Git. A version of everything, a record of every change."}
 ]
}
```

## A – Analogy: a restaurant kitchen line
In a good restaurant, ordering, cooking, plating and serving run in a line, each step with a standard and a check. If every cook did it their own way, there'd be chaos. DevOps is software's kitchen line.

## M – Chunk 1: The DevOps lifecycle
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Plan", "kind": "start"},
  {"id": "b", "label": "Code (Git)"},
  {"id": "c", "label": "Build + Test (CI)"},
  {"id": "d", "label": "Release + Deploy (CD)"},
  {"id": "e", "label": "Operate (Docker, K8s)"},
  {"id": "f", "label": "Monitor + feedback", "kind": "end"}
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
| CI (Continuous Integration) | Automatic build + test on every commit |
| CD (Continuous Delivery / Deployment) | Tests pass → automatic deploy to staging / production |
| IaC (Infrastructure as Code) | Creating servers with code (Terraform) |
| Observability | Watching system health with logs, metrics and alerts |

## M – Chunk 2: Git basics
```bash
git config --global user.name "Asha"
git config --global user.email "asha@example.com"

git init                       # a new repo
git clone <repo-url>           # copy an existing repo
git status                     # what changed
git add app.py                 # stage
git commit -m "Add login API"  # snapshot
git log --oneline              # history
git push origin main           # send to GitHub
git pull                       # fetch new code
```

## M – Chunk 3: Branching and pull requests
```mindmap
{
 "center": "Git workflow",
 "branches": [
  {"label": "main", "children": ["Always deployable", "No direct pushes"]},
  {"label": "Feature branch", "children": ["git switch -c feature/login", "Small commits"]},
  {"label": "Pull request", "children": ["Code review", "CI checks pass"]},
  {"label": "Merge", "children": ["Into main", "Delete the branch"]}
 ]
}
```
```bash
git switch -c feature/login
# ... code ...
git add . && git commit -m "Login form validation"
git push -u origin feature/login
# On GitHub: Pull Request → review → merge
```
**Merge conflict:** two people changed the same line. Open the file, keep the right code between the `<<<<<<<` markers, then add + commit.

## M – Chunk 4: Good Git habits
- Small, meaningful commits: "Fix null check in payment" (not "changes").
- `node_modules/`, `.env` and logs in `.gitignore`.
- **Never commit a password / API key.** If it happens by mistake, change the key immediately (it also has to be removed from history).
- A README in every project: how to run it.

```callout
{
 "kind": "warning",
 "title": "No secrets in Git",
 "body": "Put the .env file and keys in .gitignore. A leaked AWS key in a public repo can run up a big bill within minutes. In CI / CD, use a vault such as GitHub Secrets for secrets."
}
```

## H – Hands-on
**Worked example.** Create a "devops-practice" repo on GitHub → clone it → "Hello" in `app.py` → commit → push → a new branch `feature/greeting` → a change → PR → merge.

**Your turn.**
1. Create a GitHub account and a repo, with a README and .gitignore.
2. Make 5 commits with clear messages.
3. Create a feature branch, open a PR, review it yourself and merge.
4. Deliberately create a merge conflict (the same line in two branches) and resolve it.

## J – Summary
- DevOps = dev + ops + automation; lifecycle: plan → code → CI → CD → operate → monitor.
- Git: init, clone, status, add, commit, push, pull, log.
- Branch → PR → review + CI → merge; main is always deployable.
- Small commits, .gitignore, never commit secrets.
## O – What's next
Next module: **Linux refresh**.
===cheat-hi===
**DevOps + Git**

- Plan → Code → CI → CD → Operate → Monitor
- git add · commit -m · push · pull · status · log
- git switch -c feature/x → PR → merge
- main = hamesha deployable
- .gitignore · secrets kabhi commit nahi
===cheat-en===
**DevOps + Git**

- Plan → Code → CI → CD → Operate → Monitor
- git add · commit -m · push · pull · status · log
- git switch -c feature/x → PR → merge
- main = always deployable
- .gitignore · never commit secrets
===questions===
Q: CI ka matlab? || What does CI mean?
* Har commit pe apne aap build aur test || An automatic build and test on every commit
- Har mahine ek baar deploy || Deploying once a month
- Sirf manual testing || Manual testing only
> Continuous Integration galtiyan jaldi pakadta hai. || Continuous Integration catches mistakes early.

Q: Naya feature kahan banana chahiye? || Where should a new feature be built?
- Seedha main branch pe || Directly on the main branch
* Alag feature branch pe, phir PR se merge || On a separate feature branch, then merged through a PR
- Production server pe || On the production server
> Main hamesha deployable rehna chahiye. || Main should always stay deployable.

Q: API key galti se GitHub pe push ho gayi. Kya karein? || An API key was pushed to GitHub by mistake. What should you do?
- Kuch nahi || Nothing
* Key turant badlo / revoke karo aur history se hatao || Change / revoke the key at once and remove it from history
- Repo ka naam badlo || Rename the repo
> Leaked key koi bhi use kar sakta hai. || Anyone can use a leaked key.

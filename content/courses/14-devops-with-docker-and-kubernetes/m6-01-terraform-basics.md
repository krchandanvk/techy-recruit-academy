---
title: Terraform basics: infrastructure as code
type: text
minutes: 14
free: false
---
===hi===
## S – Story: staging aur production alag-alag kyun?
Ek team ne AWS console mein click karke production banaya. Staging bhi haath se: kuch settings alag reh gayi. Ek bug sirf production pe aata tha, staging pe nahi; 3 din debugging. Terraform se dono environment ek hi code se bane: same settings, review ke saath, aur poora setup 10 minute mein dobara ban sakta hai.

**Is lesson ke baad aap IaC ka matlab, Terraform ka workflow (init, plan, apply, destroy), providers aur resources, variables aur outputs, state file, aur modules ka basic idea seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Console mein click karke server bana leta hoon, aasaan hai."},
  {"character": "guru", "mood": "explaining", "say": "Ek baar aasaan. 10 environment, 50 resources? Bhool jaaoge kya kiya."},
  {"character": "chintu", "mood": "surprised", "say": "To code se infrastructure?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Git mein, review ke saath, ek command se."}
 ]
}
```

## A – Analogy: ghar ka naksha
Mistri ko zubaani batane se har ghar thoda alag banta hai. Architect ka naksha (blueprint) ho to same ghar dobara bhi bilkul waisa. Terraform infrastructure ka naksha hai.

## M – Chunk 1: Terraform workflow
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": ".tf files likho", "kind": "start"},
  {"id": "b", "label": "terraform init (providers download)"},
  {"id": "c", "label": "terraform plan (kya badlega, preview)"},
  {"id": "d", "label": "terraform apply (banao / badlo)"},
  {"id": "e", "label": "terraform destroy (practice ke baad hatao)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: Pehla Terraform code
```hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = var.region
}

variable "region" {
  default = "ap-south-1"   # Mumbai
}

resource "aws_s3_bucket" "logs" {
  bucket = "myapp-logs-asha-2026"
  tags = { env = "dev", owner = "asha" }
}

output "bucket_name" {
  value = aws_s3_bucket.logs.bucket
}
```

| Block | Kaam |
|---|---|
| provider | Kis cloud se baat (AWS, Azure, GCP) |
| resource | Kya banana hai (bucket, VM, network) |
| variable | Badalne wali values (region, size) |
| output | Bana hua kya mila (IP, naam) |
| data | Pehle se maujood cheez padhna |
| module | Reusable code ka package |

## M – Chunk 3: State file
- Terraform `terraform.tfstate` mein yaad rakhta hai ki usne kya banaya.
- Team mein state **remote backend** pe rakho (S3 + locking, Terraform Cloud), local laptop pe nahi.
- State mein secrets ho sakte hain: **Git mein commit mat karo**.
- Console mein haath se badlav = "drift"; `terraform plan` se pakdo.

## M – Chunk 4: Achhi aadatein
```mindmap
{
 "center": "Terraform best practices",
 "branches": [
  {"label": "Review", "children": ["plan output PR mein", "apply sirf review ke baad"]},
  {"label": "Environments", "children": ["dev / staging / prod alag state", "variables se farak"]},
  {"label": "Modules", "children": ["vpc, app, db", "Reuse"]},
  {"label": "Cost", "children": ["Tags lagao", "Practice ke baad destroy"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Bill aur access se savdhaan",
 "body": "Practice ke liye cloud free tier use karo aur billing alert lagao. Kaam khatam hote hi terraform destroy. Access keys ko .tf files mein kabhi mat likho; AWS CLI profile ya environment variables se do, aur root account ki keys kabhi mat banao."
}
```

## H – Haath se karo
**Worked example.** AWS free tier account (billing alert ke saath) → AWS CLI configure → upar wala code `main.tf` mein → `init` → `plan` (1 to add) → `apply` → console mein bucket dekho → tag badlo → `plan` (1 to change) → `destroy`.

**Aapki baari.**
1. Terraform install karo; AWS / Azure free tier pe billing alert lagao.
2. Ek bucket / resource group banao variables aur outputs ke saath.
3. Ek setting console mein haath se badlo aur `plan` se drift dekho.
4. Sab kuch `destroy` karo aur `.gitignore` mein `.terraform/` aur `*.tfstate` daalo.

## J – Summary
- IaC = infrastructure code mein: repeatable, reviewable, version-controlled.
- Workflow: init → plan → apply → destroy.
- provider, resource, variable, output, data, module.
- State: remote backend, Git mein nahi; drift; billing alerts aur destroy.
## O – Aage kya
Agla module: **Monitoring**.
===en===
## S – Story: why are staging and production different?
A team built production by clicking in the AWS console. Staging was built by hand too, and a few settings ended up different. A bug appeared only in production, not in staging: 3 days of debugging. With Terraform, both environments came from the same code: identical settings, reviewed, and the whole setup could be rebuilt in 10 minutes.

**After this lesson you'll understand what IaC means, the Terraform workflow (init, plan, apply, destroy), providers and resources, variables and outputs, the state file, and the basic idea of modules.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I'll just click in the console to make a server; it's easy."},
  {"character": "guru", "mood": "explaining", "say": "Easy once. 10 environments, 50 resources? You'll forget what you did."},
  {"character": "chintu", "mood": "surprised", "say": "So infrastructure from code?"},
  {"character": "guru", "mood": "happy", "say": "Yes. In Git, reviewed, with one command."}
 ]
}
```

## A – Analogy: a house plan
If you instruct the builder verbally, every house turns out a bit different. With an architect's plan (a blueprint), the same house can be built again exactly. Terraform is the blueprint for infrastructure.

## M – Chunk 1: The Terraform workflow
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Write .tf files", "kind": "start"},
  {"id": "b", "label": "terraform init (download providers)"},
  {"id": "c", "label": "terraform plan (preview what will change)"},
  {"id": "d", "label": "terraform apply (create / change)"},
  {"id": "e", "label": "terraform destroy (remove after practice)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: First Terraform code
```hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = var.region
}

variable "region" {
  default = "ap-south-1"   # Mumbai
}

resource "aws_s3_bucket" "logs" {
  bucket = "myapp-logs-asha-2026"
  tags = { env = "dev", owner = "asha" }
}

output "bucket_name" {
  value = aws_s3_bucket.logs.bucket
}
```

| Block | Job |
|---|---|
| provider | Which cloud to talk to (AWS, Azure, GCP) |
| resource | What to create (bucket, VM, network) |
| variable | Values that change (region, size) |
| output | What was created (IP, name) |
| data | Read something that already exists |
| module | A package of reusable code |

## M – Chunk 3: The state file
- Terraform remembers what it created in `terraform.tfstate`.
- In a team, keep state in a **remote backend** (S3 + locking, Terraform Cloud), not on a laptop.
- State can contain secrets: **don't commit it to Git**.
- Manual changes in the console = "drift"; catch it with `terraform plan`.

## M – Chunk 4: Good habits
```mindmap
{
 "center": "Terraform best practices",
 "branches": [
  {"label": "Review", "children": ["plan output in the PR", "apply only after review"]},
  {"label": "Environments", "children": ["Separate state for dev / staging / prod", "Differences via variables"]},
  {"label": "Modules", "children": ["vpc, app, db", "Reuse"]},
  {"label": "Cost", "children": ["Add tags", "Destroy after practice"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Watch the bill and access",
 "body": "Use the cloud free tier for practice and set a billing alert. Run terraform destroy as soon as you're done. Never write access keys in .tf files; supply them through an AWS CLI profile or environment variables, and never create root-account keys."
}
```

## H – Hands-on
**Worked example.** An AWS free-tier account (with a billing alert) → configure the AWS CLI → the code above in `main.tf` → `init` → `plan` (1 to add) → `apply` → see the bucket in the console → change a tag → `plan` (1 to change) → `destroy`.

**Your turn.**
1. Install Terraform; set a billing alert on the AWS / Azure free tier.
2. Create a bucket / resource group with variables and outputs.
3. Change a setting by hand in the console and see the drift with `plan`.
4. `destroy` everything and add `.terraform/` and `*.tfstate` to `.gitignore`.

## J – Summary
- IaC = infrastructure in code: repeatable, reviewable, version-controlled.
- Workflow: init → plan → apply → destroy.
- provider, resource, variable, output, data, module.
- State: a remote backend, not in Git; drift; billing alerts and destroy.
## O – What's next
Next module: **Monitoring**.
===cheat-hi===
**Terraform**

- init → plan → apply → destroy
- provider · resource · variable · output · module
- State: remote backend · Git mein nahi
- plan se drift pakdo · PR mein review
- Billing alert · keys .tf mein nahi
===cheat-en===
**Terraform**

- init → plan → apply → destroy
- provider · resource · variable · output · module
- State: remote backend · not in Git
- Catch drift with plan · review in the PR
- Billing alert · no keys in .tf
===questions===
Q: Apply se pehle badlav ka preview kaunsi command? || Which command previews changes before applying?
* terraform plan || terraform plan
- terraform destroy || terraform destroy
- terraform init || terraform init
> plan batata hai kya add / change / destroy hoga. || plan shows what will be added / changed / destroyed.

Q: terraform.tfstate kahan rakhna chahiye? || Where should terraform.tfstate be kept?
- Public GitHub repo mein || In a public GitHub repo
* Remote backend (jaise S3 + locking) mein || In a remote backend (like S3 + locking)
- Email se team ko || Emailed to the team
> State mein secrets ho sakte hain aur team ko shared, locked state chahiye. || State may contain secrets, and teams need shared, locked state.

Q: Console mein haath se kiya gaya badlav Terraform ke liye kya hai? || What is a manual change made in the console, for Terraform?
- Module || A module
* Drift || Drift
- Output || An output
> Drift ko plan se pakad ke code ke hisaab se theek karo. || Catch drift with plan and fix it to match the code.

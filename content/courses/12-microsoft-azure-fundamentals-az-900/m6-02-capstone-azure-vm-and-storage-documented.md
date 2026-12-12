---
title: Capstone: Azure VM + storage setup, documented
type: task
minutes: 480
free: false
---
===hi===
## S – Project ka goal
Ek chhoti company ke liye Azure pe basic setup banao aur poori documentation likho, jaise ek Cloud Support Associate apni team ke liye karta hai. Free / student credits mein, kam kharche mein.

## H – Kya karna hai
1. **Design (1 page):** region choice (aur kyun), resource group naming, tags, network diagram.
2. **Network:** VNet + 2 subnets; Network Security Group (sirf zaroori ports, jaise RDP / SSH sirf apne IP se).
3. **Compute:** ek chhota Linux / Windows VM; auto-shutdown; ek simple web page (Nginx / IIS) chala ke test.
4. **Storage:** storage account (LRS), Blob container (private), ek file upload; access tier aur redundancy ka faisla likho.
5. **Identity + governance:** test user ko Reader role; CanNotDelete lock; "Allowed locations" policy; tags.
6. **Cost:** Pricing Calculator estimate (monthly), Cost Management budget + alert.
7. **Monitoring:** VM ke CPU pe alert; Advisor ke 3 sujhaav.
8. **Documentation:** step-by-step guide screenshots ke saath, architecture diagram, cost summary, cleanup steps; CLI commands ka section.
9. **Cleanup:** sab resources delete karke screenshot.

## J – Submit karne se pehle check
- Documentation (PDF / doc / GitHub README) + diagram + estimate.
- Koi password / key document ya screenshot mein nahi.
- NSG mein ports internet ke liye khule nahi (0.0.0.0/0 pe RDP / SSH nahi).
- Cleanup ka proof; budget alert ka screenshot.
===en===
## S – Project goal
Build a basic Azure setup for a small company and write full documentation, the way a Cloud Support Associate does for their team. Within free / student credits, at low cost.

## H – What to do
1. **Design (1 page):** region choice (and why), resource-group naming, tags, a network diagram.
2. **Network:** a VNet + 2 subnets; a Network Security Group (only the ports needed, e.g. RDP / SSH only from your IP).
3. **Compute:** a small Linux / Windows VM; auto-shutdown; run and test a simple web page (Nginx / IIS).
4. **Storage:** a storage account (LRS), a Blob container (private), one uploaded file; write down your access tier and redundancy decisions.
5. **Identity + governance:** the Reader role for a test user; a CanNotDelete lock; an "Allowed locations" policy; tags.
6. **Cost:** a Pricing Calculator estimate (monthly), a Cost Management budget + alert.
7. **Monitoring:** an alert on the VM's CPU; 3 Advisor suggestions.
8. **Documentation:** a step-by-step guide with screenshots, an architecture diagram, a cost summary, clean-up steps; a section of CLI commands.
9. **Clean-up:** delete all resources and take a screenshot.

## J – Check before you submit
- The documentation (PDF / doc / GitHub README) + diagram + estimate.
- No passwords / keys in the document or screenshots.
- No NSG ports open to the internet (no RDP / SSH on 0.0.0.0/0).
- Proof of clean-up; a screenshot of the budget alert.

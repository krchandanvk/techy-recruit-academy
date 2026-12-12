---
title: Mini project: VPC + autoscaled web tier + load balancer
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Ek chhote web app ke liye production jaisa network aur web tier banao: custom VPC, private VMs, MIG autoscaling aur HTTP(S) load balancer.

## H – Kya karna hai
1. **Project + budget:** naya project, ₹500 budget alert.
2. **Network:** custom VPC, asia-south1 mein subnet; Cloud NAT; firewall (HTTP sirf LB health-check ranges / tag se, SSH sirf IAP range).
3. **Web tier:** instance template (e2-small, Nginx startup script, bina external IP), regional MIG min 2 max 4, CPU 60% autoscaling, health check.
4. **Load balancer:** global external Application LB, backend = MIG.
5. **Test:** LB IP browser mein; ek VM delete karke autohealing; load test tool (jaise `ab` / hey) se scale-out dekho.
6. **Document:** diagram + saare gcloud commands + 1-page notes.
7. **Cleanup:** sab delete, screenshot.

## J – Submit karne se pehle check
- Kisi VM pe external IP nahi; 0.0.0.0/0 pe SSH nahi.
- Autoscaling aur autohealing ke screenshots.
- Koi key / secret document mein nahi.
===en===
## S – Project goal
Build a production-like network and web tier for a small web app: a custom VPC, private VMs, MIG autoscaling and an HTTP(S) load balancer.

## H – What to do
1. **Project + budget:** a new project, a ₹500 budget alert.
2. **Network:** a custom VPC with a subnet in asia-south1; Cloud NAT; firewall (HTTP only from the LB health-check ranges / tag, SSH only from the IAP range).
3. **Web tier:** an instance template (e2-small, Nginx startup script, no external IP), a regional MIG with min 2 max 4, 60% CPU autoscaling, a health check.
4. **Load balancer:** a global external Application LB with the MIG as backend.
5. **Test:** open the LB IP in a browser; delete a VM to see autohealing; use a load-test tool (e.g. `ab` / hey) to watch scale-out.
6. **Document:** a diagram + all gcloud commands + a 1-page note.
7. **Clean-up:** delete everything, take a screenshot.

## J – Check before you submit
- No VM has an external IP; no SSH on 0.0.0.0/0.
- Screenshots of autoscaling and autohealing.
- No keys / secrets in the document.

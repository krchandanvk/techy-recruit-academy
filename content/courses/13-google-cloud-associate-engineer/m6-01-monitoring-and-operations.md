---
title: Monitoring, logging aur operations
type: text
minutes: 13
free: false
---
===hi===
## S – Story: customer ne bataya site band hai
Ek e-commerce site raat 2 baje band hui aur team ko subah 9 baje ek customer ke tweet se pata chala. Uske baad: **uptime check** + alert (PagerDuty / SMS / email), CPU aur error-rate alerts, **log-based metric** "500 errors", aur ek dashboard. Agli baar 3 minute mein on-call engineer ko alert. Jo dikhta nahi, wo theek nahi hota.

**Is lesson ke baad aap Cloud Monitoring (metrics, dashboards, alerting, uptime checks), Cloud Logging (Logs Explorer, sinks, retention), audit logs, Ops Agent, aur operations ke kaam samjhoge.**

## A – Analogy: gaadi ka dashboard
Speedometer, fuel aur engine warning light (metrics + alerts) ke bina gaadi chalana khatarnak. Service history (logs) se pata chalta hai kab kya hua.

## M – Chunk 1: Cloud Monitoring
- **Metrics:** CPU, memory (Ops Agent ke saath), disk, LB latency, custom metrics.
- **Dashboards:** ready + custom.
- **Alerting policies:** condition (CPU > 80% for 5 min) → notification channel (email, SMS, Slack, PagerDuty, Pub/Sub).
- **Uptime checks:** bahar se URL check.
- **Ops Agent:** VM pe install: memory metrics + app logs.

## M – Chunk 2: Cloud Logging
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Logs aate hain (VMs, GKE, LB, audit)", "kind": "start"},
  {"id": "b", "label": "Logs Explorer mein query / filter"},
  {"id": "c", "label": "Log-based metric → alert"},
  {"id": "d", "label": "Log sink: BigQuery / Cloud Storage / Pub/Sub"},
  {"id": "e", "label": "Retention aur compliance", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
**Audit logs:** Admin Activity (hamesha on), Data Access (zyada tar manually on), System Event, Policy Denied. "Kisne VM delete kiya?" = Admin Activity audit log.

## M – Chunk 3: Operations ke kaam
| Kaam | Tool |
|---|---|
| VM backup | Snapshots / snapshot schedules, Backup and DR |
| SQL backup | Automated backups, PITR |
| GKE update | Release channels, node auto-upgrade |
| Troubleshoot | Logs Explorer, Error Reporting, Cloud Trace, Profiler |
| Cost | Billing reports, Recommender (idle VMs, right-size) |

## M – Chunk 4: Infrastructure as Code
- **Terraform** (Google provider) GCP pe sabse common IaC; Infrastructure Manager Terraform chalata hai.
- **Cloud Build** CI/CD; **Artifact Registry** images.
- Config Connector: Kubernetes YAML se GCP resources.

```callout
{"kind": "remember", "title": "Alert fatigue", "body": "Har cheez pe alert = koi alert nahi dekhta. User ko asar karne wali cheezon pe alert lagao (uptime, error rate, latency), baaki dashboards mein. Har alert ke saath runbook link."}
```

## H – Haath se karo
1. Apne VM pe Ops Agent install karo aur memory metric dekho.
2. Website pe uptime check + email alert banao; VM band karke alert test karo.
3. Logs Explorer mein `severity>=ERROR` filter aur ek log-based metric banao.
4. Log sink banao jo logs ko BigQuery dataset mein bheje.
5. Admin Activity log mein apni VM create / delete entry dhoondo.

## J – Summary
- Monitoring: metrics, dashboards, alerting, uptime checks, Ops Agent.
- Logging: Logs Explorer, log-based metrics, sinks, retention; audit log types.
- Backups, GKE upgrades, troubleshooting tools, Recommender.
- Terraform, Cloud Build, Artifact Registry.

## O – Aage kya
Ab exam ki taiyari: ACE exam strategy.
===en===
## S – Story: a customer said the site was down
An e-commerce site went down at 2 am, and the team found out at 9 am from a customer's tweet. Afterwards: an **uptime check** + alert (PagerDuty / SMS / email), CPU and error-rate alerts, a **log-based metric** for "500 errors", and a dashboard. Next time the on-call engineer was alerted within 3 minutes. What you can't see, you can't fix.

**After this lesson you'll understand Cloud Monitoring (metrics, dashboards, alerting, uptime checks), Cloud Logging (Logs Explorer, sinks, retention), audit logs, the Ops Agent, and day-to-day operations.**

## A – Analogy: a car's dashboard
Driving without a speedometer, fuel gauge and engine warning light (metrics + alerts) is dangerous. The service history (logs) tells you what happened when.

## M – Chunk 1: Cloud Monitoring
- **Metrics:** CPU, memory (with the Ops Agent), disk, LB latency, custom metrics.
- **Dashboards:** ready-made + custom.
- **Alerting policies:** condition (CPU > 80% for 5 min) → notification channel (email, SMS, Slack, PagerDuty, Pub/Sub).
- **Uptime checks:** check a URL from outside.
- **Ops Agent:** installed on VMs: memory metrics + app logs.

## M – Chunk 2: Cloud Logging
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Logs arrive (VMs, GKE, LB, audit)", "kind": "start"},
  {"id": "b", "label": "Query / filter in Logs Explorer"},
  {"id": "c", "label": "Log-based metric → alert"},
  {"id": "d", "label": "Log sink: BigQuery / Cloud Storage / Pub/Sub"},
  {"id": "e", "label": "Retention and compliance", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
**Audit logs:** Admin Activity (always on), Data Access (mostly turned on manually), System Event, Policy Denied. "Who deleted the VM?" = the Admin Activity audit log.

## M – Chunk 3: Operational tasks
| Task | Tool |
|---|---|
| VM backup | Snapshots / snapshot schedules, Backup and DR |
| SQL backup | Automated backups, PITR |
| GKE updates | Release channels, node auto-upgrade |
| Troubleshooting | Logs Explorer, Error Reporting, Cloud Trace, Profiler |
| Cost | Billing reports, Recommender (idle VMs, right-sizing) |

## M – Chunk 4: Infrastructure as Code
- **Terraform** (the Google provider) is the most common IaC on GCP; Infrastructure Manager runs Terraform.
- **Cloud Build** for CI/CD; **Artifact Registry** for images.
- Config Connector: GCP resources from Kubernetes YAML.

```callout
{"kind": "remember", "title": "Alert fatigue", "body": "Alerts on everything = nobody watches any alert. Alert on what affects users (uptime, error rate, latency) and keep the rest on dashboards. Attach a runbook link to every alert."}
```

## H – Hands-on
1. Install the Ops Agent on your VM and look at the memory metric.
2. Create an uptime check + email alert on a website; stop the VM to test the alert.
3. Filter `severity>=ERROR` in Logs Explorer and create a log-based metric.
4. Create a log sink that sends logs to a BigQuery dataset.
5. Find your own VM create / delete entry in the Admin Activity log.

## J – Summary
- Monitoring: metrics, dashboards, alerting, uptime checks, the Ops Agent.
- Logging: Logs Explorer, log-based metrics, sinks, retention; audit log types.
- Backups, GKE upgrades, troubleshooting tools, Recommender.
- Terraform, Cloud Build, Artifact Registry.

## O – What's next
Now exam prep: ACE exam strategy.
===cheat-hi===
**Monitoring aur operations**

- Metrics · dashboards · alerting policies · uptime checks
- Ops Agent: memory + app logs
- Logs Explorer · log-based metrics · sinks (BigQuery / GCS / Pub/Sub)
- Audit: Admin Activity (hamesha on) · Data Access · System Event · Policy Denied
- Snapshots · PITR · release channels · Recommender
- Terraform · Cloud Build · Artifact Registry
===cheat-en===
**Monitoring and operations**

- Metrics · dashboards · alerting policies · uptime checks
- Ops Agent: memory + app logs
- Logs Explorer · log-based metrics · sinks (BigQuery / GCS / Pub/Sub)
- Audit: Admin Activity (always on) · Data Access · System Event · Policy Denied
- Snapshots · PITR · release channels · Recommender
- Terraform · Cloud Build · Artifact Registry
===questions===
Q: VM ka memory usage Cloud Monitoring mein dekhna hai. Kya chahiye? || You want to see a VM's memory usage in Cloud Monitoring. What do you need?
* Ops Agent install || The Ops Agent installed
- Cloud NAT || Cloud NAT
- Signed URL || A signed URL
> Memory metrics guest OS se Ops Agent laata hai. || The Ops Agent collects memory metrics from the guest OS.

Q: "Kisne production VM delete kiya?" kahan milega? || Where do you find "who deleted the production VM?"?
- Billing report || A billing report
* Admin Activity audit logs || The Admin Activity audit logs
- Uptime check || An uptime check
> Admin Activity logs config changes record karte hain. || Admin Activity logs record configuration changes.

Q: Logs ko lambe analysis ke liye BigQuery mein bhejna? || Send logs to BigQuery for long-term analysis?
- Alerting policy || An alerting policy
* Log sink || A log sink
- Snapshot schedule || A snapshot schedule
> Sinks logs ko BigQuery / Storage / Pub/Sub route karte hain. || Sinks route logs to BigQuery / Storage / Pub/Sub.

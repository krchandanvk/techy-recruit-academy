---
title: Monitoring aur observability
type: text
minutes: 14
free: false
---
===hi===
## S – Story: customer ne bataya ki site down hai
Ek fintech app 40 minute down rahi aur team ko Twitter se pata chala. Uske baad unhone monitoring lagayi: response time, error rate aur payment failures ke graphs, aur limit paar hote hi on-call ko alert. Agli baar database slow hua to alert 2 minute mein aaya, customers ke shikayat karne se pehle.

**Is lesson ke baad aap logs / metrics / traces, golden signals, Prometheus + Grafana, alerting ke rules, SLI / SLO, aur incident response ka basic process seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Site down thi aur humein customer ne bataya!"},
  {"character": "guru", "mood": "explaining", "say": "Monitoring nahi thi. System ko khud batana chahiye ki woh beemar hai."},
  {"character": "chintu", "mood": "thinking", "say": "To har cheez ka alert laga dun?"},
  {"character": "guru", "mood": "happy", "say": "Nahi! Sirf users pe asar wali cheezein. Warna alert fatigue."}
 ]
}
```

## A – Analogy: hospital ka ICU monitor
ICU monitor heart rate, BP aur oxygen lagatar dikhata hai, aur khatre pe beep. Doctor ko har second dekhna nahi padta. Monitoring software ka ICU monitor hai.

## M – Chunk 1: Teen pillars
| Pillar | Kya hai | Tools |
|---|---|---|
| Metrics | Numbers time ke saath (CPU, requests/sec, errors) | Prometheus, CloudWatch |
| Logs | Har event ka record | Loki, ELK (Elasticsearch), CloudWatch Logs |
| Traces | Ek request ka poora safar services ke beech | OpenTelemetry, Jaeger |

**Golden signals:** Latency (kitna slow), Traffic (kitni requests), Errors (kitni fail), Saturation (resources kitne bhare).

## M – Chunk 2: Prometheus + Grafana
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "App / node exporter: /metrics", "kind": "start"},
  {"id": "b", "label": "Prometheus scrape karta hai"},
  {"id": "c", "label": "Grafana dashboards"},
  {"id": "d", "label": "Alertmanager → Slack / email / PagerDuty", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "b", "to": "d"}
 ]
}
```
Example PromQL: error rate %
```text
100 * sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))
```

## M – Chunk 3: Alerting aur SLO
- **SLI** (indicator): jaise "requests jo 300 ms se kam mein aur bina error ke pure hui, %".
- **SLO** (objective): "30 din mein 99.9%".
- **Error budget:** 0.1% = 30 din mein lagbhag 43 minute galti ki gunjaish; budget khatam to naye features rok ke stability pe kaam.

```mindmap
{
 "center": "Achhe alerts",
 "branches": [
  {"label": "User impact", "children": ["Error rate, latency", "Na ki har CPU spike"]},
  {"label": "Actionable", "children": ["Runbook link", "Kya karna hai saaf"]},
  {"label": "Severity", "children": ["P1 call / page", "P3 ticket"]},
  {"label": "Noise kam", "children": ["Threshold + duration", "Duplicate alerts merge"]}
 ]
}
```

## M – Chunk 4: Incident response
1. **Detect:** alert aaya.
2. **Triage:** severity tay, incident channel, ek "incident commander".
3. **Mitigate:** pehle users ko bachao (rollback, scale, feature flag off), root cause baad mein.
4. **Communicate:** status page / stakeholders ko update.
5. **Postmortem (blameless):** kya hua, timeline, root cause, action items, owner, date.

```callout
{
 "kind": "remember",
 "title": "Blameless postmortem",
 "body": "Postmortem mein insaan ko dosh nahi dete, process ko sudharte hain: 'deploy se pehle migration test kyun nahi hua?' Isse log galti chhupaate nahi, aur system sach mein behtar hota hai. Har alert ke saath ek runbook link rakho."
}
```

## H – Haath se karo
**Worked example.** docker compose se Prometheus + Grafana + node-exporter chalao → Grafana mein Prometheus data source → "Node Exporter Full" dashboard import → CPU / memory graphs → ek alert rule: CPU 5 minute tak 80% se upar.

**Aapki baari.**
1. Apne app mein `/metrics` endpoint jodo (prom-client / prometheus_client library).
2. Grafana mein golden signals ka ek dashboard banao.
3. Ek alert banao (error rate > 5% for 5 min) aur jaan-boojh ke trigger karo.
4. Ek dummy incident ka 1-page blameless postmortem likho.

## J – Summary
- Metrics, logs, traces; golden signals: latency, traffic, errors, saturation.
- Prometheus (scrape) + Grafana (dashboards) + Alertmanager.
- SLI / SLO / error budget; alerts user-impact wale, actionable, kam noise.
- Incident: detect → triage → mitigate → communicate → blameless postmortem.
## O – Aage kya
Agla lesson: **Capstone**: full CI/CD pipeline code → Docker → K8s.
===en===
## S – Story: a customer said the site was down
A fintech app was down for 40 minutes and the team found out from Twitter. After that they set up monitoring: graphs for response time, error rate and payment failures, and an alert to on-call when a limit is crossed. The next time the database slowed down, the alert came within 2 minutes, before customers complained.

**After this lesson you'll understand logs / metrics / traces, the golden signals, Prometheus + Grafana, alerting rules, SLIs / SLOs and the basic incident-response process.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "The site was down and a customer told us!"},
  {"character": "guru", "mood": "explaining", "say": "There was no monitoring. The system should tell you itself when it's sick."},
  {"character": "chintu", "mood": "thinking", "say": "So I'll put an alert on everything?"},
  {"character": "guru", "mood": "happy", "say": "No! Only things that affect users. Otherwise, alert fatigue."}
 ]
}
```

## A – Analogy: a hospital ICU monitor
An ICU monitor shows heart rate, BP and oxygen continuously, and beeps when there's danger. The doctor doesn't have to watch every second. Monitoring is software's ICU monitor.

## M – Chunk 1: The three pillars
| Pillar | What it is | Tools |
|---|---|---|
| Metrics | Numbers over time (CPU, requests/sec, errors) | Prometheus, CloudWatch |
| Logs | A record of each event | Loki, ELK (Elasticsearch), CloudWatch Logs |
| Traces | One request's full journey across services | OpenTelemetry, Jaeger |

**Golden signals:** Latency (how slow), Traffic (how many requests), Errors (how many fail), Saturation (how full resources are).

## M – Chunk 2: Prometheus + Grafana
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "App / node exporter: /metrics", "kind": "start"},
  {"id": "b", "label": "Prometheus scrapes it"},
  {"id": "c", "label": "Grafana dashboards"},
  {"id": "d", "label": "Alertmanager → Slack / email / PagerDuty", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "b", "to": "d"}
 ]
}
```
Example PromQL: error rate %
```text
100 * sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))
```

## M – Chunk 3: Alerting and SLOs
- **SLI** (indicator): such as "the % of requests completed in under 300 ms without errors".
- **SLO** (objective): "99.9% over 30 days".
- **Error budget:** 0.1% = about 43 minutes of allowed failure in 30 days; when the budget runs out, pause new features and work on stability.

```mindmap
{
 "center": "Good alerts",
 "branches": [
  {"label": "User impact", "children": ["Error rate, latency", "Not every CPU spike"]},
  {"label": "Actionable", "children": ["A runbook link", "Clear what to do"]},
  {"label": "Severity", "children": ["P1 call / page", "P3 ticket"]},
  {"label": "Less noise", "children": ["Threshold + duration", "Merge duplicate alerts"]}
 ]
}
```

## M – Chunk 4: Incident response
1. **Detect:** an alert fires.
2. **Triage:** set the severity, open an incident channel, name an "incident commander".
3. **Mitigate:** protect users first (rollback, scale, turn a feature flag off); the root cause comes later.
4. **Communicate:** update the status page / stakeholders.
5. **Postmortem (blameless):** what happened, timeline, root cause, action items, owner, date.

```callout
{
 "kind": "remember",
 "title": "Blameless postmortems",
 "body": "A postmortem doesn't blame a person; it improves the process: 'why wasn't the migration tested before deploy?' Then people don't hide mistakes, and the system genuinely improves. Keep a runbook link with every alert."
}
```

## H – Hands-on
**Worked example.** Run Prometheus + Grafana + node-exporter with docker compose → add Prometheus as a data source in Grafana → import the "Node Exporter Full" dashboard → CPU / memory graphs → an alert rule: CPU above 80% for 5 minutes.

**Your turn.**
1. Add a `/metrics` endpoint to your app (the prom-client / prometheus_client library).
2. Build a golden-signals dashboard in Grafana.
3. Create an alert (error rate > 5% for 5 min) and trigger it deliberately.
4. Write a 1-page blameless postmortem for a dummy incident.

## J – Summary
- Metrics, logs, traces; golden signals: latency, traffic, errors, saturation.
- Prometheus (scraping) + Grafana (dashboards) + Alertmanager.
- SLI / SLO / error budget; alerts that reflect user impact, are actionable and low-noise.
- Incidents: detect → triage → mitigate → communicate → blameless postmortem.
## O – What's next
Next lesson: **Capstone**: a full CI/CD pipeline: code → Docker → K8s.
===cheat-hi===
**Monitoring**

- Metrics · Logs · Traces
- Golden signals: Latency · Traffic · Errors · Saturation
- Prometheus → Grafana → Alertmanager
- SLI → SLO (99.9%) → error budget
- Detect → Triage → Mitigate → Communicate → Postmortem
===cheat-en===
**Monitoring**

- Metrics · Logs · Traces
- Golden signals: Latency · Traffic · Errors · Saturation
- Prometheus → Grafana → Alertmanager
- SLI → SLO (99.9%) → error budget
- Detect → Triage → Mitigate → Communicate → Postmortem
===questions===
Q: Kaunsa golden signal nahi hai? || Which is not a golden signal?
- Latency || Latency
- Errors || Errors
* Office ka wifi password || The office wifi password
> Golden signals: latency, traffic, errors, saturation. || The golden signals: latency, traffic, errors, saturation.

Q: Incident ke dauraan pehla focus? || The first focus during an incident?
* Users ko bachana (rollback / mitigate), root cause baad mein || Protecting users (rollback / mitigate); the root cause later
- Dosh kiska hai, dhoondhna || Finding out who's to blame
- Naya feature banana || Building a new feature
> Pehle impact kam karo, phir postmortem mein root cause. || Reduce impact first, then find the root cause in the postmortem.

Q: SLO 99.9% (30 din) ka error budget lagbhag? || Roughly the error budget for a 99.9% SLO (30 days)?
- 4 ghante || 4 hours
* 43 minute || 43 minutes
- 0 minute || 0 minutes
> 30 din × 24 × 60 × 0.001 ≈ 43 minute. || 30 days × 24 × 60 × 0.001 ≈ 43 minutes.

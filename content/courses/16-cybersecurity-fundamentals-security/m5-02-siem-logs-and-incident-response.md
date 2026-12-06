---
title: Security operations: SIEM, logs aur incident response
type: text
minutes: 16
free: false
---
===hi===
## S – Story: raat 3 baje ka alert
SOC Analyst L1 Kavya ki night shift. SIEM pe alert: "Ek user ke account se 15 minute mein 200 failed logins, phir ek successful login, woh bhi doosre desh ke IP se." Usne playbook khola: account turant disable, user ko call, IP block, aur L2 ko escalate. Subah tak pata chala password leak hua tha. 20 minute ki tezi ne poora breach rok diya. SOC ka kaam yahi hai: **dekho, samjho, roko**.

**Is lesson ke baad aap logs aur SIEM ka kaam samjhoge, SOC ke roles jaanoge, aur incident response lifecycle ke steps bata paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "SOC Analyst din bhar kya karta hai?"},
  {"character": "guru", "mood": "explaining", "say": "SIEM pe alerts dekhta hai, asli aur jhoothe alert alag karta hai, aur asli pe playbook chalata hai."},
  {"character": "chintu", "mood": "surprised", "say": "Jhoothe alert bhi aate hain?"},
  {"character": "guru", "mood": "happy", "say": "Bahut. Isliye analyst ki samajh sabse qeemti hai."}
 ]
}
```

## A – Analogy: fire station
Smoke detectors (logs/sensors) har kamre mein. Control room (SIEM/SOC) mein screen pe alarm aata hai. Team pehle check karti hai: asli aag ya toast jala? Asli ho toh: aag rokna (containment), bujhana (eradication), ghar wapas theek (recovery), aur baad mein seekhna kyun lagi (lessons learned).

## M – Chunk 1: Logs aur SIEM
```mindmap
{
 "center": "Log sources",
 "branches": [
  {"label": "Endpoints", "children": ["Windows Event Logs (4624 login, 4625 failed)", "Linux auth.log", "EDR alerts"]},
  {"label": "Network", "children": ["Firewall logs", "IDS/IPS", "DNS, proxy"]},
  {"label": "Identity & cloud", "children": ["Active Directory / Entra ID", "CloudTrail", "VPN logs"]},
  {"label": "Apps", "children": ["Web server access/error", "Database audit"]}
 ]
}
```

**SIEM** (Splunk, Microsoft Sentinel, Elastic, Wazuh) saare logs ek jagah jama karta hai, unhe **correlate** karta hai (jaise "failed logins + naye desh se success"), aur rules ke hisaab se alert banata hai. **SOAR** playbooks ko automate karta hai (jaise IP block).

## M – Chunk 2: SOC aur alert triage
| Role | Kaam |
|---|---|
| L1 Analyst | Alerts monitor, triage, basic jaanch, escalate |
| L2 Analyst | Gehri jaanch, containment |
| L3 / Threat hunter | Advanced threats, hunting, tuning |
| SOC Manager | Process, metrics, reporting |

**Triage ke sawaal:** kya hua, kab, kis system/user pe, kahan se (IP), kitna gambhir, true positive ya false positive?

```callout
{
 "kind": "tip",
 "title": "Notes likho, sab kuch",
 "body": "Har jaanch mein time, IP, user, kya dekha aur kya kiya, ticket mein likho. Achha documentation L1 se L2 promotion ka sabse bada kaaran hota hai."
}
```

## M – Chunk 3: Incident response lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Preparation: plan, team, tools, playbooks", "kind": "start"},
  {"id": "b", "label": "Detection & Analysis: alert ki jaanch, scope"},
  {"id": "c", "label": "Containment: failne se roko (isolate, disable)"},
  {"id": "d", "label": "Eradication: wajah hatao (malware, account, kamzori)"},
  {"id": "e", "label": "Recovery: systems wapas, monitor"},
  {"id": "f", "label": "Lessons learned: report, sudhaar", "kind": "end"}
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

- **Evidence:** pehle saboot bachao (logs, memory, disk image); **chain of custody** likho.
- **Order of volatility:** pehle jo jaldi mit-ta hai (RAM), phir disk.
- **India mein:** CERT-In ke directions ke hisaab se kai cyber incidents ki report tay samay (6 ghante) ke andar CERT-In ko karni hoti hai; company ki legal/compliance team process batati hai.

## H – Hands-on
**Worked example.** Alert: "Finance PC se raat 2 baje unknown IP pe 2 GB upload." Triage: user ka login time? Process kaunsa? IP reputation (VirusTotal/AbuseIPDB)? → PC network se isolate (containment), L2 escalate, ticket mein timeline.

**Aapki baari.**
1. Windows mein Event Viewer → Security log kholo aur Event ID 4624 aur 4625 dhoondho (Linux: `sudo grep "Failed password" /var/log/auth.log`).
2. Upar ki Kavya wali story ko incident response ke 6 steps mein baanto.
3. "Phishing email pe click" ke liye 6-step mini playbook likho.

## J – Summary
- Logs: endpoints, network, identity/cloud, apps; SIEM collect + correlate + alert; SOAR automate.
- SOC: L1 triage → L2 jaanch → L3 hunting; documentation sabse zaroori.
- IR: Preparation → Detection/Analysis → Containment → Eradication → Recovery → Lessons learned.
- Evidence bachao, chain of custody; India mein CERT-In reporting rules.
## O – Aage kya
Agla lesson: **Mini project**: phishing email ki jaanch aur report. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the 3 am alert
Night shift for SOC Analyst L1 Kavya. A SIEM alert: "200 failed logins on one user's account in 15 minutes, then a successful login from a foreign IP." She opened the playbook: disable the account at once, call the user, block the IP, escalate to L2. By morning they learned the password had leaked. Twenty minutes of speed stopped a full breach. That's the SOC's job: **watch, understand, stop**.

**After this lesson you'll understand logs and SIEM, know the SOC roles, and be able to list the incident response lifecycle steps.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "What does a SOC analyst do all day?"},
  {"character": "guru", "mood": "explaining", "say": "Watches SIEM alerts, separates real from false ones, and runs the playbook on real ones."},
  {"character": "chintu", "mood": "surprised", "say": "There are false alerts too?"},
  {"character": "guru", "mood": "happy", "say": "Lots. That's why an analyst's judgment is so valuable."}
 ]
}
```

## A – Analogy: the fire station
Smoke detectors (logs/sensors) in every room. An alarm shows on the control room screen (SIEM/SOC). The team checks first: real fire or burnt toast? If real: stop the spread (containment), put it out (eradication), restore the house (recovery), and learn why it started (lessons learned).

## M – Chunk 1: Logs and SIEM
```mindmap
{
 "center": "Log sources",
 "branches": [
  {"label": "Endpoints", "children": ["Windows Event Logs (4624 login, 4625 failed)", "Linux auth.log", "EDR alerts"]},
  {"label": "Network", "children": ["Firewall logs", "IDS/IPS", "DNS, proxy"]},
  {"label": "Identity & cloud", "children": ["Active Directory / Entra ID", "CloudTrail", "VPN logs"]},
  {"label": "Apps", "children": ["Web server access/error", "Database audit"]}
 ]
}
```

A **SIEM** (Splunk, Microsoft Sentinel, Elastic, Wazuh) gathers all logs in one place, **correlates** them (e.g. "failed logins + success from a new country"), and raises alerts by rule. **SOAR** automates playbooks (e.g. blocking an IP).

## M – Chunk 2: The SOC and alert triage
| Role | Job |
|---|---|
| L1 Analyst | Monitor alerts, triage, basic investigation, escalate |
| L2 Analyst | Deeper investigation, containment |
| L3 / Threat hunter | Advanced threats, hunting, tuning |
| SOC Manager | Process, metrics, reporting |

**Triage questions:** what happened, when, on which system/user, from where (IP), how severe, true positive or false positive?

```callout
{
 "kind": "tip",
 "title": "Write notes, always",
 "body": "For every investigation, note the time, IP, user, what you saw and what you did in the ticket. Good documentation is the biggest reason analysts move from L1 to L2."
}
```

## M – Chunk 3: The incident response lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Preparation: plan, team, tools, playbooks", "kind": "start"},
  {"id": "b", "label": "Detection & Analysis: investigate the alert, scope"},
  {"id": "c", "label": "Containment: stop the spread (isolate, disable)"},
  {"id": "d", "label": "Eradication: remove the cause (malware, account, weakness)"},
  {"id": "e", "label": "Recovery: restore systems, monitor"},
  {"id": "f", "label": "Lessons learned: report, improve", "kind": "end"}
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

- **Evidence:** preserve it first (logs, memory, disk image); record the **chain of custody**.
- **Order of volatility:** collect what disappears fastest first (RAM), then disk.
- **In India:** under CERT-In's directions, many types of cyber incident must be reported to CERT-In within a set time (6 hours); the company's legal/compliance team defines the process.

## H – Hands-on
**Worked example.** Alert: "2 GB uploaded from a finance PC to an unknown IP at 2 am." Triage: the user's login time? Which process? IP reputation (VirusTotal/AbuseIPDB)? → isolate the PC from the network (containment), escalate to L2, timeline in the ticket.

**Your turn.**
1. On Windows, open Event Viewer → Security log and find Event IDs 4624 and 4625 (Linux: `sudo grep "Failed password" /var/log/auth.log`).
2. Split Kavya's story into the 6 incident response steps.
3. Write a 6-step mini playbook for "user clicked a phishing email".

## J – Summary
- Logs: endpoints, network, identity/cloud, apps; SIEM collects + correlates + alerts; SOAR automates.
- SOC: L1 triage → L2 investigation → L3 hunting; documentation matters most.
- IR: Preparation → Detection/Analysis → Containment → Eradication → Recovery → Lessons learned.
- Preserve evidence, chain of custody; CERT-In reporting rules in India.
## O – What's next
Next lesson: **Mini project**: investigating and reporting a phishing email. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**SOC + IR**

- SIEM: collect · correlate · alert · SOAR = automate
- 4624 login · 4625 failed (Windows)
- L1 triage → L2 → L3 hunt
- IR: Prep → Detect/Analyze → Contain → Eradicate → Recover → Lessons
- Evidence + chain of custody · RAM pehle
===cheat-en===
**SOC + IR**

- SIEM: collect · correlate · alert · SOAR = automate
- 4624 login · 4625 failed (Windows)
- L1 triage → L2 → L3 hunt
- IR: Prep → Detect/Analyze → Contain → Eradicate → Recover → Lessons
- Evidence + chain of custody · RAM first
===questions===
Q: Infected laptop ko network se alag karna IR ka kaunsa step hai? || Disconnecting an infected laptop from the network is which IR step?
- Preparation || Preparation
* Containment || Containment
- Lessons learned || Lessons learned
> Containment failne se rokta hai. || Containment stops the spread.

Q: SIEM ka main kaam kya hai? || What is a SIEM's main job?
* Logs jama karke correlate karna aur alert dena || Collecting and correlating logs and raising alerts
- Antivirus install karna || Installing antivirus
- Passwords reset karna || Resetting passwords
> SIEM alag sources ke logs jodkar pattern pakadta hai. || A SIEM joins logs from many sources to spot patterns.

Q: Windows Security log mein failed login ka Event ID? || The Event ID for a failed login in the Windows Security log?
- 4624 || 4624
* 4625 || 4625
- 1102 || 1102
> 4624 = successful logon, 4625 = failed logon. || 4624 = successful logon, 4625 = failed logon.

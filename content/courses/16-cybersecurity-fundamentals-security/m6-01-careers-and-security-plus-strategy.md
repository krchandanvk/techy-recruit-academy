---
title: Cybersecurity careers aur Security+ exam strategy
type: text
minutes: 13
free: false
---
===hi===
## S – Story: helpdesk se SOC tak
Imran 2 saal IT helpdesk pe tha: password reset, laptop setup. Usne shaam ko security padhna shuru kiya, ghar pe free SIEM (Wazuh) ka home lab banaya, phishing analysis ki 3 reports likhi, aur Security+ diya. Interview mein usne lab ka screen share kiya aur ek incident ki kahani sunayi. Use SOC Analyst L1 ki job mili. Helpdesk ka experience bekaar nahi gaya: users, tickets aur systems ki samajh SOC mein seedha kaam aayi.

**Is lesson ke baad aap cybersecurity ke entry-level roles, unke skills, ek portfolio kaise banayein, aur Security+ ki taiyaari ka plan bana paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cybersecurity mein fresher ko job milti hai?"},
  {"character": "guru", "mood": "explaining", "say": "Milti hai, par saboot chahiye: certification + home lab + reports. Sirf certificate kaafi nahi."},
  {"character": "chintu", "mood": "surprised", "say": "Home lab mehnga hoga?"},
  {"character": "guru", "mood": "happy", "say": "Free tools aur ek laptop kaafi hai. Capstone mein banayenge."}
 ]
}
```

## A – Analogy: driving licence aur driving
Licence (certificate) batata hai aapne niyam padhe. Par job pe log dekhna chahte hain aap gaadi chala sakte ho (lab, projects). Dono milke bharosa banta hai.

## M – Chunk 1: Entry-level roles
| Role | Kaam | Skills |
|---|---|---|
| SOC Analyst L1 | Alerts triage, tickets | SIEM, logs, networking, documentation |
| IT/Security Support | Endpoint security, access requests | Windows/AD, EDR, IAM |
| Vulnerability Analyst (junior) | Scans, reports, patch follow-up | Nessus/OpenVAS, CVSS |
| GRC Analyst (junior) | Policies, audits, risk register | ISO 27001, DPDP, Excel, likhna |
| Network Security (junior) | Firewall rules, VPN | Networking, firewalls |

```mindmap
{
 "center": "Growth path",
 "branches": [
  {"label": "0-2 saal", "children": ["SOC L1 / IT security support", "Security+, lab, reports"]},
  {"label": "2-4 saal", "children": ["SOC L2, incident responder", "Cloud security basics"]},
  {"label": "5+ saal", "children": ["Threat hunter, security engineer", "Pentester (OSCP jaise certs)", "GRC lead, security architect"]}
 ]
}
```

## M – Chunk 2: Portfolio jo interview jitaye
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Home lab: VM + free SIEM (Wazuh/Splunk free)", "kind": "start"},
  {"id": "b", "label": "3-5 write-ups: phishing analysis, log investigation"},
  {"id": "c", "label": "Free practice platforms: TryHackMe, LetsDefend, Blue Team Labs"},
  {"id": "d", "label": "GitHub/Notion/LinkedIn pe projects"},
  {"id": "e", "label": "Resume: har project ek line result ke saath", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Ethics ki line",
 "body": "Sirf apne lab ya likhit permission wale systems pe practice karo. Kisi aur ke system/Wi-Fi/website pe bina permission 'test' karna kanoon ke khilaaf hai (India mein IT Act) aur career khatam kar sakta hai."
}
```

## M – Chunk 3: Security+ exam strategy
- CompTIA Security+ (current version SY0-701) multiple-choice aur performance-based questions (PBQ, chhote simulations) ka exam hai. Sawaal, time, passing score aur fee booking se pehle CompTIA website pe check karo.
- **Domains:** General security concepts · Threats, vulnerabilities and mitigations · Security architecture · Security operations · Security program management and oversight.
- **Plan (6-8 hafte):** roz 1-1.5 ghanta lesson + revision cards; har hafte ek domain; galat sawaal notebook; aakhri 2 hafte mock tests (85%+ pe book).
- **PBQ tip:** pehle MCQ karo, PBQ flag karke baad mein; PBQ mein partial credit mil sakta hai.
- **Keyword technique:** "least", "best", "first" jaise shabd dhyan se padho.

## H – Hands-on
**Worked example.** Resume line: "Built a home SOC lab with Wazuh SIEM on 2 VMs; detected and documented a simulated brute-force attack (50+ failed logins) with an incident report." Interview mein yahi line 10 minute ki baat ban jaati hai.

**Aapki baari.**
1. Upar ke 5 roles mein se apna target role chuno aur 5 skills likho jo abhi chahiye.
2. TryHackMe ya LetsDefend pe free account banao aur ek beginner room/lesson poora karo.
3. Apna 6-hafte ka Security+ study plan banao (hafte ke hisaab se domain).

## J – Summary
- Entry roles: SOC L1, IT security support, vulnerability analyst, GRC, network security.
- Portfolio: home lab + write-ups + practice platforms + resume pe result wali lines.
- Ethics: sirf apne lab ya permission wale systems.
- Security+: 5 domains, MCQ + PBQ; 6-8 hafte plan, mocks 85%+; details CompTIA site se confirm.
## O – Aage kya
Agla lesson: **Capstone**: home lab mein SIEM logs se incident report. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: from helpdesk to the SOC
Imran spent 2 years on the IT helpdesk: password resets, laptop setup. He started studying security in the evenings, built a home lab with a free SIEM (Wazuh), wrote 3 phishing analysis reports, and passed Security+. In the interview he shared his lab on screen and told the story of an incident. He got a SOC Analyst L1 job. His helpdesk experience wasn't wasted: knowing users, tickets and systems carried straight into the SOC.

**After this lesson you'll know the entry-level cybersecurity roles and their skills, how to build a portfolio, and how to plan for Security+.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Do freshers get jobs in cybersecurity?"},
  {"character": "guru", "mood": "explaining", "say": "They do, but you need proof: a certification + home lab + reports. A certificate alone isn't enough."},
  {"character": "chintu", "mood": "surprised", "say": "Won't a home lab be expensive?"},
  {"character": "guru", "mood": "happy", "say": "Free tools and one laptop are enough. We'll build it in the capstone."}
 ]
}
```

## A – Analogy: a driving licence and driving
A licence (certificate) shows you studied the rules. But employers want to see that you can drive (labs, projects). Together they build trust.

## M – Chunk 1: Entry-level roles
| Role | Work | Skills |
|---|---|---|
| SOC Analyst L1 | Alert triage, tickets | SIEM, logs, networking, documentation |
| IT/Security Support | Endpoint security, access requests | Windows/AD, EDR, IAM |
| Vulnerability Analyst (junior) | Scans, reports, patch follow-up | Nessus/OpenVAS, CVSS |
| GRC Analyst (junior) | Policies, audits, risk registers | ISO 27001, DPDP, Excel, writing |
| Network Security (junior) | Firewall rules, VPNs | Networking, firewalls |

```mindmap
{
 "center": "Growth path",
 "branches": [
  {"label": "0-2 years", "children": ["SOC L1 / IT security support", "Security+, lab, reports"]},
  {"label": "2-4 years", "children": ["SOC L2, incident responder", "Cloud security basics"]},
  {"label": "5+ years", "children": ["Threat hunter, security engineer", "Pentester (certs like OSCP)", "GRC lead, security architect"]}
 ]
}
```

## M – Chunk 2: A portfolio that wins interviews
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Home lab: VM + free SIEM (Wazuh/Splunk free)", "kind": "start"},
  {"id": "b", "label": "3-5 write-ups: phishing analysis, log investigation"},
  {"id": "c", "label": "Free practice platforms: TryHackMe, LetsDefend, Blue Team Labs"},
  {"id": "d", "label": "Projects on GitHub/Notion/LinkedIn"},
  {"id": "e", "label": "Resume: one line with a result per project", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "The ethics line",
 "body": "Practise only on your own lab or systems you have written permission to test. 'Testing' someone else's system, Wi-Fi or website without permission is illegal (in India, under the IT Act) and can end a career."
}
```

## M – Chunk 3: Security+ exam strategy
- CompTIA Security+ (current version SY0-701) has multiple-choice and performance-based questions (PBQs, short simulations). Check the number of questions, time, passing score and fee on the CompTIA website before booking.
- **Domains:** General security concepts · Threats, vulnerabilities and mitigations · Security architecture · Security operations · Security program management and oversight.
- **Plan (6-8 weeks):** 1-1.5 hours a day of lessons + revision cards; one domain a week; a wrong-answers notebook; mock tests in the last 2 weeks (book at 85%+).
- **PBQ tip:** do the MCQs first, flag PBQs for later; PBQs may give partial credit.
- **Keyword technique:** read words like "least", "best" and "first" carefully.

## H – Hands-on
**Worked example.** Resume line: "Built a home SOC lab with Wazuh SIEM on 2 VMs; detected and documented a simulated brute-force attack (50+ failed logins) with an incident report." In an interview, that one line becomes a 10-minute conversation.

**Your turn.**
1. Pick your target role from the 5 above and list 5 skills you need now.
2. Create a free TryHackMe or LetsDefend account and finish one beginner room/lesson.
3. Make your 6-week Security+ study plan (a domain per week).

## J – Summary
- Entry roles: SOC L1, IT security support, vulnerability analyst, GRC, network security.
- Portfolio: home lab + write-ups + practice platforms + result-focused resume lines.
- Ethics: only your own lab or systems with permission.
- Security+: 5 domains, MCQ + PBQ; a 6-8-week plan, mocks at 85%+; confirm details on the CompTIA site.
## O – What's next
Next lesson: **Capstone**: an incident report from SIEM logs in your home lab. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Career + exam**

- SOC L1 · IT security support · vuln analyst · GRC · network security
- Lab + write-ups + TryHackMe/LetsDefend + resume results
- Sirf permission wale systems
- Security+ SY0-701: MCQ + PBQ, 5 domains
- PBQ baad mein · mocks 85%+
===cheat-en===
**Career + exam**

- SOC L1 · IT security support · vuln analyst · GRC · network security
- Lab + write-ups + TryHackMe/LetsDefend + resume results
- Only systems you have permission for
- Security+ SY0-701: MCQ + PBQ, 5 domains
- PBQs later · mocks at 85%+
===questions===
Q: Fresher ke liye cybersecurity job paane mein sabse zyada kya madad karta hai? || What helps a fresher most in landing a cybersecurity job?
- Sirf certificate || A certificate alone
* Certificate + home lab + likhi hui reports || A certificate + home lab + written reports
- Dosto ke Wi-Fi pe testing || Testing on friends' Wi-Fi
> Saboot (lab, reports) dikhata hai ki aap kaam kar sakte ho. || Proof (labs, reports) shows you can do the work.

Q: Kisi company ki website pe bina permission vulnerability scan karna? || Running a vulnerability scan on a company's website without permission?
* Galat aur gair-kanooni || Wrong and illegal
- Achha practice || Good practice
- Agar chhoti company ho toh theek || Fine if it's a small company
> Sirf likhit permission ya apne lab pe test karo. || Test only with written permission or in your own lab.

Q: Security+ exam mein PBQ ke liye achhi strategy? || A good strategy for PBQs in the Security+ exam?
- Sabse pehle saare PBQ || Do all PBQs first
* MCQ pehle, PBQ flag karke baad mein || MCQs first, flag PBQs for later
- PBQ skip kar do || Skip PBQs entirely
> PBQ time lete hain; pehle aasaan marks lo. || PBQs take time; secure the easier marks first.

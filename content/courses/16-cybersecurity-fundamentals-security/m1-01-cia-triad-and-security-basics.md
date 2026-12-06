---
title: Cybersecurity kya hai: CIA triad aur basic shabd
type: text
minutes: 13
free: true
---
===hi===
## S – Story: hospital ka band computer
Ek hospital ke saare computers ek subah lock ho gaye. Screen pe likha tha: "Data wapas chahiye toh paise bhejo." Patient records khul nahi rahe the, operation taalne pade. Jaanch mein pata chala ek staff ne fake "salary slip" email ka attachment khola tha. Data chori nahi hua tha, par **available** nahi tha. Cybersecurity sirf hacking rokna nahi, balki data ko **safe, sahi aur time pe uplabdh** rakhna hai.

**Is lesson ke baad aap CIA triad samjha paoge, threat, vulnerability aur risk ka farq bata paoge, aur security controls ke types pehchaan paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cybersecurity matlab hacker ko pakadna?"},
  {"character": "guru", "mood": "explaining", "say": "Zyadatar kaam rokne ka hai: data gupt rahe, badle nahi, aur zaroorat pe mile."},
  {"character": "chintu", "mood": "surprised", "say": "Teen kaam?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Confidentiality, Integrity, Availability. CIA triad."}
 ]
}
```

## A – Analogy: bank ka locker
Locker ki chaabi sirf aapke paas (confidentiality). Andar rakha sona koi badal na de (integrity). Aur jab aap jaao, bank khula ho aur locker khule (availability). Ek bhi toota toh locker bekaar.

## M – Chunk 1: CIA triad
```mindmap
{
 "center": "CIA Triad",
 "branches": [
  {"label": "Confidentiality", "children": ["Sirf sahi log dekhein", "Encryption, access control", "Khatra: data leak"]},
  {"label": "Integrity", "children": ["Data badle nahi", "Hashing, digital signature", "Khatra: tampering"]},
  {"label": "Availability", "children": ["Zaroorat pe uplabdh", "Backups, redundancy", "Khatra: ransomware, DDoS"]}
 ]
}
```

Iske saath do aur: **Authentication** (aap wahi ho jo kehte ho) aur **Non-repudiation** (kiya hua kaam mukar nahi sakte, jaise digital signature).

## M – Chunk 2: Threat, vulnerability, risk
| Shabd | Matlab | Example |
|---|---|---|
| Asset | Jo bachana hai | Customer database |
| Vulnerability | Kamzori | Purana, bina patch ka software |
| Threat | Nuksaan ka sambhavit source | Ransomware gang |
| Exploit | Kamzori ka faayda uthane ka tareeka | Malicious code |
| Risk | Nuksaan ki sambhavna × asar | "Patch nahi hua toh data lock hone ka high risk" |

**Risk = Likelihood × Impact.** Kamzori theek karo (patch) ya asar kam karo (backup) toh risk ghatta hai.

## M – Chunk 3: Security controls
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Preventive: hone se roko (firewall, MFA)", "kind": "start"},
  {"id": "b", "label": "Detective: pakdo (SIEM alert, CCTV)"},
  {"id": "c", "label": "Corrective: theek karo (backup restore, patch)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

**Category ke hisaab se:**
- **Technical:** firewall, encryption, antivirus
- **Managerial/Administrative:** policies, training, risk assessment
- **Operational:** guards, backups ka process, change management
- **Physical:** taale, ID card, CCTV

Aur **deterrent** (daraana: "CCTV mein record ho raha hai") aur **compensating** (asli control na ho sake toh vikalp).

```callout
{
 "kind": "remember",
 "title": "Defense in depth",
 "body": "Ek taala kaafi nahi. Kai parat: training + MFA + firewall + patching + backup. Ek toote toh agla roke."
}
```

## H – Haath se karo
**Worked example.** College ka result portal:
- Confidentiality: sirf student apna result dekhe (login + MFA)
- Integrity: koi marks na badle (audit log, limited admin access)
- Availability: result ke din crash na ho (load balancing, backup server)

**Aapki baari.**
1. Apne bank app ke liye CIA ke teeno ka ek-ek example likho.
2. Hospital wali story mein asset, vulnerability, threat aur risk pehchano.
3. 6 controls likho (2 preventive, 2 detective, 2 corrective) aur har ek ki category.

## J – Summary
- CIA: Confidentiality (gupt), Integrity (sahi), Availability (uplabdh).
- Vulnerability = kamzori, threat = khatra, risk = likelihood × impact.
- Controls: preventive, detective, corrective; technical, managerial, operational, physical.
- Defense in depth: kai parat ki suraksha.
## O – Aage kya
Agla lesson: **Threat actors aur social engineering**: kaun hamla karta hai aur insaan ko kaise bewakoof banaya jaata hai. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the locked hospital computers
One morning every computer at a hospital locked up. The screen said: "Pay to get your data back." Patient records wouldn't open; operations were postponed. The investigation found that a staff member had opened the attachment of a fake "salary slip" email. The data wasn't stolen, but it wasn't **available**. Cybersecurity isn't only about stopping hackers; it's about keeping data **safe, correct and available when needed**.

**After this lesson you'll be able to explain the CIA triad, the difference between threat, vulnerability and risk, and the types of security controls.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Cybersecurity means catching hackers?"},
  {"character": "guru", "mood": "explaining", "say": "Mostly it's prevention: data stays secret, unchanged, and available when needed."},
  {"character": "chintu", "mood": "surprised", "say": "Three jobs?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Confidentiality, Integrity, Availability. The CIA triad."}
 ]
}
```

## A – Analogy: a bank locker
Only you have the locker key (confidentiality). Nobody swaps the gold inside (integrity). And when you visit, the bank is open and the locker opens (availability). Break any one and the locker is useless.

## M – Chunk 1: The CIA triad
```mindmap
{
 "center": "CIA Triad",
 "branches": [
  {"label": "Confidentiality", "children": ["Only the right people see it", "Encryption, access control", "Threat: data leaks"]},
  {"label": "Integrity", "children": ["Data isn't altered", "Hashing, digital signatures", "Threat: tampering"]},
  {"label": "Availability", "children": ["Available when needed", "Backups, redundancy", "Threat: ransomware, DDoS"]}
 ]
}
```

Two more go with it: **Authentication** (you are who you claim) and **Non-repudiation** (you can't deny an action, e.g. a digital signature).

## M – Chunk 2: Threat, vulnerability, risk
| Term | Meaning | Example |
|---|---|---|
| Asset | What you protect | Customer database |
| Vulnerability | A weakness | Old, unpatched software |
| Threat | A possible source of harm | A ransomware gang |
| Exploit | A way to use the weakness | Malicious code |
| Risk | Likelihood of harm × impact | "Unpatched means high risk of data being locked" |

**Risk = Likelihood × Impact.** Fix the weakness (patch) or reduce the impact (backups) and risk falls.

## M – Chunk 3: Security controls
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Preventive: stop it (firewall, MFA)", "kind": "start"},
  {"id": "b", "label": "Detective: catch it (SIEM alert, CCTV)"},
  {"id": "c", "label": "Corrective: fix it (backup restore, patch)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"}
 ]
}
```

**By category:**
- **Technical:** firewalls, encryption, antivirus
- **Managerial/Administrative:** policies, training, risk assessments
- **Operational:** guards, backup procedures, change management
- **Physical:** locks, ID cards, CCTV

Also **deterrent** (discourages: "you're on CCTV") and **compensating** (an alternative when the main control isn't possible).

```callout
{
 "kind": "remember",
 "title": "Defense in depth",
 "body": "One lock isn't enough. Many layers: training + MFA + firewall + patching + backups. If one fails, the next one stops the attack."
}
```

## H – Hands-on
**Worked example.** A college results portal:
- Confidentiality: students see only their own results (login + MFA)
- Integrity: nobody changes marks (audit logs, limited admin access)
- Availability: no crash on results day (load balancing, a backup server)

**Your turn.**
1. Write one example of each CIA element for your banking app.
2. Identify the asset, vulnerability, threat and risk in the hospital story.
3. List 6 controls (2 preventive, 2 detective, 2 corrective) with each one's category.

## J – Summary
- CIA: Confidentiality (secret), Integrity (correct), Availability (accessible).
- Vulnerability = weakness, threat = danger, risk = likelihood × impact.
- Controls: preventive, detective, corrective; technical, managerial, operational, physical.
- Defense in depth: many layers of protection.
## O – What's next
Next lesson: **Threat actors and social engineering**: who attacks, and how people get tricked. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Security basics**

- CIA: Confidentiality · Integrity · Availability
- Risk = Likelihood × Impact
- Vulnerability (kamzori) · Threat (khatra) · Exploit
- Controls: Preventive · Detective · Corrective
- Technical · Managerial · Operational · Physical
- Defense in depth
===cheat-en===
**Security basics**

- CIA: Confidentiality · Integrity · Availability
- Risk = Likelihood × Impact
- Vulnerability (weakness) · Threat (danger) · Exploit
- Controls: Preventive · Detective · Corrective
- Technical · Managerial · Operational · Physical
- Defense in depth
===questions===
Q: Ransomware ne files lock kar di par chori nahi ki. CIA ka kaunsa hissa toota? || Ransomware locked files but didn't steal them. Which part of CIA broke?
- Confidentiality || Confidentiality
- Integrity || Integrity
* Availability || Availability
> Data mil hi nahi raha, yaani availability gayi. || The data can't be accessed, so availability is lost.

Q: Bina patch ka purana software kya kehlata hai? || What is old, unpatched software called?
* Vulnerability || A vulnerability
- Threat actor || A threat actor
- Control || A control
> Yeh kamzori hai jiska faayda threat utha sakta hai. || It's a weakness a threat can exploit.

Q: SIEM ka alert kis type ka control hai? || What type of control is a SIEM alert?
- Preventive || Preventive
* Detective || Detective
- Corrective || Corrective
> Alert hamla rokta nahi, pakadta hai. || An alert doesn't stop an attack; it detects it.

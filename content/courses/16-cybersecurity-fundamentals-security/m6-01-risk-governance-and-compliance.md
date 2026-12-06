---
title: Risk, governance aur compliance (BCP/DR, DPDP, ISO 27001)
type: text
minutes: 15
free: false
---
===hi===
## S – Story: "kitna kharch karein security pe?"
Ek startup ke CEO ne CISO se poocha: "Har tool chahiye? Budget kam hai." CISO ne risk register dikhaya: customer database ka leak hone pe andaaze se ₹50 lakh ka nuksaan, saal mein lagbhag 20% chance → saal ka risk ₹10 lakh. Database encryption + MFA ka kharcha ₹2 lakh. CEO ne turant approve kiya. Security mein paisa **risk ke hisaab se** lagta hai, darr ke hisaab se nahi.

**Is lesson ke baad aap risk ko naap paoge (ALE), risk treatment ke 4 tareeke chun paoge, BCP/DR ke RTO/RPO samjhoge, aur main compliance frameworks pehchaan paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Har risk ko zero karna chahiye na?"},
  {"character": "guru", "mood": "explaining", "say": "Zero risk namumkin hai. Kuch ghatate hain, kuch insurance pe daalte hain, kuch maan lete hain."},
  {"character": "priya", "mood": "surprised", "say": "Maan lete hain?"},
  {"character": "guru", "mood": "happy", "say": "Jab bachav ka kharcha nuksaan se zyada ho. Par likh ke, soch samajh ke."}
 ]
}
```

## A – Analogy: gaadi ka risk
Gaadi chori ho sakti hai. Aap: raat ko na chalao (avoid), insurance lo (transfer), lock + GPS lagao (mitigate), ya purani cycle ke liye kuch na karo (accept). Har risk ka ek tareeka, kharche aur nuksaan dekh ke.

## M – Chunk 1: Risk naapna aur treatment
**Quantitative:**
- **SLE** (Single Loss Expectancy) = Asset value × Exposure factor
- **ARO** (Annual Rate of Occurrence) = saal mein kitni baar
- **ALE** (Annual Loss Expectancy) = SLE × ARO

Example: server ₹10 lakh, hamle mein 50% nuksaan → SLE ₹5 lakh; 2 saal mein ek baar → ARO 0.5; ALE = ₹2.5 lakh/saal. Isse sasta control ho toh lagao.

**Qualitative:** High/Medium/Low, likelihood × impact matrix (heat map).

```mindmap
{
 "center": "Risk treatment",
 "branches": [
  {"label": "Avoid", "children": ["Kaam hi band", "Risky feature launch nahi"]},
  {"label": "Transfer", "children": ["Cyber insurance", "Vendor/outsourcing contract"]},
  {"label": "Mitigate", "children": ["Controls lagao", "MFA, backup, patch"]},
  {"label": "Accept", "children": ["Kharcha > nuksaan", "Management sign-off"]}
 ]
}
```

**Risk register:** har risk, owner, likelihood, impact, control, status. **Residual risk** = controls ke baad bacha risk.

## M – Chunk 2: BCP aur DR
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "BIA: kaunse systems sabse zaroori", "kind": "start"},
  {"id": "b", "label": "RTO: kitni der mein wapas chalna chahiye"},
  {"id": "c", "label": "RPO: kitna data khona chalega (aakhri backup)"},
  {"id": "d", "label": "DR site: hot / warm / cold"},
  {"id": "e", "label": "Test: tabletop exercise, failover drill", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **RPO 1 ghanta** = har ghante backup chahiye. **RTO 4 ghante** = 4 ghante mein system chalu.
- **Hot site:** turant taiyaar (mehnga). **Warm:** kuch ghante. **Cold:** din (sasta).

## M – Chunk 3: Governance aur compliance
| Cheez | Kya hai |
|---|---|
| Policy | Upar se niyam ("sab accounts pe MFA") |
| Standard | Zaroori specifics ("authenticator app") |
| Procedure | Step-by-step kaise |
| Guideline | Salah, zaroori nahi |
| ISO/IEC 27001 | Information security management system (ISMS) ka international standard |
| NIST CSF | Govern, Identify, Protect, Detect, Respond, Recover |
| PCI DSS | Card payment data ke liye |
| SOC 2 | Service companies ka security audit report |
| DPDP Act 2023 (India) | Personal data: consent, purpose, suraksha, breach ki soochna |
| GDPR | EU logon ka personal data |

```callout
{
 "kind": "remember",
 "title": "Third-party risk",
 "body": "Vendor ka breach aapka breach ban sakta hai. Vendor chunne se pehle security questionnaire, SOC 2/ISO report, aur contract mein security clauses (breach notification, audit right) zaroori."
}
```

## H – Hands-on
**Worked example.** Online store ka risk register:
| Risk | Likelihood | Impact | Treatment |
|---|---|---|---|
| Payment data leak | Medium | High | Transfer (PCI-compliant gateway) + mitigate |
| Website DDoS | Medium | Medium | Mitigate (CDN/DDoS protection) |
| Office mein badh | Low | High | Transfer (insurance) + cloud backups |
| Purana blog plugin | High | Low | Avoid (plugin hatao) |

**Aapki baari.**
1. Ek school ke liye 5 risks ka register banao (likelihood, impact, treatment, owner).
2. ALE nikalo: laptop ₹80,000, chori pe 100% nuksaan, saal mein 0.25 baar.
3. Ek clinic ke appointment system ke liye RTO aur RPO tay karo aur kaaran likho.

## J – Summary
- ALE = SLE × ARO; SLE = asset value × exposure factor; qualitative heat map.
- Treatment: avoid, transfer, mitigate, accept; residual risk; risk register.
- BCP/DR: BIA, RTO (kitni der), RPO (kitna data), hot/warm/cold sites, testing.
- Policy → standard → procedure; ISO 27001, NIST CSF, PCI DSS, SOC 2, DPDP Act, GDPR; third-party risk.
## O – Aage kya
Agla lesson: **Cybersecurity careers aur Security+ exam strategy**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "how much should we spend on security?"
A startup CEO asked the CISO: "Do we need every tool? The budget is tight." The CISO showed the risk register: a customer database leak would cost an estimated ₹50 lakh, with about a 20% chance a year → annual risk ₹10 lakh. Database encryption + MFA would cost ₹2 lakh. The CEO approved it at once. Security money goes **by risk**, not by fear.

**After this lesson you'll be able to measure risk (ALE), choose among the 4 risk treatments, understand BCP/DR's RTO and RPO, and recognise the main compliance frameworks.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Shouldn't every risk be reduced to zero?"},
  {"character": "guru", "mood": "explaining", "say": "Zero risk is impossible. Some we reduce, some we insure, some we accept."},
  {"character": "priya", "mood": "surprised", "say": "Accept?"},
  {"character": "guru", "mood": "happy", "say": "When protection costs more than the loss. But in writing, after careful thought."}
 ]
}
```

## A – Analogy: risk to a car
A car could be stolen. You can: not drive at night (avoid), buy insurance (transfer), add a lock + GPS (mitigate), or do nothing for an old bicycle (accept). Each risk gets a treatment, weighing cost against loss.

## M – Chunk 1: Measuring and treating risk
**Quantitative:**
- **SLE** (Single Loss Expectancy) = Asset value × Exposure factor
- **ARO** (Annual Rate of Occurrence) = how often per year
- **ALE** (Annual Loss Expectancy) = SLE × ARO

Example: a ₹10 lakh server, 50% loss in an attack → SLE ₹5 lakh; once every 2 years → ARO 0.5; ALE = ₹2.5 lakh/year. If a control costs less than that, apply it.

**Qualitative:** High/Medium/Low, a likelihood × impact matrix (heat map).

```mindmap
{
 "center": "Risk treatment",
 "branches": [
  {"label": "Avoid", "children": ["Stop the activity", "Don't launch the risky feature"]},
  {"label": "Transfer", "children": ["Cyber insurance", "Vendor/outsourcing contract"]},
  {"label": "Mitigate", "children": ["Apply controls", "MFA, backups, patches"]},
  {"label": "Accept", "children": ["Cost > loss", "Management sign-off"]}
 ]
}
```

**Risk register:** each risk, its owner, likelihood, impact, control and status. **Residual risk** = what's left after controls.

## M – Chunk 2: BCP and DR
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "BIA: which systems matter most", "kind": "start"},
  {"id": "b", "label": "RTO: how soon it must be running again"},
  {"id": "c", "label": "RPO: how much data loss is acceptable (last backup)"},
  {"id": "d", "label": "DR site: hot / warm / cold"},
  {"id": "e", "label": "Test: tabletop exercise, failover drill", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **RPO 1 hour** = backups every hour. **RTO 4 hours** = system running within 4 hours.
- **Hot site:** ready instantly (expensive). **Warm:** a few hours. **Cold:** days (cheap).

## M – Chunk 3: Governance and compliance
| Item | What it is |
|---|---|
| Policy | A top-level rule ("MFA on all accounts") |
| Standard | Mandatory specifics ("authenticator app") |
| Procedure | Step-by-step how |
| Guideline | Advice, not mandatory |
| ISO/IEC 27001 | International standard for an information security management system (ISMS) |
| NIST CSF | Govern, Identify, Protect, Detect, Respond, Recover |
| PCI DSS | For card payment data |
| SOC 2 | A security audit report for service companies |
| DPDP Act 2023 (India) | Personal data: consent, purpose, safeguards, breach notification |
| GDPR | Personal data of people in the EU |

```callout
{
 "kind": "remember",
 "title": "Third-party risk",
 "body": "A vendor's breach can become your breach. Before choosing a vendor: a security questionnaire, their SOC 2/ISO report, and security clauses in the contract (breach notification, right to audit)."
}
```

## H – Hands-on
**Worked example.** An online store's risk register:
| Risk | Likelihood | Impact | Treatment |
|---|---|---|---|
| Payment data leak | Medium | High | Transfer (PCI-compliant gateway) + mitigate |
| Website DDoS | Medium | Medium | Mitigate (CDN/DDoS protection) |
| Office flood | Low | High | Transfer (insurance) + cloud backups |
| Old blog plugin | High | Low | Avoid (remove the plugin) |

**Your turn.**
1. Build a 5-risk register for a school (likelihood, impact, treatment, owner).
2. Work out the ALE: a ₹80,000 laptop, 100% loss if stolen, 0.25 times a year.
3. Set an RTO and RPO for a clinic's appointment system and explain why.

## J – Summary
- ALE = SLE × ARO; SLE = asset value × exposure factor; qualitative heat maps.
- Treatment: avoid, transfer, mitigate, accept; residual risk; risk register.
- BCP/DR: BIA, RTO (how soon), RPO (how much data), hot/warm/cold sites, testing.
- Policy → standard → procedure; ISO 27001, NIST CSF, PCI DSS, SOC 2, DPDP Act, GDPR; third-party risk.
## O – What's next
Next lesson: **Cybersecurity careers and Security+ exam strategy**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Risk + compliance**

- SLE = value × EF · ALE = SLE × ARO
- Avoid · Transfer · Mitigate · Accept
- RTO = kitni der · RPO = kitna data
- Hot · Warm · Cold site
- Policy → Standard → Procedure → Guideline
- ISO 27001 · NIST CSF · PCI DSS · SOC 2 · DPDP · GDPR
===cheat-en===
**Risk + compliance**

- SLE = value × EF · ALE = SLE × ARO
- Avoid · Transfer · Mitigate · Accept
- RTO = how soon · RPO = how much data
- Hot · Warm · Cold site
- Policy → Standard → Procedure → Guideline
- ISO 27001 · NIST CSF · PCI DSS · SOC 2 · DPDP · GDPR
===questions===
Q: SLE ₹4 lakh aur ARO 0.5. ALE kya hai? || SLE is ₹4 lakh and ARO is 0.5. What is the ALE?
- ₹8 lakh || ₹8 lakh
* ₹2 lakh || ₹2 lakh
- ₹4.5 lakh || ₹4.5 lakh
> ALE = SLE × ARO = 4 × 0.5 = ₹2 lakh. || ALE = SLE × ARO = 4 × 0.5 = ₹2 lakh.

Q: Cyber insurance lena kaunsa risk treatment hai? || Buying cyber insurance is which risk treatment?
- Avoid || Avoid
* Transfer || Transfer
- Accept || Accept
> Nuksaan ka bojh insurance company pe daala. || The financial burden shifts to the insurer.

Q: "Zyada se zyada 15 minute ka data kho sakte hain" kis metric se batate hain? || "We can lose at most 15 minutes of data" is expressed by which metric?
- RTO || RTO
* RPO || RPO
- ARO || ARO
> RPO = kitna data loss chalega; RTO = kitni der mein wapas. || RPO = acceptable data loss; RTO = time to recover.

---
title: Threat actors aur social engineering (phishing)
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "CEO" ka urgent WhatsApp
Ek company ke accountant ko WhatsApp aaya, profile photo CEO ki: "Main meeting mein hoon, ek vendor ko turant ₹4.8 lakh transfer karo, baad mein baat karte hain." Accountant ne bhej diya. Number naya tha, CEO ka nahi. Na koi virus, na hacking tool: sirf **jaldi, darr aur authority** ka khel. Zyadatar hamle machine nahi, insaan ko nishana banate hain.

**Is lesson ke baad aap threat actors ke types, social engineering ke tareeke, aur phishing email/message pehchaanne ke red flags bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Hacker toh computer hack karte hain, na?"},
  {"character": "guru", "mood": "explaining", "say": "Aksar insaan ko hack karte hain. Ek bharosemand jhooth, aur log khud password de dete hain."},
  {"character": "priya", "mood": "surprised", "say": "Toh bachein kaise?"},
  {"character": "guru", "mood": "happy", "say": "Rukko, jaancho, doosre raaste se confirm karo. Bas yahi teen."}
 ]
}
```

## A – Analogy: darwaze pe "bijli wala"
Koi uniform mein aata hai: "Meter check karna hai." Aap darwaza khol dete ho. Uniform asli tha ya nakli, check hi nahi kiya. Social engineering yahi hai: bharose ki vardi pehen ke andar aana.

## M – Chunk 1: Threat actors
| Actor | Maksad | Skill / resources |
|---|---|---|
| Nation-state | Jasoosi, infrastructure pe hamla | Bahut zyada |
| Organized crime | Paisa (ransomware, fraud) | Zyada |
| Hacktivist | Vichaardhara, message | Beech mein |
| Insider threat | Badla, paisa, ya galti | Andar ka access |
| Unskilled attacker | Shauk, dikhawa (ready-made tools) | Kam |
| Shadow IT | Bina permission ke tools (galti se risk) | Andar ke log |

**Attack surface:** jitne raaste (email, website, USB, Wi-Fi, vendors), utna zyada khatra.

## M – Chunk 2: Social engineering ke tareeke
```mindmap
{
 "center": "Social engineering",
 "branches": [
  {"label": "Phishing family", "children": ["Phishing: fake email", "Spear phishing: khaas insaan", "Whaling: bade officer", "Smishing (SMS), Vishing (call)"]},
  {"label": "Impersonation", "children": ["Fake CEO / IT support", "BEC: business email compromise", "Pretexting: kahani banana"]},
  {"label": "Physical", "children": ["Tailgating: peeche ghusna", "Shoulder surfing", "Dumpster diving", "Lalach wali USB"]},
  {"label": "Web", "children": ["Typosquatting (g00gle.com)", "Watering hole", "Fake login pages"]}
 ]
}
```

**Psychological triggers:** urgency (abhi karo), authority (boss/bank), darr (account band), lalach (inaam), bharosa (jaana-pehchana naam).

## M – Chunk 3: Phishing ke red flags
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Sender ka asli email/number dekho (naam nahi)", "kind": "start"},
  {"id": "b", "label": "Link pe hover: asli domain kya hai?"},
  {"id": "c", "label": "Urgency, darr, inaam? → ruk jao"},
  {"id": "d", "label": "Password/OTP/paise maange? → kabhi nahi"},
  {"id": "e", "label": "Doosre raaste (known number) se confirm, phir IT ko report", "kind": "end"}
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
 "title": "OTP kabhi share nahi",
 "body": "Bank, IT team ya koi bhi asli company phone/message pe OTP ya password nahi maangti. Maange toh woh fraud hai. India mein cyber fraud ki report 1930 helpline ya cybercrime.gov.in pe kar sakte ho."
}
```

**Organisation ke liye:** security awareness training, phishing simulation, payment ke liye "call-back verification", email filtering (SPF/DKIM/DMARC), aur report karne ka aasaan button.

## H – Hands-on
**Worked example.** Email: "Dear Customer, your SBI account will be blocked in 2 hours. Update KYC: sbi-kyc-update.co/login". Red flags: generic greeting, urgency (2 ghante), domain sbi.co.in nahi, KYC ke liye link. Action: delete + report.

**Aapki baari.**
1. Apne inbox/SMS mein ek spam/phishing message dhoondho (click mat karo) aur 4 red flags likho.
2. Upar ki CEO-WhatsApp story mein kaunse triggers the, aur kaunsa process rok sakta tha?
3. Apne office ya college ke liye 5-line "phishing se bachav" poster ka text likho.

## J – Summary
- Threat actors: nation-state, organized crime, hacktivist, insider, unskilled, shadow IT.
- Social engineering: phishing/spear/whaling/smishing/vishing, impersonation, tailgating, typosquatting.
- Triggers: urgency, authority, darr, lalach.
- Rukko → jaancho → doosre raaste se confirm → report; OTP/password kabhi nahi.
## O – Aage kya
Agla lesson: **Malware aur common attacks**: ransomware, DDoS, password aur web attacks. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the "CEO's" urgent WhatsApp
A company accountant got a WhatsApp message with the CEO's profile photo: "I'm in a meeting, transfer ₹4.8 lakh to a vendor right now, we'll talk later." The accountant sent it. The number was new, not the CEO's. No virus, no hacking tool: just a play on **urgency, fear and authority**. Most attacks target people, not machines.

**After this lesson you'll be able to describe the types of threat actors, the methods of social engineering, and the red flags of phishing emails and messages.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Hackers hack computers, right?"},
  {"character": "guru", "mood": "explaining", "say": "Often they hack people. One believable lie and people hand over passwords themselves."},
  {"character": "priya", "mood": "surprised", "say": "So how do we stay safe?"},
  {"character": "guru", "mood": "happy", "say": "Pause, check, confirm another way. Just those three."}
 ]
}
```

## A – Analogy: the "electricity man" at the door
Someone in uniform says, "I need to check the meter." You open the door. You never checked whether the uniform was real. That's social engineering: walking in wearing a uniform of trust.

## M – Chunk 1: Threat actors
| Actor | Motive | Skill / resources |
|---|---|---|
| Nation-state | Espionage, attacks on infrastructure | Very high |
| Organized crime | Money (ransomware, fraud) | High |
| Hacktivist | Ideology, a message | Medium |
| Insider threat | Revenge, money, or mistakes | Inside access |
| Unskilled attacker | Fun, showing off (ready-made tools) | Low |
| Shadow IT | Unapproved tools (accidental risk) | Insiders |

**Attack surface:** the more ways in (email, website, USB, Wi-Fi, vendors), the greater the risk.

## M – Chunk 2: Social engineering methods
```mindmap
{
 "center": "Social engineering",
 "branches": [
  {"label": "Phishing family", "children": ["Phishing: fake email", "Spear phishing: one target", "Whaling: senior officers", "Smishing (SMS), Vishing (calls)"]},
  {"label": "Impersonation", "children": ["Fake CEO / IT support", "BEC: business email compromise", "Pretexting: a made-up story"]},
  {"label": "Physical", "children": ["Tailgating: following someone in", "Shoulder surfing", "Dumpster diving", "Baited USB drives"]},
  {"label": "Web", "children": ["Typosquatting (g00gle.com)", "Watering hole", "Fake login pages"]}
 ]
}
```

**Psychological triggers:** urgency (do it now), authority (boss/bank), fear (account blocked), greed (a prize), trust (a familiar name).

## M – Chunk 3: Phishing red flags
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Check the real sender address/number (not the name)", "kind": "start"},
  {"id": "b", "label": "Hover over links: what's the real domain?"},
  {"id": "c", "label": "Urgency, fear, a prize? → stop"},
  {"id": "d", "label": "Asks for password/OTP/money? → never"},
  {"id": "e", "label": "Confirm another way (known number), then report to IT", "kind": "end"}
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
 "title": "Never share an OTP",
 "body": "Banks, IT teams and real companies never ask for OTPs or passwords by phone or message. If someone does, it's fraud. In India you can report cyber fraud on the 1930 helpline or at cybercrime.gov.in."
}
```

**For organisations:** security awareness training, phishing simulations, call-back verification for payments, email filtering (SPF/DKIM/DMARC), and an easy report button.

## H – Hands-on
**Worked example.** Email: "Dear Customer, your SBI account will be blocked in 2 hours. Update KYC: sbi-kyc-update.co/login". Red flags: generic greeting, urgency (2 hours), the domain isn't sbi.co.in, a link for KYC. Action: delete + report.

**Your turn.**
1. Find a spam/phishing message in your inbox or SMS (don't click it) and list 4 red flags.
2. In the CEO-WhatsApp story, which triggers were used, and what process could have stopped it?
3. Write the text for a 5-line "avoid phishing" poster for your office or college.

## J – Summary
- Threat actors: nation-state, organized crime, hacktivist, insider, unskilled, shadow IT.
- Social engineering: phishing/spear/whaling/smishing/vishing, impersonation, tailgating, typosquatting.
- Triggers: urgency, authority, fear, greed.
- Pause → check → confirm another way → report; never share OTPs/passwords.
## O – What's next
Next lesson: **Malware and common attacks**: ransomware, DDoS, password and web attacks. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Threats + social engineering**

- Actors: nation-state · crime · hacktivist · insider · unskilled · shadow IT
- Phishing · spear · whaling · smishing · vishing · BEC
- Tailgating · shoulder surfing · typosquatting
- Triggers: urgency · authority · darr · lalach
- Rukko → jaancho → confirm → report
===cheat-en===
**Threats + social engineering**

- Actors: nation-state · crime · hacktivist · insider · unskilled · shadow IT
- Phishing · spear · whaling · smishing · vishing · BEC
- Tailgating · shoulder surfing · typosquatting
- Triggers: urgency · authority · fear · greed
- Pause → check → confirm → report
===questions===
Q: Company ke CFO ko nishana banake bheja gaya khaas phishing email kya kehlata hai? || A phishing email crafted specifically for a company's CFO is called?
- Smishing || Smishing
* Whaling || Whaling
- Tailgating || Tailgating
> Bade officers ko nishana = whaling. || Targeting senior executives = whaling.

Q: Koi ID card ke bina aapke peeche-peeche office gate se ghus gaya. Yeh kya hai? || Someone without an ID card followed you in through the office gate. What is this?
* Tailgating || Tailgating
- Vishing || Vishing
- Typosquatting || Typosquatting
> Kisi ke peeche bina authorization ghusna tailgating hai. || Following someone in without authorization is tailgating.

Q: "Boss" ka urgent message aaye ki turant paise bhejo. Sahi kadam? || An urgent "boss" message says to send money now. The right step?
- Turant bhej do || Send it immediately
* Boss ke jaane-pehchane number pe call karke confirm karo || Call the boss's known number to confirm
- Message forward kar do || Forward the message
> Doosre, bharosemand raaste se verify karna BEC ko rokta hai. || Verifying through a separate trusted channel stops BEC.

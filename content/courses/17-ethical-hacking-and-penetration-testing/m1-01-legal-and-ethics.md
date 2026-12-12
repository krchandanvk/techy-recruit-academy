---
title: Legal aur ethics: permission pehle, test baad mein
type: text
minutes: 13
free: true
---
===hi===
## S – Story: "main to madad kar raha tha"
Ek student ne apne college ki result website pe bina poochhe scan chalaya aur ek bug mila. Usne khush hoke principal ko email kiya: jawab mein college ne cyber cell mein complaint kar di. Niyat achhi thi, par permission nahi thi. Ethical hacker aur attacker mein sabse bada fark tool ya skill nahi: **likhit permission aur scope** hai.

**Is lesson ke baad aap ethical hacking kya hai, pentest ke types, Indian law (IT Act) ka basic, rules of engagement, responsible disclosure aur safe practice labs samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Maine ek site ka bug dhoond liya, bina poochhe!"},
  {"character": "guru", "mood": "surprised", "say": "Bina permission test karna kanoon ke hisaab se apradh ho sakta hai."},
  {"character": "chintu", "mood": "thinking", "say": "To practice kahan karoon?"},
  {"character": "guru", "mood": "explaining", "say": "Apni lab, legal practice platforms, aur bug bounty jo scope dete hain."}
 ]
}
```

## A – Analogy: taala-saaz (locksmith)
Locksmith taala khol sakta hai, par sirf maalik ke kehne pe aur uske ghar ka. Bina poochhe padosi ka taala kholna chori ki koshish hai, chahe saaman na liya ho.

## M – Chunk 1: Pentest kya hai
| Type | Matlab |
|---|---|
| Vulnerability assessment (VA) | Kamzoriyan dhoondna aur list karna |
| Penetration test (PT) | Kamzori ko controlled tareeke se prove karna, impact dikhana |
| Black / grey / white box | Tester ko kitni jaankari di gayi |
| Scope types | Web app, network, mobile, cloud, API |
India mein "VAPT" naam aam hai; CERT-In empanelled auditors bhi audits karte hain.

## M – Chunk 2: Legal basics (India)
- **IT Act 2000** (jaise section 43 aur 66): bina permission computer / data access, damage jaise kaam pe penalty aur saza ho sakti hai.
- **DPDP Act 2023:** personal data ki suraksha; test mein mila data na copy, na share.
- Saaf "main sirf test kar raha tha" bachav nahi.
Ye legal advice nahi: kisi bhi doubt pe company ka legal / compliance team.

## M – Chunk 3: Rules of engagement (RoE)
```mindmap
{
 "center": "Engagement se pehle",
 "branches": [
  {"label": "Likhit permission", "children": ["Authorised signatory", "Contract / SoW"]},
  {"label": "Scope", "children": ["In-scope IPs / URLs", "Out-of-scope list"]},
  {"label": "Rules", "children": ["Time window", "DoS / social engineering allowed?"]},
  {"label": "Contacts", "children": ["Emergency contact", "Stop condition"]},
  {"label": "Data handling", "children": ["Evidence kahan, kitne din", "Delete proof"]}
 ]
}
```

## M – Chunk 4: Responsible disclosure aur practice
- Bug bounty programs (HackerOne, Bugcrowd, Intigriti, company ka apna) ke **scope aur rules** padho; out-of-scope test mat karo.
- Responsible disclosure: private report, fix ka time, public tabhi jab company maane.
- **Legal practice labs:** apni VM lab (Kali + vulnerable VMs), OWASP Juice Shop, DVWA, TryHackMe, Hack The Box, PortSwigger Web Security Academy.

```callout
{"kind": "warning", "title": "Golden rule", "body": "Jo system aapka nahi aur jiski likhit permission nahi, us pe kabhi scan / test nahi. Is course ke saare labs sirf apni lab ya legal practice platforms pe."}
```

## H – Haath se karo
1. VirtualBox / VMware mein Kali Linux aur ek vulnerable VM (jaise Metasploitable ya Juice Shop Docker) ki isolated lab banao.
2. Ek sample RoE / authorization letter ka template likho (scope, time, contacts).
3. Ek bug bounty program ka scope page padho aur in / out of scope list banao.
4. PortSwigger Web Security Academy ya TryHackMe pe free account banao.
5. 5 lines: ethical hacker aur attacker mein fark.

## J – Summary
- VA vs PT; black / grey / white box; VAPT.
- IT Act, DPDP: permission ke bina test = risk.
- RoE: likhit permission, scope, rules, contacts, data handling.
- Responsible disclosure; legal practice labs.

## O – Aage kya
Permission mil gayi. Ab pehla kadam: reconnaissance.
===en===
## S – Story: "I was only trying to help"
A student ran a scan on his college's results website without asking and found a bug. He happily emailed the principal: in reply, the college filed a complaint with the cyber cell. His intentions were good, but he had no permission. The biggest difference between an ethical hacker and an attacker isn't tools or skill: it's **written permission and scope**.

**After this lesson you'll understand what ethical hacking is, the types of pentest, the basics of Indian law (the IT Act), rules of engagement, responsible disclosure and safe practice labs.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I found a bug on a site, without asking!"},
  {"character": "guru", "mood": "surprised", "say": "Testing without permission can be an offence under the law."},
  {"character": "chintu", "mood": "thinking", "say": "So where do I practise?"},
  {"character": "guru", "mood": "explaining", "say": "Your own lab, legal practice platforms, and bug bounties that publish a scope."}
 ]
}
```

## A – Analogy: the locksmith
A locksmith can open locks, but only at the owner's request and only on their house. Opening a neighbour's lock without asking is attempted theft, even if nothing was taken.

## M – Chunk 1: What a pentest is
| Type | Meaning |
|---|---|
| Vulnerability assessment (VA) | Finding and listing weaknesses |
| Penetration test (PT) | Proving a weakness in a controlled way and showing impact |
| Black / grey / white box | How much information the tester is given |
| Scope types | Web app, network, mobile, cloud, API |
In India the name "VAPT" is common; CERT-In empanelled auditors also carry out audits.

## M – Chunk 2: Legal basics (India)
- **IT Act 2000** (e.g. sections 43 and 66): accessing a computer / data without permission, causing damage and similar acts can bring penalties and punishment.
- **DPDP Act 2023:** protecting personal data; data found during testing is never copied or shared.
- "I was only testing" is not a defence.
This isn't legal advice: for any doubt, ask the company's legal / compliance team.

## M – Chunk 3: Rules of engagement (RoE)
```mindmap
{
 "center": "Before an engagement",
 "branches": [
  {"label": "Written permission", "children": ["Authorised signatory", "Contract / SoW"]},
  {"label": "Scope", "children": ["In-scope IPs / URLs", "Out-of-scope list"]},
  {"label": "Rules", "children": ["Time window", "DoS / social engineering allowed?"]},
  {"label": "Contacts", "children": ["Emergency contact", "Stop condition"]},
  {"label": "Data handling", "children": ["Where evidence goes, how long", "Proof of deletion"]}
 ]
}
```

## M – Chunk 4: Responsible disclosure and practice
- Read bug bounty programmes' (HackerOne, Bugcrowd, Intigriti, a company's own) **scope and rules**; never test out of scope.
- Responsible disclosure: a private report, time to fix, public only once the company agrees.
- **Legal practice labs:** your own VM lab (Kali + vulnerable VMs), OWASP Juice Shop, DVWA, TryHackMe, Hack The Box, PortSwigger Web Security Academy.

```callout
{"kind": "warning", "title": "The golden rule", "body": "Never scan / test a system that isn't yours and that you have no written permission for. Every lab in this course is only on your own lab or legal practice platforms."}
```

## H – Hands-on
1. Build an isolated lab in VirtualBox / VMware with Kali Linux and a vulnerable VM (e.g. Metasploitable or Juice Shop in Docker).
2. Write a sample RoE / authorization letter template (scope, time, contacts).
3. Read a bug bounty programme's scope page and list what's in / out of scope.
4. Create a free account on PortSwigger Web Security Academy or TryHackMe.
5. In 5 lines: the difference between an ethical hacker and an attacker.

## J – Summary
- VA vs PT; black / grey / white box; VAPT.
- IT Act, DPDP: testing without permission = risk.
- RoE: written permission, scope, rules, contacts, data handling.
- Responsible disclosure; legal practice labs.

## O – What's next
Permission granted. Now the first step: reconnaissance.
===cheat-hi===
**Legal aur ethics**

- VA (dhoondo) vs PT (prove karo) · black / grey / white box
- Likhit permission + scope = ethical; bina permission = risk
- IT Act 2000 · DPDP Act 2023
- RoE: scope · time window · allowed tests · contacts · data handling
- Bug bounty: scope padho · responsible disclosure
- Practice: apni lab · Juice Shop · DVWA · TryHackMe · HTB · PortSwigger
===cheat-en===
**Legal and ethics**

- VA (find) vs PT (prove) · black / grey / white box
- Written permission + scope = ethical; no permission = risk
- IT Act 2000 · DPDP Act 2023
- RoE: scope · time window · allowed tests · contacts · data handling
- Bug bounty: read the scope · responsible disclosure
- Practice: your own lab · Juice Shop · DVWA · TryHackMe · HTB · PortSwigger
===questions===
Q: Pentest shuru karne se pehle sabse zaroori? || The most important thing before starting a pentest?
- Sabse naya tool || The newest tool
* Likhit permission aur clear scope || Written permission and a clear scope
- Fast internet || Fast internet
> Permission aur scope hi ethical aur illegal ka fark hai. || Permission and scope are the difference between ethical and illegal.

Q: Bug bounty mein ek subdomain out-of-scope list mein hai. Kya karein? || A subdomain is on a bug bounty's out-of-scope list. What do you do?
* Us pe test mat karo || Don't test it
- Chupke se test karo || Test it quietly
- Sirf raat ko test karo || Test it only at night
> Scope ke bahar test program rules aur kanoon todta hai. || Testing outside scope breaks the programme rules and the law.

Q: Practice ke liye sahi jagah? || The right place to practise?
- College ki website || The college website
* Apni isolated lab ya legal platforms (Juice Shop, TryHackMe) || Your own isolated lab or legal platforms (Juice Shop, TryHackMe)
- Kisi bhi random site || Any random site
> Practice sirf jahan permission ho. || Practise only where you have permission.

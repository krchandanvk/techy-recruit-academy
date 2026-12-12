---
title: Reconnaissance: target ko samajhna
type: text
minutes: 13
free: false
---
===hi===
## S – Story: bhoola hua subdomain
Ek bank ke authorised pentest mein main website mazboot thi. Tester ne recon mein certificate transparency logs se ek purana subdomain `test-old.` dhoondha jo 3 saal se kisi ko yaad nahi tha: purana software, default login page. Asli risk wahan tha. Recon mein jitna time, utne behtar findings.

**Is lesson ke baad aap passive vs active recon, OSINT, DNS / subdomain enumeration, tech fingerprinting aur recon notes banana seekhoge.**

## A – Analogy: detective ka homework
Detective seedha suspect ke ghar nahi ghus jaata. Pehle naksha, aane-jaane wale, purane records dekhta hai. Recon wahi homework hai.

## M – Chunk 1: Passive vs active
| Type | Matlab | Example |
|---|---|---|
| Passive | Target ko touch kiye bina public info | WHOIS, DNS records, search engines, cert logs, job posts |
| Active | Target se seedha interaction | Port scan, directory brute force, banner grabbing |
Active recon sirf scope aur permission ke andar.

## M – Chunk 2: OSINT sources
```mindmap
{
 "center": "OSINT",
 "branches": [
  {"label": "Domains", "children": ["WHOIS", "DNS (A, MX, TXT)", "crt.sh cert logs"]},
  {"label": "Search", "children": ["Google dorks (site:, filetype:)", "Wayback Machine"]},
  {"label": "Code", "children": ["Public GitHub repos", "Leaked config check"]},
  {"label": "People / tech", "children": ["Job posts se tech stack", "Company LinkedIn"]}
 ]
}
```
People OSINT (employees ke personal details) sirf tab jab social engineering scope mein ho, aur privacy ka dhyaan.

## M – Chunk 3: Subdomains aur tech
```bash
# Apne authorised target / lab domain ke liye
whois example.com
dig example.com ANY +noall +answer
subfinder -d example.com -silent > subs.txt
httpx -l subs.txt -title -tech-detect -status-code
```
- Wappalyzer / whatweb: CMS, framework, server versions.
- robots.txt, sitemap.xml, JS files mein endpoints.

## M – Chunk 4: Recon notes
- Ek structured sheet: asset, IP, ports (baad mein), tech, notes, risk guess.
- Scope se match: har asset in-scope hai? Doubt ho to client se poochho.
- Screenshots aur timestamps rakho (report ke liye).

```callout
{"kind": "tip", "title": "Attack surface", "body": "Recon ka goal 'attack surface' map karna: saare entry points. Bhoole hue subdomains, purane APIs, staging sites aur exposed admin panels aksar sabse kamzor hote hain."}
```

## H – Haath se karo
1. Apni lab / ek bug bounty in-scope domain ke liye WHOIS aur DNS records nikaalo.
2. crt.sh se subdomains dhoondo aur list banao.
3. httpx / whatweb se live hosts aur technologies note karo.
4. Wayback Machine se purane URLs dekho.
5. Recon sheet banao (asset, tech, notes, in-scope?).

## J – Summary
- Passive (bina touch) vs active (scope ke andar).
- OSINT: WHOIS, DNS, cert logs, dorks, Wayback, GitHub, job posts.
- Subdomain enumeration, tech fingerprinting.
- Structured recon notes, scope check, evidence.

## O – Aage kya
Targets mil gaye: ab scanning se ports aur services.
===en===
## S – Story: the forgotten subdomain
In an authorised pentest of a bank, the main website was solid. During recon the tester used certificate transparency logs to find an old subdomain, `test-old.`, that nobody had remembered for 3 years: old software, a default login page. That's where the real risk was. The more time in recon, the better the findings.

**After this lesson you'll learn passive vs active recon, OSINT, DNS / subdomain enumeration, tech fingerprinting and keeping recon notes.**

## A – Analogy: a detective's homework
A detective doesn't barge straight into a suspect's house. First come the map, the comings and goings, the old records. Recon is that homework.

## M – Chunk 1: Passive vs active
| Type | Meaning | Example |
|---|---|---|
| Passive | Public info without touching the target | WHOIS, DNS records, search engines, cert logs, job posts |
| Active | Direct interaction with the target | Port scans, directory brute forcing, banner grabbing |
Active recon only within scope and with permission.

## M – Chunk 2: OSINT sources
```mindmap
{
 "center": "OSINT",
 "branches": [
  {"label": "Domains", "children": ["WHOIS", "DNS (A, MX, TXT)", "crt.sh cert logs"]},
  {"label": "Search", "children": ["Google dorks (site:, filetype:)", "Wayback Machine"]},
  {"label": "Code", "children": ["Public GitHub repos", "Checking for leaked config"]},
  {"label": "People / tech", "children": ["Tech stack from job posts", "Company LinkedIn"]}
 ]
}
```
People OSINT (employees' personal details) only when social engineering is in scope, and with care for privacy.

## M – Chunk 3: Subdomains and tech
```bash
# For your authorised target / lab domain
whois example.com
dig example.com ANY +noall +answer
subfinder -d example.com -silent > subs.txt
httpx -l subs.txt -title -tech-detect -status-code
```
- Wappalyzer / whatweb: CMS, framework, server versions.
- Endpoints in robots.txt, sitemap.xml and JS files.

## M – Chunk 4: Recon notes
- A structured sheet: asset, IP, ports (later), tech, notes, risk guess.
- Match against scope: is every asset in scope? When in doubt, ask the client.
- Keep screenshots and timestamps (for the report).

```callout
{"kind": "tip", "title": "Attack surface", "body": "Recon's goal is to map the 'attack surface': every entry point. Forgotten subdomains, old APIs, staging sites and exposed admin panels are often the weakest."}
```

## H – Hands-on
1. Pull WHOIS and DNS records for your lab / an in-scope bug bounty domain.
2. Find subdomains with crt.sh and make a list.
3. Note live hosts and technologies with httpx / whatweb.
4. Look at old URLs in the Wayback Machine.
5. Build a recon sheet (asset, tech, notes, in scope?).

## J – Summary
- Passive (no touching) vs active (within scope).
- OSINT: WHOIS, DNS, cert logs, dorks, Wayback, GitHub, job posts.
- Subdomain enumeration, tech fingerprinting.
- Structured recon notes, scope checks, evidence.

## O – What's next
Targets found: now scanning for ports and services.
===cheat-hi===
**Recon**

- Passive (WHOIS, DNS, crt.sh, dorks, Wayback) vs active (scope ke andar)
- subfinder / crt.sh → httpx / whatweb
- robots.txt · sitemap · JS endpoints
- Job posts → tech stack · GitHub leaks
- Recon sheet: asset · tech · in-scope? · evidence
===cheat-en===
**Recon**

- Passive (WHOIS, DNS, crt.sh, dorks, Wayback) vs active (within scope)
- subfinder / crt.sh → httpx / whatweb
- robots.txt · sitemap · JS endpoints
- Job posts → tech stack · GitHub leaks
- Recon sheet: asset · tech · in scope? · evidence
===questions===
Q: Certificate transparency logs (crt.sh) se kya milta hai? || What do certificate transparency logs (crt.sh) give you?
* Domain ke subdomains (jinke SSL certificates bane) || A domain's subdomains (those with issued SSL certificates)
- Passwords || Passwords
- Firewall rules || Firewall rules
> Cert logs public hote hain aur subdomains dikhate hain. || Cert logs are public and reveal subdomains.

Q: Kaunsa active recon hai? || Which one is active recon?
- WHOIS lookup || A WHOIS lookup
- Wayback Machine dekhna || Checking the Wayback Machine
* Target pe port scan || A port scan on the target
> Port scan target se seedha baat karta hai. || A port scan interacts with the target directly.

Q: Recon mein mila asset scope list mein nahi hai. Kya karein? || An asset found in recon isn't on the scope list. What do you do?
- Test kar lo || Test it anyway
* Client se confirm karo, tab tak test nahi || Confirm with the client; don't test until then
- Ignore karke report mein likho ki hack kiya || Ignore it and report that you hacked it
> Doubt ho to scope confirm karo. || When in doubt, confirm the scope.

---
title: OWASP Top 10: web app ki badi kamzoriyan
type: text
minutes: 15
free: false
---
===hi===
## S – Story: URL mein ek number badla
Ek food-delivery app mein `/api/orders/1045` kholne pe apna order dikhta tha. Ek bug bounty researcher ne (program scope ke andar) apne do test accounts se check kiya: number badalne pe doosre account ka order, address aur phone dikh gaya. Ye **Broken Access Control** tha: OWASP list mein pehle number pe. Fix: server pe har request mein check ki order isi user ka hai.

**Is lesson ke baad aap OWASP Top 10 categories, har ek ka simple example, Burp Suite se web traffic samajhna, aur har kamzori ka fix samjhoge.**

## A – Analogy: hotel ke kamre
Room card se sirf apna kamra khulna chahiye. Agar card pe room number badal ke kisi ka bhi kamra khul jaaye, galti card system (server) ki hai, mehmaan ki nahi.

## M – Chunk 1: OWASP Top 10 (2021 list ke categories)
| # | Category | Simple example |
|---|---|---|
| A01 | Broken Access Control | ID badal ke doosre ka data (IDOR) |
| A02 | Cryptographic Failures | Passwords plain text, HTTP pe login |
| A03 | Injection | SQL / command injection, XSS |
| A04 | Insecure Design | Rate limit ke bina OTP |
| A05 | Security Misconfiguration | Default creds, debug mode on |
| A06 | Vulnerable Components | Purani library with known CVE |
| A07 | Identification & Auth Failures | Weak passwords, session fixation |
| A08 | Software & Data Integrity Failures | Unsigned updates, unsafe deserialization |
| A09 | Logging & Monitoring Failures | Attack ka koi log / alert nahi |
| A10 | SSRF | Server se internal URLs fetch karwana |
OWASP list samay ke saath update hoti hai: latest version owasp.org pe dekho.

## M – Chunk 2: Burp Suite workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Browser → Burp proxy (lab app)", "kind": "start"},
  {"id": "b", "label": "Site map: saare requests"},
  {"id": "c", "label": "Repeater: ek request badal ke dobara bhejo"},
  {"id": "d", "label": "Response compare: kya access mila jo nahi milna chahiye?"},
  {"id": "e", "label": "Evidence: request + response screenshot", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 3: Top issues ke fix
- **Access control:** har request pe server-side ownership / role check; deny by default.
- **Injection:** parameterized queries / ORM; output encoding (XSS); input validation.
- **Auth:** MFA, rate limiting, secure session cookies (HttpOnly, Secure, SameSite).
- **Misconfig:** debug off, default creds hatao, security headers (CSP, HSTS).
- **Components:** dependency scanning (npm audit, Dependabot), patching.

## M – Chunk 4: Practice
- OWASP Juice Shop (har category ke challenges), DVWA.
- PortSwigger Web Security Academy: free labs + explanations.
- OWASP Web Security Testing Guide (WSTG) checklist.

```callout
{"kind": "tip", "title": "IDOR test ka sahi tareeka", "body": "Hamesha do apne test accounts (A aur B) banao. A ke session se B ka resource access karne ki koshish karo. Kabhi kisi asli user ka data mat kholo ya save karo."}
```

## H – Haath se karo
1. Juice Shop Docker mein chalao aur Burp proxy set karo.
2. Ek Broken Access Control challenge solve karo (do test accounts).
3. Ek injection aur ek XSS challenge PortSwigger / Juice Shop pe.
4. Har ek ke liye: kya hua, impact, fix (developer ki bhasha mein) likho.
5. OWASP Top 10 ka apna 1-page cheat sheet banao.

## J – Summary
- 10 categories: access control, crypto, injection, design, misconfig, components, auth, integrity, logging, SSRF.
- Burp: proxy, site map, Repeater, evidence.
- Fixes: server-side checks, parameterized queries, encoding, MFA, headers, patching.
- Practice: Juice Shop, DVWA, PortSwigger, WSTG.

## O – Aage kya
Lab mein kamzori ko prove karna: exploitation aur post-exploitation basics.
===en===
## S – Story: one number changed in a URL
In a food-delivery app, opening `/api/orders/1045` showed your own order. A bug bounty researcher checked (within the programme's scope) with two of his own test accounts: changing the number showed the other account's order, address and phone. This was **Broken Access Control**: number one on the OWASP list. The fix: check on the server, on every request, that the order belongs to this user.

**After this lesson you'll understand the OWASP Top 10 categories, a simple example of each, understanding web traffic with Burp Suite, and the fix for each weakness.**

## A – Analogy: hotel rooms
A room card should open only your own room. If changing the room number on the card opens anyone's room, the fault is the card system's (the server's), not the guest's.

## M – Chunk 1: The OWASP Top 10 (categories of the 2021 list)
| # | Category | Simple example |
|---|---|---|
| A01 | Broken Access Control | Changing an ID to see someone else's data (IDOR) |
| A02 | Cryptographic Failures | Passwords in plain text, login over HTTP |
| A03 | Injection | SQL / command injection, XSS |
| A04 | Insecure Design | OTPs without rate limiting |
| A05 | Security Misconfiguration | Default creds, debug mode on |
| A06 | Vulnerable Components | An old library with a known CVE |
| A07 | Identification & Auth Failures | Weak passwords, session fixation |
| A08 | Software & Data Integrity Failures | Unsigned updates, unsafe deserialization |
| A09 | Logging & Monitoring Failures | No log / alert for an attack |
| A10 | SSRF | Making the server fetch internal URLs |
The OWASP list is updated over time: check the latest version on owasp.org.

## M – Chunk 2: The Burp Suite workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Browser → Burp proxy (lab app)", "kind": "start"},
  {"id": "b", "label": "Site map: every request"},
  {"id": "c", "label": "Repeater: change one request and resend"},
  {"id": "d", "label": "Compare responses: did you get access you shouldn't?"},
  {"id": "e", "label": "Evidence: request + response screenshot", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 3: Fixes for the top issues
- **Access control:** server-side ownership / role checks on every request; deny by default.
- **Injection:** parameterized queries / an ORM; output encoding (XSS); input validation.
- **Auth:** MFA, rate limiting, secure session cookies (HttpOnly, Secure, SameSite).
- **Misconfig:** debug off, remove default creds, security headers (CSP, HSTS).
- **Components:** dependency scanning (npm audit, Dependabot), patching.

## M – Chunk 4: Practice
- OWASP Juice Shop (challenges for every category), DVWA.
- PortSwigger Web Security Academy: free labs + explanations.
- The OWASP Web Security Testing Guide (WSTG) checklist.

```callout
{"kind": "tip", "title": "The right way to test IDOR", "body": "Always create two of your own test accounts (A and B). From A's session, try to access B's resource. Never open or save a real user's data."}
```

## H – Hands-on
1. Run Juice Shop in Docker and set up the Burp proxy.
2. Solve a Broken Access Control challenge (two test accounts).
3. One injection and one XSS challenge on PortSwigger / Juice Shop.
4. For each: write what happened, the impact and the fix (in a developer's language).
5. Make your own 1-page OWASP Top 10 cheat sheet.

## J – Summary
- 10 categories: access control, crypto, injection, design, misconfig, components, auth, integrity, logging, SSRF.
- Burp: proxy, site map, Repeater, evidence.
- Fixes: server-side checks, parameterized queries, encoding, MFA, headers, patching.
- Practice: Juice Shop, DVWA, PortSwigger, WSTG.

## O – What's next
Proving a weakness in the lab: exploitation and post-exploitation basics.
===cheat-hi===
**OWASP Top 10**

- A01 Access Control · A02 Crypto · A03 Injection · A04 Design · A05 Misconfig
- A06 Components · A07 Auth · A08 Integrity · A09 Logging · A10 SSRF
- Burp: proxy → site map → Repeater → evidence
- IDOR test: apne do test accounts
- Fix: server-side checks · parameterized queries · encoding · MFA · headers · patching
- Practice: Juice Shop · DVWA · PortSwigger · WSTG
===cheat-en===
**OWASP Top 10**

- A01 Access Control · A02 Crypto · A03 Injection · A04 Design · A05 Misconfig
- A06 Components · A07 Auth · A08 Integrity · A09 Logging · A10 SSRF
- Burp: proxy → site map → Repeater → evidence
- IDOR testing: two of your own test accounts
- Fixes: server-side checks · parameterized queries · encoding · MFA · headers · patching
- Practice: Juice Shop · DVWA · PortSwigger · WSTG
===questions===
Q: URL mein ID badalne pe doosre user ka data dikhe. Kaunsi category? || Changing an ID in the URL shows another user's data. Which category?
* Broken Access Control (IDOR) || Broken Access Control (IDOR)
- Logging failure || A logging failure
- SSRF || SSRF
> Server ownership check nahi kar raha. || The server isn't checking ownership.

Q: SQL injection ka sabse sahi fix? || The best fix for SQL injection?
- Error messages chhupana || Hiding error messages
* Parameterized queries / prepared statements || Parameterized queries / prepared statements
- Bada password || A longer password
> Data aur query alag rehte hain. || Data and query stay separate.

Q: Burp mein ek request badal ke dobara bhejne ka tool? || The Burp tool for modifying and resending one request?
- Site map || Site map
* Repeater || Repeater
- Decoder || Decoder
> Repeater manual testing ke liye. || Repeater is for manual testing.

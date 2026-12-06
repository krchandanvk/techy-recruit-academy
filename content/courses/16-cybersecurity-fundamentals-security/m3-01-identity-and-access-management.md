---
title: Identity aur access management: authentication, MFA, least privilege
type: text
minutes: 14
free: false
---
===hi===
## S – Story: chhod chuke employee ka account
Ek employee ne company chhodi, par uska email aur VPN account 4 mahine tak chalu raha. Kisi ne uska purana password (jo ek doosri site ke leak mein tha) use karke VPN se andar login kar liya. Agar **offboarding** pe account turant band hota, ya MFA laga hota, toh yeh darwaza khula hi nahi rehta.

**Is lesson ke baad aap AAA framework, authentication factors, MFA, SSO aur access control models samjha paoge, aur joiner-mover-leaver process bana paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Strong password hai, phir MFA kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Password leak ho sakta hai. MFA mein doosri cheez bhi chahiye: phone ya fingerprint."},
  {"character": "chintu", "mood": "surprised", "say": "Toh password chori hone pe bhi safe?"},
  {"character": "guru", "mood": "happy", "say": "Zyadatar haan. Isliye MFA sabse sasta, sabse mazboot control hai."}
 ]
}
```

## A – Analogy: bank locker room
Locker room mein jaane ke liye: register mein naam (identification), signature + chaabi (authentication), sirf apna locker khol sakte ho (authorization), aur entry register mein time likha jaata hai (accounting).

## M – Chunk 1: AAA aur authentication factors
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Identification: main kaun (username)", "kind": "start"},
  {"id": "b", "label": "Authentication: saabit karo (password + OTP)"},
  {"id": "c", "label": "Authorization: kya kar sakte ho"},
  {"id": "d", "label": "Accounting: kya kiya (logs)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

| Factor | Matlab | Example |
|---|---|---|
| Something you know | Jo aap jaante ho | Password, PIN |
| Something you have | Jo aapke paas hai | Phone app OTP, security key |
| Something you are | Jo aap ho | Fingerprint, face |
| Somewhere you are | Location | Office network, country |

**MFA = alag-alag type ke 2+ factors.** Password + PIN = ek hi type, MFA nahi. Sabse mazboot: authenticator app ya hardware security key / passkeys; SMS OTP se behtar.

## M – Chunk 2: SSO, federation, passwords
```mindmap
{
 "center": "Identity",
 "branches": [
  {"label": "SSO", "children": ["Ek login, kai apps", "SAML, OAuth/OpenID Connect", "Offboarding ek jagah se"]},
  {"label": "Passwords", "children": ["Lamba passphrase > complex chhota", "Har site alag", "Password manager"]},
  {"label": "Passwordless", "children": ["Passkeys", "Biometrics + device"]},
  {"label": "Privileged access (PAM)", "children": ["Admin accounts alag", "Just-in-time access", "Session recording"]}
 ]
}
```

## M – Chunk 3: Access control models aur lifecycle
| Model | Kaise | Example |
|---|---|---|
| RBAC (role-based) | Role ke hisaab se permission | "HR" role ko HR system |
| ABAC (attribute-based) | Attributes: department, time, location | Sirf office hours, sirf India se |
| DAC (discretionary) | Owner tay karta hai | Google Drive file share |
| MAC (mandatory) | Labels/clearance (Secret, Top Secret) | Military |
| Rule-based | Fix rules | Firewall rules |

**Joiner-Mover-Leaver:**
- **Joiner:** role ke hisaab se access, MFA setup
- **Mover:** naye role ka access do, **purana hatao** (privilege creep rokna)
- **Leaver:** last working day pe sab accounts band, devices wapas

```callout
{
 "kind": "tip",
 "title": "Access review",
 "body": "Har 3-6 mahine managers se confirm karwao ki unki team ke paas sahi access hai. Purane, faltu access hi aksar hamle ka raasta bante hain."
}
```

## H – Hands-on
**Worked example.** Ek employee Sales se Marketing gaya. Sahi kadam: marketing tools ka access do, CRM ka edit access hatao (sirf zaroorat ho toh read), manager se approval, sab ticket mein record.

**Aapki baari.**
1. Apne 3 sabse zaroori accounts (email, bank, social) pe MFA on karo; jahan ho sake authenticator app.
2. Ek 20 logon ki company ke liye joiner-mover-leaver checklist (har ek mein 4 points) likho.
3. 4 situations likho aur har ek ke liye access control model chuno.

## J – Summary
- AAA: identification → authentication → authorization → accounting.
- Factors: know, have, are, where; MFA = alag types ke 2+ factors.
- SSO, password manager, passkeys; admin access PAM se.
- RBAC, ABAC, DAC, MAC, rule-based; joiner-mover-leaver + regular access review.
## O – Aage kya
Agla module: **Cryptography basics**: encryption, hashing, certificates. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the ex-employee's account
An employee left the company, but his email and VPN account stayed active for 4 months. Someone used his old password (exposed in another site's leak) to log in through the VPN. Had the account been disabled at **offboarding**, or had MFA been on, that door would never have been open.

**After this lesson you'll be able to explain the AAA framework, authentication factors, MFA, SSO and access control models, and set up a joiner-mover-leaver process.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I have a strong password. Why MFA?"},
  {"character": "guru", "mood": "explaining", "say": "Passwords can leak. MFA also needs a second thing: your phone or fingerprint."},
  {"character": "chintu", "mood": "surprised", "say": "So I'm safe even if the password is stolen?"},
  {"character": "guru", "mood": "happy", "say": "Mostly, yes. That's why MFA is the cheapest, strongest control."}
 ]
}
```

## A – Analogy: the bank locker room
To enter the locker room: your name in the register (identification), signature + key (authentication), you can open only your locker (authorization), and the entry register records the time (accounting).

## M – Chunk 1: AAA and authentication factors
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Identification: who I am (username)", "kind": "start"},
  {"id": "b", "label": "Authentication: prove it (password + OTP)"},
  {"id": "c", "label": "Authorization: what you may do"},
  {"id": "d", "label": "Accounting: what you did (logs)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

| Factor | Meaning | Example |
|---|---|---|
| Something you know | What you know | Password, PIN |
| Something you have | What you have | Authenticator app OTP, security key |
| Something you are | What you are | Fingerprint, face |
| Somewhere you are | Location | Office network, country |

**MFA = 2+ factors of different types.** Password + PIN = the same type, not MFA. Strongest: an authenticator app or hardware security key / passkeys; better than SMS OTP.

## M – Chunk 2: SSO, federation, passwords
```mindmap
{
 "center": "Identity",
 "branches": [
  {"label": "SSO", "children": ["One login, many apps", "SAML, OAuth/OpenID Connect", "Offboarding from one place"]},
  {"label": "Passwords", "children": ["Long passphrase > short complex", "Different for every site", "Password manager"]},
  {"label": "Passwordless", "children": ["Passkeys", "Biometrics + device"]},
  {"label": "Privileged access (PAM)", "children": ["Separate admin accounts", "Just-in-time access", "Session recording"]}
 ]
}
```

## M – Chunk 3: Access control models and lifecycle
| Model | How | Example |
|---|---|---|
| RBAC (role-based) | Permissions by role | The "HR" role gets the HR system |
| ABAC (attribute-based) | Attributes: department, time, location | Office hours only, India only |
| DAC (discretionary) | The owner decides | Sharing a Google Drive file |
| MAC (mandatory) | Labels/clearance (Secret, Top Secret) | Military |
| Rule-based | Fixed rules | Firewall rules |

**Joiner-Mover-Leaver:**
- **Joiner:** access by role, MFA set up
- **Mover:** grant the new role's access, **remove the old** (prevent privilege creep)
- **Leaver:** disable all accounts on the last working day, collect devices

```callout
{
 "kind": "tip",
 "title": "Access reviews",
 "body": "Every 3-6 months, have managers confirm their team has the right access. Old, unneeded access is often the attacker's way in."
}
```

## H – Hands-on
**Worked example.** An employee moves from Sales to Marketing. Right steps: grant marketing tools, remove CRM edit access (read only if needed), get manager approval, record it all in a ticket.

**Your turn.**
1. Turn on MFA for your 3 most important accounts (email, bank, social), using an authenticator app where possible.
2. Write a joiner-mover-leaver checklist (4 points each) for a 20-person company.
3. Write 4 situations and pick an access control model for each.

## J – Summary
- AAA: identification → authentication → authorization → accounting.
- Factors: know, have, are, where; MFA = 2+ factors of different types.
- SSO, password managers, passkeys; admin access through PAM.
- RBAC, ABAC, DAC, MAC, rule-based; joiner-mover-leaver + regular access reviews.
## O – What's next
Next module: **Cryptography basics**: encryption, hashing, certificates. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**IAM**

- AAA: identify → authenticate → authorize → account
- Know · Have · Are · Where
- MFA = alag types; app/security key > SMS
- SSO (SAML, OIDC) · PAM · passkeys
- RBAC · ABAC · DAC · MAC
- Joiner · Mover (purana hatao) · Leaver (turant band)
===cheat-en===
**IAM**

- AAA: identify → authenticate → authorize → account
- Know · Have · Are · Where
- MFA = different types; app/security key > SMS
- SSO (SAML, OIDC) · PAM · passkeys
- RBAC · ABAC · DAC · MAC
- Joiner · Mover (remove old) · Leaver (disable at once)
===questions===
Q: In mein se MFA kaun sa hai? || Which of these is MFA?
- Password + security question || Password + security question
* Password + authenticator app ka code || Password + an authenticator app code
- Do alag passwords || Two different passwords
> MFA ke liye alag types chahiye: know + have. || MFA needs different types: know + have.

Q: Employee ne department badla par purana access bhi bacha raha. Isse kya kehte hain? || An employee changed departments but kept their old access. What's this called?
* Privilege creep || Privilege creep
- Tailgating || Tailgating
- Non-repudiation || Non-repudiation
> Mover process mein purana access hatana zaroori hai. || The mover process must remove old access.

Q: "Sirf office hours mein aur sirf India se login" kis model ka example hai? || "Login only during office hours and only from India" is an example of which model?
- DAC || DAC
* ABAC || ABAC
- MAC || MAC
> Time aur location attributes hain, isliye ABAC. || Time and location are attributes, so it's ABAC.

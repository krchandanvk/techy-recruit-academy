---
title: Identity aur security: Microsoft Entra ID
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ek password, poori company
Ek company ke IT admin ka password phishing email se chura liya gaya. Usi password se attacker ne Azure portal kholi aur VMs pe crypto-mining chalayi: ek raat mein lakhon ka bill. Agar MFA hota, ya Conditional Access "naye desh se login" rok deta, to sirf password kaafi na hota. Cloud mein identity hi naya darwaza hai.

**Is lesson ke baad aap Microsoft Entra ID, authentication vs authorization, MFA, SSO, Conditional Access, passwordless, RBAC, Zero Trust, defense in depth aur Microsoft Defender for Cloud samjhoge.**

## A – Analogy: society ka gate
Gate pe guard pehchaan check karta hai (authentication), phir register dekhta hai ki aap kis flat mein ja sakte ho (authorization). Raat ko anjaan gaadi ho to extra sawaal (Conditional Access).

## M – Chunk 1: Entra ID basics
- **Microsoft Entra ID** (pehle Azure Active Directory): cloud identity service: users, groups, apps, devices.
- **Authentication (AuthN):** aap kaun ho? (password, MFA)
- **Authorization (AuthZ):** aap kya kar sakte ho? (roles, permissions)
- **SSO:** ek login se kai apps.
- **External identities:** partners / customers (B2B, B2C) ko access.
- **Entra Domain Services:** purane apps ke liye domain join, LDAP (managed).

## M – Chunk 2: Strong authentication
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User login try", "kind": "start"},
  {"id": "b", "label": "Conditional Access: kaun, kahan se, kaunsa device, kitna risk?", "kind": "decision"},
  {"id": "c", "label": "MFA maango (app, OTP, passkey)"},
  {"id": "d", "label": "Access mila"},
  {"id": "e", "label": "Block", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Risk / naya"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "Mana jagah"}
 ]
}
```
- **MFA:** kuch jo aap jaante ho + kuch jo aapke paas hai + kuch jo aap ho.
- **Passwordless:** Windows Hello for Business, Microsoft Authenticator, FIDO2 security keys / passkeys.

## M – Chunk 3: Azure RBAC
| Built-in role | Kya kar sakta |
|---|---|
| Owner | Sab kuch + doosron ko access dena |
| Contributor | Resources bana / badal sakta, access nahi de sakta |
| Reader | Sirf dekh sakta |
| User Access Administrator | Sirf access manage |
Scope: management group → subscription → resource group → resource (upar diya role neeche inherit). Principle: **least privilege**.

```callout
{"kind": "remember", "title": "Zero Trust", "body": "Zero Trust ke 3 niyam: explicitly verify (har request check), least privilege access, assume breach (maan ke chalo ki hamla ho sakta hai, damage seemit rakho)."}
```

## M – Chunk 4: Defense in depth aur Defender for Cloud
```mindmap
{
 "center": "Defense in depth",
 "branches": [
  {"label": "Physical", "children": ["Data centre security"]},
  {"label": "Identity & access", "children": ["MFA, RBAC"]},
  {"label": "Perimeter", "children": ["DDoS protection, firewall"]},
  {"label": "Network", "children": ["NSGs, segmentation"]},
  {"label": "Compute / app", "children": ["Patching, secure code"]},
  {"label": "Data", "children": ["Encryption, backups"]}
 ]
}
```
**Microsoft Defender for Cloud:** security posture score, recommendations, threat protection (Azure + hybrid + multi-cloud).

## H – Haath se karo
1. Entra ID mein 2 test users aur ek group banao.
2. Apne admin account pe MFA on karo (Security defaults / Authenticator).
3. Ek user ko resource group pe Reader role do aur us user se login karke dekho kya kar sakta hai.
4. Defender for Cloud kholo aur secure score + top 3 recommendations note karo.
5. Zero Trust ke 3 niyam apne college / office ke example se samjhao.

## J – Summary
- Entra ID: users, groups, apps; AuthN vs AuthZ; SSO; B2B / B2C.
- MFA, passwordless, Conditional Access.
- RBAC: Owner, Contributor, Reader; scope inheritance; least privilege.
- Zero Trust; defense in depth; Defender for Cloud.

## O – Aage kya
Ab governance: policies, locks, tags aur compliance tools.
===en===
## S – Story: one password, the whole company
A company's IT admin had his password stolen through a phishing email. With that password the attacker opened the Azure portal and ran crypto-mining on VMs: lakhs on the bill in one night. With MFA, or Conditional Access blocking "a login from a new country", the password alone wouldn't have been enough. In the cloud, identity is the new front door.

**After this lesson you'll understand Microsoft Entra ID, authentication vs authorization, MFA, SSO, Conditional Access, passwordless, RBAC, Zero Trust, defense in depth and Microsoft Defender for Cloud.**

## A – Analogy: the society gate
The guard at the gate checks who you are (authentication), then the register to see which flat you can visit (authorization). An unknown car at night gets extra questions (Conditional Access).

## M – Chunk 1: Entra ID basics
- **Microsoft Entra ID** (formerly Azure Active Directory): the cloud identity service: users, groups, apps, devices.
- **Authentication (AuthN):** who are you? (password, MFA)
- **Authorization (AuthZ):** what can you do? (roles, permissions)
- **SSO:** one login for many apps.
- **External identities:** access for partners / customers (B2B, B2C).
- **Entra Domain Services:** domain join and LDAP for older apps (managed).

## M – Chunk 2: Strong authentication
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A user tries to log in", "kind": "start"},
  {"id": "b", "label": "Conditional Access: who, from where, which device, how risky?", "kind": "decision"},
  {"id": "c", "label": "Ask for MFA (app, OTP, passkey)"},
  {"id": "d", "label": "Access granted"},
  {"id": "e", "label": "Block", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Risky / new"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "Blocked location"}
 ]
}
```
- **MFA:** something you know + something you have + something you are.
- **Passwordless:** Windows Hello for Business, Microsoft Authenticator, FIDO2 security keys / passkeys.

## M – Chunk 3: Azure RBAC
| Built-in role | Can |
|---|---|
| Owner | Do everything + grant others access |
| Contributor | Create / change resources, can't grant access |
| Reader | Only view |
| User Access Administrator | Manage access only |
Scope: management group → subscription → resource group → resource (a role granted higher up is inherited below). Principle: **least privilege**.

```callout
{"kind": "remember", "title": "Zero Trust", "body": "Zero Trust's 3 principles: verify explicitly (check every request), least-privilege access, assume breach (assume an attack can happen and limit the damage)."}
```

## M – Chunk 4: Defense in depth and Defender for Cloud
```mindmap
{
 "center": "Defense in depth",
 "branches": [
  {"label": "Physical", "children": ["Data centre security"]},
  {"label": "Identity & access", "children": ["MFA, RBAC"]},
  {"label": "Perimeter", "children": ["DDoS protection, firewall"]},
  {"label": "Network", "children": ["NSGs, segmentation"]},
  {"label": "Compute / app", "children": ["Patching, secure code"]},
  {"label": "Data", "children": ["Encryption, backups"]}
 ]
}
```
**Microsoft Defender for Cloud:** a security posture score, recommendations, threat protection (Azure + hybrid + multi-cloud).

## H – Hands-on
1. Create 2 test users and a group in Entra ID.
2. Turn on MFA for your admin account (Security defaults / Authenticator).
3. Give a user the Reader role on a resource group and log in as that user to see what they can do.
4. Open Defender for Cloud and note the secure score + top 3 recommendations.
5. Explain Zero Trust's 3 principles with an example from your college / office.

## J – Summary
- Entra ID: users, groups, apps; AuthN vs AuthZ; SSO; B2B / B2C.
- MFA, passwordless, Conditional Access.
- RBAC: Owner, Contributor, Reader; scope inheritance; least privilege.
- Zero Trust; defense in depth; Defender for Cloud.

## O – What's next
Now governance: policies, locks, tags and compliance tools.
===cheat-hi===
**Identity aur security**

- Entra ID (pehle Azure AD) · AuthN = kaun · AuthZ = kya kar sakte
- MFA · passwordless (Hello, Authenticator, FIDO2) · SSO
- Conditional Access: kaun, kahan, device, risk
- RBAC: Owner · Contributor · Reader · scope inherit · least privilege
- Zero Trust: verify explicitly · least privilege · assume breach
- Defense in depth · Defender for Cloud (secure score)
===cheat-en===
**Identity and security**

- Entra ID (formerly Azure AD) · AuthN = who · AuthZ = what you can do
- MFA · passwordless (Hello, Authenticator, FIDO2) · SSO
- Conditional Access: who, where, device, risk
- RBAC: Owner · Contributor · Reader · scope inheritance · least privilege
- Zero Trust: verify explicitly · least privilege · assume breach
- Defense in depth · Defender for Cloud (secure score)
===questions===
Q: User resources bana sake par doosron ko access na de sake. Kaunsa role? || A user should create resources but not grant others access. Which role?
- Owner || Owner
* Contributor || Contributor
- Reader || Reader
> Contributor sab manage kar sakta hai, access assignment nahi. || Contributor can manage everything except access assignments.

Q: "Naye desh se login pe MFA maango ya block karo" kaunsa feature? || "Require MFA or block logins from a new country": which feature?
* Conditional Access || Conditional Access
- Resource lock || A resource lock
- Blob tier || A blob tier
> Conditional Access signals (location, device, risk) pe faisla karta hai. || Conditional Access decides based on signals (location, device, risk).

Q: Authentication aur authorization mein fark? || The difference between authentication and authorization?
- Dono same || They're the same
* AuthN = aap kaun ho; AuthZ = aap kya kar sakte ho || AuthN = who you are; AuthZ = what you can do
- AuthZ pehle hota hai || AuthZ happens first
> Pehle pehchaan, phir permission. || Identity first, then permission.

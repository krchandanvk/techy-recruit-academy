---
title: Network security: firewall, IDS/IPS, VPN, segmentation
type: text
minutes: 15
free: false
---
===hi===
## S – Story: printer se poore network tak
Ek company ka hamla ek purane, bina password ke network printer se shuru hua. Printer, accounts ke computers aur servers sab ek hi "flat" network pe the, toh hamlawar printer se seedha servers tak pahunch gaya. Baad mein IT ne network ko hisson mein baanta: printers alag, guest Wi-Fi alag, servers alag, aur beech mein firewall rules. Ek hissa toote toh poora network nahi girta.

**Is lesson ke baad aap firewall, IDS/IPS, VPN, segmentation aur secure protocols ka kaam samjha paoge, aur ek chhote office ka secure network design soch paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Firewall laga diya, ab network safe hai?"},
  {"character": "guru", "mood": "explaining", "say": "Firewall gate ka guard hai. Par andar sab ek kamre mein baithe hon, toh ek chor sab tak pahunch jaata hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh kamre alag karo?"},
  {"character": "guru", "mood": "happy", "say": "Haan, isi ko segmentation kehte hain."}
 ]
}
```

## A – Analogy: airport security
Airport mein main gate pe ID check (firewall), andar CCTV aur guards ajeeb harkat pakadte hain (IDS) ya turant rokte hain (IPS). Domestic, international aur staff areas alag hain (segmentation). Staff ka alag secure raasta hai (VPN).

## M – Chunk 1: Network security devices
| Cheez | Kaam |
|---|---|
| Firewall | Rules ke hisaab se traffic allow/deny (IP, port, protocol) |
| NGFW (next-gen firewall) | App pehchaanta hai, user-aware, IPS built-in |
| IDS | Shaky traffic **pakad ke alert** deta hai |
| IPS | Shaky traffic **turant rokta** hai (inline) |
| WAF | Web apps ko SQLi/XSS se bachata hai |
| Proxy | Users ki web traffic beech mein se, filtering |
| Load balancer | Traffic baantna, availability |

Firewall rules mein **implicit deny**: jo allow nahi, woh band.

## M – Chunk 2: Segmentation aur Zero Trust
```mindmap
{
 "center": "Secure network design",
 "branches": [
  {"label": "Segmentation", "children": ["VLANs: users, servers, printers, guest alag", "DMZ: public servers alag zone mein"]},
  {"label": "Zero Trust", "children": ["Kabhi bharosa nahi, hamesha verify", "Har request pe identity + device check", "Micro-segmentation"]},
  {"label": "Remote access", "children": ["VPN: encrypted tunnel", "ZTNA: app-level access"]},
  {"label": "Wireless", "children": ["WPA3 (ya WPA2-Enterprise)", "Guest Wi-Fi alag", "Default passwords badlo"]}
 ]
}
```

**DMZ:** public-facing servers (website, mail) ek alag zone mein, taaki unke hack hone pe andar ka network bacha rahe.

## M – Chunk 3: Secure vs insecure protocols
| Insecure | Secure vikalp |
|---|---|
| HTTP (80) | HTTPS (443, TLS) |
| Telnet (23) | SSH (22) |
| FTP (21) | SFTP (SSH pe) / FTPS |
| SNMP v1/v2 | SNMP v3 |
| LDAP (389) | LDAPS (636) |
| DNS (plain) | DNSSEC, DNS over HTTPS |

```callout
{
 "kind": "remember",
 "title": "Exam ka favourite",
 "body": "Telnet, FTP, HTTP mein data (password bhi) plain text mein jaata hai; koi bhi beech mein padh sakta hai. Inki jagah hamesha SSH, SFTP, HTTPS."
}
```

## H – Hands-on
**Worked example.** 30 logon ka office:
- VLAN 10: employees; VLAN 20: servers; VLAN 30: printers/CCTV; VLAN 40: guest Wi-Fi (sirf internet)
- Firewall: guest → internal sab deny; employees → servers sirf zaroori ports
- Website DMZ mein; remote staff VPN + MFA se
- Wi-Fi WPA3, router ka default admin password badla

**Aapki baari.**
1. Apne ghar ke router mein login karke (agar aapka hai) check karo: Wi-Fi security type kya hai, default admin password badla hai?
2. Ek chhote clinic ke liye 4 segments aur 4 firewall rules likho.
3. IDS aur IPS ka farq ek line mein, ek example ke saath.

## J – Summary
- Firewall (allow/deny), NGFW, IDS (alert), IPS (block), WAF (web), proxy.
- Segmentation (VLAN, DMZ) aur Zero Trust (hamesha verify).
- VPN/ZTNA remote access ke liye; Wi-Fi pe WPA3, guest alag.
- Insecure protocols (Telnet, FTP, HTTP) ki jagah SSH, SFTP, HTTPS.
## O – Aage kya
Agla module: **Identity aur access management**: authentication, MFA, least privilege. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: from a printer to the whole network
An attack on a company started from an old network printer with no password. The printer, the accounts team's computers and the servers were all on one "flat" network, so the attacker went straight from the printer to the servers. Afterwards IT split the network into parts: printers separate, guest Wi-Fi separate, servers separate, with firewall rules between them. If one part breaks, the whole network doesn't fall.

**After this lesson you'll be able to explain firewalls, IDS/IPS, VPNs, segmentation and secure protocols, and sketch a secure network for a small office.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "We installed a firewall. Is the network safe now?"},
  {"character": "guru", "mood": "explaining", "say": "A firewall is the gate guard. But if everyone sits in one room inside, one thief reaches everyone."},
  {"character": "priya", "mood": "surprised", "say": "So separate the rooms?"},
  {"character": "guru", "mood": "happy", "say": "Yes, that's called segmentation."}
 ]
}
```

## A – Analogy: airport security
At an airport, ID is checked at the main gate (firewall); inside, CCTV and guards spot odd behaviour (IDS) or stop it immediately (IPS). Domestic, international and staff areas are separate (segmentation). Staff have their own secure entrance (VPN).

## M – Chunk 1: Network security devices
| Thing | Job |
|---|---|
| Firewall | Allows/denies traffic by rules (IP, port, protocol) |
| NGFW (next-gen firewall) | Recognises apps, user-aware, built-in IPS |
| IDS | **Detects** suspicious traffic and alerts |
| IPS | **Blocks** suspicious traffic immediately (inline) |
| WAF | Protects web apps from SQLi/XSS |
| Proxy | Routes users' web traffic through it, with filtering |
| Load balancer | Spreads traffic, availability |

Firewall rules end with an **implicit deny**: anything not allowed is blocked.

## M – Chunk 2: Segmentation and Zero Trust
```mindmap
{
 "center": "Secure network design",
 "branches": [
  {"label": "Segmentation", "children": ["VLANs: users, servers, printers, guests apart", "DMZ: public servers in their own zone"]},
  {"label": "Zero Trust", "children": ["Never trust, always verify", "Identity + device checked on every request", "Micro-segmentation"]},
  {"label": "Remote access", "children": ["VPN: encrypted tunnel", "ZTNA: app-level access"]},
  {"label": "Wireless", "children": ["WPA3 (or WPA2-Enterprise)", "Separate guest Wi-Fi", "Change default passwords"]}
 ]
}
```

**DMZ:** public-facing servers (website, mail) sit in a separate zone, so if they're hacked the internal network stays protected.

## M – Chunk 3: Secure vs insecure protocols
| Insecure | Secure alternative |
|---|---|
| HTTP (80) | HTTPS (443, TLS) |
| Telnet (23) | SSH (22) |
| FTP (21) | SFTP (over SSH) / FTPS |
| SNMP v1/v2 | SNMP v3 |
| LDAP (389) | LDAPS (636) |
| DNS (plain) | DNSSEC, DNS over HTTPS |

```callout
{
 "kind": "remember",
 "title": "An exam favourite",
 "body": "Telnet, FTP and HTTP send data (even passwords) in plain text; anyone in the middle can read it. Always use SSH, SFTP and HTTPS instead."
}
```

## H – Hands-on
**Worked example.** A 30-person office:
- VLAN 10: employees; VLAN 20: servers; VLAN 30: printers/CCTV; VLAN 40: guest Wi-Fi (internet only)
- Firewall: guest → anything internal denied; employees → servers only on needed ports
- Website in a DMZ; remote staff via VPN + MFA
- Wi-Fi on WPA3; router's default admin password changed

**Your turn.**
1. Log in to your home router (if it's yours) and check: what Wi-Fi security type is used, and was the default admin password changed?
2. Write 4 segments and 4 firewall rules for a small clinic.
3. Explain IDS vs IPS in one line, with an example.

## J – Summary
- Firewall (allow/deny), NGFW, IDS (alert), IPS (block), WAF (web), proxy.
- Segmentation (VLANs, DMZ) and Zero Trust (always verify).
- VPN/ZTNA for remote access; WPA3 on Wi-Fi, guests separate.
- Replace insecure protocols (Telnet, FTP, HTTP) with SSH, SFTP, HTTPS.
## O – What's next
Next module: **Identity and access management**: authentication, MFA, least privilege. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Network security**

- Firewall (implicit deny) · NGFW · WAF · proxy
- IDS = alert · IPS = block
- VLAN segmentation · DMZ · Zero Trust
- VPN / ZTNA · WPA3 · guest Wi-Fi alag
- Telnet→SSH · FTP→SFTP · HTTP→HTTPS
===cheat-en===
**Network security**

- Firewall (implicit deny) · NGFW · WAF · proxy
- IDS = alert · IPS = block
- VLAN segmentation · DMZ · Zero Trust
- VPN / ZTNA · WPA3 · separate guest Wi-Fi
- Telnet→SSH · FTP→SFTP · HTTP→HTTPS
===questions===
Q: Kaunsa device shaky traffic ko sirf alert karta hai, rokta nahi? || Which device only alerts on suspicious traffic without blocking it?
* IDS || IDS
- IPS || IPS
- WAF || WAF
> IDS detect karta hai; IPS inline rehke block karta hai. || IDS detects; IPS sits inline and blocks.

Q: Telnet ki jagah kya use karna chahiye? || What should replace Telnet?
- FTP || FTP
* SSH || SSH
- HTTP || HTTP
> Telnet plain text hai; SSH encrypted hai. || Telnet is plain text; SSH is encrypted.

Q: Company ki public website andar ke network se alag kis zone mein rakhte hain? || Which zone keeps a company's public website separate from the internal network?
- Guest VLAN || Guest VLAN
* DMZ || DMZ
- Root zone || Root zone
> DMZ public servers ko alag rakhta hai taaki andar ka network bache. || A DMZ isolates public servers to protect the internal network.

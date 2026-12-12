---
title: Scanning: ports, services aur vulnerabilities
type: text
minutes: 14
free: false
---
===hi===
## S – Story: scanner ne 300 "critical" bataye
Ek junior tester ne vulnerability scanner chala ke 300 findings wali report seedha client ko bhej di. Client ki team ne dekha: aadhe false positive, kai same issue baar baar. Senior ne sikhaya: scanner sirf shuruaat hai. Har finding manually verify karo, duplicates hatao, asli risk ke hisaab se rank karo.

**Is lesson ke baad aap Nmap se host / port / service scanning, scan types, safe scanning, vulnerability scanners, CVE / CVSS aur false positives samjhoge.**

## A – Analogy: building ke darwaze aur khidkiyaan
Port scan = building ke saare darwaze-khidkiyan ginna. Service scan = har darwaze ke peeche kaunsi dukaan. Vulnerability scan = kaunsa taala purana hai. Par asli check haath se.

## M – Chunk 1: Nmap basics (sirf apni lab / scope)
```bash
nmap -sn 192.168.56.0/24            # live hosts
nmap -sS -p- 192.168.56.101         # saare TCP ports (SYN scan)
nmap -sV -sC -p 22,80,443 192.168.56.101   # versions + default scripts
nmap -sU --top-ports 50 192.168.56.101     # top UDP ports
nmap -oA lab-scan 192.168.56.101     # output files save
```
| Port state | Matlab |
|---|---|
| open | Service sun rahi hai |
| closed | Port pe kuch nahi |
| filtered | Firewall jawab rok raha |

## M – Chunk 2: Safe scanning
- Time window aur rate limits RoE ke hisaab se (`-T3`, `--max-rate`).
- Production pe aggressive / DoS jaise checks permission ke bina nahi.
- Apna IP client ko pehle batao (unke SOC ko pata rahe).

## M – Chunk 3: Vulnerability scanning
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Ports + service versions (Nmap)", "kind": "start"},
  {"id": "b", "label": "Vuln scanner (OpenVAS / Nessus / Nuclei)"},
  {"id": "c", "label": "Har finding manually verify", "kind": "decision"},
  {"id": "d", "label": "False positive: hatao, note karo"},
  {"id": "e", "label": "Confirmed: CVSS + business impact se rank", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Galat"},
  {"from": "c", "to": "e", "label": "Sahi"}
 ]
}
```

## M – Chunk 4: CVE, CVSS, EPSS
- **CVE:** public vulnerability ka ID (jaise CVE-2021-44228 Log4Shell).
- **CVSS:** 0-10 severity score (Low / Medium / High / Critical).
- **EPSS / CISA KEV:** asal mein exploit hone ki sambhavna / known exploited list.
- Risk = severity × exposure × business impact: internet-facing High, internal Low se zyada zaroori.

```callout
{"kind": "remember", "title": "Scanner ≠ pentest", "body": "Tool output client ko seedha mat bhejo. Verify, de-duplicate, context jodo, aur fix ki clear salah do. Yahi aapki value hai."}
```

## H – Haath se karo
1. Apni lab network pe host discovery aur ek target ka full TCP port scan.
2. -sV -sC se services aur versions note karo.
3. OpenVAS (Greenbone) ya Nuclei lab target pe chalao.
4. 5 findings manually verify karo; kitne false positive the?
5. Har confirmed finding ka CVE, CVSS aur apna risk rating table mein likho.

## J – Summary
- Nmap: host discovery, port states, -sS / -sV / -sC / -sU, output save.
- Safe scanning: rate, time window, client ko IP batana.
- Vuln scanners + manual verification.
- CVE, CVSS, EPSS / KEV; risk = severity + exposure + impact.

## O – Aage kya
Mini project: lab ka recon + scanning report.
===en===
## S – Story: the scanner reported 300 "criticals"
A junior tester ran a vulnerability scanner and sent the 300-finding report straight to the client. The client's team found half were false positives and many were the same issue repeated. The senior taught him: the scanner is only the start. Verify every finding manually, remove duplicates, rank by real risk.

**After this lesson you'll understand host / port / service scanning with Nmap, scan types, safe scanning, vulnerability scanners, CVE / CVSS and false positives.**

## A – Analogy: a building's doors and windows
A port scan = counting all the building's doors and windows. A service scan = which shop is behind each door. A vulnerability scan = which lock is old. But the real check is by hand.

## M – Chunk 1: Nmap basics (only your lab / scope)
```bash
nmap -sn 192.168.56.0/24            # live hosts
nmap -sS -p- 192.168.56.101         # all TCP ports (SYN scan)
nmap -sV -sC -p 22,80,443 192.168.56.101   # versions + default scripts
nmap -sU --top-ports 50 192.168.56.101     # top UDP ports
nmap -oA lab-scan 192.168.56.101     # save output files
```
| Port state | Meaning |
|---|---|
| open | A service is listening |
| closed | Nothing on the port |
| filtered | A firewall is blocking replies |

## M – Chunk 2: Safe scanning
- Time windows and rate limits per the RoE (`-T3`, `--max-rate`).
- No aggressive / DoS-like checks on production without permission.
- Tell the client your IP in advance (so their SOC knows).

## M – Chunk 3: Vulnerability scanning
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Ports + service versions (Nmap)", "kind": "start"},
  {"id": "b", "label": "Vuln scanner (OpenVAS / Nessus / Nuclei)"},
  {"id": "c", "label": "Verify every finding manually", "kind": "decision"},
  {"id": "d", "label": "False positive: remove it, note it"},
  {"id": "e", "label": "Confirmed: rank by CVSS + business impact", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d", "label": "Wrong"},
  {"from": "c", "to": "e", "label": "Real"}
 ]
}
```

## M – Chunk 4: CVE, CVSS, EPSS
- **CVE:** the ID of a public vulnerability (e.g. CVE-2021-44228, Log4Shell).
- **CVSS:** a 0-10 severity score (Low / Medium / High / Critical).
- **EPSS / CISA KEV:** the likelihood of real exploitation / the known-exploited list.
- Risk = severity × exposure × business impact: an internet-facing High matters more than an internal Low.

```callout
{"kind": "remember", "title": "Scanner ≠ pentest", "body": "Never send tool output straight to the client. Verify, de-duplicate, add context and give clear fix advice. That's your value."}
```

## H – Hands-on
1. Run host discovery on your lab network and a full TCP port scan of one target.
2. Note services and versions with -sV -sC.
3. Run OpenVAS (Greenbone) or Nuclei against the lab target.
4. Verify 5 findings manually; how many were false positives?
5. Put each confirmed finding's CVE, CVSS and your own risk rating in a table.

## J – Summary
- Nmap: host discovery, port states, -sS / -sV / -sC / -sU, saving output.
- Safe scanning: rate, time window, telling the client your IP.
- Vuln scanners + manual verification.
- CVE, CVSS, EPSS / KEV; risk = severity + exposure + impact.

## O – What's next
A mini project: a recon + scanning report for your lab.
===cheat-hi===
**Scanning**

- nmap -sn (hosts) · -sS -p- (TCP) · -sV -sC (versions) · -sU (UDP) · -oA (save)
- open · closed · filtered
- Safe: rate limit · time window · IP client ko batao
- OpenVAS / Nessus / Nuclei → manual verify
- CVE · CVSS (0-10) · EPSS · CISA KEV
- Risk = severity × exposure × impact
===cheat-en===
**Scanning**

- nmap -sn (hosts) · -sS -p- (TCP) · -sV -sC (versions) · -sU (UDP) · -oA (save)
- open · closed · filtered
- Safe: rate limits · time window · tell the client your IP
- OpenVAS / Nessus / Nuclei → manual verification
- CVE · CVSS (0-10) · EPSS · CISA KEV
- Risk = severity × exposure × impact
===questions===
Q: Nmap mein port "filtered" ka matlab? || What does a "filtered" port mean in Nmap?
- Service chal rahi hai || A service is running
* Firewall ya filter jawab rok raha hai || A firewall or filter is blocking the response
- Port band hai aur jawab diya || The port is closed and replied
> Filtered = probe ka saaf jawab nahi mila. || Filtered = no clear reply to the probe.

Q: Vulnerability scanner ne 300 findings diye. Agla kadam? || A vulnerability scanner gave 300 findings. The next step?
* Manually verify, duplicates hatao, risk se rank karo || Verify manually, remove duplicates, rank by risk
- Seedha client ko bhejo || Send them straight to the client
- Sab ignore karo || Ignore them all
> Verification hi pentester ki value hai. || Verification is the pentester's value.

Q: Service versions jaanne ke liye Nmap flag? || The Nmap flag to detect service versions?
- -sn || -sn
* -sV || -sV
- -oA || -oA
> -sV version detection karta hai. || -sV performs version detection.

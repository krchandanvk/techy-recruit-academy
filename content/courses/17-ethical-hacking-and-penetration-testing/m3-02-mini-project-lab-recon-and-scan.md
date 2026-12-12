---
title: Mini project: lab recon + scanning report
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Apni isolated lab (Kali + 1-2 vulnerable VMs) ka recon aur scanning karke ek professional "attack surface" report banao.

## H – Kya karna hai
1. **Lab setup:** host-only / internal network (internet se alag); network diagram.
2. **Self-authorization:** ek chhota RoE likho (scope = sirf lab IPs, time window).
3. **Discovery:** live hosts, full TCP + top UDP ports, service versions (Nmap output save).
4. **Vuln scan:** OpenVAS / Nuclei; top 10 findings manually verify.
5. **Table:** host, port, service / version, finding, CVE, CVSS, verified (yes / no), apni risk rating.
6. **Report (3-4 pages):** summary, method, findings table, top 3 risks ke fix suggestions.

## J – Submit karne se pehle check
- Sirf apni lab ke IPs; koi public target nahi.
- Raw scan files attached; false positives alag mark.
- Screenshots mein koi personal data nahi.
===en===
## S – Project goal
Recon and scan your own isolated lab (Kali + 1-2 vulnerable VMs) and write a professional "attack surface" report.

## H – What to do
1. **Lab setup:** a host-only / internal network (separate from the internet); a network diagram.
2. **Self-authorization:** write a short RoE (scope = only lab IPs, a time window).
3. **Discovery:** live hosts, full TCP + top UDP ports, service versions (save the Nmap output).
4. **Vuln scan:** OpenVAS / Nuclei; manually verify the top 10 findings.
5. **Table:** host, port, service / version, finding, CVE, CVSS, verified (yes / no), your risk rating.
6. **Report (3-4 pages):** summary, method, findings table, fix suggestions for the top 3 risks.

## J – Check before you submit
- Only your own lab IPs; no public targets.
- Raw scan files attached; false positives marked separately.
- No personal data in screenshots.

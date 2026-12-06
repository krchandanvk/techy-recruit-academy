---
title: Capstone: home lab, SIEM logs se incident report
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Yeh course ka final project hai aur SOC interview ka sabse mazboot saboot. Aap apne laptop pe ek chhota **home SOC lab** banaoge, apne hi lab machine pe ek simulated "brute-force login" event banaoge, SIEM mein usse pakdoge, aur ek professional incident report likhoge.

## H – Kya karna hai
1. **Lab setup (sirf apne laptop pe):**
   - VirtualBox mein 2 VMs: (a) Ubuntu server jispe SIEM (Wazuh all-in-one, ya Splunk Free) aur (b) ek "victim" Ubuntu/Windows VM jispe agent.
   - Dono VMs **host-only / internal network** pe rakho, taaki lab bahar ke network ko chhu na sake.
   - RAM kam ho toh: sirf ek Linux VM + uske apne `auth.log` ko SIEM/ELK ya Wazuh mein bhejo.
2. **Logs aane do:** agent install karo aur SIEM dashboard mein victim ke logs dikhne confirm karo.
3. **Simulated event (sirf apne lab VM pe):** victim VM pe galat password se 20-30 baar SSH/login ki koshish karo (khud haath se ya chhoti loop script se), phir ek sahi login. Kisi aur ke system pe kabhi nahi.
4. **Detect karo:** SIEM mein failed logins ka alert/search dhoondho (Linux: "Failed password", Windows: Event ID 4625). Screenshot lo.
5. **Respond karo (lab mein):** attacking IP block karo (ufw ya firewall), "compromised" user ka password badlo, aur dobara check karo ki failed attempts ruk gaye.
6. **Incident report (Google Doc), SOC format:**
   - Executive summary (3 line, non-technical)
   - Timeline: time ke saath har event
   - IoCs: IP, username, count
   - Detection: kaunsa log/rule, screenshot
   - Response: containment, eradication, recovery steps
   - Lessons learned + 3 recommendations (MFA, lockout policy, alert tuning)
   - Lab diagram (VMs, network, SIEM)

## J – Submit karne se pehle check
- Kya saara activity sirf aapke apne lab VMs pe hua, host-only network pe?
- Kya timeline aur IoCs screenshots se match karte hain?
- Kya report mein executive summary non-technical bhasha mein hai?
- Kya kisi screenshot mein aapke asli passwords ya personal data nahi hai?

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo. Resume line: "Built a home SOC lab with a SIEM; detected, contained and documented a simulated brute-force incident."
===en===
## S – Project goal
This is the course's final project and the strongest proof you can bring to a SOC interview. You'll build a small **home SOC lab** on your laptop, create a simulated "brute-force login" event on your own lab machine, catch it in the SIEM, and write a professional incident report.

## H – What to do
1. **Lab setup (on your own laptop only):**
   - 2 VMs in VirtualBox: (a) an Ubuntu server running the SIEM (Wazuh all-in-one, or Splunk Free) and (b) a "victim" Ubuntu/Windows VM with an agent.
   - Put both VMs on a **host-only / internal network** so the lab can't touch outside networks.
   - Low on RAM? Use a single Linux VM and send its own `auth.log` to the SIEM/ELK or Wazuh.
2. **Get logs flowing:** install the agent and confirm the victim's logs appear in the SIEM dashboard.
3. **Simulated event (on your own lab VM only):** attempt SSH/login 20-30 times with a wrong password on the victim VM (by hand or with a small loop script), then log in correctly once. Never on anyone else's system.
4. **Detect it:** find the failed-login alert or search in the SIEM (Linux: "Failed password", Windows: Event ID 4625). Take screenshots.
5. **Respond (in the lab):** block the attacking IP (ufw or firewall), change the "compromised" user's password, and confirm the failed attempts stopped.
6. **Incident report (Google Doc), in SOC format:**
   - Executive summary (3 lines, non-technical)
   - Timeline: each event with its time
   - IoCs: IP, username, count
   - Detection: which log/rule, with screenshots
   - Response: containment, eradication, recovery steps
   - Lessons learned + 3 recommendations (MFA, lockout policy, alert tuning)
   - A lab diagram (VMs, network, SIEM)

## J – Check before you submit
- Did all activity happen only on your own lab VMs, on a host-only network?
- Do the timeline and IoCs match the screenshots?
- Is the executive summary in non-technical language?
- Are your real passwords and personal data absent from every screenshot?

Set the doc's sharing to "Anyone with the link" and submit the link below. Resume line: "Built a home SOC lab with a SIEM; detected, contained and documented a simulated brute-force incident."

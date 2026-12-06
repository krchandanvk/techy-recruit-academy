---
title: Capstone: Linux web server + backup script
type: task
minutes: 150
free: false
---
===hi===
## S – Project ka goal
Yeh course ka final project hai: ek **asli Linux server** jo website serve kare, secure ho, aur roz apna backup le. Yahi kaam Linux Admin aur IT Support interviews mein poocha jaata hai, aur yeh project aap screen share karke dikha sakte ho.

## H – Kya karna hai
1. **Server:** Ubuntu VM (VirtualBox, WSL nahi; ya cloud VM, budget alert ke saath).
2. **Users:** apne liye sudo user; root SSH login band; SSH key se login, password login band (`sshd_config`).
3. **Firewall:** ufw: sirf OpenSSH, 80, 443. `ufw status` ka screenshot.
4. **Web server:** Nginx + apni site `/var/www/portfolio` (index.html: naam, skills, 3 projects). Sahi owner aur 755/644 permissions; `nginx -t` pass.
5. **HTTPS (optional):** domain ho toh Certbot.
6. **Backup:** mini project wali script ko `/var/www/portfolio` aur `/etc/nginx` ka backup lene ke liye badlo; 7 din retention; log; cron roz raat. Ek restore test.
7. **Health check script:** ek script jo disk %, memory, aur `systemctl is-active nginx` check karke log mein likhe; cron se har ghante.
8. **Runbook (Google Doc):**
   - Server ka diagram: user → firewall → Nginx → /var/www; backup → /backups
   - Har step ki commands (secrets ke bina)
   - Screenshots: site browser mein, `ufw status`, `ls -lh /backups`, `crontab -l`, health log
   - "Site down ho toh kya check karein" ki 6-step checklist
   - 3 cheezein jo aapne seekhi

## J – Submit karne se pehle check
- Kya site browser/`curl` mein khulti hai, aur `nginx -t` pass hai?
- Kya root SSH aur password login band hain, aur firewall mein sirf zaroori ports?
- Kya backup cron chal raha hai aur restore test hua?
- Kya runbook mein koi password, private key ya IP ke saath login details nahi hain?

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo. Resume mein likho: "Set up and secured an Ubuntu Nginx web server with automated backups and health checks."
===en===
## S – Project goal
This is the course's final project: a **real Linux server** that serves a website, is secured, and backs itself up daily. This is exactly what Linux Admin and IT Support interviews ask about, and you can show this project over screen share.

## H – What to do
1. **Server:** an Ubuntu VM (VirtualBox, not WSL; or a cloud VM with a budget alert).
2. **Users:** a sudo user for yourself; root SSH login off; SSH key login, password login off (`sshd_config`).
3. **Firewall:** ufw: only OpenSSH, 80, 443. Screenshot `ufw status`.
4. **Web server:** Nginx + your site in `/var/www/portfolio` (index.html: name, skills, 3 projects). Correct owner and 755/644 permissions; `nginx -t` passes.
5. **HTTPS (optional):** Certbot if you have a domain.
6. **Backup:** adapt the mini project script to back up `/var/www/portfolio` and `/etc/nginx`; 7-day retention; a log; nightly cron. One restore test.
7. **Health check script:** a script that checks disk %, memory and `systemctl is-active nginx` and logs the result; hourly via cron.
8. **Runbook (Google Doc):**
   - A server diagram: user → firewall → Nginx → /var/www; backup → /backups
   - Commands for each step (without secrets)
   - Screenshots: the site in a browser, `ufw status`, `ls -lh /backups`, `crontab -l`, the health log
   - A 6-step "site is down: what to check" checklist
   - 3 things you learned

## J – Check before you submit
- Does the site open in a browser or with `curl`, and does `nginx -t` pass?
- Are root SSH and password login off, with only the needed ports open?
- Is the backup cron running, and did you do a restore test?
- Is the runbook free of passwords, private keys and IP-plus-login details?

Set the doc's sharing to "Anyone with the link" and submit the link below. On your resume: "Set up and secured an Ubuntu Nginx web server with automated backups and health checks."

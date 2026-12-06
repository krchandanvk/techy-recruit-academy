---
title: Linux refresh: DevOps ke liye zaroori commands
type: text
minutes: 14
free: false
---
===hi===
## S – Story: raat 2 baje server down
Ek e-commerce site raat 2 baje band. On-call engineer Pooja ne server mein SSH kiya: `df -h` se pata chala disk 100% bhari, `du` se pata chala logs folder 40 GB ka. Purane logs saaf kiye, service restart, site wapas. 10 minute. Linux aata ho to aise moment pe aap hero, warna helpless. Lagbhag har cloud server aur container Linux pe chalta hai.

**Is lesson ke baad aap file system navigation, files aur permissions, processes, services, logs, networking ke basic commands, package install aur ek chhoti bash script likhna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Kaali screen pe sirf commands? Mouse nahi?"},
  {"character": "guru", "mood": "explaining", "say": "Servers pe GUI nahi hota. Terminal hi aapka dashboard hai."},
  {"character": "chintu", "mood": "thinking", "say": "Kitni commands yaad karni hongi?"},
  {"character": "guru", "mood": "happy", "say": "Roz ki 25-30. Baaki man aur Google."}
 ]
}
```

## A – Analogy: ghar ka electrician
Electrician ko pata hota hai main switch kahan hai, kaunsi wire kahan jaati hai, aur fuse kaise check karte hain. Linux commands DevOps engineer ke auzaar hain: kahan kya hai, kya chal raha hai, kya toota.

## M – Chunk 1: Navigation aur files
| Command | Kaam |
|---|---|
| pwd, ls -la, cd /var/log | Kahan ho, kya hai, jao |
| mkdir -p app/logs, touch a.txt | Folder / file banao |
| cp, mv, rm -r | Copy, move / rename, delete (dhyan se!) |
| cat, less, head, tail -f | File padho; tail -f live logs |
| grep -i "error" app.log | Text dhoondo |
| find / -name "*.log" | Files dhoondo |
| nano / vim | File edit |

## M – Chunk 2: Permissions aur users
```bash
ls -l deploy.sh          # -rwxr-x--- : owner, group, others
chmod +x deploy.sh       # execute permission
chmod 640 config.env     # owner rw, group r, others kuch nahi
chown app:app /opt/app   # owner badlo
sudo apt update          # admin power se command
```
r = read (4), w = write (2), x = execute (1). 755 = owner rwx, baaki r-x.

## M – Chunk 3: Processes, services, logs, disk
```bash
ps aux | grep node        # process dhoondo
top / htop                # CPU, memory live
kill -15 <pid>            # process band (pehle 15, zarurat ho to 9)
systemctl status nginx    # service ka haal
sudo systemctl restart nginx
journalctl -u nginx -n 50 # service ke logs
df -h                     # disk space
du -sh /var/log/*         # kaunsa folder bada
free -h                   # memory
```

## M – Chunk 4: Networking aur scripting
```bash
ip a                       # IP address
ping google.com
curl -I https://example.com      # HTTP response headers
ss -tulpn                  # kaunsa port kaun sun raha
ssh -i key.pem ubuntu@<ip> # server pe login
scp app.zip ubuntu@<ip>:/tmp/
```

```bash
#!/bin/bash
# cleanup.sh: 7 din purane logs hatao
set -e
LOG_DIR="/var/log/myapp"
find "$LOG_DIR" -name "*.log" -mtime +7 -delete
echo "Cleanup done on $(date)"
```

```mindmap
{
 "center": "Server debug checklist",
 "branches": [
  {"label": "Disk", "children": ["df -h", "du -sh"]},
  {"label": "CPU / RAM", "children": ["top", "free -h"]},
  {"label": "Service", "children": ["systemctl status", "journalctl"]},
  {"label": "Network", "children": ["ss -tulpn", "curl"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "rm -rf aur sudo se savdhaan",
 "body": "rm -rf galat folder pe chala to data wapas nahi aata, aur Linux 'pakka?' nahi poochhta. Command chalane se pehle pwd aur ls se check karo. Production pe sudo tabhi jab zaroori ho, aur private key (.pem) ki permission 400 rakho, kisi ko share mat karo."
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alert: site down", "kind": "start"},
  {"id": "b", "label": "ssh se server pe jao"},
  {"id": "c", "label": "systemctl status + journalctl"},
  {"id": "d", "label": "df -h / top / ss se resource check"},
  {"id": "e", "label": "Fix, restart, verify (curl), note likho", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## H – Haath se karo
**Worked example.** Ubuntu (WSL, VirtualBox ya free cloud VM) pe: `sudo apt install nginx -y` → `systemctl status nginx` → `curl localhost` → `tail -f /var/log/nginx/access.log` aur browser se page kholo, log mein entry dekho.

**Aapki baari.**
1. Ubuntu chalao (Windows pe WSL, ya Killercoda jaisa free browser lab).
2. Nginx install karo, status aur logs dekho, port 80 `ss` se check karo.
3. `cleanup.sh` jaisi script likho jo ek folder ki 3 din purani files hataye (pehle dummy folder pe).
4. Ek "server debug checklist" apne notes mein likho.

## J – Summary
- Files: ls, cd, cp, mv, rm, cat, tail -f, grep, find.
- Permissions: chmod (rwx = 421), chown, sudo.
- Processes / services / logs / disk: ps, top, kill, systemctl, journalctl, df, du, free.
- Network aur scripts: ip, curl, ss, ssh, scp; bash script with set -e.
## O – Aage kya
Agla module: **Docker**.
===en===
## S – Story: a server down at 2 a.m.
An e-commerce site went down at 2 a.m. On-call engineer Pooja SSH'd into the server: `df -h` showed the disk 100% full, and `du` showed the logs folder at 40 GB. She cleared old logs, restarted the service, and the site was back. 10 minutes. Know Linux and you're the hero at moments like this; otherwise you're helpless. Nearly every cloud server and container runs on Linux.

**After this lesson you'll be able to navigate the file system, handle files and permissions, processes, services, logs, basic networking commands, install packages and write a small bash script.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Only commands on a black screen? No mouse?"},
  {"character": "guru", "mood": "explaining", "say": "Servers don't have a GUI. The terminal is your dashboard."},
  {"character": "chintu", "mood": "thinking", "say": "How many commands do I have to memorise?"},
  {"character": "guru", "mood": "happy", "say": "The everyday 25-30. For the rest, man pages and Google."}
 ]
}
```

## A – Analogy: a home electrician
An electrician knows where the main switch is, where each wire goes and how to check a fuse. Linux commands are a DevOps engineer's tools: where things are, what's running, what broke.

## M – Chunk 1: Navigation and files
| Command | Job |
|---|---|
| pwd, ls -la, cd /var/log | Where you are, what's there, go |
| mkdir -p app/logs, touch a.txt | Create a folder / file |
| cp, mv, rm -r | Copy, move / rename, delete (carefully!) |
| cat, less, head, tail -f | Read a file; tail -f for live logs |
| grep -i "error" app.log | Search text |
| find / -name "*.log" | Find files |
| nano / vim | Edit a file |

## M – Chunk 2: Permissions and users
```bash
ls -l deploy.sh          # -rwxr-x--- : owner, group, others
chmod +x deploy.sh       # execute permission
chmod 640 config.env     # owner rw, group r, others nothing
chown app:app /opt/app   # change the owner
sudo apt update          # a command with admin rights
```
r = read (4), w = write (2), x = execute (1). 755 = owner rwx, the rest r-x.

## M – Chunk 3: Processes, services, logs, disk
```bash
ps aux | grep node        # find a process
top / htop                # live CPU, memory
kill -15 <pid>            # stop a process (15 first, 9 if needed)
systemctl status nginx    # a service's state
sudo systemctl restart nginx
journalctl -u nginx -n 50 # a service's logs
df -h                     # disk space
du -sh /var/log/*         # which folder is big
free -h                   # memory
```

## M – Chunk 4: Networking and scripting
```bash
ip a                       # IP address
ping google.com
curl -I https://example.com      # HTTP response headers
ss -tulpn                  # which port is listening, by whom
ssh -i key.pem ubuntu@<ip> # log in to a server
scp app.zip ubuntu@<ip>:/tmp/
```

```bash
#!/bin/bash
# cleanup.sh: remove logs older than 7 days
set -e
LOG_DIR="/var/log/myapp"
find "$LOG_DIR" -name "*.log" -mtime +7 -delete
echo "Cleanup done on $(date)"
```

```mindmap
{
 "center": "Server debug checklist",
 "branches": [
  {"label": "Disk", "children": ["df -h", "du -sh"]},
  {"label": "CPU / RAM", "children": ["top", "free -h"]},
  {"label": "Service", "children": ["systemctl status", "journalctl"]},
  {"label": "Network", "children": ["ss -tulpn", "curl"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Careful with rm -rf and sudo",
 "body": "If rm -rf runs on the wrong folder the data doesn't come back, and Linux doesn't ask 'are you sure?'. Check with pwd and ls before running it. On production, use sudo only when needed, keep private keys (.pem) at permission 400, and never share them."
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Alert: site down", "kind": "start"},
  {"id": "b", "label": "SSH into the server"},
  {"id": "c", "label": "systemctl status + journalctl"},
  {"id": "d", "label": "Check resources with df -h / top / ss"},
  {"id": "e", "label": "Fix, restart, verify (curl), write a note", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## H – Hands-on
**Worked example.** On Ubuntu (WSL, VirtualBox or a free cloud VM): `sudo apt install nginx -y` → `systemctl status nginx` → `curl localhost` → `tail -f /var/log/nginx/access.log`, then open the page in a browser and watch the entry appear in the log.

**Your turn.**
1. Run Ubuntu (WSL on Windows, or a free browser lab like Killercoda).
2. Install Nginx, check its status and logs, and check port 80 with `ss`.
3. Write a script like `cleanup.sh` that deletes files older than 3 days from a folder (on a dummy folder first).
4. Write a "server debug checklist" in your notes.

## J – Summary
- Files: ls, cd, cp, mv, rm, cat, tail -f, grep, find.
- Permissions: chmod (rwx = 421), chown, sudo.
- Processes / services / logs / disk: ps, top, kill, systemctl, journalctl, df, du, free.
- Networking and scripts: ip, curl, ss, ssh, scp; bash scripts with set -e.
## O – What's next
Next module: **Docker**.
===cheat-hi===
**Linux**

- ls · cd · cp · mv · rm · cat · tail -f · grep · find
- chmod 755 (rwx=421) · chown · sudo
- ps · top · kill · systemctl · journalctl
- df -h · du -sh · free -h
- ssh · scp · curl · ss -tulpn
===cheat-en===
**Linux**

- ls · cd · cp · mv · rm · cat · tail -f · grep · find
- chmod 755 (rwx=421) · chown · sudo
- ps · top · kill · systemctl · journalctl
- df -h · du -sh · free -h
- ssh · scp · curl · ss -tulpn
===questions===
Q: Server ki disk kitni bhari hai, kaise dekhenge? || How do you see how full a server's disk is?
* df -h || df -h
- ls -la || ls -la
- ping || ping
> df -h har disk ka used / free space dikhata hai. || df -h shows used / free space for each disk.

Q: chmod 755 ka matlab? || What does chmod 755 mean?
- Sabko full access || Full access for everyone
* Owner rwx, group aur others r-x || Owner rwx, group and others r-x
- Sirf owner read || Owner read only
> 7 = 4+2+1 (rwx), 5 = 4+1 (r-x). || 7 = 4+2+1 (rwx), 5 = 4+1 (r-x).

Q: Nginx service ke logs dekhne ke liye? || To see the Nginx service's logs?
- df -h || df -h
- chmod +x || chmod +x
* journalctl -u nginx || journalctl -u nginx
> journalctl systemd services ke logs dikhata hai. || journalctl shows logs for systemd services.

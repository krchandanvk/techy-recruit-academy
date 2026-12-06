---
title: Processes, services, packages aur disk
type: text
minutes: 16
free: false
---
===hi===
## S – Story: server slow kyun hai?
Monday subah ticket aaya: "Server bahut slow hai." Naya admin ghabra gaya. Senior ne 4 command chalayi: `top` (ek process 98% CPU kha raha tha), `df -h` (disk 99% bhari), `du -sh /var/log/*` (ek log 40 GB ka), aur `systemctl status nginx`. Log rotate kiya, atka process restart kiya, 10 minute mein sab normal. Troubleshooting ka matlab hai sahi sawaal sahi command se poochna.

**Is lesson ke baad aap processes dekh aur rok paoge, services ko systemctl se sambhal paoge, software install kar paoge, aur disk/memory check kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Server slow hai. Restart kar doon?"},
  {"character": "guru", "mood": "explaining", "say": "Pehle dekho kaun CPU, memory ya disk kha raha hai. Bina wajah jaane restart sirf patti hai, ilaaj nahi."},
  {"character": "chintu", "mood": "surprised", "say": "Kaise dekhun?"},
  {"character": "guru", "mood": "happy", "say": "top, free, df. Teen command, poori report."}
 ]
}
```

## A – Analogy: Task Manager aur dukaan ke naukar
Windows mein Task Manager khol ke dekhte ho kaunsa app atka hai. Linux mein `top` wahi hai. Services woh naukar hain jo dukaan khulte hi apne aap kaam pe lag jaate hain (web server, database); `systemctl` unka manager hai.

## M – Chunk 1: Processes
| Command | Kaam |
|---|---|
| `ps aux` | Saare processes ki list |
| `pgrep -a nginx` | Naam se process dhoondho |
| `top` / `htop` | Live CPU, memory (q se bahar) |
| `kill PID` | Process ko politely band karne bolo |
| `kill -9 PID` | Zabardasti band (aakhri raasta) |
| `command &` | Background mein chalao |

**PID** = process ka ID number. Pehle normal `kill`, kaam na kare tab `kill -9`.

## M – Chunk 2: Services (systemd)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "systemctl status nginx (chal raha hai?)", "kind": "start"},
  {"id": "b", "label": "sudo systemctl start / stop / restart nginx"},
  {"id": "c", "label": "sudo systemctl enable nginx (boot pe apne aap)"},
  {"id": "d", "label": "journalctl -u nginx -n 50 (service ke logs)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

`reload` config dobara padhta hai bina connection tode; `restart` poora band karke chalata hai.

## M – Chunk 3: Packages, disk, memory
**Packages:**
| Ubuntu/Debian | RHEL/Rocky/Amazon Linux | Kaam |
|---|---|---|
| `sudo apt update` | `sudo dnf check-update` | Package list refresh |
| `sudo apt upgrade` | `sudo dnf upgrade` | Sab update |
| `sudo apt install nginx` | `sudo dnf install nginx` | Install |
| `sudo apt remove nginx` | `sudo dnf remove nginx` | Hatao |

**Disk aur memory:**
- `df -h` = har disk kitni bhari (human readable)
- `du -sh /var/log/*` = kaunsa folder kitna bada
- `free -h` = RAM aur swap
- `uptime` = kab se chal raha + load average

```callout
{
 "kind": "tip",
 "title": "Disk full ka common chor",
 "body": "Zyadatar /var/log ke purane logs. Seedha rm karne ke bajaye logrotate se purane logs compress/delete karo, aur `journalctl --vacuum-time=7d` se purane system logs saaf karo."
}
```

## H – Haath se karo
**Worked example.**
```
uptime
free -h
df -h
du -sh /var/log/* | sort -h | tail -5
sudo apt install htop -y
htop
```

**Aapki baari.**
1. `ps aux | grep bash` chalao aur apne shell ka PID likho.
2. `sleep 300 &` chalao, `ps` se PID dhoondho, `kill` se band karo.
3. `htop` install karo aur sabse zyada memory wala process likho.
4. `systemctl status` se koi bhi ek service (jaise `ssh` ya `cron`) ki halat likho.

## J – Summary
- ps aux, top/htop, kill (phir -9), PID.
- systemctl status/start/stop/restart/enable; logs: journalctl -u.
- apt (Ubuntu) / dnf (RHEL): update, install, remove.
- df -h, du -sh, free -h, uptime; disk full → logs check.
## O – Aage kya
Agla module: **Networking basics**: IP, ports, SSH, firewall. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: why is the server slow?
Monday morning a ticket arrived: "The server is very slow." The new admin panicked. The senior ran 4 commands: `top` (one process eating 98% CPU), `df -h` (disk 99% full), `du -sh /var/log/*` (one log at 40 GB), and `systemctl status nginx`. He rotated the log, restarted the stuck process, and everything was normal in 10 minutes. Troubleshooting means asking the right question with the right command.

**After this lesson you'll be able to see and stop processes, manage services with systemctl, install software, and check disk and memory.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The server is slow. Shall I restart it?"},
  {"character": "guru", "mood": "explaining", "say": "First see what's eating CPU, memory or disk. Restarting without knowing why is a bandage, not a cure."},
  {"character": "chintu", "mood": "surprised", "say": "How do I check?"},
  {"character": "guru", "mood": "happy", "say": "top, free, df. Three commands, a full report."}
 ]
}
```

## A – Analogy: Task Manager and shop staff
On Windows you open Task Manager to see which app is stuck. On Linux, `top` does that. Services are staff who start work automatically when the shop opens (web server, database); `systemctl` is their manager.

## M – Chunk 1: Processes
| Command | Job |
|---|---|
| `ps aux` | List all processes |
| `pgrep -a nginx` | Find a process by name |
| `top` / `htop` | Live CPU and memory (q to quit) |
| `kill PID` | Ask a process to stop politely |
| `kill -9 PID` | Force-stop (last resort) |
| `command &` | Run in the background |

**PID** = a process's ID number. Try a normal `kill` first; use `kill -9` only if it doesn't work.

## M – Chunk 2: Services (systemd)
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "systemctl status nginx (is it running?)", "kind": "start"},
  {"id": "b", "label": "sudo systemctl start / stop / restart nginx"},
  {"id": "c", "label": "sudo systemctl enable nginx (start at boot)"},
  {"id": "d", "label": "journalctl -u nginx -n 50 (service logs)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

`reload` re-reads config without dropping connections; `restart` stops and starts it fully.

## M – Chunk 3: Packages, disk, memory
**Packages:**
| Ubuntu/Debian | RHEL/Rocky/Amazon Linux | Job |
|---|---|---|
| `sudo apt update` | `sudo dnf check-update` | Refresh package lists |
| `sudo apt upgrade` | `sudo dnf upgrade` | Update everything |
| `sudo apt install nginx` | `sudo dnf install nginx` | Install |
| `sudo apt remove nginx` | `sudo dnf remove nginx` | Remove |

**Disk and memory:**
- `df -h` = how full each disk is (human readable)
- `du -sh /var/log/*` = how big each folder is
- `free -h` = RAM and swap
- `uptime` = how long it's been running + load average

```callout
{
 "kind": "tip",
 "title": "The usual disk-full culprit",
 "body": "Usually old logs in /var/log. Instead of rm, use logrotate to compress/delete old logs, and `journalctl --vacuum-time=7d` to clear old system logs."
}
```

## H – Hands-on
**Worked example.**
```
uptime
free -h
df -h
du -sh /var/log/* | sort -h | tail -5
sudo apt install htop -y
htop
```

**Your turn.**
1. Run `ps aux | grep bash` and note your shell's PID.
2. Run `sleep 300 &`, find its PID with `ps`, and stop it with `kill`.
3. Install `htop` and note the process using the most memory.
4. Use `systemctl status` to note the state of any service (e.g. `ssh` or `cron`).

## J – Summary
- ps aux, top/htop, kill (then -9), PID.
- systemctl status/start/stop/restart/enable; logs: journalctl -u.
- apt (Ubuntu) / dnf (RHEL): update, install, remove.
- df -h, du -sh, free -h, uptime; disk full → check the logs.
## O – What's next
Next module: **Networking basics**: IPs, ports, SSH, firewalls. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Processes + services**

- ps aux · top/htop · kill PID · kill -9 (aakhri)
- systemctl status/start/stop/restart/enable
- journalctl -u <service>
- apt / dnf: update · install · remove
- df -h · du -sh · free -h · uptime
===cheat-en===
**Processes + services**

- ps aux · top/htop · kill PID · kill -9 (last resort)
- systemctl status/start/stop/restart/enable
- journalctl -u <service>
- apt / dnf: update · install · remove
- df -h · du -sh · free -h · uptime
===questions===
Q: Server boot hone pe nginx apne aap chale, iske liye? || To make nginx start automatically at boot?
- sudo systemctl start nginx || sudo systemctl start nginx
* sudo systemctl enable nginx || sudo systemctl enable nginx
- sudo apt install boot || sudo apt install boot
> enable boot ke waqt service chalu karta hai; start sirf abhi. || enable starts the service at boot; start only starts it now.

Q: Disk kitni bhari hai, yeh dekhne ki command? || Which command shows how full the disks are?
* df -h || df -h
- free -h || free -h
- ps aux || ps aux
> df = disk free; free -h RAM batata hai. || df = disk free; free -h shows RAM.

Q: Process normal kill se band nahi ho raha. Aakhri raasta? || A process won't stop with a normal kill. Last resort?
- rm PID || rm PID
* kill -9 PID || kill -9 PID
- systemctl enable PID || systemctl enable PID
> -9 (SIGKILL) zabardasti band karta hai; isliye pehle normal kill. || -9 (SIGKILL) force-stops it; that's why normal kill comes first.

---
title: Networking basics: IP, ports, SSH aur firewall
type: text
minutes: 16
free: false
---
===hi===
## S – Story: "website nahi khul rahi"
Client ka phone: "Website nahi khul rahi!" Admin ne step by step check kiya: `ping` se server zinda tha, `ss -tlnp` se dikha nginx port 80 pe sun raha hai, par `curl localhost` chal raha tha aur bahar se nahi. Wajah: firewall ne port 80 band kar rakha tha. `sudo ufw allow 80/tcp` aur site wapas. Networking troubleshooting mein andar se bahar ki taraf check karte hain.

**Is lesson ke baad aap IP aur ports samjhoge, network check karne wali commands chala paoge, SSH se doosre server pe login kar paoge, aur ufw firewall set kar paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "IP address aur port mein farq kya hai?"},
  {"character": "guru", "mood": "explaining", "say": "IP building ka address hai. Port us building ka flat number, jahan khaas service rehti hai."},
  {"character": "priya", "mood": "surprised", "say": "Website kaunse flat mein?"},
  {"character": "guru", "mood": "happy", "say": "HTTP 80, HTTPS 443. SSH 22 mein."}
 ]
}
```

## A – Analogy: apartment ka address
IP = apartment building ka address (192.168.1.10). Port = flat number (80, 443, 22). DNS = phone book jo "google.com" ko address mein badalta hai. Firewall = gate ka guard jo sirf allowed flats tak jaane deta hai.

## M – Chunk 1: Common ports aur network commands
| Port | Service |
|---|---|
| 22 | SSH |
| 80 / 443 | HTTP / HTTPS |
| 3306 / 5432 | MySQL / PostgreSQL |
| 53 | DNS |

| Command | Kaam |
|---|---|
| `ip a` | Machine ka IP |
| `ping -c 4 google.com` | Doosri machine tak pahunch hai? |
| `ss -tlnp` | Kaunse ports pe kaun sun raha hai |
| `curl -I https://site.com` | Website ka HTTP response |
| `nslookup site.com` / `dig site.com` | DNS kya IP bata raha hai |
| `traceroute site.com` | Raaste mein kahan atka |

## M – Chunk 2: SSH se remote login
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "ssh-keygen -t ed25519 (apni key pair banao)", "kind": "start"},
  {"id": "b", "label": "ssh-copy-id user@server (public key server pe)"},
  {"id": "c", "label": "ssh user@server (bina password login)"},
  {"id": "d", "label": "scp file.txt user@server:/tmp/ (file bhejo)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- **Public key** server pe jaati hai; **private key** sirf aapke paas (permission 600). Private key kabhi share mat karo.
- Cloud VM pe: `ssh -i mykey.pem ubuntu@<public-ip>`.

```callout
{
 "kind": "tip",
 "title": "SSH ko mazboot banao",
 "body": "/etc/ssh/sshd_config mein: PasswordAuthentication no (sirf key se login), PermitRootLogin no. Badlav ke baad `sudo systemctl restart ssh`. Pehle ek doosri SSH window khuli rakho, taaki galti ho toh lock na ho jao."
}
```

## M – Chunk 3: Firewall (ufw)
```
sudo ufw allow OpenSSH        # pehle SSH allow, warna khud lock!
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status numbered
sudo ufw delete 3             # rule hatana
```

RHEL family mein `firewalld` (`firewall-cmd`) hota hai. Cloud mein (AWS security group) bhi ek firewall hota hai: dono jagah port khula hona chahiye.

## H – Hands-on
**Worked example.** "Site nahi khul rahi" checklist:
1. `systemctl status nginx` → chal raha?
2. `ss -tlnp | grep :80` → port pe sun raha?
3. `curl -I localhost` → andar se chalta?
4. `sudo ufw status` → port allowed?
5. Cloud security group → port allowed?
6. `dig site.com` → DNS sahi IP pe?

**Aapki baari.**
1. `ip a` se apna IP aur `ss -tlnp` se khule ports likho.
2. `curl -I https://www.google.com` chalao aur status code (200/301) likho.
3. Do VM ya ek cloud VM ho toh SSH key se login karke `scp` se ek file bhejo.

## J – Summary
- IP = address, port = flat number; 22 SSH, 80/443 web.
- ip a, ping, ss -tlnp, curl -I, dig, traceroute.
- SSH keys: public server pe, private aapke paas (600); password login band karo.
- ufw: pehle SSH allow, phir 80/443, phir enable; cloud firewall bhi check karo.
## O – Aage kya
Agla module: **Shell scripting**: kaam ko automate karna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "the website won't open"
The client called: "The website won't open!" The admin checked step by step: `ping` showed the server was alive, `ss -tlnp` showed nginx listening on port 80, and `curl localhost` worked locally but not from outside. The cause: the firewall had port 80 closed. `sudo ufw allow 80/tcp` and the site was back. In network troubleshooting you check from the inside out.

**After this lesson you'll understand IPs and ports, run network-checking commands, log in to another server with SSH, and set up the ufw firewall.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "What's the difference between an IP address and a port?"},
  {"character": "guru", "mood": "explaining", "say": "The IP is the building's address. The port is the flat number where a specific service lives."},
  {"character": "priya", "mood": "surprised", "say": "Which flat is the website in?"},
  {"character": "guru", "mood": "happy", "say": "HTTP 80, HTTPS 443. SSH is in 22."}
 ]
}
```

## A – Analogy: an apartment address
IP = the apartment building's address (192.168.1.10). Port = the flat number (80, 443, 22). DNS = the phone book that turns "google.com" into an address. Firewall = the gate guard who only lets people through to allowed flats.

## M – Chunk 1: Common ports and network commands
| Port | Service |
|---|---|
| 22 | SSH |
| 80 / 443 | HTTP / HTTPS |
| 3306 / 5432 | MySQL / PostgreSQL |
| 53 | DNS |

| Command | Job |
|---|---|
| `ip a` | This machine's IP |
| `ping -c 4 google.com` | Can we reach another machine? |
| `ss -tlnp` | Which process listens on which port |
| `curl -I https://site.com` | A website's HTTP response |
| `nslookup site.com` / `dig site.com` | What IP DNS returns |
| `traceroute site.com` | Where on the route it gets stuck |

## M – Chunk 2: Remote login with SSH
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "ssh-keygen -t ed25519 (make your key pair)", "kind": "start"},
  {"id": "b", "label": "ssh-copy-id user@server (public key to the server)"},
  {"id": "c", "label": "ssh user@server (log in without a password)"},
  {"id": "d", "label": "scp file.txt user@server:/tmp/ (send a file)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- The **public key** goes on the server; the **private key** stays with you only (permission 600). Never share the private key.
- On a cloud VM: `ssh -i mykey.pem ubuntu@<public-ip>`.

```callout
{
 "kind": "tip",
 "title": "Harden SSH",
 "body": "In /etc/ssh/sshd_config: PasswordAuthentication no (key login only), PermitRootLogin no. Then `sudo systemctl restart ssh`. Keep a second SSH window open first, so a mistake doesn't lock you out."
}
```

## M – Chunk 3: Firewall (ufw)
```
sudo ufw allow OpenSSH        # allow SSH first, or you lock yourself out!
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status numbered
sudo ufw delete 3             # remove a rule
```

The RHEL family uses `firewalld` (`firewall-cmd`). In the cloud there's another firewall too (e.g. an AWS security group): the port must be open in both places.

## H – Hands-on
**Worked example.** The "site won't open" checklist:
1. `systemctl status nginx` → running?
2. `ss -tlnp | grep :80` → listening on the port?
3. `curl -I localhost` → works locally?
4. `sudo ufw status` → port allowed?
5. Cloud security group → port allowed?
6. `dig site.com` → DNS pointing to the right IP?

**Your turn.**
1. Note your IP with `ip a` and the open ports with `ss -tlnp`.
2. Run `curl -I https://www.google.com` and note the status code (200/301).
3. If you have two VMs or a cloud VM, log in with an SSH key and send a file with `scp`.

## J – Summary
- IP = address, port = flat number; 22 SSH, 80/443 web.
- ip a, ping, ss -tlnp, curl -I, dig, traceroute.
- SSH keys: public on the server, private with you (600); turn off password login.
- ufw: allow SSH first, then 80/443, then enable; check the cloud firewall too.
## O – What's next
Next module: **Shell scripting**: automating your work. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Networking**

- 22 SSH · 80 HTTP · 443 HTTPS · 3306 MySQL
- ip a · ping · ss -tlnp · curl -I · dig
- ssh-keygen → ssh-copy-id → ssh → scp
- Private key 600, share nahi
- ufw allow OpenSSH pehle, phir enable
===cheat-en===
**Networking**

- 22 SSH · 80 HTTP · 443 HTTPS · 3306 MySQL
- ip a · ping · ss -tlnp · curl -I · dig
- ssh-keygen → ssh-copy-id → ssh → scp
- Private key 600, never shared
- ufw allow OpenSSH first, then enable
===questions===
Q: HTTPS website kis port pe chalti hai? || Which port does an HTTPS website use?
- 22 || 22
- 80 || 80
* 443 || 443
> 443 = HTTPS, 80 = HTTP, 22 = SSH. || 443 = HTTPS, 80 = HTTP, 22 = SSH.

Q: Remote server pe ufw enable karne se pehle sabse zaroori kya hai? || What's most important before enabling ufw on a remote server?
* SSH (OpenSSH) ko allow karna || Allowing SSH (OpenSSH)
- Port 80 band karna || Closing port 80
- Server restart || Restarting the server
> Warna enable karte hi aapka SSH connection kat jayega. || Otherwise your SSH connection drops the moment you enable it.

Q: Kaunse ports pe kaun sa process sun raha hai, yeh kaise dekhein? || How do you see which process listens on which port?
- ping || ping
* ss -tlnp || ss -tlnp
- chmod || chmod
> ss -tlnp listening TCP ports aur process dikhata hai. || ss -tlnp shows listening TCP ports and their processes.

---
title: Web server setup: Nginx, website aur HTTPS
type: text
minutes: 17
free: false
---
===hi===
## S – Story: pehli live website, 30 minute mein
Neha ko ek NGO ki website live karni thi. Usne ek chhoti Ubuntu VM li, `apt install nginx` kiya, files `/var/www/ngo` mein daali, ek server block likha, firewall khola, domain ka DNS VM ke IP pe set kiya, aur Let's Encrypt se free HTTPS lagaya. 30 minute mein `https://ngo-site.org` live. Interview mein jab usne yeh steps bataye, interviewer ne kaha: "Yeh toh hum roz karte hain."

**Is lesson ke baad aap Nginx install kar paoge, ek website ka server block likh paoge, logs padh paoge, aur Certbot se HTTPS laga paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Website ki files toh hain. Duniya tak pahunchengi kaise?"},
  {"character": "guru", "mood": "explaining", "say": "Web server chahiye: Nginx. Browser maangta hai, Nginx file deta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur taala wala HTTPS?"},
  {"character": "guru", "mood": "happy", "say": "Let's Encrypt se free certificate, Certbot ek command mein laga deta hai."}
 ]
}
```

## A – Analogy: library ka counter
Browser = library mein aaya padhne wala. Nginx = counter ka librarian. Woh poochta hai "kaunsi kitaab?" (URL), shelf (`/var/www/site`) se laata hai, aur register (`access.log`) mein likhta hai. Kitaab na mile toh "404" bolta hai.

## M – Chunk 1: Install aur pehla page
```
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
sudo ufw allow 'Nginx Full'      # 80 + 443
curl -I localhost                # 200 OK
```
Browser mein server ka IP kholo: "Welcome to nginx" page.

| Path | Kya hai |
|---|---|
| `/etc/nginx/nginx.conf` | Main config |
| `/etc/nginx/sites-available/` | Har site ki config |
| `/etc/nginx/sites-enabled/` | Chalu sites (symlink) |
| `/var/www/` | Website files |
| `/var/log/nginx/access.log`, `error.log` | Logs |

## M – Chunk 2: Apni site ka server block
```
sudo mkdir -p /var/www/mysite
sudo chown -R $USER:$USER /var/www/mysite
echo "<h1>Hello from mysite</h1>" > /var/www/mysite/index.html
sudo nano /etc/nginx/sites-available/mysite
```
```
server {
    listen 80;
    server_name mysite.example.com;
    root /var/www/mysite;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
}
```
```
sudo ln -s /etc/nginx/sites-available/mysite /etc/nginx/sites-enabled/
sudo nginx -t                  # config test (zaroori!)
sudo systemctl reload nginx
```

```callout
{
 "kind": "warning",
 "title": "Reload se pehle nginx -t",
 "body": "Config mein ek semicolon bhi chhoota toh Nginx restart pe band ho sakta hai aur saari sites gir jaati hain. Hamesha `sudo nginx -t` se test, phir `reload`."
}
```

## M – Chunk 3: Domain, HTTPS aur troubleshooting
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "DNS: domain ka A record → server ka public IP", "kind": "start"},
  {"id": "b", "label": "Firewall + cloud security group: 80, 443 khule"},
  {"id": "c", "label": "sudo apt install certbot python3-certbot-nginx"},
  {"id": "d", "label": "sudo certbot --nginx -d mysite.example.com"},
  {"id": "e", "label": "Auto-renew: sudo certbot renew --dry-run", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Error | Aam wajah | Check |
|---|---|---|
| 403 Forbidden | Permissions ya index file nahi | `ls -l /var/www/mysite`, `error.log` |
| 404 Not Found | Galat root ya file ka naam | server block ka `root` |
| 502 Bad Gateway | Peeche ka app (Node/PHP) band | app ki service status |
| Site khulti hi nahi | Firewall/DNS | `ufw status`, `dig domain` |

Logs: `sudo tail -f /var/log/nginx/error.log`.

## H – Hands-on
**Worked example.** Ek VM pe do sites: `blog.example.com` aur `shop.example.com`, dono ke alag server blocks aur alag `/var/www` folders; Nginx `server_name` dekh ke sahi site deta hai.

**Aapki baari.**
1. Nginx install karo aur default page browser/`curl` mein dekho.
2. `mysite` ka server block banao, apna `index.html` (naam + skills) daalo, `nginx -t` aur reload karo.
3. Jaan-boojh ke index.html ka naam badlo, browser mein error dekho, `error.log` mein line dhoondho, phir theek karo.
4. Domain ho toh Certbot se HTTPS lagao (optional).

## J – Summary
- Install: apt install nginx, enable --now, ufw 'Nginx Full'.
- Site: /var/www/site + sites-available server block + symlink in sites-enabled.
- Hamesha `nginx -t`, phir `reload`.
- HTTPS: DNS A record → Certbot --nginx → auto-renew.
- 403/404/502 ke liye error.log padho.
## O – Aage kya
Agla lesson: **Capstone**: Linux web server + backup script, poora setup. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a first live website in 30 minutes
Neha had to put an NGO's website live. She took a small Ubuntu VM, ran `apt install nginx`, put the files in `/var/www/ngo`, wrote a server block, opened the firewall, pointed the domain's DNS at the VM's IP, and added free HTTPS with Let's Encrypt. In 30 minutes `https://ngo-site.org` was live. When she described these steps in an interview, the interviewer said: "That's what we do every day."

**After this lesson you'll be able to install Nginx, write a server block for a website, read its logs, and add HTTPS with Certbot.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I have the website files. How do they reach the world?"},
  {"character": "guru", "mood": "explaining", "say": "You need a web server: Nginx. The browser asks, Nginx hands over the file."},
  {"character": "chintu", "mood": "surprised", "say": "And the padlock, HTTPS?"},
  {"character": "guru", "mood": "happy", "say": "A free Let's Encrypt certificate; Certbot installs it in one command."}
 ]
}
```

## A – Analogy: the library counter
The browser = a reader at the library. Nginx = the librarian at the counter. They ask "which book?" (the URL), fetch it from the shelf (`/var/www/site`), and note it in the register (`access.log`). If the book isn't there, they say "404".

## M – Chunk 1: Install and first page
```
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
sudo ufw allow 'Nginx Full'      # 80 + 443
curl -I localhost                # 200 OK
```
Open the server's IP in a browser: the "Welcome to nginx" page.

| Path | What it is |
|---|---|
| `/etc/nginx/nginx.conf` | Main config |
| `/etc/nginx/sites-available/` | Each site's config |
| `/etc/nginx/sites-enabled/` | Active sites (symlinks) |
| `/var/www/` | Website files |
| `/var/log/nginx/access.log`, `error.log` | Logs |

## M – Chunk 2: A server block for your site
```
sudo mkdir -p /var/www/mysite
sudo chown -R $USER:$USER /var/www/mysite
echo "<h1>Hello from mysite</h1>" > /var/www/mysite/index.html
sudo nano /etc/nginx/sites-available/mysite
```
```
server {
    listen 80;
    server_name mysite.example.com;
    root /var/www/mysite;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
}
```
```
sudo ln -s /etc/nginx/sites-available/mysite /etc/nginx/sites-enabled/
sudo nginx -t                  # test the config (essential!)
sudo systemctl reload nginx
```

```callout
{
 "kind": "warning",
 "title": "nginx -t before reload",
 "body": "One missing semicolon can stop Nginx on restart and take every site down. Always test with `sudo nginx -t`, then `reload`."
}
```

## M – Chunk 3: Domain, HTTPS and troubleshooting
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "DNS: the domain's A record → the server's public IP", "kind": "start"},
  {"id": "b", "label": "Firewall + cloud security group: 80 and 443 open"},
  {"id": "c", "label": "sudo apt install certbot python3-certbot-nginx"},
  {"id": "d", "label": "sudo certbot --nginx -d mysite.example.com"},
  {"id": "e", "label": "Auto-renew: sudo certbot renew --dry-run", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Error | Usual cause | Check |
|---|---|---|
| 403 Forbidden | Permissions, or no index file | `ls -l /var/www/mysite`, `error.log` |
| 404 Not Found | Wrong root or file name | The server block's `root` |
| 502 Bad Gateway | The app behind it (Node/PHP) is down | The app service's status |
| Site doesn't load at all | Firewall/DNS | `ufw status`, `dig domain` |

Logs: `sudo tail -f /var/log/nginx/error.log`.

## H – Hands-on
**Worked example.** Two sites on one VM: `blog.example.com` and `shop.example.com`, each with its own server block and `/var/www` folder; Nginx serves the right one by checking `server_name`.

**Your turn.**
1. Install Nginx and view the default page in a browser or with `curl`.
2. Create the `mysite` server block, add your own `index.html` (name + skills), run `nginx -t` and reload.
3. Rename index.html on purpose, see the error in the browser, find the line in `error.log`, then fix it.
4. If you have a domain, add HTTPS with Certbot (optional).

## J – Summary
- Install: apt install nginx, enable --now, ufw 'Nginx Full'.
- A site: /var/www/site + a server block in sites-available + a symlink in sites-enabled.
- Always `nginx -t`, then `reload`.
- HTTPS: DNS A record → Certbot --nginx → auto-renew.
- Read error.log for 403/404/502.
## O – What's next
Next lesson: **Capstone**: a full Linux web server + backup script setup. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Nginx**

- apt install nginx · systemctl enable --now nginx
- ufw allow 'Nginx Full'
- /var/www/site · sites-available → ln -s → sites-enabled
- nginx -t → reload
- certbot --nginx -d domain
- 403 permission · 404 root/file · 502 app band
===cheat-en===
**Nginx**

- apt install nginx · systemctl enable --now nginx
- ufw allow 'Nginx Full'
- /var/www/site · sites-available → ln -s → sites-enabled
- nginx -t → reload
- certbot --nginx -d domain
- 403 permissions · 404 root/file · 502 app down
===questions===
Q: Nginx config badalne ke baad reload se pehle kya chalana chahiye? || What should you run before reloading after changing Nginx config?
* sudo nginx -t || sudo nginx -t
- sudo rm nginx.conf || sudo rm nginx.conf
- sudo ufw disable || sudo ufw disable
> nginx -t syntax test karta hai; galat config se sites gir sakti hain. || nginx -t checks syntax; a bad config can take sites down.

Q: Browser mein "502 Bad Gateway" aaye toh sabse pehle kya check karein? || A browser shows "502 Bad Gateway". What do you check first?
- Domain ki spelling || The domain spelling
* Nginx ke peeche chalne wala app (jaise Node/PHP) chal raha hai ya nahi || Whether the app behind Nginx (e.g. Node/PHP) is running
- Monitor ka cable || The monitor cable
> 502 = Nginx ko peeche ke app se jawab nahi mila. || 502 = Nginx got no valid reply from the app behind it.

Q: Free HTTPS certificate lagane ka common tool? || A common tool for adding a free HTTPS certificate?
- htop || htop
* Certbot (Let's Encrypt) || Certbot (Let's Encrypt)
- crontab || crontab
> Certbot Let's Encrypt certificate leta aur Nginx mein lagata hai. || Certbot obtains a Let's Encrypt certificate and configures Nginx.

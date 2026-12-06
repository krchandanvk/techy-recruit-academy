---
title: File system aur file commands
type: text
minutes: 15
free: false
---
===hi===
## S – Story: rm -rf ka darr
Ek intern ko purane log files hatane the. Usne galat folder mein `rm -rf *` chala diya aur website ki saari files ud gayi. Backup tha, isliye 2 ghante mein site wapas aayi, par sabak pakka: Linux mein **recycle bin nahi hota**. Pehle `pwd` aur `ls` se dekho, phir delete karo.

**Is lesson ke baad aap Linux folder structure samjhoge, aur files/folders bana, copy, move, delete, padh aur dhoondh paoge, safe tareeke se.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Windows mein C: drive hota hai. Linux mein?"},
  {"character": "guru", "mood": "explaining", "say": "Linux mein sab ek hi ped se nikalta hai, jiski jad hai / (root)."},
  {"character": "priya", "mood": "surprised", "say": "Pen drive bhi?"},
  {"character": "guru", "mood": "happy", "say": "Haan, woh bhi kisi folder mein 'mount' hoti hai, jaise /media ya /mnt."}
 ]
}
```

## A – Analogy: ek bada almirah
Poora system ek almirah hai jiska main darwaza `/` hai. Andar khaane hain: kapde (`/home`), dawaiyan (`/bin`, zaroori tools), settings ki diary (`/etc`), aur roz badalne wala saaman (`/var`, jaise logs).

## M – Chunk 1: Folder structure
```mindmap
{
 "center": "/ (root)",
 "branches": [
  {"label": "/home", "children": ["Users ke folders", "/home/pooja"]},
  {"label": "/etc", "children": ["Configuration files", "/etc/nginx, /etc/passwd"]},
  {"label": "/var", "children": ["Badalne wala data", "/var/log (logs)", "/var/www (websites)"]},
  {"label": "/bin, /usr", "children": ["Commands aur programs"]},
  {"label": "/tmp, /root", "children": ["/tmp: temporary", "/root: root user ka home"]}
 ]
}
```

**Path:** absolute (`/var/log/syslog`, `/` se shuru) ya relative (`../logs`, abhi ke folder se). `.` = yahi folder, `..` = ek upar.

## M – Chunk 2: Banana, copy, move, delete
| Command | Kaam | Example |
|---|---|---|
| `mkdir` | Folder banao | `mkdir -p projects/site/css` (beech ke bhi) |
| `touch` | Khaali file banao | `touch notes.txt` |
| `cp` | Copy | `cp a.txt b.txt`, folder: `cp -r site site_backup` |
| `mv` | Move / rename | `mv old.txt new.txt`, `mv a.txt /tmp/` |
| `rm` | Delete file | `rm notes.txt`, poochke: `rm -i *.log` |
| `rm -r` | Folder delete | `rm -r old_site` (dhyan se!) |

```callout
{
 "kind": "warning",
 "title": "rm se pehle 3 check",
 "body": "1) pwd: sahi folder mein ho? 2) ls: wahi files hain jo hatani hain? 3) Zaroori data ka backup hai? Root ke saath 'rm -rf /' jaisi command kabhi mat chalao."
}
```

## M – Chunk 3: Padhna, edit karna, dhoondhna
- `cat file` = poori file dikhao (chhoti file ke liye)
- `less file` = page-by-page (q se bahar, / se search)
- `head -n 20 file`, `tail -n 20 file` = pehli/aakhri 20 lines
- `tail -f /var/log/syslog` = live log dekho (Ctrl+C se band)
- `nano file` = simple editor (Ctrl+O save, Ctrl+X bahar)
- `find /var/log -name "*.log"` = naam se file dhoondho
- `find . -size +100M` = 100 MB se badi files

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "pwd + ls (kahan hoon)", "kind": "start"},
  {"id": "b", "label": "cp -r (backup)"},
  {"id": "c", "label": "nano / mv (badlav)"},
  {"id": "d", "label": "ls / cat (check)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## H – Haath se karo
**Worked example.**
```
mkdir -p ~/practice/site
cd ~/practice/site
touch index.html about.html
nano index.html          # kuch likho, save
cp -r ~/practice/site ~/practice/site_backup
mv about.html contact.html
ls -l
```

**Aapki baari.**
1. Upar ke commands chalao aur `ls -l` ka output dekho.
2. `/var/log` mein jao aur `tail -n 5` se kisi bhi log ki aakhri 5 lines dekho.
3. `find ~ -name "*.html"` se apni html files dhoondho.

## J – Summary
- Sab kuch `/` se: /home, /etc (config), /var (logs, websites), /bin, /tmp.
- Absolute path `/` se; relative abhi ke folder se; `..` = upar.
- mkdir -p, touch, cp -r, mv, rm (recycle bin nahi!).
- cat, less, head, tail -f, nano, find.
## O – Aage kya
Agla lesson: **grep, pipes aur redirection**: logs se kaam ki line nikaalna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the fear of rm -rf
An intern had to remove old log files. He ran `rm -rf *` in the wrong folder and wiped out all the website's files. There was a backup, so the site was back in 2 hours, but the lesson stuck: Linux has **no recycle bin**. Check with `pwd` and `ls` first, then delete.

**After this lesson you'll understand the Linux folder structure and be able to create, copy, move, delete, read and find files and folders safely.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Windows has a C: drive. What about Linux?"},
  {"character": "guru", "mood": "explaining", "say": "In Linux everything grows from one tree, whose root is / ."},
  {"character": "priya", "mood": "surprised", "say": "Even a pen drive?"},
  {"character": "guru", "mood": "happy", "say": "Yes, it gets 'mounted' into a folder too, like /media or /mnt."}
 ]
}
```

## A – Analogy: one big wardrobe
The whole system is a wardrobe whose main door is `/`. Inside are shelves: clothes (`/home`), medicines (`/bin`, essential tools), a settings diary (`/etc`), and things that change daily (`/var`, like logs).

## M – Chunk 1: Folder structure
```mindmap
{
 "center": "/ (root)",
 "branches": [
  {"label": "/home", "children": ["Users' folders", "/home/pooja"]},
  {"label": "/etc", "children": ["Configuration files", "/etc/nginx, /etc/passwd"]},
  {"label": "/var", "children": ["Changing data", "/var/log (logs)", "/var/www (websites)"]},
  {"label": "/bin, /usr", "children": ["Commands and programs"]},
  {"label": "/tmp, /root", "children": ["/tmp: temporary", "/root: root user's home"]}
 ]
}
```

**Paths:** absolute (`/var/log/syslog`, starts at `/`) or relative (`../logs`, from the current folder). `.` = this folder, `..` = one up.

## M – Chunk 2: Create, copy, move, delete
| Command | Job | Example |
|---|---|---|
| `mkdir` | Make a folder | `mkdir -p projects/site/css` (with parents) |
| `touch` | Make an empty file | `touch notes.txt` |
| `cp` | Copy | `cp a.txt b.txt`, folders: `cp -r site site_backup` |
| `mv` | Move / rename | `mv old.txt new.txt`, `mv a.txt /tmp/` |
| `rm` | Delete a file | `rm notes.txt`, with prompts: `rm -i *.log` |
| `rm -r` | Delete a folder | `rm -r old_site` (carefully!) |

```callout
{
 "kind": "warning",
 "title": "3 checks before rm",
 "body": "1) pwd: right folder? 2) ls: are these the files to remove? 3) Is important data backed up? Never run commands like 'rm -rf /' as root."
}
```

## M – Chunk 3: Read, edit, find
- `cat file` = show the whole file (for small files)
- `less file` = page by page (q to quit, / to search)
- `head -n 20 file`, `tail -n 20 file` = first/last 20 lines
- `tail -f /var/log/syslog` = watch a log live (Ctrl+C to stop)
- `nano file` = a simple editor (Ctrl+O save, Ctrl+X exit)
- `find /var/log -name "*.log"` = find files by name
- `find . -size +100M` = files bigger than 100 MB

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "pwd + ls (where am I)", "kind": "start"},
  {"id": "b", "label": "cp -r (backup)"},
  {"id": "c", "label": "nano / mv (change)"},
  {"id": "d", "label": "ls / cat (check)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## H – Hands-on
**Worked example.**
```
mkdir -p ~/practice/site
cd ~/practice/site
touch index.html about.html
nano index.html          # write something, save
cp -r ~/practice/site ~/practice/site_backup
mv about.html contact.html
ls -l
```

**Your turn.**
1. Run the commands above and look at the `ls -l` output.
2. Go to `/var/log` and use `tail -n 5` to see the last 5 lines of any log.
3. Use `find ~ -name "*.html"` to find your html files.

## J – Summary
- Everything starts at `/`: /home, /etc (config), /var (logs, websites), /bin, /tmp.
- Absolute paths start at `/`; relative from the current folder; `..` = up.
- mkdir -p, touch, cp -r, mv, rm (no recycle bin!).
- cat, less, head, tail -f, nano, find.
## O – What's next
Next lesson: **grep, pipes and redirection**: pulling useful lines out of logs. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Files**

- / → /home · /etc · /var/log · /var/www · /tmp
- mkdir -p · touch · cp -r · mv · rm -i
- Recycle bin nahi: pwd + ls pehle
- cat · less · head · tail -f · nano
- find <path> -name "*.log"
===cheat-en===
**Files**

- / → /home · /etc · /var/log · /var/www · /tmp
- mkdir -p · touch · cp -r · mv · rm -i
- No recycle bin: pwd + ls first
- cat · less · head · tail -f · nano
- find <path> -name "*.log"
===questions===
Q: Linux mein configuration files aam taur pe kahan hoti hain? || Where are configuration files usually kept in Linux?
- /home || /home
* /etc || /etc
- /tmp || /tmp
> /etc mein system aur services ki config files hoti hain. || /etc holds system and service configuration files.

Q: Log file ko live (nayi lines aate hi) dekhne ki command? || Which command watches a log file live as new lines arrive?
- cat || cat
- head -n 10 || head -n 10
* tail -f || tail -f
> tail -f file ke end pe nayi lines dikhata rehta hai. || tail -f keeps showing new lines at the end of the file.

Q: Folder ko uske andar ki sab files ke saath copy karna? || Copying a folder with everything inside it?
* cp -r site site_backup || cp -r site site_backup
- cp site site_backup || cp site site_backup
- mv -r site site_backup || mv -r site site_backup
> Folder copy ke liye -r (recursive) chahiye. || Copying a folder needs -r (recursive).

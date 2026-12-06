---
title: Users, groups aur permissions (chmod, chown, sudo)
type: text
minutes: 16
free: false
---
===hi===
## S – Story: chmod 777 ka "jugaad"
Website upload nahi ho rahi thi: "Permission denied". Ek developer ne jaldi mein `chmod -R 777 /var/www` chala diya. Upload chal gaya. Do hafte baad hacker ne usi folder mein ek script daal di, kyunki 777 matlab **koi bhi** likh sakta tha. Sahi fix tha: folder ka owner web server user ko banana aur `755`/`644` rakhna.

**Is lesson ke baad aap rwx permissions padh paoge, chmod (number aur letter dono) aur chown chala paoge, aur users/groups/sudo sambhal paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Permission denied aaye toh 777 kar do, sab kehte hain."},
  {"character": "guru", "mood": "explaining", "say": "777 matlab ghar ka darwaza poori duniya ke liye khula. Kaam chalega, par chor bhi aayega."},
  {"character": "priya", "mood": "surprised", "say": "Toh sahi tarika?"},
  {"character": "guru", "mood": "happy", "say": "Sahi owner, aur utni hi permission jitni chahiye."}
 ]
}
```

## A – Analogy: ghar ki chaabiyan
Har file ke 3 tarah ke log: **maalik** (owner), **parivaar** (group), **baaki duniya** (others). Har ek ke liye 3 chaabiyan: padhna (r), likhna (w), chalana/andar jaana (x).

## M – Chunk 1: Permissions padhna
```
-rwxr-xr-- 1 pooja devs 1200 Dec 6 backup.sh
```
| Hissa | Matlab |
|---|---|
| `-` | File (`d` = folder) |
| `rwx` | Owner (pooja): read, write, execute |
| `r-x` | Group (devs): read, execute |
| `r--` | Others: sirf read |

Folder pe: `r` = list dekhna, `w` = files banana/hatana, `x` = andar jaana (`cd`).

## M – Chunk 2: chmod aur chown
**Number tarika:** r=4, w=2, x=1. Har group ka jod.
| Number | Matlab | Kahan |
|---|---|---|
| 755 | rwx r-x r-x | Scripts, folders |
| 644 | rw- r-- r-- | Normal files (html, config) |
| 600 | rw- --- --- | Private (SSH key) |
| 700 | rwx --- --- | Private folder/script |
| 777 | sab ko sab | **Avoid** |

```
chmod 644 index.html
chmod 755 backup.sh
chmod u+x deploy.sh       # owner ko execute
chmod g-w report.txt      # group se write hatao
chown www-data:www-data /var/www/site -R   # owner badlo
```

```callout
{
 "kind": "warning",
 "title": "777 kabhi nahi",
 "body": "'Permission denied' ka asli hal: dekho kaun sa user file chala raha hai (jaise web server ka www-data), aur owner/group sahi karo. 777 security hole hai."
}
```

## M – Chunk 3: Users, groups, sudo
```mindmap
{
 "center": "Users & groups",
 "branches": [
  {"label": "User", "children": ["sudo adduser ravi", "sudo passwd ravi", "/etc/passwd mein list"]},
  {"label": "Group", "children": ["sudo groupadd devs", "sudo usermod -aG devs ravi", "groups ravi"]},
  {"label": "sudo", "children": ["Admin kaam ek command ke liye", "sudo apt update", "sudo group ke log hi"]},
  {"label": "root", "children": ["Sab power", "Seedha root login avoid", "Galti = bada nuksaan"]}
 ]
}
```

`usermod -aG` mein `-a` zaroori hai; bina `-a` ke user baaki groups se nikal jaata hai.

## H – Hands-on
**Worked example.**
```
sudo adduser ravi
sudo groupadd devs
sudo usermod -aG devs ravi
mkdir ~/team && sudo chown :devs ~/team
chmod 770 ~/team          # owner + group sab, others kuch nahi
ls -ld ~/team
```

**Aapki baari.**
1. `ls -l` ke 3 lines ka output lekar har ek ki permission shabdon mein likho.
2. In ko number mein badlo: `rw-r-----`, `rwxr-x---`, `rw-rw-r--`.
3. Ek script banao, `chmod u+x` karo, aur `./script.sh` se chalao.

## J – Summary
- Owner / group / others × r (4) w (2) x (1).
- 644 files, 755 scripts/folders, 600 private keys; 777 kabhi nahi.
- chmod (number/letter), chown user:group, -R poore folder pe.
- adduser, groupadd, usermod -aG, sudo; root seedha use mat karo.
## O – Aage kya
Agla module: **Processes aur services**: kya chal raha hai, kaise rokein, kaise start karein. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the chmod 777 "hack"
Website uploads were failing: "Permission denied". A developer, in a hurry, ran `chmod -R 777 /var/www`. Uploads worked. Two weeks later a hacker dropped a script into that folder, because 777 meant **anyone** could write there. The right fix was making the web server user the folder's owner and keeping `755`/`644`.

**After this lesson you'll be able to read rwx permissions, use chmod (numbers and letters) and chown, and manage users, groups and sudo.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Everyone says: permission denied? Just do 777."},
  {"character": "guru", "mood": "explaining", "say": "777 opens your front door to the whole world. It works, and thieves walk in too."},
  {"character": "priya", "mood": "surprised", "say": "So what's the right way?"},
  {"character": "guru", "mood": "happy", "say": "The right owner, and only the permissions needed."}
 ]
}
```

## A – Analogy: house keys
Every file has 3 kinds of people: the **owner**, the **family** (group) and **everyone else** (others). Each gets up to 3 keys: read (r), write (w), and execute/enter (x).

## M – Chunk 1: Reading permissions
```
-rwxr-xr-- 1 pooja devs 1200 Dec 6 backup.sh
```
| Part | Meaning |
|---|---|
| `-` | A file (`d` = folder) |
| `rwx` | Owner (pooja): read, write, execute |
| `r-x` | Group (devs): read, execute |
| `r--` | Others: read only |

On a folder: `r` = list contents, `w` = create/delete files, `x` = enter it (`cd`).

## M – Chunk 2: chmod and chown
**Numbers:** r=4, w=2, x=1, added per group.
| Number | Meaning | Where |
|---|---|---|
| 755 | rwx r-x r-x | Scripts, folders |
| 644 | rw- r-- r-- | Normal files (html, config) |
| 600 | rw- --- --- | Private (SSH keys) |
| 700 | rwx --- --- | Private folder/script |
| 777 | everything for everyone | **Avoid** |

```
chmod 644 index.html
chmod 755 backup.sh
chmod u+x deploy.sh       # give the owner execute
chmod g-w report.txt      # remove write from group
chown www-data:www-data /var/www/site -R   # change owner
```

```callout
{
 "kind": "warning",
 "title": "Never 777",
 "body": "The real fix for 'Permission denied': find which user runs the program (e.g. the web server's www-data) and set the right owner/group. 777 is a security hole."
}
```

## M – Chunk 3: Users, groups, sudo
```mindmap
{
 "center": "Users & groups",
 "branches": [
  {"label": "User", "children": ["sudo adduser ravi", "sudo passwd ravi", "Listed in /etc/passwd"]},
  {"label": "Group", "children": ["sudo groupadd devs", "sudo usermod -aG devs ravi", "groups ravi"]},
  {"label": "sudo", "children": ["Admin rights for one command", "sudo apt update", "Only sudo-group members"]},
  {"label": "root", "children": ["Full power", "Avoid direct root login", "Mistakes = big damage"]}
 ]
}
```

The `-a` in `usermod -aG` matters; without it the user is removed from their other groups.

## H – Hands-on
**Worked example.**
```
sudo adduser ravi
sudo groupadd devs
sudo usermod -aG devs ravi
mkdir ~/team && sudo chown :devs ~/team
chmod 770 ~/team          # owner + group full, others nothing
ls -ld ~/team
```

**Your turn.**
1. Take 3 lines of `ls -l` output and write each one's permissions in words.
2. Convert to numbers: `rw-r-----`, `rwxr-x---`, `rw-rw-r--`.
3. Create a script, `chmod u+x` it, and run it with `./script.sh`.

## J – Summary
- Owner / group / others × r (4) w (2) x (1).
- 644 for files, 755 for scripts/folders, 600 for private keys; never 777.
- chmod (numbers/letters), chown user:group, -R for a whole folder.
- adduser, groupadd, usermod -aG, sudo; avoid using root directly.
## O – What's next
Next module: **Processes and services**: what's running, how to stop it, how to start it. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Permissions**

- owner · group · others
- r=4 w=2 x=1
- 644 file · 755 script/folder · 600 key · 777 nahi
- chmod u+x · chown user:group -R
- usermod -aG group user (-a zaroori)
===cheat-en===
**Permissions**

- owner · group · others
- r=4 w=2 x=1
- 644 file · 755 script/folder · 600 key · never 777
- chmod u+x · chown user:group -R
- usermod -aG group user (-a matters)
===questions===
Q: `rw-r--r--` ka number kya hai? || What number is `rw-r--r--`?
* 644 || 644
- 755 || 755
- 600 || 600
> rw- = 6, r-- = 4, r-- = 4. || rw- = 6, r-- = 4, r-- = 4.

Q: SSH private key file ki sahi permission? || The right permission for an SSH private key file?
- 777 || 777
- 755 || 755
* 600 || 600
> Sirf owner padh/likh sake; SSH zyada khuli key maanta hi nahi. || Only the owner should read/write it; SSH rejects keys that are too open.

Q: User ravi ko devs group mein jodna, baaki groups hataye bina? || Add user ravi to the devs group without removing other groups?
- sudo usermod -G devs ravi || sudo usermod -G devs ravi
* sudo usermod -aG devs ravi || sudo usermod -aG devs ravi
- sudo chmod devs ravi || sudo chmod devs ravi
> -a (append) ke bina user purane groups se nikal jaata hai. || Without -a (append), the user loses their other groups.

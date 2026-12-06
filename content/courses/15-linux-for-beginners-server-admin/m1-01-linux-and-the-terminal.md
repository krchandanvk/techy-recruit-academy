---
title: Linux kya hai, aur terminal se pehli mulaqat
type: text
minutes: 13
free: true
---
===hi===
## S – Story: mouse nahi, sirf keyboard
Pooja ki pehli IT support job ke pehle din senior ne kaha: "Server pe login karo aur dekho disk kitni bhari hai." Screen pe na icons the, na mouse. Sirf ek kaala box aur blinking cursor. Usne `df -h` likha, Enter dabaya, aur jawab saamne tha. Duniya ke zyadatar web servers, cloud machines aur Android phones Linux pe chalte hain, aur unhe sambhalne ka sabse tez tarika terminal hai.

**Is lesson ke baad aap samjhoge Linux kya hai, apne laptop pe Linux kaise chalayein, aur terminal mein pehle 6 commands se ghoom paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Kaali screen pe type karna? Darr lagta hai, kuch toot na jaaye."},
  {"character": "guru", "mood": "explaining", "say": "Terminal bas computer se baat karne ka seedha tarika hai. Aap poochte ho, woh jawab deta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Toh mouse se tez?"},
  {"character": "guru", "mood": "happy", "say": "Server pe toh mouse hota hi nahi. Aur ek line se 100 files ka kaam ho jaata hai."}
 ]
}
```

## A – Analogy: restaurant ka waiter
Restaurant (computer) ki kitchen (kernel) mein aap seedha nahi jaate. Waiter (shell/terminal) ko order dete ho, woh kitchen tak pahunchata hai aur khana (output) laata hai. Order saaf bolo, khana sahi aayega.

## M – Chunk 1: Linux, kernel, distro
```mindmap
{
 "center": "Linux",
 "branches": [
  {"label": "Kernel", "children": ["Hardware se baat", "Memory, CPU, devices"]},
  {"label": "Shell", "children": ["Bash (sabse common)", "Commands samajhta hai"]},
  {"label": "Distros", "children": ["Ubuntu (beginner, servers)", "RHEL / Rocky / AlmaLinux (companies)", "Debian, Amazon Linux"]},
  {"label": "Kahan", "children": ["Web/cloud servers", "Android", "Supercomputers, routers"]}
 ]
}
```

**Linux kaise chalayein (koi ek):**
- **Windows pe WSL:** PowerShell (admin) mein `wsl --install` → Ubuntu milta hai.
- **VirtualBox:** Ubuntu ki ISO se virtual machine.
- **Cloud:** AWS/Azure/Google Cloud pe chhoti Linux VM (budget alert ke saath).

## M – Chunk 2: Terminal ka prompt padhna
```
pooja@server1:~$
```
- `pooja` = user, `server1` = machine ka naam, `~` = home folder, `$` = normal user (`#` = root).

Har command ka dhaancha: **command  -options  arguments**, jaise `ls -l /home`.

## M – Chunk 3: Pehle 6 commands
| Command | Kaam | Example |
|---|---|---|
| `pwd` | Main kahan hoon? | `/home/pooja` |
| `ls` | Folder mein kya hai | `ls -la` (hidden files bhi, details ke saath) |
| `cd` | Folder badlo | `cd /var/log`, `cd ..` (ek upar), `cd ~` (home) |
| `whoami` | Main kaun hoon | `pooja` |
| `clear` | Screen saaf | |
| `man` | Command ka manual | `man ls` (q se bahar) |

```callout
{
 "kind": "tip",
 "title": "Tab aur Up arrow aapke dost",
 "body": "Naam ka pehla akshar likh ke Tab dabao, Linux baaki apne aap poora karega. Up arrow se pichhli commands wapas aati hain. Isse typing aur galtiyan dono kam."
}
```

Linux mein **case matter karta hai**: `Documents` aur `documents` do alag folder hain.

## H – Haath se karo
**Worked example.**
```
pwd            # /home/pooja
ls -la         # files dekho
cd /var/log    # logs folder
ls             # kaunse logs hain
cd ~           # wapas home
```

**Aapki baari.**
1. WSL, VirtualBox ya cloud mein se ek tarike se Linux chalao.
2. Upar ki 6 commands chalao, aur `ls -la` ke output mein 3 cheezein pehchano (permissions, owner, size).
3. `man pwd` padho aur ek line mein likho `pwd` kya karta hai.

## J – Summary
- Linux = kernel + shell + tools; distros jaise Ubuntu, RHEL.
- Zyadatar servers aur cloud Linux pe; terminal se sambhaalte hain.
- Prompt: user@host:folder$; command -options arguments.
- pwd, ls, cd, whoami, clear, man; Tab aur Up arrow use karo.
## O – Aage kya
Agla lesson: **File system aur file commands**: banana, copy, move, delete, padhna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: no mouse, only a keyboard
On day one of Pooja's first IT support job, her senior said: "Log in to the server and check how full the disk is." There were no icons and no mouse. Just a black box and a blinking cursor. She typed `df -h`, pressed Enter, and the answer appeared. Most of the world's web servers, cloud machines and Android phones run Linux, and the terminal is the fastest way to manage them.

**After this lesson you'll understand what Linux is, how to run it on your laptop, and how to get around the terminal with your first 6 commands.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Typing on a black screen? I'm scared I'll break something."},
  {"character": "guru", "mood": "explaining", "say": "The terminal is just a direct way to talk to the computer. You ask, it answers."},
  {"character": "chintu", "mood": "surprised", "say": "Faster than a mouse?"},
  {"character": "guru", "mood": "happy", "say": "Servers don't even have a mouse. And one line can handle 100 files."}
 ]
}
```

## A – Analogy: the restaurant waiter
You don't walk into the restaurant's (computer's) kitchen (kernel) yourself. You give your order to the waiter (shell/terminal), who takes it to the kitchen and brings back the food (output). Order clearly and the right food arrives.

## M – Chunk 1: Linux, kernel, distro
```mindmap
{
 "center": "Linux",
 "branches": [
  {"label": "Kernel", "children": ["Talks to hardware", "Memory, CPU, devices"]},
  {"label": "Shell", "children": ["Bash (most common)", "Understands commands"]},
  {"label": "Distros", "children": ["Ubuntu (beginners, servers)", "RHEL / Rocky / AlmaLinux (companies)", "Debian, Amazon Linux"]},
  {"label": "Where", "children": ["Web/cloud servers", "Android", "Supercomputers, routers"]}
 ]
}
```

**How to run Linux (pick one):**
- **WSL on Windows:** in PowerShell (admin), `wsl --install` → you get Ubuntu.
- **VirtualBox:** a virtual machine from the Ubuntu ISO.
- **Cloud:** a small Linux VM on AWS/Azure/Google Cloud (with a budget alert).

## M – Chunk 2: Reading the prompt
```
pooja@server1:~$
```
- `pooja` = user, `server1` = machine name, `~` = home folder, `$` = normal user (`#` = root).

Every command follows: **command  -options  arguments**, e.g. `ls -l /home`.

## M – Chunk 3: Your first 6 commands
| Command | Job | Example |
|---|---|---|
| `pwd` | Where am I? | `/home/pooja` |
| `ls` | What's in this folder | `ls -la` (hidden files too, with details) |
| `cd` | Change folder | `cd /var/log`, `cd ..` (up one), `cd ~` (home) |
| `whoami` | Who am I | `pooja` |
| `clear` | Clear the screen | |
| `man` | A command's manual | `man ls` (q to quit) |

```callout
{
 "kind": "tip",
 "title": "Tab and the Up arrow are your friends",
 "body": "Type the first letters of a name and press Tab; Linux completes the rest. The Up arrow brings back earlier commands. Less typing, fewer mistakes."
}
```

Linux is **case-sensitive**: `Documents` and `documents` are different folders.

## H – Hands-on
**Worked example.**
```
pwd            # /home/pooja
ls -la         # see files
cd /var/log    # logs folder
ls             # which logs exist
cd ~           # back home
```

**Your turn.**
1. Get Linux running with WSL, VirtualBox or the cloud.
2. Run the 6 commands above, and identify 3 things in the `ls -la` output (permissions, owner, size).
3. Read `man pwd` and write in one line what `pwd` does.

## J – Summary
- Linux = kernel + shell + tools; distros like Ubuntu and RHEL.
- Most servers and cloud machines run Linux, managed from the terminal.
- Prompt: user@host:folder$; command -options arguments.
- pwd, ls, cd, whoami, clear, man; use Tab and the Up arrow.
## O – What's next
Next lesson: **The file system and file commands**: create, copy, move, delete, read. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Terminal basics**

- user@host:folder$ · # = root
- pwd · ls -la · cd .. · cd ~
- whoami · clear · man <cmd>
- Tab = auto-complete · Up = pichhli command
- Case-sensitive
===cheat-en===
**Terminal basics**

- user@host:folder$ · # = root
- pwd · ls -la · cd .. · cd ~
- whoami · clear · man <cmd>
- Tab = auto-complete · Up = previous command
- Case-sensitive
===questions===
Q: "Main abhi kis folder mein hoon?" kaunsi command batati hai? || Which command tells you "which folder am I in?"
* pwd || pwd
- ls || ls
- whoami || whoami
> pwd = print working directory. || pwd = print working directory.

Q: Prompt mein $ ki jagah # dikhe toh matlab? || What does # instead of $ in the prompt mean?
- Koi error hai || There's an error
* Aap root (admin) user ho || You're the root (admin) user
- Internet band hai || The internet is down
> # root user ka prompt hai; dhyan se commands chalao. || # is root's prompt; run commands carefully.

Q: Hidden files ke saath detailed list kaise dekhein? || How do you see a detailed list including hidden files?
- ls -h || ls -h
* ls -la || ls -la
- cd -a || cd -a
> -l = details, -a = hidden (dot) files bhi. || -l = details, -a = include hidden (dot) files.

---
title: Shell scripting aur cron: kaam ko automate karo
type: text
minutes: 17
free: false
---
===hi===
## S – Story: roz subah ke 20 minute
Ravi har subah 20 minute ek hi kaam karta tha: disk check, purane logs zip, aur team ko report. Ek din usne yeh sab ek **bash script** mein likha aur **cron** se roz subah 6 baje chala diya. Ab report uske uthne se pehle mail mein hoti. Saal ke 120 ghante bache, aur manager ne use automation ka kaam de diya. Admin ki growth automation se hoti hai.

**Is lesson ke baad aap bash script likh paoge (variables, if, loops, arguments), use chala paoge, aur cron se schedule kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Roz wahi 10 command type karta hoon. Bore ho gaya."},
  {"character": "guru", "mood": "explaining", "say": "Jo kaam 3 baar karo, use script mein likh do. Phir cron ko bolo roz chalaye."},
  {"character": "chintu", "mood": "surprised", "say": "Coding aani chahiye?"},
  {"character": "guru", "mood": "happy", "say": "Basic hi. Jo commands aap jaante ho, wahi file mein ek ke neeche ek."}
 ]
}
```

## A – Analogy: chai ki recipe
Recipe ek kaagaz pe likhi steps hai: paani ubaalo, patti daalo, doodh daalo. Koi bhi padh ke chai bana sakta hai. Script commands ki recipe hai, aur cron alarm clock jo roz time pe recipe chalwa deta hai.

## M – Chunk 1: Pehli script
```
#!/bin/bash
# hello.sh: pehli script
NAME="Ravi"
TODAY=$(date +%F)
echo "Namaste $NAME, aaj $TODAY hai"
echo "Disk:"
df -h /
```
```
chmod +x hello.sh
./hello.sh
```
- `#!/bin/bash` (shebang) = kaunsa shell chalaye.
- Variable: `NAME="Ravi"` (= ke aas-paas space nahi), use: `$NAME`.
- `$(command)` = command ka output variable mein.
- Arguments: `$1`, `$2`... (`./backup.sh /var/www` → `$1` = /var/www).

## M – Chunk 2: if aur loops
```
#!/bin/bash
USAGE=$(df / | tail -1 | awk '{print $5}' | tr -d '%')
if [ "$USAGE" -gt 80 ]; then
  echo "WARNING: disk $USAGE% bhari"
else
  echo "Disk theek: $USAGE%"
fi

for f in /var/log/*.log; do
  echo "$f: $(wc -l < "$f") lines"
done
```

| Check | Matlab |
|---|---|
| `-gt`, `-lt`, `-eq` | Number: bada, chhota, barabar |
| `-f file` | File hai? |
| `-d dir` | Folder hai? |
| `"$a" = "$b"` | Text barabar |

```callout
{
 "kind": "tip",
 "title": "Script ko safe banao",
 "body": "Shuru mein `set -euo pipefail` likho: koi command fail ho toh script ruk jaaye. Variables ko hamesha quotes mein rakho (\"$f\") taaki space wale naam na tootein. `bash -x script.sh` se har step dikhta hai (debugging)."
}
```

## M – Chunk 3: cron se schedule
```
crontab -e
```
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "minute (0-59)", "kind": "start"},
  {"id": "b", "label": "hour (0-23)"},
  {"id": "c", "label": "day of month (1-31)"},
  {"id": "d", "label": "month (1-12)"},
  {"id": "e", "label": "day of week (0-6, 0=Sun)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Cron line | Kab chalega |
|---|---|
| `0 6 * * * /home/ravi/report.sh` | Roz subah 6:00 |
| `*/15 * * * * /opt/check.sh` | Har 15 minute |
| `30 2 * * 0 /opt/backup.sh` | Har Ravivaar 2:30 raat |
| `0 9 1 * * /opt/bill.sh` | Har mahine ki 1 tareekh 9 baje |

Cron mein **poora path** likho aur output log mein bhejo: `... /opt/backup.sh >> /var/log/backup.log 2>&1`.

## H – Hands-on
**Worked example.** Disk alert script har ghante:
```
0 * * * * /home/ravi/disk_check.sh >> /home/ravi/disk.log 2>&1
```

**Aapki baari.**
1. `hello.sh` banao, chalao, aur apna naam `$1` se lo (`./hello.sh Pooja`).
2. Disk check wali script likho jo 80% se upar WARNING de.
3. Ek cron line likho jo har din raat 11:30 baje `hello.sh` chalaye, aur `crontab -l` se check karo.

## J – Summary
- Script: `#!/bin/bash`, `chmod +x`, `./script.sh`.
- Variables, `$(cmd)`, `$1` arguments, if/else, for loop.
- `set -euo pipefail`, quotes, `bash -x` debugging.
- cron: min hour day month weekday + poora path + log redirect.
## O – Aage kya
Agla lesson: **Mini project**: backup script banana aur schedule karna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 20 minutes every morning
Every morning Ravi spent 20 minutes on the same job: check disks, zip old logs, report to the team. One day he wrote it all into a **bash script** and scheduled it with **cron** for 6 am daily. Now the report is in his mail before he wakes up. He saved 120 hours a year, and his manager gave him automation work. Admins grow through automation.

**After this lesson you'll be able to write a bash script (variables, if, loops, arguments), run it, and schedule it with cron.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I type the same 10 commands every day. So boring."},
  {"character": "guru", "mood": "explaining", "say": "Anything you do 3 times, put in a script. Then ask cron to run it daily."},
  {"character": "chintu", "mood": "surprised", "say": "Do I need to know coding?"},
  {"character": "guru", "mood": "happy", "say": "Just basics. The commands you know, one below the other in a file."}
 ]
}
```

## A – Analogy: a tea recipe
A recipe is steps on paper: boil water, add leaves, add milk. Anyone can follow it to make tea. A script is a recipe of commands, and cron is the alarm clock that runs the recipe on time every day.

## M – Chunk 1: Your first script
```
#!/bin/bash
# hello.sh: first script
NAME="Ravi"
TODAY=$(date +%F)
echo "Hello $NAME, today is $TODAY"
echo "Disk:"
df -h /
```
```
chmod +x hello.sh
./hello.sh
```
- `#!/bin/bash` (shebang) = which shell runs it.
- Variable: `NAME="Ravi"` (no spaces around =), use it as `$NAME`.
- `$(command)` = a command's output stored in a variable.
- Arguments: `$1`, `$2`... (`./backup.sh /var/www` → `$1` = /var/www).

## M – Chunk 2: if and loops
```
#!/bin/bash
USAGE=$(df / | tail -1 | awk '{print $5}' | tr -d '%')
if [ "$USAGE" -gt 80 ]; then
  echo "WARNING: disk is $USAGE% full"
else
  echo "Disk OK: $USAGE%"
fi

for f in /var/log/*.log; do
  echo "$f: $(wc -l < "$f") lines"
done
```

| Check | Meaning |
|---|---|
| `-gt`, `-lt`, `-eq` | Numbers: greater, less, equal |
| `-f file` | File exists? |
| `-d dir` | Folder exists? |
| `"$a" = "$b"` | Text equal |

```callout
{
 "kind": "tip",
 "title": "Make scripts safe",
 "body": "Start with `set -euo pipefail` so the script stops if a command fails. Always quote variables (\"$f\") so names with spaces don't break. `bash -x script.sh` shows every step (debugging)."
}
```

## M – Chunk 3: Scheduling with cron
```
crontab -e
```
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "minute (0-59)", "kind": "start"},
  {"id": "b", "label": "hour (0-23)"},
  {"id": "c", "label": "day of month (1-31)"},
  {"id": "d", "label": "month (1-12)"},
  {"id": "e", "label": "day of week (0-6, 0=Sun)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Cron line | When it runs |
|---|---|
| `0 6 * * * /home/ravi/report.sh` | Daily at 6:00 am |
| `*/15 * * * * /opt/check.sh` | Every 15 minutes |
| `30 2 * * 0 /opt/backup.sh` | Every Sunday at 2:30 am |
| `0 9 1 * * /opt/bill.sh` | 9 am on the 1st of each month |

In cron, write the **full path** and send output to a log: `... /opt/backup.sh >> /var/log/backup.log 2>&1`.

## H – Hands-on
**Worked example.** A disk alert script every hour:
```
0 * * * * /home/ravi/disk_check.sh >> /home/ravi/disk.log 2>&1
```

**Your turn.**
1. Create `hello.sh`, run it, and take your name from `$1` (`./hello.sh Pooja`).
2. Write the disk-check script that prints WARNING above 80%.
3. Write a cron line that runs `hello.sh` daily at 11:30 pm, and check it with `crontab -l`.

## J – Summary
- Scripts: `#!/bin/bash`, `chmod +x`, `./script.sh`.
- Variables, `$(cmd)`, `$1` arguments, if/else, for loops.
- `set -euo pipefail`, quotes, `bash -x` for debugging.
- cron: min hour day month weekday + full path + log redirect.
## O – What's next
Next lesson: **Mini project**: building and scheduling a backup script. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Scripting + cron**

- #!/bin/bash · chmod +x · ./script.sh
- VAR="x" · $VAR · $(cmd) · $1
- if [ "$a" -gt 80 ]; then ... fi
- for f in *.log; do ... done
- set -euo pipefail · bash -x
- cron: min hour dom month dow
===cheat-en===
**Scripting + cron**

- #!/bin/bash · chmod +x · ./script.sh
- VAR="x" · $VAR · $(cmd) · $1
- if [ "$a" -gt 80 ]; then ... fi
- for f in *.log; do ... done
- set -euo pipefail · bash -x
- cron: min hour dom month dow
===questions===
Q: `0 6 * * *` cron line kab chalegi? || When does the cron line `0 6 * * *` run?
* Roz subah 6:00 baje || Every day at 6:00 am
- Har 6 minute || Every 6 minutes
- Sirf 6 tareekh ko || Only on the 6th
> Minute 0, hour 6, baaki har din/mahina/weekday. || Minute 0, hour 6, every day/month/weekday.

Q: Script ko chalane layak (executable) kaise banayein? || How do you make a script executable?
- mv script.sh || mv script.sh
* chmod +x script.sh || chmod +x script.sh
- cron script.sh || cron script.sh
> Execute (x) permission ke bina ./script.sh nahi chalega. || Without execute (x) permission, ./script.sh won't run.

Q: `./backup.sh /var/www` mein `/var/www` script ke andar kis variable mein milega? || In `./backup.sh /var/www`, which variable holds `/var/www` inside the script?
- $0 || $0
* $1 || $1
- $PATH || $PATH
> $1 pehla argument hai; $0 script ka naam. || $1 is the first argument; $0 is the script's name.

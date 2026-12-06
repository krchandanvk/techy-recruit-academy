---
title: grep, pipes aur redirection: logs se kaam ki line
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 2 lakh lines mein ek error
Website raat ko 3 baar down hui. Log file mein 2 lakh lines thi. Junior engineer ne file kholke scroll karna shuru kiya. Senior ne ek line likhi: `grep "error" /var/log/nginx/error.log | tail -n 20`. 2 second mein aakhri 20 errors saamne, aur wajah bhi: disk full. Linux ki asli taakat chhote tools ko **pipe (|)** se jodna hai.

**Is lesson ke baad aap grep se text dhoondh paoge, pipe se commands jod paoge, aur output ko file mein save kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Itni badi log file mein error kaise dhoondhun?"},
  {"character": "guru", "mood": "explaining", "say": "grep ko bolo 'error' wali lines nikaal de. Phir pipe se agle tool ko do."},
  {"character": "chintu", "mood": "surprised", "say": "Pipe matlab paani wala?"},
  {"character": "guru", "mood": "happy", "say": "Haan! Ek command ka output, doosri command ka input. Paani ki tarah behta hai."}
 ]
}
```

## A – Analogy: factory ki conveyor belt
Factory mein ek machine chawal saaf karti hai, belt pe aage bhejti hai, doosri machine packet bharti hai, teesri seal karti hai. Har machine ek kaam achhe se karti hai. Linux mein `|` wahi belt hai.

## M – Chunk 1: grep
| Command | Kaam |
|---|---|
| `grep "error" app.log` | "error" wali lines |
| `grep -i "error" app.log` | Chhote-bade akshar ka farq nahi |
| `grep -n "error" app.log` | Line number ke saath |
| `grep -v "INFO" app.log` | "INFO" wali lines **chhod ke** |
| `grep -r "password" /etc/app/` | Folder ki saari files mein |
| `grep -c "404" access.log` | Kitni lines match hui (ginti) |

## M – Chunk 2: Pipes aur helper tools
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "cat access.log", "kind": "start"},
  {"id": "b", "label": "grep \" 404 \""},
  {"id": "c", "label": "awk '{print $7}' (URL column)"},
  {"id": "d", "label": "sort | uniq -c | sort -nr | head", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- `wc -l` = lines gino
- `sort` = arrange; `sort -nr` = number ke hisaab se bade se chhota
- `uniq -c` = ek jaisi lines gino (pehle sort zaroori)
- `cut -d',' -f2` = CSV ka doosra column
- `awk '{print $1}'` = space se alag pehla column

Upar wala flow batata hai: sabse zyada 404 kaunse URLs pe aa rahe hain.

## M – Chunk 3: Redirection
| Symbol | Kaam | Example |
|---|---|---|
| `>` | Output file mein (purana mita ke) | `ls > files.txt` |
| `>>` | File ke end mein jodo | `date >> run.log` |
| `2>` | Sirf errors file mein | `command 2> errors.txt` |
| `&>` | Output + errors dono | `backup.sh &> backup.log` |
| `<` | File se input | `sort < names.txt` |

```callout
{
 "kind": "warning",
 "title": "> se file mit jaati hai",
 "body": "'>' purani file ka content hata deta hai. Log mein jodna ho toh hamesha '>>' use karo."
}
```

## H – Haath se karo
**Worked example.** Kitne users ka shell bash hai?
```
grep "/bin/bash" /etc/passwd | wc -l
```
Aakhri 50 lines mein se errors file mein:
```
tail -n 50 /var/log/syslog | grep -i "error" > today_errors.txt
```

**Aapki baari.**
1. `/etc/passwd` mein apna user `grep` se dhoondho.
2. `ls /etc | wc -l` se gino /etc mein kitni cheezein hain.
3. Ek file `names.txt` banao (5 naam, kuch repeat), phir `sort names.txt | uniq -c` chalao.
4. `date >> mylog.txt` teen baar chalao aur `cat mylog.txt` dekho.

## J – Summary
- grep: -i (case), -n (line no.), -v (ulta), -r (folder), -c (ginti).
- `|` se commands jodo: sort, uniq -c, wc -l, cut, awk.
- `>` overwrite, `>>` append, `2>` errors, `&>` dono.
- Bade logs: grep + tail + pipe = minutes ka kaam seconds mein.
## O – Aage kya
Agla module: **Users, groups aur permissions**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: one error in 2 lakh lines
A website went down 3 times overnight. The log file had 2 lakh lines. A junior engineer opened it and started scrolling. The senior typed one line: `grep "error" /var/log/nginx/error.log | tail -n 20`. In 2 seconds the last 20 errors appeared, and the cause too: a full disk. Linux's real power is joining small tools with a **pipe (|)**.

**After this lesson you'll be able to search text with grep, chain commands with pipes, and save output to files.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "How do I find an error in such a huge log file?"},
  {"character": "guru", "mood": "explaining", "say": "Ask grep for the lines with 'error'. Then pipe them to the next tool."},
  {"character": "chintu", "mood": "surprised", "say": "A pipe, like for water?"},
  {"character": "guru", "mood": "happy", "say": "Yes! One command's output becomes the next one's input. It flows like water."}
 ]
}
```

## A – Analogy: a factory conveyor belt
In a factory one machine cleans rice and sends it along the belt, the next fills packets, a third seals them. Each machine does one job well. In Linux, `|` is that belt.

## M – Chunk 1: grep
| Command | Job |
|---|---|
| `grep "error" app.log` | Lines containing "error" |
| `grep -i "error" app.log` | Ignore upper/lower case |
| `grep -n "error" app.log` | With line numbers |
| `grep -v "INFO" app.log` | Lines **without** "INFO" |
| `grep -r "password" /etc/app/` | Across all files in a folder |
| `grep -c "404" access.log` | Count matching lines |

## M – Chunk 2: Pipes and helper tools
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "cat access.log", "kind": "start"},
  {"id": "b", "label": "grep \" 404 \""},
  {"id": "c", "label": "awk '{print $7}' (URL column)"},
  {"id": "d", "label": "sort | uniq -c | sort -nr | head", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

- `wc -l` = count lines
- `sort` = arrange; `sort -nr` = numeric, largest first
- `uniq -c` = count identical lines (sort first)
- `cut -d',' -f2` = the second CSV column
- `awk '{print $1}'` = the first space-separated column

The flow above shows which URLs get the most 404s.

## M – Chunk 3: Redirection
| Symbol | Job | Example |
|---|---|---|
| `>` | Output to a file (overwrites) | `ls > files.txt` |
| `>>` | Append to the end of a file | `date >> run.log` |
| `2>` | Errors only to a file | `command 2> errors.txt` |
| `&>` | Output + errors | `backup.sh &> backup.log` |
| `<` | Input from a file | `sort < names.txt` |

```callout
{
 "kind": "warning",
 "title": "> wipes the file",
 "body": "'>' erases the old content. To add to a log, always use '>>'."
}
```

## H – Hands-on
**Worked example.** How many users have bash as their shell?
```
grep "/bin/bash" /etc/passwd | wc -l
```
Errors from the last 50 lines into a file:
```
tail -n 50 /var/log/syslog | grep -i "error" > today_errors.txt
```

**Your turn.**
1. Find your user in `/etc/passwd` with `grep`.
2. Count the entries in /etc with `ls /etc | wc -l`.
3. Make `names.txt` (5 names, some repeated), then run `sort names.txt | uniq -c`.
4. Run `date >> mylog.txt` three times and check `cat mylog.txt`.

## J – Summary
- grep: -i (case), -n (line no.), -v (invert), -r (folder), -c (count).
- Chain commands with `|`: sort, uniq -c, wc -l, cut, awk.
- `>` overwrite, `>>` append, `2>` errors, `&>` both.
- Big logs: grep + tail + pipes turn minutes into seconds.
## O – What's next
Next module: **Users, groups and permissions**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**grep + pipes**

- grep -i -n -v -r -c
- cmd1 | cmd2
- sort · uniq -c · wc -l · cut · awk
- > overwrite · >> append · 2> errors · &> dono
===cheat-en===
**grep + pipes**

- grep -i -n -v -r -c
- cmd1 | cmd2
- sort · uniq -c · wc -l · cut · awk
- > overwrite · >> append · 2> errors · &> both
===questions===
Q: "INFO" wali lines chhod ke baaki dikhane ke liye? || To show lines that do NOT contain "INFO"?
- grep -i "INFO" || grep -i "INFO"
* grep -v "INFO" || grep -v "INFO"
- grep -c "INFO" || grep -c "INFO"
> -v match ko ulta karta hai. || -v inverts the match.

Q: Log file ke end mein nayi line jodne ke liye kaunsa symbol? || Which symbol appends a line to the end of a log file?
- > || >
* >> || >>
- < || <
> >> append karta hai; > purana content mita deta hai. || >> appends; > erases the old content.

Q: `grep "error" app.log | wc -l` kya batayega? || What does `grep "error" app.log | wc -l` tell you?
* "error" wali kitni lines hain || How many lines contain "error"
- File ka size || The file size
- Pehli error line || The first error line
> grep lines nikaalta hai, wc -l unhe ginta hai. || grep pulls the lines; wc -l counts them.

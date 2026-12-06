---
title: Mini project: backup script banao aur schedule karo
type: task
minutes: 60
free: false
---
===hi===
## S – Project ka goal
Har company mein backup sabse zaroori kaam hai. Is project mein aap ek **bash backup script** likhoge jo ek folder ka date wala zip (tar.gz) banaye, 7 din se purane backup hataye, log likhe, aur cron se roz raat chale. Yahi script capstone mein web server ke saath kaam aayegi.

## H – Kya karna hai
1. Practice folder banao: `~/mysite` mein 3-4 files (html ya text).
2. Script `~/backup.sh` likho jo:
   - Source aur destination variables mein rakhe (`SRC=~/mysite`, `DEST=~/backups`)
   - Destination folder na ho toh banaye (`mkdir -p`)
   - File ka naam date ke saath: `mysite-2026-12-06.tar.gz` (`date +%F`)
   - `tar -czf "$DEST/$NAME" -C "$SRC" .` se backup banaye
   - 7 din se purane backup hataye: `find "$DEST" -name "*.tar.gz" -mtime +7 -delete`
   - Har run pe log mein ek line likhe: date, file naam, size (`du -h`)
   - Shuru mein `set -euo pipefail`
3. `chmod +x` karo, 2 baar chala ke check karo.
4. **Restore test:** ek naye folder mein backup kholo (`tar -xzf`) aur dekho files sahi hain.
5. **Cron:** roz raat 1 baje chalane ki line `crontab -e` mein jodo, output log file mein.
6. Google Doc mein daalo: script ka poora code, `ls -lh ~/backups` ka screenshot, restore test ka screenshot, cron line (`crontab -l`), aur 3 line: script kya karti hai.

## J – Submit karne se pehle check
- Kya script do baar chalane pe bhi bina error chalti hai?
- Kya restore test kiya, aur files sahi nikli?
- Kya cron mein poora path aur log redirect hai?
- Kya kisi screenshot mein password ya private key nahi dikh rahi?

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo.
===en===
## S – Project goal
Backups are the most important job in every company. In this project you'll write a **bash backup script** that makes a dated archive (tar.gz) of a folder, deletes backups older than 7 days, writes a log, and runs nightly via cron. You'll reuse this script with the web server in the capstone.

## H – What to do
1. Create a practice folder: 3-4 files (html or text) in `~/mysite`.
2. Write `~/backup.sh` that:
   - Keeps source and destination in variables (`SRC=~/mysite`, `DEST=~/backups`)
   - Creates the destination if missing (`mkdir -p`)
   - Names the file with the date: `mysite-2026-12-06.tar.gz` (`date +%F`)
   - Creates the backup with `tar -czf "$DEST/$NAME" -C "$SRC" .`
   - Deletes backups older than 7 days: `find "$DEST" -name "*.tar.gz" -mtime +7 -delete`
   - Writes one log line per run: date, file name, size (`du -h`)
   - Starts with `set -euo pipefail`
3. `chmod +x` it and run it twice to check.
4. **Restore test:** extract the backup into a new folder (`tar -xzf`) and check the files.
5. **Cron:** add a line with `crontab -e` to run it daily at 1 am, with output to a log file.
6. In a Google Doc: the full script, a screenshot of `ls -lh ~/backups`, a screenshot of the restore test, the cron line (`crontab -l`), and 3 lines on what the script does.

## J – Check before you submit
- Does the script run without errors even the second time?
- Did you do the restore test, and were the files correct?
- Does the cron line use full paths and a log redirect?
- Is no password or private key visible in any screenshot?

Set the doc's sharing to "Anyone with the link" and submit the link below.

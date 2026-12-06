---
title: Git aur GitHub: code ka record aur portfolio
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "final_v3_REAL_final.zip"
College project mein Arjun aur do dost code WhatsApp pe zip bhejte the: final.zip, final_v2.zip, final_v3_REAL_final.zip. Ek din kisi ka kaam overwrite ho gaya, 2 din ki mehnat gayi. Git se har badlav ka record rehta hai, sab saath kaam kar sakte hain, aur GitHub profile recruiter ke liye aapka live portfolio ban jaata hai.

**Is lesson ke baad aap Git ke roz ke commands, branches, pull requests, merge conflicts, .gitignore, aur GitHub profile ko portfolio banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Code zip karke bhej deta hoon, Git kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Git har version yaad rakhta hai aur team ka kaam milata hai."},
  {"character": "chintu", "mood": "surprised", "say": "Recruiter GitHub dekhte hain?"},
  {"character": "guru", "mood": "happy", "say": "Developer jobs mein aksar. Hare squares aur saaf README kaam aate hain."}
 ]
}
```

## A – Analogy: game ka save point
Game mein har level ke baad save karte ho; galti ho to pichhle save se shuru. Git commit wahi save point hai. Branch = alag raasta try karna bina main game bigade.

## M – Chunk 1: Roz ke commands
```bash
git init / git clone <url>
git status
git add .            # ya specific files
git commit -m "Add job listing page"
git push origin main
git pull
git log --oneline
git diff             # kya badla
git restore file.js  # uncommitted badlav wapas
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Working folder (edit)", "kind": "start"},
  {"id": "b", "label": "git add → staging"},
  {"id": "c", "label": "git commit → local repo"},
  {"id": "d", "label": "git push → GitHub", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Branches aur pull requests
```bash
git switch -c feature/apply-button
# code, commit...
git push -u origin feature/apply-button
# GitHub pe "Compare & pull request" → review → Merge
git switch main && git pull
git branch -d feature/apply-button
```
**Conflict:** file mein `<<<<<<< HEAD` ... `=======` ... `>>>>>>>` markers. Sahi code rakho, markers hatao, `git add` + `git commit`.

## M – Chunk 3: .gitignore aur achhe commits
```text
# .gitignore
node_modules/
.env
dist/
.DS_Store
*.log
```
- Commit message: kya aur kyun, chhota ("Fix login redirect after signup").
- Ek commit = ek logical badlav.
- `.env` (passwords, API keys) kabhi commit nahi; `.env.example` mein sirf naam.

## M – Chunk 4: GitHub profile = portfolio
```mindmap
{
 "center": "GitHub portfolio",
 "branches": [
  {"label": "Profile README", "children": ["Aap kaun, skills", "Contact / LinkedIn"]},
  {"label": "Pinned repos", "children": ["Best 4-6 projects", "Live demo link"]},
  {"label": "Har repo", "children": ["README + screenshot", "Kaise chalaayein"]},
  {"label": "Consistency", "children": ["Roz / hafte commits", "Asli kaam, fake nahi"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "README hi aapki pehli impression hai",
 "body": "Har project README mein: ek line mein kya hai, live link, screenshot / GIF, tech stack, features, kaise chalaayein, aur aapne kya seekha. Recruiter 30 second deta hai; README se use pata chalna chahiye ki aapne kya banaya."
}
```

## H – Haath se karo
**Worked example.** HTML-CSS wala page GitHub repo mein push karo → Settings → Pages → main branch → 1 minute mein live URL (username.github.io/repo). Ab woh link resume mein.

**Aapki baari.**
1. Pichhle 2 modules ke projects (page, todo app) GitHub pe push karo, README ke saath.
2. GitHub Pages se dono live karo.
3. Ek feature branch → PR → merge karo.
4. Apna profile README banao aur 4 repos pin karo.

## J – Summary
- add → commit → push; status, log, diff, restore, pull.
- Feature branch → PR → review → merge; conflict markers theek karo.
- .gitignore, chhote saaf commits, .env kabhi commit nahi.
- GitHub = portfolio: profile README, pinned repos, har repo ka README, GitHub Pages.
## O – Aage kya
Agla module: **React**.
===en===
## S – Story: "final_v3_REAL_final.zip"
For a college project, Arjun and two friends sent code as zips on WhatsApp: final.zip, final_v2.zip, final_v3_REAL_final.zip. One day someone's work got overwritten and 2 days of effort were lost. With Git there's a record of every change, everyone can work together, and your GitHub profile becomes your live portfolio for recruiters.

**After this lesson you'll know Git's everyday commands, branches, pull requests, merge conflicts, .gitignore, and how to turn your GitHub profile into a portfolio.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I'll just zip the code and send it, why Git?"},
  {"character": "guru", "mood": "explaining", "say": "Git remembers every version and merges the team's work."},
  {"character": "chintu", "mood": "surprised", "say": "Do recruiters look at GitHub?"},
  {"character": "guru", "mood": "happy", "say": "Often, for developer jobs. Green squares and clean READMEs help."}
 ]
}
```

## A – Analogy: a game's save point
In a game you save after each level; if you make a mistake, you restart from the last save. A Git commit is that save point. A branch = trying a different path without spoiling the main game.

## M – Chunk 1: Everyday commands
```bash
git init / git clone <url>
git status
git add .            # or specific files
git commit -m "Add job listing page"
git push origin main
git pull
git log --oneline
git diff             # what changed
git restore file.js  # undo uncommitted changes
```

```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Working folder (edit)", "kind": "start"},
  {"id": "b", "label": "git add → staging"},
  {"id": "c", "label": "git commit → local repo"},
  {"id": "d", "label": "git push → GitHub", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Branches and pull requests
```bash
git switch -c feature/apply-button
# code, commit...
git push -u origin feature/apply-button
# On GitHub: "Compare & pull request" → review → Merge
git switch main && git pull
git branch -d feature/apply-button
```
**Conflict:** the file has `<<<<<<< HEAD` ... `=======` ... `>>>>>>>` markers. Keep the right code, remove the markers, then `git add` + `git commit`.

## M – Chunk 3: .gitignore and good commits
```text
# .gitignore
node_modules/
.env
dist/
.DS_Store
*.log
```
- Commit messages: what and why, short ("Fix login redirect after signup").
- One commit = one logical change.
- Never commit `.env` (passwords, API keys); keep only names in `.env.example`.

## M – Chunk 4: GitHub profile = portfolio
```mindmap
{
 "center": "GitHub portfolio",
 "branches": [
  {"label": "Profile README", "children": ["Who you are, skills", "Contact / LinkedIn"]},
  {"label": "Pinned repos", "children": ["Best 4-6 projects", "Live demo links"]},
  {"label": "Each repo", "children": ["README + screenshot", "How to run it"]},
  {"label": "Consistency", "children": ["Daily / weekly commits", "Real work, not fake"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "The README is your first impression",
 "body": "In every project README: one line on what it is, a live link, a screenshot / GIF, the tech stack, features, how to run it, and what you learned. A recruiter gives it 30 seconds; the README should tell them what you built."
}
```

## H – Hands-on
**Worked example.** Push your HTML-CSS page to a GitHub repo → Settings → Pages → main branch → a live URL in 1 minute (username.github.io/repo). Now that link goes on your resume.

**Your turn.**
1. Push the projects from the last 2 modules (page, todo app) to GitHub with READMEs.
2. Make both live with GitHub Pages.
3. Do a feature branch → PR → merge.
4. Create your profile README and pin 4 repos.

## J – Summary
- add → commit → push; status, log, diff, restore, pull.
- Feature branch → PR → review → merge; fix conflict markers.
- .gitignore, small clear commits, never commit .env.
- GitHub = portfolio: profile README, pinned repos, a README in each repo, GitHub Pages.
## O – What's next
Next module: **React**.
===cheat-hi===
**Git + GitHub**

- add → commit -m → push · pull · status · log · diff
- switch -c feature/x → PR → merge
- Conflict: <<<< ==== >>>> theek karo
- .gitignore: node_modules, .env
- Profile README · pinned repos · GitHub Pages
===cheat-en===
**Git + GitHub**

- add → commit -m → push · pull · status · log · diff
- switch -c feature/x → PR → merge
- Conflict: fix <<<< ==== >>>>
- .gitignore: node_modules, .env
- Profile README · pinned repos · GitHub Pages
===questions===
Q: Commit se pehle file ko stage karne ki command? || The command to stage a file before committing?
* git add || git add
- git push || git push
- git clone || git clone
> add staging mein daalta hai, commit snapshot leta hai. || add puts it in staging; commit takes the snapshot.

Q: .gitignore mein kya zaroor hona chahiye? || What must be in .gitignore?
- index.html || index.html
* .env aur node_modules || .env and node_modules
- README.md || README.md
> Secrets aur generated folders repo mein nahi jaate. || Secrets and generated folders don't go into the repo.

Q: HTML project free mein live karne ka aasaan tareeka? || An easy free way to put an HTML project live?
- Email se bhejo || Email it
* GitHub Pages || GitHub Pages
- Zip banao || Make a zip
> Settings → Pages se repo ek live URL ban jaata hai. || Settings → Pages turns the repo into a live URL.

---
title: JIRA aur Agile: tester ka roz ka kaam
type: text
minutes: 14
free: false
---
===hi===
## S – Story: WhatsApp pe bug, gayab bug
Ek startup mein testers bugs WhatsApp group mein bhejte the. 200 messages ke beech kaunsa bug fix hua, kaunsa nahi, kisi ko yaad nahi. Release ke din 2 purane critical bug wapas mile. Company ne **JIRA** shuru kiya: har bug ek ticket, owner, status, priority, aur sprint board. Ab standup mein 2 minute mein pata chalta hai kya pending hai. Har QA job description mein "JIRA" isiliye likha hota hai.

**Is lesson ke baad aap Agile/Scrum ka flow samjhoge, JIRA mein bug aur task bana paoge, aur sprint board pe kaam track kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Standup, sprint, story points... yeh sab kya hai?"},
  {"character": "guru", "mood": "explaining", "say": "Agile mein kaam 2-hafte ke sprints mein hota hai. Roz 15 minute ki meeting: kal kya kiya, aaj kya, kya atka."},
  {"character": "chintu", "mood": "surprised", "say": "Aur JIRA?"},
  {"character": "guru", "mood": "happy", "say": "Woh board jahan saara kaam aur bugs dikhte hain."}
 ]
}
```

## A – Analogy: kitchen ka order board
Restaurant kitchen mein har order ek parchi pe: "Naya", "Ban raha", "Taiyaar", "Serve hua". Chef ek nazar mein dekh leta hai kya kahan atka. JIRA board wahi parchi wala board hai.

## M – Chunk 1: Scrum flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Product backlog: saare features/stories", "kind": "start"},
  {"id": "b", "label": "Sprint planning: 2 hafte mein kya karenge"},
  {"id": "c", "label": "Sprint: daily standup (15 min)"},
  {"id": "d", "label": "Sprint review: demo"},
  {"id": "e", "label": "Retrospective: kya sudhaarein", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **User story:** "As a [user], I want [kya], so that [kyun]." Example: "As a shopper, I want to save items to a wishlist, so that I can buy them later."
- **Acceptance criteria:** story kab "done" maani jayegi. Tester inhi se test cases banata hai.
- **Roles:** Product Owner (kya banana), Scrum Master (process), Dev team (developers + testers).

## M – Chunk 2: JIRA basics
```mindmap
{
 "center": "JIRA",
 "branches": [
  {"label": "Issue types", "children": ["Epic (bada feature)", "Story", "Task / Sub-task", "Bug"]},
  {"label": "Fields", "children": ["Summary, description", "Priority, assignee", "Labels, sprint, fix version"]},
  {"label": "Board", "children": ["To Do → In Progress → In QA → Done"]},
  {"label": "Search", "children": ["Filters", "JQL: project = SHOP AND type = Bug"]}
 ]
}
```

Bug ko us story se **link** karo jisme mila, taaki pata chale kaunsa feature prabhavit hai. Test cases ke liye teams aksar JIRA ke plugins (jaise Xray, Zephyr) ya alag tool use karti hain.

## M – Chunk 3: Tester ka sprint
| Waqt | Tester kya karta hai |
|---|---|
| Sprint planning | Stories padhna, acceptance criteria pe sawaal, testing effort batana |
| Sprint ke shuru mein | Test cases likhna (code banne se pehle) |
| Beech mein | "In QA" stories test karna, bugs raise karna |
| Standup | "Kal 12 test chalaye, 3 bug raise kiye; aaj payment story; payment ka test server down, atka hoon" |
| Aakhir mein | Regression, retest, sign-off |

```callout
{
 "kind": "tip",
 "title": "Simple JQL jo kaam aati hai",
 "body": "Mere khule bugs: assignee = currentUser() AND type = Bug AND status != Done. Is sprint ke critical bugs: sprint in openSprints() AND priority = Highest. Interview mein JQL ka ek example batana achha signal hai."
}
```

## H – Haath se karo
**Worked example.** Story SHOP-21 "Wishlist". Acceptance criteria: logged-in user heart icon dabaye toh item wishlist mein; wishlist 50 items tak; logout pe wishlist save. Tester: 8 test cases, 1 bug (SHOP-34: 51st item pe error nahi aata, item gayab) story se linked, priority High.

**Aapki baari.**
1. Jira ka free plan (atlassian.com) ya Trello ka free board banao.
2. Ek project mein 1 epic, 3 user stories (acceptance criteria ke saath) aur 3 bugs banao.
3. Board pe stories ko columns mein le jao aur ek JQL/filter banao jo sirf High priority bugs dikhaye.

## J – Summary
- Scrum: backlog → planning → sprint (daily standup) → review → retro.
- User story + acceptance criteria = test cases ka base.
- JIRA: epic, story, task, bug; board columns; filters/JQL; bug ko story se link.
- Tester sprint ke shuru se test cases likhta hai, standup mein saaf update deta hai.
## O – Aage kya
Agla module: **API testing with Postman**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: bugs on WhatsApp, bugs lost
At a startup, testers sent bugs to a WhatsApp group. Among 200 messages, nobody remembered which bugs were fixed and which weren't. On release day 2 old critical bugs resurfaced. The company started using **JIRA**: each bug a ticket with an owner, status, priority and a sprint board. Now a 2-minute standup shows what's pending. That's why every QA job description says "JIRA".

**After this lesson you'll understand the Agile/Scrum flow, create bugs and tasks in JIRA, and track work on a sprint board.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Standup, sprint, story points... what is all this?"},
  {"character": "guru", "mood": "explaining", "say": "In Agile, work happens in 2-week sprints. A 15-minute daily meeting: what you did yesterday, today, and what's blocking you."},
  {"character": "chintu", "mood": "surprised", "say": "And JIRA?"},
  {"character": "guru", "mood": "happy", "say": "The board where all the work and bugs are visible."}
 ]
}
```

## A – Analogy: the kitchen order board
In a restaurant kitchen every order is on a slip: "New", "Cooking", "Ready", "Served". The chef sees at a glance what's stuck where. A JIRA board is that slip board.

## M – Chunk 1: The Scrum flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Product backlog: all features/stories", "kind": "start"},
  {"id": "b", "label": "Sprint planning: what we'll do in 2 weeks"},
  {"id": "c", "label": "Sprint: daily standup (15 min)"},
  {"id": "d", "label": "Sprint review: demo"},
  {"id": "e", "label": "Retrospective: what to improve", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **User story:** "As a [user], I want [what], so that [why]." Example: "As a shopper, I want to save items to a wishlist, so that I can buy them later."
- **Acceptance criteria:** when the story counts as "done". Testers build test cases from these.
- **Roles:** Product Owner (what to build), Scrum Master (process), Dev team (developers + testers).

## M – Chunk 2: JIRA basics
```mindmap
{
 "center": "JIRA",
 "branches": [
  {"label": "Issue types", "children": ["Epic (a big feature)", "Story", "Task / Sub-task", "Bug"]},
  {"label": "Fields", "children": ["Summary, description", "Priority, assignee", "Labels, sprint, fix version"]},
  {"label": "Board", "children": ["To Do → In Progress → In QA → Done"]},
  {"label": "Search", "children": ["Filters", "JQL: project = SHOP AND type = Bug"]}
 ]
}
```

**Link** each bug to the story it was found in, so it's clear which feature is affected. For test cases, teams often use JIRA plugins (such as Xray, Zephyr) or a separate tool.

## M – Chunk 3: A tester's sprint
| When | What the tester does |
|---|---|
| Sprint planning | Read stories, question acceptance criteria, estimate testing effort |
| Start of sprint | Write test cases (before the code exists) |
| Mid-sprint | Test stories "In QA", raise bugs |
| Standup | "Ran 12 tests yesterday, raised 3 bugs; payment story today; blocked because the payment test server is down" |
| End | Regression, retesting, sign-off |

```callout
{
 "kind": "tip",
 "title": "Simple, useful JQL",
 "body": "My open bugs: assignee = currentUser() AND type = Bug AND status != Done. This sprint's critical bugs: sprint in openSprints() AND priority = Highest. Giving a JQL example in an interview is a good signal."
}
```

## H – Hands-on
**Worked example.** Story SHOP-21 "Wishlist". Acceptance criteria: a logged-in user taps the heart icon and the item goes to the wishlist; up to 50 items; wishlist kept after logout. Tester: 8 test cases, 1 bug (SHOP-34: no error at the 51st item, the item vanishes) linked to the story, priority High.

**Your turn.**
1. Create a free Jira plan (atlassian.com) or a free Trello board.
2. In one project, create 1 epic, 3 user stories (with acceptance criteria) and 3 bugs.
3. Move stories across columns and build a JQL/filter showing only High-priority bugs.

## J – Summary
- Scrum: backlog → planning → sprint (daily standup) → review → retro.
- User story + acceptance criteria = the basis for test cases.
- JIRA: epic, story, task, bug; board columns; filters/JQL; link bugs to stories.
- Testers write test cases from the start of the sprint and give clear standup updates.
## O – What's next
Next module: **API testing with Postman**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Agile + JIRA**

- Backlog → Planning → Sprint → Review → Retro
- Standup: kal · aaj · blocker
- Story: As a / I want / so that + acceptance criteria
- Epic · Story · Task · Bug
- To Do → In Progress → In QA → Done
- JQL: type = Bug AND status != Done
===cheat-en===
**Agile + JIRA**

- Backlog → Planning → Sprint → Review → Retro
- Standup: yesterday · today · blockers
- Story: As a / I want / so that + acceptance criteria
- Epic · Story · Task · Bug
- To Do → In Progress → In QA → Done
- JQL: type = Bug AND status != Done
===questions===
Q: Tester test cases ka base kahan se leta hai? || Where do testers base their test cases?
* User story ke acceptance criteria || The user story's acceptance criteria
- Standup ki baat || What's said at standup
- Developer ka mood || The developer's mood
> Acceptance criteria batate hain story kab "done" hai. || Acceptance criteria define when a story is "done".

Q: Daily standup mein aam taur pe kya bolte hain? || What is usually said at the daily standup?
- Poori project history || The full project history
* Kal kya kiya, aaj kya karenge, kya atka hai || What I did yesterday, what I'll do today, what's blocking me
- Salary discussion || Salary talk
> 15 minute ki chhoti, focused meeting. || A short, focused 15-minute meeting.

Q: JIRA mein bada feature jo kai stories mein bant-ta hai, kya kehlata hai? || In JIRA, a big feature split into many stories is called?
- Bug || A Bug
* Epic || An Epic
- Sub-task || A Sub-task
> Epic ke andar kai stories hoti hain. || An epic contains several stories.

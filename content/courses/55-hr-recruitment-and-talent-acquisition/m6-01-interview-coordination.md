---
title: Interview coordination: scheduling, briefing aur feedback
type: text
minutes: 11
free: false
---
===hi===
## S – Story: link galat, interview gaya
Candidate 10 baje Teams link pe intezaar karta raha, panel Google Meet pe. Kisi ne confirm nahi kiya tha. 20 minute baad dono chale gaye, aur client ne candidate ko "no-show" likh diya. Coordination ki ek chhoti galti ne accha candidate kho diya.

**Is lesson ke baad aap interview schedule karna, candidate aur panel ko brief karna, reminder aur feedback loop chalana seekhoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Interview fix karna toh bas ek calendar invite hai."},
  {"character": "guru", "mood": "explaining", "say": "Invite, confirm, brief, reminder, aur baad mein feedback. Paanch kaam."},
  {"character": "priya", "mood": "surprised", "say": "Feedback bhi main laaun?"},
  {"character": "guru", "mood": "happy", "say": "Haan. 24 ghante mein feedback na mile to candidate thanda pad jaata hai."}
 ]
}
```

## A – Analogy: shaadi ka event manager
Venue, time, mehmaan ko jaankari, ek din pehle reminder, aur baad mein shukriya. Interview coordinator bhi chhota event manager hai.

## M – Chunk 1: Scheduling flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Panel se 2-3 slots lo", "kind": "start"},
  {"id": "b", "label": "Candidate se slot confirm"},
  {"id": "c", "label": "Calendar invite: time, link / address, round"},
  {"id": "d", "label": "Candidate brief: round, panel, kya taiyari"},
  {"id": "e", "label": "Reminder: 1 din pehle aur 1 ghanta pehle"},
  {"id": "f", "label": "Interview ke baad feedback dono taraf", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: Candidate brief
| Kya batana | Example |
|---|---|
| Round aur duration | L1 technical, 45 min |
| Panel | Engineering manager, 8 saal Java |
| Mode | Teams link / office address + contact |
| Taiyari | SQL joins, apne project ka flow, ek case |
| Documents | ID proof, updated CV |
| Tips | Camera on, quiet jagah, 5 min pehle join |

## M – Chunk 3: Feedback loop
```mindmap
{
 "center": "Feedback",
 "branches": [
  {"label": "Panel se", "children": ["24 ghante mein, strengths aur gaps", "Next round ya reject"]},
  {"label": "Candidate se", "children": ["Interview kaisa laga", "Interest abhi bhi?"]},
  {"label": "Candidate ko", "children": ["Result jaldi batao", "Reject pe bhi politely"]},
  {"label": "Tracker", "children": ["Stage aur notes update", "Next date"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Ghosting mat karo",
 "body": "Candidate reject ho to bhi 1 line ka message bhejo. Aaj ka rejected candidate kal ka placed candidate ya referral source hai."
}
```

## H – Hands-on
**Worked example.** Panel slots: Tue 11 AM, Wed 4 PM. Candidate Wed 4 PM confirm. Invite: "L1 Technical: Data Analyst (JD-104), Wed 4-4:45 PM, Teams link". Brief + reminder Tue shaam aur Wed 3 PM.

**Aapki baari.**
1. Ek interview invite ka text likho (subject + 4 line).
2. Candidate brief message likho (6 points wala).
3. Rejection message likho jo respectful ho aur future ka darwaza khula rakhe.

## J – Summary
- Slots → confirm → invite → brief → reminder → feedback.
- Brief: round, panel, mode, taiyari, documents, tips.
- Feedback 24 ghante mein, dono taraf; tracker update.
- Ghosting nahi; reject bhi politely.
## O – Aage kya
Agla module: **Offer aur joining**: negotiation, BGV aur dropouts rokna.
===en===
## S – Story: wrong link, interview lost
The candidate waited on a Teams link at 10; the panel was on Google Meet. Nobody had confirmed. After 20 minutes both left, and the client marked the candidate a "no-show". One small coordination slip lost a good candidate.

**After this lesson you'll schedule interviews, brief the candidate and panel, and run reminders and the feedback loop.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Fixing an interview is just a calendar invite."},
  {"character": "guru", "mood": "explaining", "say": "Invite, confirm, brief, remind, and get feedback afterwards. Five jobs."},
  {"character": "priya", "mood": "surprised", "say": "I fetch the feedback too?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Without feedback in 24 hours, candidates go cold."}
 ]
}
```

## A – Analogy: a wedding event manager
Venue, time, guest information, a reminder the day before, and thanks afterwards. An interview coordinator is a small event manager.

## M – Chunk 1: Scheduling flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Get 2-3 slots from the panel", "kind": "start"},
  {"id": "b", "label": "Confirm a slot with the candidate"},
  {"id": "c", "label": "Calendar invite: time, link / address, round"},
  {"id": "d", "label": "Candidate brief: round, panel, preparation"},
  {"id": "e", "label": "Reminders: 1 day and 1 hour before"},
  {"id": "f", "label": "After the interview, feedback both ways", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 2: The candidate brief
| What to tell | Example |
|---|---|
| Round and duration | L1 technical, 45 min |
| Panel | Engineering manager, 8 years in Java |
| Mode | Teams link / office address + contact |
| Preparation | SQL joins, your project's flow, one case |
| Documents | ID proof, updated CV |
| Tips | Camera on, quiet place, join 5 min early |

## M – Chunk 3: The feedback loop
```mindmap
{
 "center": "Feedback",
 "branches": [
  {"label": "From the panel", "children": ["Within 24 hours, strengths and gaps", "Next round or reject"]},
  {"label": "From the candidate", "children": ["How did it go", "Still interested?"]},
  {"label": "To the candidate", "children": ["Share results fast", "Polite even on rejection"]},
  {"label": "Tracker", "children": ["Update stage and notes", "Next date"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Don't ghost",
 "body": "Even when a candidate is rejected, send a one-line message. Today's rejected candidate is tomorrow's placement or referral source."
}
```

## H – Hands-on
**Worked example.** Panel slots: Tue 11 AM, Wed 4 PM. The candidate confirms Wed 4 PM. Invite: "L1 Technical: Data Analyst (JD-104), Wed 4-4:45 PM, Teams link". Brief + reminders Tue evening and Wed 3 PM.

**Your turn.**
1. Write an interview invite (subject + 4 lines).
2. Write a 6-point candidate brief message.
3. Write a rejection message that's respectful and keeps the door open.

## J – Summary
- Slots → confirm → invite → brief → reminder → feedback.
- Brief: round, panel, mode, preparation, documents, tips.
- Feedback within 24 hours, both ways; update the tracker.
- No ghosting; reject politely too.
## O – What's next
Next module: **Offer and joining**: negotiation, BGV and preventing dropouts.
===cheat-hi===
**Interview coordination**

- Slots → Confirm → Invite → Brief → Reminder → Feedback
- Brief: round, panel, mode, taiyari, documents
- Reminder: 1 din + 1 ghanta pehle
- Feedback 24 ghante mein
- Ghosting nahi
===cheat-en===
**Interview coordination**

- Slots → Confirm → Invite → Brief → Reminder → Feedback
- Brief: round, panel, mode, preparation, documents
- Reminders: 1 day + 1 hour before
- Feedback within 24 hours
- No ghosting
===questions===
Q: Interview reminder kab bhejein? || When to send interview reminders?
* 1 din pehle aur 1 ghanta pehle || 1 day and 1 hour before
- Interview ke baad || After the interview
- Kabhi nahi || Never
> Reminder se no-show kam hote hain. || Reminders reduce no-shows.

Q: Panel feedback kitne time mein lena accha? || How soon should panel feedback come?
- 2 hafte || 2 weeks
* 24 ghante || 24 hours
- 1 mahina || 1 month
> Der se candidate ka interest thanda padta hai. || Delay cools the candidate's interest.

Q: Reject hone pe candidate ke saath kya karein? || What to do when a candidate is rejected?
- Kuch na batao || Tell them nothing
- Number block karo || Block the number
* Politely bata do, future ke liye rakho || Tell them politely, keep them for the future
> Respect se relation aur referrals bante hain. || Respect builds relationships and referrals.

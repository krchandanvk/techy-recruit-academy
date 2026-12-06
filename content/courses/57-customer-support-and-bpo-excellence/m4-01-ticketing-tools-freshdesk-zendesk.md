---
title: Ticketing tools: Freshdesk / Zendesk mein ticket sambhalna
type: text
minutes: 12
free: false
---
===hi===
## S – Story: email inbox ka jungle
Ek startup ka support ek shared Gmail se chalta tha. Ek hi customer ko do agents ne alag-alag jawab diye, aur kuch emails ka jawab kabhi gaya hi nahi. Freshdesk lagne ke baad har email ek ticket bana, ek owner, ek status, aur SLA timer. Pending emails zero pe aa gaye.

**Is lesson ke baad aap ticket ka lifecycle, status, priority, SLA, tags aur internal notes samjhoge, jo Freshdesk, Zendesk jaise tools mein hote hain.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Ticket matlab train ka ticket?"},
  {"character": "guru", "mood": "explaining", "say": "Customer ki har request ka ek record: number, status, owner, history."},
  {"character": "chintu", "mood": "surprised", "say": "Tool mushkil hoga?"},
  {"character": "guru", "mood": "happy", "say": "Concept ek hai: Freshdesk ho ya Zendesk, ek samjha to doosra aasaan."}
 ]
}
```

## A – Analogy: hospital token system
Har mareez ko token number, kaunse doctor ke paas, emergency hai ya normal, aur kab tak dekhna hai. Ticketing tool support ka token system hai.

## M – Chunk 1: Ticket lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "New: email / chat / call se ticket bana", "kind": "start"},
  {"id": "b", "label": "Open: agent ko assign"},
  {"id": "c", "label": "Pending: customer ya doosri team ka intezaar"},
  {"id": "d", "label": "Resolved: solution diya"},
  {"id": "e", "label": "Closed: confirm ya time ke baad band", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: Ticket ke fields
| Field | Matlab |
|---|---|
| Ticket ID | Unique number, customer ko batao |
| Requester | Customer |
| Assignee / group | Kaun agent / team |
| Status | New, Open, Pending, Resolved, Closed |
| Priority | Low, Medium, High, Urgent |
| Tags / category | Refund, delivery, login (reporting ke liye) |
| SLA | First response aur resolution ka time limit |
| Internal note | Sirf team dekhti hai, customer nahi |

## M – Chunk 3: Achhi ticket habits
```mindmap
{
 "center": "Ticket habits",
 "branches": [
  {"label": "Priority", "children": ["Payment fail, account lock = high", "General query = low"]},
  {"label": "Notes", "children": ["Kya check kiya, kya kiya", "Agla agent samajh sake"]},
  {"label": "SLA", "children": ["Breach se pehle reply", "Oldest / urgent pehle"]},
  {"label": "Tags", "children": ["Sahi category", "Reports aur trends ke liye"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Public reply vs internal note",
 "body": "Internal note galti se public reply mein mat bhejo. Team ki baat customer tak pahunch sakti hai. Send dabane se pehle hamesha check karo."
}
```

## H – Hands-on
**Worked example.** Ticket: "Paisa kat gaya, order nahi bana." Priority: High. Tag: payment. Internal note: "Txn ID 98XX, payment gateway pe success, order system mein nahi. Tech team ko escalate." Status: Pending (tech team). Customer ko reply: ticket ID + 24 ghante mein update.

**Aapki baari.**
1. Freshdesk ya Zendesk ka free trial / demo video dekho aur 5 fields note karo.
2. 5 dummy tickets ke liye priority aur tag decide karo.
3. Ek internal note aur ek public reply likho same ticket ke liye.

## J – Summary
- Lifecycle: new → open → pending → resolved → closed.
- Fields: ID, requester, assignee, status, priority, tags, SLA, internal note.
- Habits: sahi priority, saaf notes, SLA se pehle, sahi tags.
- Internal note aur public reply alag.
## O – Aage kya
Agla module: **Difficult customers handle karna**.
===en===
## S – Story: the email inbox jungle
A startup ran support from a shared Gmail. Two agents sent one customer different answers, and some emails never got a reply. After Freshdesk was set up, every email became a ticket with one owner, one status and an SLA timer. Pending emails dropped to zero.

**After this lesson you'll understand the ticket lifecycle, statuses, priority, SLA, tags and internal notes found in tools like Freshdesk and Zendesk.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "A ticket like a train ticket?"},
  {"character": "guru", "mood": "explaining", "say": "A record of every customer request: number, status, owner, history."},
  {"character": "chintu", "mood": "surprised", "say": "Will the tool be hard?"},
  {"character": "guru", "mood": "happy", "say": "The concept is the same: learn Freshdesk or Zendesk and the other is easy."}
 ]
}
```

## A – Analogy: a hospital token system
Every patient gets a token number, a doctor, emergency or normal status, and a time to be seen. A ticketing tool is support's token system.

## M – Chunk 1: Ticket lifecycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "New: ticket created from email / chat / call", "kind": "start"},
  {"id": "b", "label": "Open: assigned to an agent"},
  {"id": "c", "label": "Pending: waiting on the customer or another team"},
  {"id": "d", "label": "Resolved: solution given"},
  {"id": "e", "label": "Closed: confirmed or auto-closed after time", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 2: Ticket fields
| Field | Meaning |
|---|---|
| Ticket ID | Unique number, share it with the customer |
| Requester | The customer |
| Assignee / group | Which agent / team |
| Status | New, Open, Pending, Resolved, Closed |
| Priority | Low, Medium, High, Urgent |
| Tags / category | Refund, delivery, login (for reporting) |
| SLA | Time limits for first response and resolution |
| Internal note | Visible to the team only, not the customer |

## M – Chunk 3: Good ticket habits
```mindmap
{
 "center": "Ticket habits",
 "branches": [
  {"label": "Priority", "children": ["Payment failure, account lock = high", "General query = low"]},
  {"label": "Notes", "children": ["What you checked, what you did", "So the next agent understands"]},
  {"label": "SLA", "children": ["Reply before breach", "Oldest / urgent first"]},
  {"label": "Tags", "children": ["Right category", "For reports and trends"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Public reply vs internal note",
 "body": "Never send an internal note as a public reply by mistake. Team chatter can reach the customer. Always check before hitting send."
}
```

## H – Hands-on
**Worked example.** Ticket: "Money debited, no order created." Priority: High. Tag: payment. Internal note: "Txn ID 98XX, success at the gateway, no order in the system. Escalated to tech." Status: Pending (tech team). Reply to customer: ticket ID + an update within 24 hours.

**Your turn.**
1. Watch a Freshdesk or Zendesk free trial / demo video and note 5 fields.
2. Decide priority and tags for 5 dummy tickets.
3. Write one internal note and one public reply for the same ticket.

## J – Summary
- Lifecycle: new → open → pending → resolved → closed.
- Fields: ID, requester, assignee, status, priority, tags, SLA, internal note.
- Habits: right priority, clear notes, beat the SLA, right tags.
- Keep internal notes and public replies separate.
## O – What's next
Next module: **Handling difficult customers**.
===cheat-hi===
**Ticketing**

- New → Open → Pending → Resolved → Closed
- Priority: Low / Medium / High / Urgent
- SLA: first response + resolution
- Tags = reporting
- Internal note ≠ public reply
===cheat-en===
**Ticketing**

- New → Open → Pending → Resolved → Closed
- Priority: Low / Medium / High / Urgent
- SLA: first response + resolution
- Tags = reporting
- Internal note ≠ public reply
===questions===
Q: Customer ke jawab ka intezaar ho to status? || Status while waiting for the customer's reply?
- Closed || Closed
* Pending || Pending
- New || New
> Pending = kisi aur ka intezaar. || Pending = waiting on someone else.

Q: Internal note kaun dekhta hai? || Who sees an internal note?
* Sirf support team || Only the support team
- Customer || The customer
- Sab log || Everyone
> Customer ko internal note nahi dikhta. || Customers don't see internal notes.

Q: "Paisa kata, order nahi bana" ki priority? || Priority for "money debited, no order"?
- Low || Low
- Kuch nahi || None
* High || High
> Paisa aur account wale issues urgent hote hain. || Money and account issues are urgent.

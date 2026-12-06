---
title: CRM integration: leads ko HubSpot / Zoho tak
type: text
minutes: 13
free: false
---
===hi===
## S – Story: lead jo 3 din tak kisi ne nahi dekha
Ek interior design company ko Instagram ad se 120 leads aaye. Leads ek sheet mein padi rahin; sales team CRM dekhti thi, sheet nahi. 3 din baad call kiya to aadhe log kisi aur ko order de chuke the. Fix: har naya lead seedha CRM mein contact + deal, aur sales owner ko turant task. Ab pehli call 15 minute mein hoti hai.

**Is lesson ke baad aap CRM ke basic objects, lead ko contact / deal banana, duplicate se bachna (upsert), lead assign karna, aur CRM ke saath safe integration seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sheet mein leads hain na, CRM kyun?"},
  {"character": "guru", "mood": "explaining", "say": "CRM mein owner, stage, follow-up date aur history hoti hai. Sheet mein lead kho jaata hai."},
  {"character": "chintu", "mood": "surprised", "say": "To har lead haath se CRM mein daalein?"},
  {"character": "guru", "mood": "happy", "say": "Nahi, wahi to hum automate karenge."}
 ]
}
```

## A – Analogy: hospital ki patient file
Reception pe naam likha (form). Phir patient ki file banti hai: doctor kaun, kya test, agli visit kab. CRM har customer ki file hai. Automation reception se file tak ka kaam turant karta hai.

## M – Chunk 1: CRM ke basic objects
| Object | Matlab | Example |
|---|---|---|
| Contact | Ek insaan | Priya Nair, priya@x.com |
| Company / Account | Uski company | Nair Interiors |
| Deal / Opportunity | Ek possible sale aur uski value | 3BHK design, ₹4 lakh |
| Pipeline / stage | Deal kahan hai | New → Contacted → Proposal → Won / Lost |
| Owner | Kaun salesperson zimmedar hai | Rohit |
| Task / activity | Kya karna hai, kab | "Aaj 6 baje call" |

Free options seekhne ke liye: **HubSpot CRM (free plan)** aur **Zoho CRM (free edition)**. Dono Zapier, Make aur n8n se judte hain.

## M – Chunk 2: Lead-to-CRM workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Form / ad lead aaya", "kind": "start"},
  {"id": "b", "label": "Data saaf karo: naam, phone (+91), email"},
  {"id": "c", "label": "CRM mein email se contact dhoondo"},
  {"id": "d", "label": "Contact hai?", "kind": "decision"},
  {"id": "e", "label": "Contact update karo"},
  {"id": "f", "label": "Naya contact banao"},
  {"id": "g", "label": "Deal banao (stage: New) aur contact se jodo"},
  {"id": "h", "label": "Owner ko task + alert", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Nahi"},
  {"from": "e", "to": "g"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

**Upsert** = "update agar hai, warna create". Kai CRM modules mein seedha "Create or update contact" option hota hai. Isse duplicate contacts nahi bante.

## M – Chunk 3: Lead assignment ke tareeke
| Tareeka | Kaise | Kab |
|---|---|---|
| Fixed owner | Har lead ek hi insaan ko | Chhoti team |
| City / product ke hisaab se | Router: Bengaluru → Rohit, Pune → Anu | Region-wise team |
| Round robin | Baari-baari se (counter sheet ya CRM ka feature) | Barabar kaam baantna |
| Score ke hisaab se | Budget zyada → senior | Hot leads ko priority |

## M – Chunk 4: Fields aur custom properties
CRM ke default fields (name, email, phone) ke alawa aapko custom fields chahiye: Lead source (Instagram, Website), Course / product interest, Budget, City. Pehle CRM mein yeh fields banao, phir automation mein map karo.

```callout
{
 "kind": "remember",
 "title": "Lead source hamesha bhejo",
 "body": "Har lead ke saath 'source' field (Instagram ad, Google ad, website, referral) zaroor bhejo. Isse marketing team ko pata chalta hai kaunsa channel paisa wapas la raha hai."
}
```

```mindmap
{
 "center": "Safe CRM integration",
 "branches": [
  {"label": "Access", "children": ["Alag integration user", "Kam se kam permission"]},
  {"label": "Data", "children": ["Sirf zaroori fields", "Consent ke saath"]},
  {"label": "Quality", "children": ["Upsert, no duplicates", "Phone +91 format"]},
  {"label": "Tracking", "children": ["Lead source", "Created by automation tag"]}
 ]
}
```

## H – Haath se karo
**Worked example (n8n).** Webhook / Form trigger → Edit Fields (phone ko +91 format) → HubSpot node "Create or update contact" (email se) → HubSpot node "Create deal" (stage New, amount = budget) → IF (city = Bengaluru) → Gmail alert Rohit ko, warna Anu ko.

**Aapki baari.**
1. HubSpot ya Zoho ka free CRM account banao (apni email se).
2. Do custom fields banao: Lead Source aur Course Interest.
3. Apne Google Form ko CRM se jodo: naya response → contact create / update (dummy data se test karo).

## J – Summary
- CRM objects: contact, company, deal, pipeline stage, owner, task.
- Lead-to-CRM: clean → find → upsert contact → deal → owner task.
- Assignment: fixed, region-wise, round robin, score-wise.
- Lead source har baar; integration ke liye kam permission wala user.
## O – Aage kya
Agla lesson: **Mini project**: form → sheet → CRM → email workflow khud banao.
===en===
## S – Story: the lead nobody saw for 3 days
An interior design company got 120 leads from an Instagram ad. The leads sat in a sheet; the sales team looked at the CRM, not the sheet. When they called 3 days later, half the people had already ordered from someone else. The fix: every new lead goes straight into the CRM as a contact + deal, with an instant task for the sales owner. Now the first call happens within 15 minutes.

**After this lesson you'll know the basic CRM objects, how to turn a lead into a contact / deal, avoid duplicates (upsert), assign leads, and integrate safely with a CRM.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The leads are in a sheet, so why a CRM?"},
  {"character": "guru", "mood": "explaining", "say": "A CRM has the owner, stage, follow-up date and history. In a sheet, leads get lost."},
  {"character": "chintu", "mood": "surprised", "say": "So we type every lead into the CRM by hand?"},
  {"character": "guru", "mood": "happy", "say": "No, that's exactly what we'll automate."}
 ]
}
```

## A – Analogy: a hospital patient file
The name is written at reception (the form). Then the patient's file is made: which doctor, which tests, when the next visit is. A CRM is each customer's file. Automation moves the work from reception to the file instantly.

## M – Chunk 1: Basic CRM objects
| Object | Meaning | Example |
|---|---|---|
| Contact | One person | Priya Nair, priya@x.com |
| Company / account | Their company | Nair Interiors |
| Deal / opportunity | A possible sale and its value | 3BHK design, ₹4 lakh |
| Pipeline / stage | Where the deal is | New → Contacted → Proposal → Won / Lost |
| Owner | The salesperson responsible | Rohit |
| Task / activity | What to do and when | "Call today at 6" |

Free options to learn on: **HubSpot CRM (free plan)** and **Zoho CRM (free edition)**. Both connect to Zapier, Make and n8n.

## M – Chunk 2: The lead-to-CRM workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A form / ad lead arrives", "kind": "start"},
  {"id": "b", "label": "Clean the data: name, phone (+91), email"},
  {"id": "c", "label": "Search the CRM for the contact by email"},
  {"id": "d", "label": "Contact exists?", "kind": "decision"},
  {"id": "e", "label": "Update the contact"},
  {"id": "f", "label": "Create a new contact"},
  {"id": "g", "label": "Create a deal (stage: New) linked to the contact"},
  {"id": "h", "label": "Task + alert for the owner", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "No"},
  {"from": "e", "to": "g"},
  {"from": "f", "to": "g"},
  {"from": "g", "to": "h"}
 ]
}
```

**Upsert** = "update if it exists, otherwise create". Many CRM modules have a direct "Create or update contact" option. It stops duplicate contacts.

## M – Chunk 3: Ways to assign leads
| Method | How | When |
|---|---|---|
| Fixed owner | Every lead to one person | Small team |
| By city / product | Router: Bengaluru → Rohit, Pune → Anu | Region-wise teams |
| Round robin | In turns (a counter sheet or a CRM feature) | Sharing work evenly |
| By score | Higher budget → senior | Prioritising hot leads |

## M – Chunk 4: Fields and custom properties
Besides the CRM's default fields (name, email, phone) you need custom fields: Lead source (Instagram, Website), Course / product interest, Budget, City. Create these fields in the CRM first, then map them in the automation.

```callout
{
 "kind": "remember",
 "title": "Always send the lead source",
 "body": "Send a 'source' field (Instagram ad, Google ad, website, referral) with every lead. It tells the marketing team which channel is paying off."
}
```

```mindmap
{
 "center": "Safe CRM integration",
 "branches": [
  {"label": "Access", "children": ["Separate integration user", "Least permission"]},
  {"label": "Data", "children": ["Only needed fields", "With consent"]},
  {"label": "Quality", "children": ["Upsert, no duplicates", "Phone in +91 format"]},
  {"label": "Tracking", "children": ["Lead source", "Created-by-automation tag"]}
 ]
}
```

## H – Hands-on
**Worked example (n8n).** Webhook / Form trigger → Edit Fields (phone in +91 format) → HubSpot node "Create or update contact" (by email) → HubSpot node "Create deal" (stage New, amount = budget) → IF (city = Bengaluru) → Gmail alert to Rohit, otherwise to Anu.

**Your turn.**
1. Create a free HubSpot or Zoho CRM account (with your own email).
2. Create two custom fields: Lead Source and Course Interest.
3. Connect your Google Form to the CRM: new response → create / update contact (test with dummy data).

## J – Summary
- CRM objects: contact, company, deal, pipeline stage, owner, task.
- Lead-to-CRM: clean → find → upsert contact → deal → owner task.
- Assignment: fixed, by region, round robin, by score.
- Always send the lead source; use a low-permission user for the integration.
## O – What's next
Next lesson: **Mini project**: build a form → sheet → CRM → email workflow yourself.
===cheat-hi===
**CRM integration**

- Contact · Company · Deal · Stage · Owner · Task
- Clean → Find → Upsert → Deal → Task
- Upsert = update ya create (no duplicates)
- Assign: fixed · city · round robin · score
- Lead source hamesha
===cheat-en===
**CRM integration**

- Contact · Company · Deal · Stage · Owner · Task
- Clean → Find → Upsert → Deal → Task
- Upsert = update or create (no duplicates)
- Assign: fixed · city · round robin · score
- Always send lead source
===questions===
Q: "Upsert" ka matlab? || What does "upsert" mean?
* Record hai to update, nahi to create || Update if the record exists, otherwise create
- Record delete karke naya banana || Delete the record and create a new one
- Sirf naya record banana || Only create new records
> Upsert duplicate contacts banne se rokta hai. || Upsert stops duplicate contacts.

Q: CRM mein "deal" kya hai? || What is a "deal" in a CRM?
- Ek insaan ka naam || A person's name
* Ek possible sale, uski value aur stage || A possible sale with its value and stage
- Company ka logo || The company logo
> Contact insaan hai; deal us insaan se judi possible sale hai. || A contact is the person; a deal is a possible sale linked to them.

Q: Marketing ko kaunsa channel kaam kar raha hai, yeh kaise pata chalega? || How will marketing know which channel works?
- Har lead ko same owner do || Give every lead the same owner
* Har lead ke saath "lead source" field bhejo || Send a "lead source" field with every lead
- Leads ko sheet mein hi rakho || Keep the leads in the sheet
> Source field se har channel ke leads aur sales gine ja sakte hain. || The source field lets you count leads and sales per channel.

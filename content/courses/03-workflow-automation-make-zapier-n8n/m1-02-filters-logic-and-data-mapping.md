---
title: Filters, logic aur data mapping
type: text
minutes: 13
free: false
---
===hi===
## S – Story: galat logon ko discount email
Kabir ne ek automation banaya: naya customer → 20% discount email. Do din baad pata chala ki purane customers ko bhi email chala gaya, kyunki unhone sirf address update kiya tha aur woh bhi "naya record" gina gaya. Ek filter ("pehla order = haan") lagate hi problem khatam. Automation tez hai, par bina logic ke galti bhi tez karta hai.

**Is lesson ke baad aap data mapping, filters, branching (router / paths / IF), aur formatter steps se workflow ko smart aur safe banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Automation ne 300 logon ko galat email bhej diya!"},
  {"character": "guru", "mood": "explaining", "say": "Filter nahi tha. Har workflow mein socho: kis pe chalna chahiye, kis pe nahi."},
  {"character": "chintu", "mood": "thinking", "say": "Aur naam ke saath 'Dear null' aa raha hai..."},
  {"character": "guru", "mood": "happy", "say": "Woh data mapping ki galti hai. Aaj dono theek karenge."}
 ]
}
```

## A – Analogy: post office ki sorting
Saari chitthiyan ek saath aati hain. Sorter dekhta hai: pin code Delhi ka → Delhi bag, Mumbai ka → Mumbai bag, address adhoora → "return" bag. Filter aur router yahi sorting karte hain.

## M – Chunk 1: Data mapping
Trigger ke paas data hota hai (fields). Action ko batana padta hai kaunsa field kahan jaayega. Isse **mapping** kehte hain.

| Form field (trigger) | Sheet column (action) | Email mein |
|---|---|---|
| Full Name | Name | "Hi {{Full Name}}" |
| Email | Email | To: {{Email}} |
| Course Interest | Course | "aapne {{Course Interest}} chuna" |
| Submitted At | Date | — |

**Pehle test data lao.** Har tool mein trigger ka "test" chalao, taaki asli sample data dikhe. Bina sample ke mapping andaze se hoti hai aur "Dear null" jaise bugs aate hain.

## M – Chunk 2: Filters aur branching
- **Filter:** sirf condition sahi ho to aage badho. Example: "Budget > 50,000" ho tabhi sales team ko alert.
- **Branching:** alag condition pe alag raasta.

| Tool | Filter | Branching |
|---|---|---|
| Zapier | Filter step | Paths |
| Make | Route pe filter | Router |
| n8n | Filter node | IF / Switch node |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Naya lead aaya", "kind": "start"},
  {"id": "b", "label": "Email field khaali?", "kind": "decision"},
  {"id": "c", "label": "Stop: 'incomplete' sheet mein daalo", "kind": "end"},
  {"id": "d", "label": "Budget 50,000+?", "kind": "decision"},
  {"id": "e", "label": "Hot lead: sales manager ko turant alert", "kind": "end"},
  {"id": "f", "label": "Normal lead: nurture email sequence", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "b", "to": "d", "label": "Nahi"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Nahi"}
 ]
}
```

## M – Chunk 3: Formatter: data saaf karna
Asli data gandi hoti hai: " rahul SHARMA ", "9876543210" vs "+91 98765 43210", date "06/12/2026" vs "2026-12-06".

| Problem | Formatter step | Result |
|---|---|---|
| Naam ka case | Capitalize / title case | Rahul Sharma |
| Extra spaces | Trim | "Rahul" |
| Phone format | Text replace + prefix | +919876543210 |
| Date format | Date formatter | 06 Dec 2026 |
| Full name se first name | Split by space, first item | Rahul |

Zapier mein **Formatter by Zapier**, Make mein built-in functions (jaise `trim()`, `formatDate()`), n8n mein **Edit Fields (Set)** node ya expressions.

## M – Chunk 4: Loops aur multiple items
Kabhi ek trigger mein kai items aate hain (jaise ek order mein 5 products). Make mein **Iterator**, n8n mein items apne aap ek-ek chalte hain, Zapier mein **Looping by Zapier**. Yaad rakho: har item = alag task / operation, to free plan ki limit jaldi khatam ho sakti hai.

```callout
{
 "kind": "warning",
 "title": "Pehle filter, phir action",
 "body": "Filter hamesha mehnge ya bahar jaane wale action (email, SMS, CRM update) se pehle lagao. Galat logon ko gaya email wapas nahi aata. Isse tasks bhi bachte hain."
}
```

## H – Haath se karo
**Worked example (Zapier).** Trigger: Google Form response. Filter: "Email contains @". Formatter: name ko title case. Paths: Path A "City = Bengaluru" → Bengaluru counsellor ko email; Path B baaki → central team ko email.

**Aapki baari.**
1. Ek Google Form banao: naam, email, phone, city, budget.
2. 5 dummy responses bharo (ek mein email khaali chhodo, ek mein naam CAPS mein).
3. Kaagaz pe workflow likho: kaunsa filter, kaunse 2 branch, kaunse formatter steps.

## J – Summary
- Mapping = trigger ke fields ko action ki jagah pe jodna; pehle test data lao.
- Filter = condition sahi ho tabhi aage; router / paths / IF = alag raaste.
- Formatter = naam, phone, date ko saaf karna.
- Har item alag task gina jaata hai; filter pehle lagao.
## O – Aage kya
Agla module: **Google Sheets aur Gmail integrations**.
===en===
## S – Story: discount emails to the wrong people
Kabir built an automation: new customer → 20% discount email. Two days later he found old customers were getting it too, because they had only updated their address and that counted as a "new record". One filter ("first order = yes") fixed it. Automation is fast, and without logic it makes mistakes fast too.

**After this lesson you'll make workflows smart and safe with data mapping, filters, branching (router / paths / IF) and formatter steps.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "The automation sent the wrong email to 300 people!"},
  {"character": "guru", "mood": "explaining", "say": "There was no filter. In every workflow, ask: who should it run for, and who not?"},
  {"character": "chintu", "mood": "thinking", "say": "And the emails say 'Dear null'..."},
  {"character": "guru", "mood": "happy", "say": "That's a data mapping mistake. We'll fix both today."}
 ]
}
```

## A – Analogy: sorting at the post office
All the letters arrive together. The sorter checks: Delhi pin code → Delhi bag, Mumbai → Mumbai bag, incomplete address → "return" bag. Filters and routers do this sorting.

## M – Chunk 1: Data mapping
The trigger carries data (fields). You tell each action which field goes where. This is called **mapping**.

| Form field (trigger) | Sheet column (action) | In the email |
|---|---|---|
| Full Name | Name | "Hi {{Full Name}}" |
| Email | Email | To: {{Email}} |
| Course Interest | Course | "you chose {{Course Interest}}" |
| Submitted At | Date | — |

**Get test data first.** In every tool, run the trigger's "test" so you see real sample data. Without a sample, mapping is guesswork and bugs like "Dear null" appear.

## M – Chunk 2: Filters and branching
- **Filter:** continue only if a condition is true. Example: alert the sales team only if "Budget > 50,000".
- **Branching:** different paths for different conditions.

| Tool | Filter | Branching |
|---|---|---|
| Zapier | Filter step | Paths |
| Make | Filter on a route | Router |
| n8n | Filter node | IF / Switch node |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A new lead arrives", "kind": "start"},
  {"id": "b", "label": "Is the email field empty?", "kind": "decision"},
  {"id": "c", "label": "Stop: add to the 'incomplete' sheet", "kind": "end"},
  {"id": "d", "label": "Budget 50,000+?", "kind": "decision"},
  {"id": "e", "label": "Hot lead: alert the sales manager now", "kind": "end"},
  {"id": "f", "label": "Normal lead: nurture email sequence", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "b", "to": "d", "label": "No"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "No"}
 ]
}
```

## M – Chunk 3: Formatters: cleaning data
Real data is messy: " rahul SHARMA ", "9876543210" vs "+91 98765 43210", a date as "06/12/2026" vs "2026-12-06".

| Problem | Formatter step | Result |
|---|---|---|
| Name case | Capitalize / title case | Rahul Sharma |
| Extra spaces | Trim | "Rahul" |
| Phone format | Text replace + prefix | +919876543210 |
| Date format | Date formatter | 06 Dec 2026 |
| First name from full name | Split by space, first item | Rahul |

Zapier has **Formatter by Zapier**, Make has built-in functions (like `trim()` and `formatDate()`), and n8n has the **Edit Fields (Set)** node or expressions.

## M – Chunk 4: Loops and multiple items
Sometimes one trigger carries several items (say, 5 products in one order). Make uses an **Iterator**, n8n runs items one by one automatically, and Zapier has **Looping by Zapier**. Remember: each item counts as a separate task / operation, so free-plan limits can run out quickly.

```callout
{
 "kind": "warning",
 "title": "Filter first, then act",
 "body": "Always put the filter before costly or outgoing actions (email, SMS, CRM update). An email sent to the wrong people can't be recalled. It also saves tasks."
}
```

## H – Hands-on
**Worked example (Zapier).** Trigger: a Google Form response. Filter: "Email contains @". Formatter: name in title case. Paths: Path A "City = Bengaluru" → email the Bengaluru counsellor; Path B for the rest → email the central team.

**Your turn.**
1. Create a Google Form: name, email, phone, city, budget.
2. Fill in 5 dummy responses (leave the email empty in one, write the name in CAPS in another).
3. Write the workflow on paper: which filter, which 2 branches, which formatter steps.

## J – Summary
- Mapping = connecting trigger fields to action fields; get test data first.
- Filter = continue only if true; router / paths / IF = different routes.
- Formatter = clean up names, phones and dates.
- Each item counts as a task; put filters first.
## O – What's next
Next module: **Google Sheets and Gmail integrations**.
===cheat-hi===
**Logic aur mapping**

- Mapping: {{field}} → sahi jagah; pehle test data
- Filter: Zapier Filter · Make route filter · n8n Filter
- Branch: Paths · Router · IF / Switch
- Formatter: trim, case, phone, date
- Filter hamesha email / SMS se pehle
===cheat-en===
**Logic and mapping**

- Mapping: {{field}} → right place; test data first
- Filter: Zapier Filter · Make route filter · n8n Filter
- Branch: Paths · Router · IF / Switch
- Formatter: trim, case, phone, date
- Always filter before email / SMS
===questions===
Q: Email mein "Dear null" aana kis galti ka sign hai? || "Dear null" in an email is a sign of which mistake?
* Data mapping galat ya khaali field || Wrong mapping or an empty field
- Server down || Server down
- Zyada filters || Too many filters
> Field map nahi hua ya data mein khaali tha. Test data se pehle check karo. || The field wasn't mapped or was empty. Check with test data first.

Q: Make mein alag-alag raaste banane ke liye kya use hota hai? || What does Make use to create different routes?
- Paths || Paths
* Router || Router
- Iterator || Iterator
> Zapier: Paths, Make: Router, n8n: IF / Switch. || Zapier: Paths, Make: Router, n8n: IF / Switch.

Q: Filter kahan lagana chahiye? || Where should a filter go?
* Email / SMS jaise action se pehle || Before actions like email / SMS
- Workflow ke bilkul end mein || At the very end of the workflow
- Filter ki zarurat nahi hoti || Filters aren't needed
> Bahar gaya email wapas nahi aata, aur filter pehle lagane se tasks bhi bachte hain. || An outgoing email can't be recalled, and filtering first also saves tasks.

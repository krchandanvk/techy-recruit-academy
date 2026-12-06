---
title: Bug report aur bug life cycle: severity vs priority
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "app nahi chal raha"
Ek junior tester ne bug report likha: "Checkout kaam nahi kar raha. Please fix." Developer ne 2 ghante try kiya, bug mila hi nahi, aur "Cannot reproduce" karke band kar diya. Senior ne wahi bug dobara likha: Android 14, app v3.2.1, cart mein 2 items + coupon SAVE10, "Pay" dabate hi blank screen, steps 1-5, screenshot aur screen recording. Developer ne 10 minute mein fix kar diya. **Achha bug report = aadha fix.**

**Is lesson ke baad aap professional bug report likh paoge, severity aur priority ka farq samjhoge, aur bug life cycle ke status jaanoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Bug mil gaya! Developer ko bas bata doon?"},
  {"character": "guru", "mood": "explaining", "say": "Aise likho ki developer bina aapse baat kiye bug dobara bana sake: steps, data, environment, proof."},
  {"character": "priya", "mood": "surprised", "say": "Itna detail?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Isse bug jaldi theek hota hai aur aapki izzat badhti hai."}
 ]
}
```

## A – Analogy: doctor ko symptoms batana
"Tabiyat kharab hai" se doctor kuch nahi samajhta. "3 din se bukhar 101, raat ko badhta hai, gale mein dard, kal se dawai X le raha hoon" se seedha ilaaj. Bug report developer ke liye symptoms ki list hai.

## M – Chunk 1: Bug report ke hisse
| Field | Example |
|---|---|
| Bug ID | BUG-1042 |
| Title (saaf, chhota) | Coupon SAVE10 ke saath "Pay" dabane pe blank screen |
| Environment | Android 14, Samsung A54, app v3.2.1, staging server |
| Preconditions | Logged in, cart mein 2 items |
| Steps to reproduce | 1. Cart kholo 2. Coupon SAVE10 lagao 3. "Pay" dabao |
| Expected | Payment page khule |
| Actual | Blank white screen, 10 sec baad app band |
| Severity / Priority | Critical / High |
| Attachments | Screenshot, screen recording, logs |

**Title formula:** [Kahan] + [kya karne pe] + [kya galat hua].

## M – Chunk 2: Severity vs priority
- **Severity:** bug kitna **nuksaan** karta hai (technical asar). Tester tay karta hai.
- **Priority:** bug kitna **jaldi** theek hona chahiye (business zaroorat). Aam taur pe PM/lead tay karta hai.

| Example | Severity | Priority |
|---|---|---|
| Payment fail, koi order nahi ho raha | Critical | High |
| Homepage pe company ka naam galat spelling | Low | High (brand) |
| Kabhi-kabhi hi khulne wale settings page pe app crash | High | Low |
| Footer mein link ka rang thoda alag | Low | Low |

## M – Chunk 3: Bug life cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "New (tester ne report kiya)", "kind": "start"},
  {"id": "b", "label": "Assigned (developer ko)"},
  {"id": "c", "label": "Open / In Progress (fix ho raha)"},
  {"id": "d", "label": "Fixed (developer ne theek kiya)"},
  {"id": "e", "label": "Retest (tester dobara check)"},
  {"id": "f", "label": "Closed (theek) ya Reopened (abhi bhi bug)", "kind": "end"}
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

Aur status: **Rejected** (bug nahi, expected behaviour), **Duplicate** (pehle se report), **Deferred** (baad ke release mein), **Cannot reproduce**.

```callout
{
 "kind": "tip",
 "title": "Developer se rishta",
 "body": "Bug report insaan pe nahi, software pe hai. 'Aapne galat kiya' nahi, 'Yeh step karne pe yeh hota hai' likho. Shaant, saaf, saboot ke saath: developers aise testers ko pasand karte hain."
}
```

## H – Haath se karo
**Worked example.** Galat report: "Search kharab hai." Sahi: "Search: 'iphone 15' likhne pe 0 results, jabki 'iPhone 15' pe 24 results (case-sensitive search)". Env: Chrome 131, Windows 11, prod. Severity Medium, Priority High.

**Aapki baari.**
1. Kisi bhi website/app pe ek chhota bug ya ajeeb behaviour dhoondho (spelling, tuta link, galat alignment, slow page).
2. Upar ke format mein poora bug report likho, screenshot ke saath.
3. Upar ki table jaisi 4 apni examples likho (severity/priority combinations).

## J – Summary
- Report: ID, saaf title, environment, preconditions, steps, expected, actual, severity, priority, attachments.
- Severity = nuksaan (tester); priority = kitna jaldi (business).
- Life cycle: New → Assigned → Open → Fixed → Retest → Closed/Reopened; + Rejected, Duplicate, Deferred.
- Report software ke baare mein, insaan ke nahi.
## O – Aage kya
Agla lesson: **Mini project**: ek demo e-commerce site ke login aur cart ki testing. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "the app isn't working"
A junior tester wrote a bug report: "Checkout isn't working. Please fix." The developer tried for 2 hours, couldn't find it, and closed it as "Cannot reproduce". A senior rewrote the same bug: Android 14, app v3.2.1, 2 items in the cart + coupon SAVE10, blank screen on tapping "Pay", steps 1-5, a screenshot and a screen recording. The developer fixed it in 10 minutes. **A good bug report is half the fix.**

**After this lesson you'll be able to write a professional bug report, understand severity vs priority, and know the bug life cycle statuses.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Found a bug! Shall I just tell the developer?"},
  {"character": "guru", "mood": "explaining", "say": "Write it so the developer can recreate it without talking to you: steps, data, environment, proof."},
  {"character": "priya", "mood": "surprised", "say": "That much detail?"},
  {"character": "guru", "mood": "happy", "say": "Yes. Bugs get fixed faster and your reputation grows."}
 ]
}
```

## A – Analogy: telling the doctor your symptoms
"I feel unwell" tells a doctor nothing. "Fever of 101 for 3 days, worse at night, sore throat, taking medicine X since yesterday" leads straight to treatment. A bug report is the developer's list of symptoms.

## M – Chunk 1: Parts of a bug report
| Field | Example |
|---|---|
| Bug ID | BUG-1042 |
| Title (clear, short) | Blank screen on tapping "Pay" with coupon SAVE10 |
| Environment | Android 14, Samsung A54, app v3.2.1, staging server |
| Preconditions | Logged in, 2 items in the cart |
| Steps to reproduce | 1. Open the cart 2. Apply coupon SAVE10 3. Tap "Pay" |
| Expected | The payment page opens |
| Actual | Blank white screen; the app closes after 10 sec |
| Severity / Priority | Critical / High |
| Attachments | Screenshot, screen recording, logs |

**Title formula:** [Where] + [on doing what] + [what went wrong].

## M – Chunk 2: Severity vs priority
- **Severity:** how much **damage** the bug does (technical impact). Set by the tester.
- **Priority:** how **soon** it must be fixed (business need). Usually set by the PM/lead.

| Example | Severity | Priority |
|---|---|---|
| Payments fail; no orders go through | Critical | High |
| Company name misspelled on the homepage | Low | High (brand) |
| App crashes on a rarely used settings page | High | Low |
| A footer link's colour is slightly off | Low | Low |

## M – Chunk 3: The bug life cycle
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "New (reported by the tester)", "kind": "start"},
  {"id": "b", "label": "Assigned (to a developer)"},
  {"id": "c", "label": "Open / In Progress (being fixed)"},
  {"id": "d", "label": "Fixed (developer resolved it)"},
  {"id": "e", "label": "Retest (tester checks again)"},
  {"id": "f", "label": "Closed (fixed) or Reopened (still a bug)", "kind": "end"}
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

Other statuses: **Rejected** (not a bug, expected behaviour), **Duplicate** (already reported), **Deferred** (a later release), **Cannot reproduce**.

```callout
{
 "kind": "tip",
 "title": "Working with developers",
 "body": "A bug report is about the software, not the person. Write 'Doing this step causes this', not 'You did it wrong'. Calm, clear and with evidence: developers love testers like that."
}
```

## H – Hands-on
**Worked example.** Bad report: "Search is broken." Good: "Search: typing 'iphone 15' returns 0 results, while 'iPhone 15' returns 24 (search is case-sensitive)." Env: Chrome 131, Windows 11, prod. Severity Medium, Priority High.

**Your turn.**
1. Find a small bug or odd behaviour on any website/app (a typo, broken link, misalignment, slow page).
2. Write a full bug report in the format above, with a screenshot.
3. Write 4 examples of your own like the table above (severity/priority combinations).

## J – Summary
- A report: ID, clear title, environment, preconditions, steps, expected, actual, severity, priority, attachments.
- Severity = damage (tester); priority = how soon (business).
- Life cycle: New → Assigned → Open → Fixed → Retest → Closed/Reopened; plus Rejected, Duplicate, Deferred.
- Reports are about software, not people.
## O – What's next
Next lesson: **Mini project**: testing login and cart on a demo e-commerce site. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Bug reports**

- Title = kahan + kya karne pe + kya galat
- Env · Preconditions · Steps · Expected · Actual · Proof
- Severity = nuksaan · Priority = jaldi
- New → Assigned → Open → Fixed → Retest → Closed/Reopened
- Rejected · Duplicate · Deferred · Cannot reproduce
===cheat-en===
**Bug reports**

- Title = where + on doing what + what went wrong
- Env · Preconditions · Steps · Expected · Actual · Proof
- Severity = damage · Priority = urgency
- New → Assigned → Open → Fixed → Retest → Closed/Reopened
- Rejected · Duplicate · Deferred · Cannot reproduce
===questions===
Q: Homepage pe company ka naam galat spelling mein hai. Severity aur priority? || The company name is misspelled on the homepage. Severity and priority?
* Low severity, high priority || Low severity, high priority
- High severity, low priority || High severity, low priority
- Critical, low || Critical, low
> Kaam nahi rukta, par brand ke liye turant theek hona chahiye. || Nothing breaks, but the brand needs it fixed fast.

Q: Developer ne fix kiya, tester ne check kiya, bug abhi bhi hai. Status? || The developer fixed it, the tester checked, and the bug remains. Status?
- Closed || Closed
* Reopened || Reopened
- Deferred || Deferred
> Fix kaam nahi kiya toh bug reopen hota hai. || If the fix didn't work, the bug is reopened.

Q: Achhe bug report mein sabse zaroori kya hai? || What matters most in a good bug report?
- Developer ka naam || The developer's name
* Saaf steps to reproduce, expected vs actual, environment || Clear reproduction steps, expected vs actual, environment
- Lamba paragraph || A long paragraph
> Developer bina aapse baat kiye bug dobara bana sake. || The developer should be able to reproduce it without asking you.

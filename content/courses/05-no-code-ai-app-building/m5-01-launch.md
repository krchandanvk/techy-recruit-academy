---
title: Launch: domain se pehle 100 users tak
type: text
minutes: 13
free: false
---
===hi===
## S – Story: launch ke din app band
Ek founder ne app Product Hunt aur LinkedIn pe launch kiya. 500 log aaye, aur 40 minute mein app "capacity limit" pe atak gaya: free plan pe tha. Signup ka email bhi spam mein ja raha tha. Doosri baar usne pehle 20 logon ke saath beta test kiya, plan upgrade, custom email domain, error tracking aur ek feedback form. Doosra launch smooth.

**Is lesson ke baad aap launch checklist, custom domain, testing, analytics, feedback, pehle users laana, aur MVP ke baad kya karna, samjhoge.**

## A – Analogy: nayi dukaan ka udghatan
Udghatan se pehle bijli, billing machine, saaf-safai check karte ho, aur pehle dost-rishtedaaron ko bulake "soft opening" karte ho. App launch bhi waise hi.

## M – Chunk 1: Launch checklist
```mindmap
{
 "center": "Launch checklist",
 "branches": [
  {"label": "Tech", "children": ["Paid / sahi plan", "Custom domain + SSL", "Backups"]},
  {"label": "Testing", "children": ["Mobile + desktop", "Signup, payment, AI flow", "Galat inputs"]},
  {"label": "Email", "children": ["Domain se email", "SPF / DKIM"]},
  {"label": "Legal", "children": ["Privacy, terms, refund", "Contact"]},
  {"label": "Tracking", "children": ["Analytics", "Error logs", "Feedback form"]}
 ]
}
```

## M – Chunk 2: Beta testing
| Step | Kya |
|---|---|
| 10-20 beta users | Asli target users, dost nahi sirf |
| Tasks do | "Sign up karo, ek doubt poochho, payment test karo" |
| Dekho | Kahan atke, kya samajh nahi aaya |
| Feedback | 5 sawaal ka form + 2-3 calls |
| Fix | Top 5 problems, phir public launch |

## M – Chunk 3: Pehle users kahan se
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Apna network: WhatsApp, LinkedIn", "kind": "start"},
  {"id": "b", "label": "Communities: Reddit, Facebook groups, Discord"},
  {"id": "c", "label": "Launch sites: Product Hunt, Indie Hackers"},
  {"id": "d", "label": "Content: demo video, Reels, blog"},
  {"id": "e", "label": "Har user se baat, feedback se improve", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{"kind": "remember", "title": "Metrics jo maayne rakhte hain", "body": "Signups se zyada zaroori: activation (kitne ne main feature use kiya), retention (kitne hafte baad wapas aaye), aur paid conversion. 100 users jo roz aate hain, 10,000 jo ek baar aaye se behtar."}
```

## M – Chunk 4: MVP ke baad
- Har hafte: metrics dekho, 5 users se baat, ek chhota improvement.
- Kab code pe jaana? Jab platform ki limits (scale, cost, custom feature) asli rukawat banein.
- Freelancer ho to: project ko case study banao (problem, solution, result, screenshots).

## H – Haath se karo
1. Apne app ke liye launch checklist (upar ke 5 hisse) bharo.
2. Custom domain jodo (ya plan) aur SSL check karo.
3. 10 beta users ke liye tasks aur 5-sawaal feedback form banao.
4. Analytics (platform ka ya Google Analytics) aur error logging on karo.
5. Launch post likho: problem, demo video / GIF, link, feedback ki request.

## J – Summary
- Checklist: tech, testing, email, legal, tracking.
- Beta: 10-20 asli users, tasks, feedback, top 5 fixes.
- Network, communities, launch sites, content.
- Activation, retention, paid conversion; code pe tab jab limits rukawat banein.

## O – Aage kya
Ab capstone: ek working AI app, live link ke saath.
===en===
## S – Story: the app went down on launch day
A founder launched an app on Product Hunt and LinkedIn. 500 people came, and in 40 minutes the app hit its "capacity limit": it was on the free plan. Sign-up emails were also landing in spam. The second time, he first beta-tested with 20 people, upgraded the plan, set up a custom email domain, error tracking and a feedback form. The second launch went smoothly.

**After this lesson you'll understand the launch checklist, custom domains, testing, analytics, feedback, getting first users, and what to do after the MVP.**

## A – Analogy: opening a new shop
Before the opening you check the electricity, the billing machine and the cleaning, and first invite friends and family for a "soft opening". An app launch is the same.

## M – Chunk 1: The launch checklist
```mindmap
{
 "center": "Launch checklist",
 "branches": [
  {"label": "Tech", "children": ["A paid / right plan", "Custom domain + SSL", "Backups"]},
  {"label": "Testing", "children": ["Mobile + desktop", "Sign-up, payment, AI flow", "Bad inputs"]},
  {"label": "Email", "children": ["Email from your domain", "SPF / DKIM"]},
  {"label": "Legal", "children": ["Privacy, terms, refund", "Contact"]},
  {"label": "Tracking", "children": ["Analytics", "Error logs", "Feedback form"]}
 ]
}
```

## M – Chunk 2: Beta testing
| Step | What |
|---|---|
| 10-20 beta users | Real target users, not just friends |
| Give tasks | "Sign up, ask a doubt, test a payment" |
| Watch | Where they get stuck, what they don't understand |
| Feedback | A 5-question form + 2-3 calls |
| Fix | The top 5 problems, then the public launch |

## M – Chunk 3: Where first users come from
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Your network: WhatsApp, LinkedIn", "kind": "start"},
  {"id": "b", "label": "Communities: Reddit, Facebook groups, Discord"},
  {"id": "c", "label": "Launch sites: Product Hunt, Indie Hackers"},
  {"id": "d", "label": "Content: demo video, Reels, blog"},
  {"id": "e", "label": "Talk to every user, improve from feedback", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{"kind": "remember", "title": "Metrics that matter", "body": "More important than sign-ups: activation (how many used the main feature), retention (how many came back weeks later) and paid conversion. 100 users who come daily beat 10,000 who came once."}
```

## M – Chunk 4: After the MVP
- Every week: check the metrics, talk to 5 users, ship one small improvement.
- When to move to code? When the platform's limits (scale, cost, custom features) become a real blocker.
- If you freelance: turn the project into a case study (problem, solution, result, screenshots).

## H – Hands-on
1. Fill in the launch checklist (the 5 parts above) for your app.
2. Connect a custom domain (or plan one) and check SSL.
3. Create tasks and a 5-question feedback form for 10 beta users.
4. Turn on analytics (the platform's or Google Analytics) and error logging.
5. Write a launch post: the problem, a demo video / GIF, the link, a request for feedback.

## J – Summary
- Checklist: tech, testing, email, legal, tracking.
- Beta: 10-20 real users, tasks, feedback, top 5 fixes.
- Network, communities, launch sites, content.
- Activation, retention, paid conversion; move to code when limits block you.

## O – What's next
Now the capstone: a working AI app with a live link.
===cheat-hi===
**Launch**

- Checklist: tech · testing · email · legal · tracking
- Sahi plan · custom domain + SSL · backups
- Beta: 10-20 asli users · tasks · feedback · top 5 fix
- Users: network · communities · Product Hunt · content
- Metrics: activation · retention · paid conversion
- Code pe tab jab limits asli rukawat
===cheat-en===
**Launch**

- Checklist: tech · testing · email · legal · tracking
- The right plan · custom domain + SSL · backups
- Beta: 10-20 real users · tasks · feedback · top 5 fixes
- Users: network · communities · Product Hunt · content
- Metrics: activation · retention · paid conversion
- Move to code when limits really block you
===questions===
Q: Public launch se pehle sabse zaroori? || The most important thing before a public launch?
* 10-20 asli users ke saath beta test || A beta test with 10-20 real users
- Sabse mehenga logo || The most expensive logo
- 50 features || 50 features
> Beta se asli problems pehle pakdi jaati hain. || A beta catches real problems early.

Q: Kaunsa metric sabse zyada batata hai ki app kaam ka hai? || Which metric best shows the app is useful?
- Sirf signups || Signups alone
* Retention (log wapas aate hain ya nahi) || Retention (whether people come back)
- Logo ki tareef || Praise for the logo
> Wapas aane wale users = asli value. || Returning users = real value.

Q: No-code se code pe kab jaana chahiye? || When should you move from no-code to code?
- Pehle din || On day one
* Jab platform ki limits (scale, cost, custom) asli rukawat banein || When the platform's limits (scale, cost, custom needs) become a real blocker
- Kabhi nahi || Never
> Pehle idea prove karo, phir invest. || Prove the idea first, then invest.

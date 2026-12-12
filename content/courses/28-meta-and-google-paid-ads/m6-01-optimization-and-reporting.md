---
title: Optimization: kab scale, kab band
type: text
minutes: 14
free: false
---
===hi===
## S – Story: roz badalne ka nuksaan
Ek naye media buyer ne har subah ads badle: budget upar-neeche, audience badli, naya ad jodna. Account kabhi learning phase se nikla hi nahi aur CPA ₹900 pe atka. Senior ne niyam banaya: ek ad set ko 3-4 din chhodo, faisle hafte mein do baar, budget 20% se zyada ek baar mein nahi. Do hafte mein CPA ₹520. Optimization matlab zyada chhedna nahi, sahi waqt pe sahi faisla.

**Is lesson ke baad aap diagnosis ka tareeka, scale karne ke niyam, band karne ke signals, landing page ka role, aur client report banana samjhoge.**

## A – Analogy: doctor ki jaanch
Achha doctor bukhar dekh ke seedha dawai nahi deta: pehle naadi, BP, test. Ads mein bhi CPA badha to pehle dekho: CPM badha? CTR gira? Conversion rate gira? Wahi bimaari ka asli kaaran batata hai.

## M – Chunk 1: Funnel diagnosis
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "CPA badh gaya", "kind": "start"},
  {"id": "b", "label": "CPM badha?", "kind": "decision"},
  {"id": "c", "label": "Audience chhoti / competition: broad karo, season dekho"},
  {"id": "d", "label": "CTR gira?", "kind": "decision"},
  {"id": "e", "label": "Creative fatigue: naye hooks"},
  {"id": "f", "label": "Landing page / offer problem: CVR sudhaaro", "kind": "end"}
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

## M – Chunk 2: Scale aur kill ke niyam
| Situation | Action |
|---|---|
| CPA target se kam, 3+ din stable | Budget 15-20% badhao, 2-3 din ruko |
| Bahut achha winner | Duplicate karke naye audience / broad pe |
| Spend = 2× target CPA, 0 conversion | Ad / ad set band karo |
| CTR achha, conversion nahi | Landing page, offer, tracking check |
| Frequency 4+ aur CTR gir raha | Naya creative |

## M – Chunk 3: Landing page = aadha kaam
- Ad ka wada aur page ka offer same ho (message match).
- Mobile pe 3 second mein load; form chhota (naam, phone, ek sawaal).
- Ek page, ek goal, ek CTA; reviews aur bharosa (GST no., address, policies).
- Conversion rate 2% se 4% = wahi budget, dugni sales.

```callout
{"kind": "tip", "title": "Hafte ka routine", "body": "Somvaar: pichhle hafte ki report aur faisle. Budhvaar: naye creatives launch. Roz 10 minute: kharch, CPA aur koi toota tracking, bas. Baaki din algorithm ko kaam karne do."}
```

## M – Chunk 4: Client report
- Shuruaat business number se: "₹1.2 L kharch, ₹4.6 L revenue, ROAS 3.8 (target 3)."
- Table: spend, conversions, CPA, ROAS, CTR: is hafte vs pichhle hafte.
- Top 3 creatives (screenshot ke saath) aur kyun chale.
- Kya seekha, agle hafte kya karenge, client se kya chahiye (naye photos, offer).
- Looker Studio dashboard live rakho; report ek page.

## H – Haath se karo
1. Ek sample data Sheet banao (7 din, 4 ad sets: spend, impressions, clicks, conversions, revenue); CTR, CPC, CPA, ROAS formulas lagao.
2. Flowchart se har ad set ka diagnosis likho.
3. Scale / kill niyam laga ke faisle likho.
4. Ek landing page ka audit karo: message match, speed, form, trust: 10 points.
5. Ek page ki client report banao.

## J – Summary
- CPA badhe to pehle diagnosis: CPM, CTR, CVR.
- Scale 15-20% dheere; 2× CPA pe zero conversion = band.
- Landing page aur offer ads jitne hi zaroori.
- Hafte ka routine aur ek page ki business-first report.

## O – Aage kya
Ab capstone: chhota live ya sandbox campaign aur uski poori report.
===en===
## S – Story: the cost of daily tinkering
A new media buyer changed the ads every morning: budgets up and down, new audiences, new ads. The account never left the learning phase and CPA stuck at ₹900. A senior set rules: leave an ad set alone for 3-4 days, make decisions twice a week, never raise the budget more than 20% at a time. In two weeks CPA was ₹520. Optimization isn't more tinkering; it's the right decision at the right time.

**After this lesson you'll understand how to diagnose problems, the rules for scaling, the signals to switch off, the landing page's role, and how to build a client report.**

## A – Analogy: the doctor's check-up
A good doctor doesn't prescribe medicine the moment they see a fever: first pulse, BP, tests. In ads too, when CPA rises, check first: did CPM rise? did CTR drop? did the conversion rate drop? That reveals the real cause.

## M – Chunk 1: Funnel diagnosis
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "CPA has risen", "kind": "start"},
  {"id": "b", "label": "Did CPM rise?", "kind": "decision"},
  {"id": "c", "label": "Small audience / competition: go broad, check the season"},
  {"id": "d", "label": "Did CTR drop?", "kind": "decision"},
  {"id": "e", "label": "Creative fatigue: new hooks"},
  {"id": "f", "label": "Landing page / offer problem: improve CVR", "kind": "end"}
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

## M – Chunk 2: Rules for scaling and killing
| Situation | Action |
|---|---|
| CPA below target, stable for 3+ days | Raise the budget 15-20%, wait 2-3 days |
| A big winner | Duplicate it onto new audiences / broad |
| Spend = 2× target CPA, 0 conversions | Switch off the ad / ad set |
| Good CTR, no conversions | Check the landing page, offer and tracking |
| Frequency 4+ and CTR falling | A new creative |

## M – Chunk 3: The landing page is half the job
- The ad's promise and the page's offer must match (message match).
- Loads in 3 seconds on mobile; a short form (name, phone, one question).
- One page, one goal, one CTA; reviews and trust signals (GST no., address, policies).
- A conversion rate from 2% to 4% = the same budget, double the sales.

```callout
{"kind": "tip", "title": "A weekly routine", "body": "Monday: last week's report and decisions. Wednesday: launch new creatives. 10 minutes daily: spend, CPA and any broken tracking, nothing more. The rest of the time, let the algorithm work."}
```

## M – Chunk 4: The client report
- Open with the business number: "₹1.2 L spent, ₹4.6 L revenue, ROAS 3.8 (target 3)."
- A table: spend, conversions, CPA, ROAS, CTR: this week vs last week.
- The top 3 creatives (with screenshots) and why they worked.
- What we learned, what we'll do next week, what we need from the client (new photos, an offer).
- Keep a live Looker Studio dashboard; the report fits on one page.

## H – Hands-on
1. Build a sample data Sheet (7 days, 4 ad sets: spend, impressions, clicks, conversions, revenue); add CTR, CPC, CPA and ROAS formulas.
2. Write a diagnosis for each ad set using the flowchart.
3. Apply the scale / kill rules and write your decisions.
4. Audit a landing page: message match, speed, form, trust: 10 points.
5. Build a one-page client report.

## J – Summary
- When CPA rises, diagnose first: CPM, CTR, CVR.
- Scale slowly at 15-20%; zero conversions at 2× CPA = switch off.
- The landing page and offer matter as much as the ads.
- A weekly routine and a one-page, business-first report.

## O – What's next
Now the capstone: a small live or sandbox campaign and its full report.
===cheat-hi===
**Optimization**

- CPA ↑ → CPM? → CTR? → CVR?
- Scale 15-20%, 2-3 din ruko
- 2× target CPA pe 0 conversion = band
- Frequency 4+ aur CTR ↓ = naya creative
- Message match · 3 sec load · chhota form
- Report: business number pehle, ek page
===cheat-en===
**Optimization**

- CPA ↑ → CPM? → CTR? → CVR?
- Scale 15-20%, wait 2-3 days
- 0 conversions at 2× target CPA = switch off
- Frequency 4+ and CTR ↓ = new creative
- Message match · 3 sec load · short form
- Report: business number first, one page
===questions===
Q: Achhe ad set ko scale karne ka safe tareeka? || The safe way to scale a good ad set?
- Budget turant 5 guna || Multiply the budget 5× at once
* Budget 15-20% badhao aur 2-3 din ruko || Raise the budget 15-20% and wait 2-3 days
- Roz audience badlo || Change the audience daily
> Bade jhatke se learning phase reset ho sakta hai. || A big jump can reset the learning phase.

Q: CTR achha hai par conversions nahi. Pehle kya check karein? || CTR is good but there are no conversions. What do you check first?
* Landing page, offer aur tracking || The landing page, offer and tracking
- Naya logo || A new logo
- Zyada hashtags || More hashtags
> Click aa rahe hain, to problem click ke baad ki hai. || Clicks are coming, so the problem is after the click.

Q: Client report kahan se shuru honi chahiye? || Where should a client report start?
- Impressions ki ginti || The impression count
- Platform ke screenshots || Platform screenshots
* Business result: spend, revenue / leads, ROAS vs target || The business result: spend, revenue / leads, ROAS vs target
> Client ko pehle yeh jaanna hai ki paisa wapas aaya ya nahi. || The client first wants to know whether the money came back.

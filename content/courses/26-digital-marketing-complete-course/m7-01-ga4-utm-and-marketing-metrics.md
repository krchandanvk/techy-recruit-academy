---
title: GA4, UTM links aur ROAS: kaunsa channel paisa laa raha hai
type: text
minutes: 16
free: false
---
===hi===
## S – Story: Instagram ya Google?
Ek online jewellery brand har mahine Instagram ads pe ₹50,000 aur Google ads pe ₹50,000 lagata tha. Owner ko lagta tha Instagram best hai kyunki wahan likes zyada the. Phir unhone har link pe UTM lagaya aur GA4 mein dekha: Instagram se ₹80,000 ki sale, Google Search se ₹2,40,000. Agle mahine budget Google ki taraf shift kiya aur Instagram ko sirf retargeting pe rakha. Kul sale 40% badhi, kharcha wahi.

**Is lesson ke baad aap GA4 ke main reports padh paoge, UTM link bana paoge, aur CAC, ROAS jaise numbers se channel ka faisla kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sab channel chal rahe hain. Kaunsa achha hai, kaise pata chale?"},
  {"character": "guru", "mood": "explaining", "say": "Likes se nahi, sale se. Har link pe ek tag lagao, phir Analytics batayega kaun laaya."},
  {"character": "chintu", "mood": "surprised", "say": "Tag? Jaise parcel pe?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Usi tag ko UTM kehte hain."}
 ]
}
```

## A – Analogy: dukaan ka register
Dukaandaar har customer se poochhe "aap kaise aaye? Pamphlet se, dost se, ya board dekh ke?" aur register mein likhe. Mahine ke end mein pata chalta hai pamphlet pe paisa lagana sahi hai ya nahi. UTM wahi sawaal hai jo link khud bata deta hai, aur GA4 register.

## M – Chunk 1: GA4 ke basics
Google Analytics 4 (GA4) website/app pe users kya karte hain, woh **events** ke roop mein record karta hai (page_view, click, form submit, purchase).

```mindmap
{
 "center": "GA4",
 "branches": [
  {"label": "Acquisition", "children": ["Users kahan se aaye", "Source / medium", "Campaign"]},
  {"label": "Engagement", "children": ["Pages and screens", "Events", "Engagement time"]},
  {"label": "Key events (conversions)", "children": ["Form submit", "Purchase", "WhatsApp click"]},
  {"label": "Monetization", "children": ["Revenue", "Products"]}
 ]
}
```

- **Setup:** GA4 property banao → website pe tag lagao (seedha ya Google Tag Manager se) → important events ko **key event** mark karo.
- **Traffic acquisition report:** source/medium ke hisaab se users, engagement aur key events.

## M – Chunk 2: UTM links
UTM = URL ke end mein tags jo GA4 ko batate hain click kahan se aaya.

`https://example.com/offer?utm_source=instagram&utm_medium=paid_social&utm_campaign=diwali_sale&utm_content=reel_a`

| Tag | Kya batata hai | Example |
|---|---|---|
| utm_source | Kaun si site/platform | instagram, google, newsletter |
| utm_medium | Kis type ka channel | paid_social, cpc, email |
| utm_campaign | Kaunsa campaign | diwali_sale |
| utm_content | Kaunsa ad/link (optional) | reel_a, banner_b |

```callout
{
 "kind": "tip",
 "title": "Naming ek jaisa rakho",
 "body": "Hamesha chhote akshar (lowercase) aur ek hi spelling: 'instagram' aur 'Instagram' GA4 mein do alag source ban jaate hain. Google ka free 'Campaign URL Builder' use karo aur ek sheet mein saare UTM likh ke rakho."
}
```

## M – Chunk 3: Paisa wale metrics
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Spend (kharcha)", "kind": "start"},
  {"id": "b", "label": "CPL = Spend ÷ Leads"},
  {"id": "c", "label": "CAC = Kul marketing kharcha ÷ naye customers"},
  {"id": "d", "label": "ROAS = Ads se revenue ÷ Ad spend"},
  {"id": "e", "label": "Faisla: CAC < customer ka munafa? Toh scale", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **ROAS 4** matlab ₹1 ke ad pe ₹4 revenue. Par revenue munafa nahi hai: agar margin 25% hai toh ROAS 4 pe aap bas break-even ho.
- **Break-even ROAS** = 1 ÷ margin. Margin 40% → break-even ROAS 2.5.
- **LTV (lifetime value):** ek customer poori zindagi mein kitna deta hai. Repeat business mein CAC thoda zyada bhi chal sakta hai.

## H – Haath se karo
**Worked example.** Mahine ka data:
| Channel | Spend | Customers | Revenue |
|---|---|---|---|
| Meta ads | ₹40,000 | 40 | ₹1,20,000 |
| Google Search | ₹30,000 | 50 | ₹1,50,000 |
- Meta: CAC ₹1,000, ROAS 3
- Google: CAC ₹600, ROAS 5
- Margin 40% → break-even ROAS 2.5. Dono profit mein, par Google zyada efficient: agla extra budget Google ko, Meta pe naye creatives test karo.

**Aapki baari.**
1. Apne 3 channels ke liye UTM link banao (source, medium, campaign).
2. Upar wali table ke format mein ek kaalpanik mahina bharo aur har channel ka CAC aur ROAS nikalo.
3. Apna break-even ROAS nikalo (apne margin se) aur likho kaunsa channel scale karoge.

## J – Summary
- GA4 events record karta hai; important events ko key event banao.
- UTM: source, medium, campaign (+content); naming lowercase aur consistent.
- CPL, CAC, ROAS naapo; revenue ≠ munafa.
- Break-even ROAS = 1 ÷ margin; usse upar wala channel scale karo.
## O – Aage kya
Agla module: **AI tools for marketing**: content, ads aur research mein AI se 3x tez kaam. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: Instagram or Google?
An online jewellery brand spent ₹50,000 a month on Instagram ads and ₹50,000 on Google ads. The owner thought Instagram was best because it got more likes. Then they added UTMs to every link and checked GA4: Instagram brought ₹80,000 in sales, Google Search ₹2,40,000. The next month they shifted budget toward Google and kept Instagram for retargeting. Total sales rose 40% on the same spend.

**After this lesson you'll be able to read GA4's main reports, build UTM links, and decide on channels using numbers like CAC and ROAS.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "All channels are running. How do I know which is good?"},
  {"character": "guru", "mood": "explaining", "say": "By sales, not likes. Tag every link and Analytics tells you who brought the customer."},
  {"character": "chintu", "mood": "surprised", "say": "A tag? Like on a parcel?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. That tag is called a UTM."}
 ]
}
```

## A – Analogy: the shop register
A shopkeeper asks every customer "How did you find us? A pamphlet, a friend, or the signboard?" and notes it in a register. At month end he knows whether pamphlets are worth paying for. A UTM is that question answered by the link itself, and GA4 is the register.

## M – Chunk 1: GA4 basics
Google Analytics 4 (GA4) records what users do on a website or app as **events** (page_view, click, form submit, purchase).

```mindmap
{
 "center": "GA4",
 "branches": [
  {"label": "Acquisition", "children": ["Where users came from", "Source / medium", "Campaign"]},
  {"label": "Engagement", "children": ["Pages and screens", "Events", "Engagement time"]},
  {"label": "Key events (conversions)", "children": ["Form submit", "Purchase", "WhatsApp click"]},
  {"label": "Monetization", "children": ["Revenue", "Products"]}
 ]
}
```

- **Setup:** create a GA4 property → add the tag to your site (directly or via Google Tag Manager) → mark important events as **key events**.
- **Traffic acquisition report:** users, engagement and key events by source/medium.

## M – Chunk 2: UTM links
UTMs = tags at the end of a URL that tell GA4 where a click came from.

`https://example.com/offer?utm_source=instagram&utm_medium=paid_social&utm_campaign=diwali_sale&utm_content=reel_a`

| Tag | What it tells you | Example |
|---|---|---|
| utm_source | Which site/platform | instagram, google, newsletter |
| utm_medium | What type of channel | paid_social, cpc, email |
| utm_campaign | Which campaign | diwali_sale |
| utm_content | Which ad/link (optional) | reel_a, banner_b |

```callout
{
 "kind": "tip",
 "title": "Keep naming consistent",
 "body": "Always lowercase and one spelling: 'instagram' and 'Instagram' become two different sources in GA4. Use Google's free 'Campaign URL Builder' and keep all UTMs in one sheet."
}
```

## M – Chunk 3: The money metrics
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Spend", "kind": "start"},
  {"id": "b", "label": "CPL = Spend ÷ Leads"},
  {"id": "c", "label": "CAC = Total marketing spend ÷ new customers"},
  {"id": "d", "label": "ROAS = Revenue from ads ÷ Ad spend"},
  {"id": "e", "label": "Decision: CAC below profit per customer? Scale", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **ROAS 4** means ₹4 revenue for every ₹1 of ads. But revenue isn't profit: at a 25% margin, ROAS 4 only breaks even.
- **Break-even ROAS** = 1 ÷ margin. 40% margin → break-even ROAS 2.5.
- **LTV (lifetime value):** what one customer brings over their whole relationship. With repeat business, a slightly higher CAC can still work.

## H – Hands-on
**Worked example.** One month's data:
| Channel | Spend | Customers | Revenue |
|---|---|---|---|
| Meta ads | ₹40,000 | 40 | ₹1,20,000 |
| Google Search | ₹30,000 | 50 | ₹1,50,000 |
- Meta: CAC ₹1,000, ROAS 3
- Google: CAC ₹600, ROAS 5
- 40% margin → break-even ROAS 2.5. Both are profitable, but Google is more efficient: send the next extra budget to Google and test new creatives on Meta.

**Your turn.**
1. Build UTM links for 3 of your channels (source, medium, campaign).
2. Fill in an imaginary month in the table format above and work out each channel's CAC and ROAS.
3. Work out your break-even ROAS (from your margin) and say which channel you'd scale.

## J – Summary
- GA4 records events; mark important ones as key events.
- UTMs: source, medium, campaign (+content); lowercase and consistent.
- Measure CPL, CAC, ROAS; revenue ≠ profit.
- Break-even ROAS = 1 ÷ margin; scale channels above it.
## O – What's next
Next module: **AI tools for marketing**: 3x faster content, ads and research with AI. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Analytics cheat sheet**

- GA4 = events; important = key events
- UTM: source · medium · campaign · content
- Lowercase, ek spelling
- CAC = kharcha ÷ naye customers
- ROAS = revenue ÷ ad spend
- Break-even ROAS = 1 ÷ margin
===cheat-en===
**Analytics cheat sheet**

- GA4 = events; important ones = key events
- UTM: source · medium · campaign · content
- Lowercase, one spelling
- CAC = spend ÷ new customers
- ROAS = revenue ÷ ad spend
- Break-even ROAS = 1 ÷ margin
===questions===
Q: Ad spend ₹20,000 aur ads se revenue ₹80,000. ROAS kya hai? || Ad spend ₹20,000 and revenue from ads ₹80,000. What is the ROAS?
- 2 || 2
* 4 || 4
- 6 || 6
> 80,000 ÷ 20,000 = 4. || 80,000 ÷ 20,000 = 4.

Q: Margin 25% hai. Break-even ROAS kya hoga? || The margin is 25%. What's the break-even ROAS?
- 2 || 2
- 2.5 || 2.5
* 4 || 4
> 1 ÷ 0.25 = 4. Isse kam ROAS pe nuksaan hai. || 1 ÷ 0.25 = 4. Below that ROAS you lose money.

Q: Email newsletter ke link ke liye utm_medium kya sahi hai? || What's the right utm_medium for a newsletter link?
- instagram || instagram
* email || email
- diwali_sale || diwali_sale
> Medium channel ka type batata hai; source "newsletter", campaign "diwali_sale" ho sakta hai. || Medium is the channel type; source could be "newsletter" and campaign "diwali_sale".

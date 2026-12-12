---
title: Tracking: Meta pixel, Conversions API aur GA4
type: text
minutes: 14
free: false
---
===hi===
## S – Story: double ginti
Ek online furniture store ka Meta dashboard ROAS 6 dikha raha tha; team khush, budget dugna. Mahine ke aakhir accounts ne bola: asli revenue badha hi nahi. Developer ne dekha: "Purchase" event thank-you page ke saath har refresh pe bhi fire ho raha tha, aur Google Ads aur Meta dono ek hi sale ko apna bata rahe the. Tracking theek ki: asli ROAS 2.1 nikla. Galat data galat faisle karwata hai.

**Is lesson ke baad aap pixel aur events, Conversions API, Google Ads conversion tracking, GA4, UTM parameters aur attribution samjhoge.**

## A – Analogy: dukaan ka billing counter
Agar billing counter har customer ko do baar gine, to aap sochoge dukaan zabardast chal rahi hai. Tracking aapka billing counter hai: ek sale = ek entry, aur pata ho grahak kis raaste se aaya.

## M – Chunk 1: Events kya track karein
| Event | Kab fire ho | Kyun |
|---|---|---|
| PageView | Har page | Retargeting audiences |
| ViewContent | Product / service page | Interest |
| AddToCart / Lead form start | Cart / form | Garam audience |
| InitiateCheckout | Checkout | Drop-off pakadna |
| Purchase / Lead | Sirf asli sale / submit pe, ek baar | Optimisation ka main signal |

Purchase ke saath **value aur currency** bhejo, tabhi ROAS banta hai.

## M – Chunk 2: Setup ka raasta
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Google Tag Manager website pe", "kind": "start"},
  {"id": "b", "label": "Meta pixel + GA4 + Google Ads tags"},
  {"id": "c", "label": "Conversions API (server-side)"},
  {"id": "d", "label": "Test: Events Manager, Tag Assistant"},
  {"id": "e", "label": "Har ad link pe UTM", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Conversions API (CAPI):** server se Meta ko event bhejta hai; ad blockers aur iOS privacy ki wajah se jo browser events kho jaate hain, unhe bachata hai. Browser + server dono bhejo aur `event_id` se deduplicate karo.
- **Enhanced conversions (Google):** hashed email / phone bhej ke matching behtar.

## M – Chunk 3: UTM parameters
`?utm_source=meta&utm_medium=paid_social&utm_campaign=dec_sale&utm_content=video_hook2`
- GA4 mein pata chalta hai kaun sa campaign aur creative traffic / sales laaya.
- Naming hamesha same rakho (chhote akshar, underscore).

```callout
{"kind": "remember", "title": "Privacy aur consent", "body": "India ka DPDP Act 2023 personal data ke liye consent aur saaf notice maangta hai. Website pe privacy policy aur cookie / consent notice rakho, aur customer list upload karte waqt sirf woh data jiski permission ho."}
```

## M – Chunk 4: Attribution
- Har platform khud ko credit deta hai: Meta (7-day click, 1-day view), Google (data-driven). Dono jodo to sales asli se zyada dikhegi.
- **Source of truth:** apna backend / Shopify / CRM ka revenue. Blended ROAS = kul revenue ÷ kul ad spend.
- GA4 mein **Advertising → Attribution** se channels compare karo.

## H – Haath se karo
1. Kisi website pe Meta Pixel Helper aur Google Tag Assistant (Chrome extensions) chalao; kaunse tags lage hain note karo.
2. Apne business ke liye events ki list banao: event, page, value.
3. Google Tag Manager ka free account banao aur ek demo container mein GA4 tag ka plan likho.
4. 5 ads ke UTM links banao (Campaign URL Builder).
5. Ek "tracking health" checklist likho: duplicate events, value, CAPI, consent.

## J – Summary
- Main event (Purchase / Lead) sirf ek baar, value + currency ke saath.
- GTM + pixel + GA4 + Google Ads tags; CAPI aur enhanced conversions.
- UTM se campaign aur creative tak data.
- Platforms over-claim karte hain; backend revenue aur blended ROAS = sach.

## O – Aage kya
Data saaf hai. Ab aakhri skill: optimization: kab scale karein, kab band karein.
===en===
## S – Story: counting twice
An online furniture store's Meta dashboard showed a ROAS of 6; the team was thrilled and doubled the budget. At month-end, accounts said real revenue hadn't grown at all. The developer found the "Purchase" event firing on every refresh of the thank-you page, and Google Ads and Meta both claiming the same sale. After fixing the tracking, the real ROAS was 2.1. Bad data drives bad decisions.

**After this lesson you'll understand the pixel and events, the Conversions API, Google Ads conversion tracking, GA4, UTM parameters and attribution.**

## A – Analogy: the shop's billing counter
If the billing counter counts every customer twice, you'll think the shop is booming. Tracking is your billing counter: one sale = one entry, and you know which route the customer came by.

## M – Chunk 1: Which events to track
| Event | When it fires | Why |
|---|---|---|
| PageView | Every page | Retargeting audiences |
| ViewContent | Product / service page | Interest |
| AddToCart / Lead form start | Cart / form | A warm audience |
| InitiateCheckout | Checkout | Catching drop-offs |
| Purchase / Lead | Only on a real sale / submit, once | The main optimisation signal |

Send **value and currency** with Purchase; only then can ROAS be calculated.

## M – Chunk 2: The setup path
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Google Tag Manager on the website", "kind": "start"},
  {"id": "b", "label": "Meta pixel + GA4 + Google Ads tags"},
  {"id": "c", "label": "Conversions API (server-side)"},
  {"id": "d", "label": "Test: Events Manager, Tag Assistant"},
  {"id": "e", "label": "UTMs on every ad link", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- **Conversions API (CAPI):** sends events to Meta from your server; it recovers browser events lost to ad blockers and iOS privacy. Send both browser and server events and deduplicate them with an `event_id`.
- **Enhanced conversions (Google):** send hashed email / phone for better matching.

## M – Chunk 3: UTM parameters
`?utm_source=meta&utm_medium=paid_social&utm_campaign=dec_sale&utm_content=video_hook2`
- GA4 then shows which campaign and creative brought the traffic / sales.
- Keep naming consistent (lowercase, underscores).

```callout
{"kind": "remember", "title": "Privacy and consent", "body": "India's DPDP Act 2023 requires consent and a clear notice for personal data. Keep a privacy policy and a cookie / consent notice on the website, and only upload customer lists you have permission for."}
```

## M – Chunk 4: Attribution
- Each platform credits itself: Meta (7-day click, 1-day view), Google (data-driven). Add them together and sales look higher than they are.
- **Source of truth:** your own backend / Shopify / CRM revenue. Blended ROAS = total revenue ÷ total ad spend.
- Compare channels in GA4 under **Advertising → Attribution**.

## H – Hands-on
1. Run Meta Pixel Helper and Google Tag Assistant (Chrome extensions) on a website; note which tags are installed.
2. List the events for your business: event, page, value.
3. Create a free Google Tag Manager account and write a GA4 tag plan for a demo container.
4. Build UTM links for 5 ads (Campaign URL Builder).
5. Write a "tracking health" checklist: duplicate events, value, CAPI, consent.

## J – Summary
- The main event (Purchase / Lead) fires once, with value + currency.
- GTM + pixel + GA4 + Google Ads tags; CAPI and enhanced conversions.
- UTMs carry data down to the campaign and creative.
- Platforms over-claim; backend revenue and blended ROAS are the truth.

## O – What's next
The data is clean. Now the last skill: optimization: when to scale and when to switch off.
===cheat-hi===
**Tracking**

- Purchase / Lead: ek baar, value + currency
- GTM → pixel + GA4 + Google Ads tags
- CAPI (server) + event_id dedupe · enhanced conversions
- UTM: source, medium, campaign, content
- Blended ROAS = kul revenue ÷ kul spend
- DPDP: consent + privacy notice
===cheat-en===
**Tracking**

- Purchase / Lead: once, value + currency
- GTM → pixel + GA4 + Google Ads tags
- CAPI (server) + event_id dedupe · enhanced conversions
- UTM: source, medium, campaign, content
- Blended ROAS = total revenue ÷ total spend
- DPDP: consent + privacy notice
===questions===
Q: Conversions API (CAPI) ka fayda? || The benefit of the Conversions API (CAPI)?
- Ads sasti ho jaati hain || Ads get cheaper
* Server se events bhejta hai, browser blocking mein khoye events bachte hain || It sends events from the server, recovering events lost to browser blocking
- Creative banata hai || It makes creatives
> Browser + server dono bhejo aur event_id se dedupe karo. || Send both browser and server events and dedupe with event_id.

Q: Meta aur Google dono ki reported sales jodne pe kya hota hai? || What happens if you add up Meta's and Google's reported sales?
* Ek sale do baar gini ja sakti hai, total zyada dikhta hai || One sale can be counted twice, inflating the total
- Exact sach milta hai || You get the exact truth
- Total kam dikhta hai || The total looks lower
> Har platform credit leta hai; backend revenue source of truth hai. || Each platform takes credit; backend revenue is the source of truth.

Q: Kaunsa link sahi UTM ke saath hai? || Which link has correct UTMs?
- ?source=fb || ?source=fb
* ?utm_source=meta&utm_medium=paid_social&utm_campaign=dec_sale || ?utm_source=meta&utm_medium=paid_social&utm_campaign=dec_sale
- ?ad=1 || ?ad=1
> utm_source, utm_medium, utm_campaign GA4 ke standard parameters hain. || utm_source, utm_medium and utm_campaign are GA4's standard parameters.

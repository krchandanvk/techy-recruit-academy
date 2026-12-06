---
title: Zaroori plugins: forms, WhatsApp, maps, legal pages
type: text
minutes: 13
free: false
---
===hi===
## S – Story: form jo kabhi email nahi bhejta tha
Ek clinic ki website pe contact form tha. 3 mahine tak doctor sochte rahe "koi enquiry nahi aati." Jaanch mein pata chala form ki emails spam mein ja rahi thi, kyunki server ka default mail setup bharosemand nahi tha. **SMTP plugin** lagaya aur form ki entries database mein bhi save karwayi. Agle hafte 14 enquiries mili jo pehle kho jaati.

**Is lesson ke baad aap har business site ke zaroori plugins chun paoge, contact form + SMTP sahi set kar paoge, aur WhatsApp, map aur legal pages jod paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Har kaam ka plugin hai. 30 laga doon?"},
  {"character": "guru", "mood": "explaining", "say": "Har plugin site ko thoda bhaari aur thoda risky banata hai. Kam, achhe, updated plugins."},
  {"character": "chintu", "mood": "surprised", "say": "Toh kitne?"},
  {"character": "guru", "mood": "happy", "say": "Jitne zaroori, utne. Business site aksar 8-12 mein chal jaati hai."}
 ]
}
```

## A – Analogy: phone ke apps
Phone mein 100 apps daloge toh slow, battery khatam, aur kuch shady apps data churayenge. Zaroori apps, official store se, updated. Plugins bhi waise hi.

## M – Chunk 1: Business site ka plugin kit
| Kaam | Popular options |
|---|---|
| Contact form | WPForms Lite, Contact Form 7, Fluent Forms |
| Email delivery | WP Mail SMTP / FluentSMTP |
| SEO | Yoast SEO / Rank Math |
| Cache/speed | LiteSpeed Cache, WP Super Cache, WP Rocket (paid) |
| Security | Wordfence / Solid Security |
| Backup | UpdraftPlus |
| Spam | Akismet, form mein CAPTCHA (Turnstile/reCAPTCHA) |

Ek kaam ke liye **ek** plugin; do SEO ya do cache plugins aapas mein ladte hain.

## M – Chunk 2: Contact form sahi tareeke se
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Form: naam, phone, service, message (kam fields)", "kind": "start"},
  {"id": "b", "label": "Spam rok: CAPTCHA / honeypot"},
  {"id": "c", "label": "SMTP plugin: business email se bhejo"},
  {"id": "d", "label": "Entries database mein bhi save"},
  {"id": "e", "label": "Test: khud form bharo, inbox check", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 3: WhatsApp, map, legal
```mindmap
{
 "center": "Local business extras",
 "branches": [
  {"label": "WhatsApp", "children": ["Floating button", "wa.me/91XXXXXXXXXX link", "Pehle se likha message"]},
  {"label": "Map", "children": ["Google Maps embed", "Google Business Profile link"]},
  {"label": "Legal pages", "children": ["Privacy Policy", "Terms", "Refund (store ho toh)"]},
  {"label": "Trust", "children": ["Reviews embed", "Click-to-call button"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Plugin chunne se pehle 4 check",
 "body": "1) Last updated haal hi mein? 2) Active installs aur rating achhi? 3) Aapke WordPress version se compatible? 4) Official wordpress.org ya developer ki site se? Nulled plugins kabhi nahi."
}
```

Form personal data leta hai, isliye privacy policy mein likho kya data lete ho aur kyun; consent checkbox lagao.

## H – Hands-on
**Worked example.** Dental clinic: WPForms (naam, phone, problem, preferred time) + Turnstile + FluentSMTP (clinic@ email se) + entries saved; floating WhatsApp button "Hi, appointment chahiye"; Contact page pe Google Map; Privacy Policy page.

**Aapki baari.**
1. Mini project site pe contact form + SMTP plugin lagao aur test email bhejo.
2. WhatsApp click-to-chat link banao: `https://wa.me/91XXXXXXXXXX?text=...` (apna number test ke liye).
3. Privacy Policy page banao (WordPress ka template se shuru karke business ke hisaab se badlo).

## J – Summary
- Kit: form, SMTP, SEO, cache, security, backup, spam; ek kaam ek plugin.
- Form: kam fields, CAPTCHA, SMTP, entries save, test.
- WhatsApp button, Google Map, privacy/terms pages, consent.
- Plugin check: updated, rating, compatible, official source.
## O – Aage kya
Agla module: **WooCommerce**: online store banana. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the form that never sent email
A clinic's website had a contact form. For 3 months the doctor wondered why no enquiries came. The investigation found the form's emails were landing in spam, because the server's default mail setup wasn't trusted. They added an **SMTP plugin** and also saved form entries in the database. The next week brought 14 enquiries that would have been lost before.

**After this lesson you'll be able to choose the essential plugins for any business site, set up a contact form + SMTP correctly, and add WhatsApp, a map and legal pages.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "There's a plugin for everything. Shall I install 30?"},
  {"character": "guru", "mood": "explaining", "say": "Every plugin makes the site a bit heavier and riskier. Few, good, updated plugins."},
  {"character": "chintu", "mood": "surprised", "say": "So how many?"},
  {"character": "guru", "mood": "happy", "say": "As many as needed. A business site often runs on 8-12."}
 ]
}
```

## A – Analogy: phone apps
Install 100 apps and your phone slows down, the battery dies, and some shady apps steal data. Essential apps, from the official store, kept updated. Plugins are the same.

## M – Chunk 1: The business-site plugin kit
| Job | Popular options |
|---|---|
| Contact form | WPForms Lite, Contact Form 7, Fluent Forms |
| Email delivery | WP Mail SMTP / FluentSMTP |
| SEO | Yoast SEO / Rank Math |
| Cache/speed | LiteSpeed Cache, WP Super Cache, WP Rocket (paid) |
| Security | Wordfence / Solid Security |
| Backup | UpdraftPlus |
| Spam | Akismet, a CAPTCHA on forms (Turnstile/reCAPTCHA) |

**One** plugin per job; two SEO or two cache plugins conflict.

## M – Chunk 2: A contact form done right
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Form: name, phone, service, message (few fields)", "kind": "start"},
  {"id": "b", "label": "Stop spam: CAPTCHA / honeypot"},
  {"id": "c", "label": "SMTP plugin: send from a business email"},
  {"id": "d", "label": "Also save entries in the database"},
  {"id": "e", "label": "Test: fill the form yourself, check the inbox", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 3: WhatsApp, maps, legal pages
```mindmap
{
 "center": "Local business extras",
 "branches": [
  {"label": "WhatsApp", "children": ["Floating button", "wa.me/91XXXXXXXXXX link", "A pre-filled message"]},
  {"label": "Map", "children": ["Google Maps embed", "Google Business Profile link"]},
  {"label": "Legal pages", "children": ["Privacy Policy", "Terms", "Refund (if a store)"]},
  {"label": "Trust", "children": ["Embedded reviews", "Click-to-call button"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "4 checks before choosing a plugin",
 "body": "1) Updated recently? 2) Good active installs and rating? 3) Compatible with your WordPress version? 4) From wordpress.org or the developer's site? Never nulled plugins."
}
```

Forms collect personal data, so the privacy policy must say what you collect and why; add a consent checkbox.

## H – Hands-on
**Worked example.** A dental clinic: WPForms (name, phone, problem, preferred time) + Turnstile + FluentSMTP (from the clinic@ email) + saved entries; a floating WhatsApp button "Hi, I'd like an appointment"; a Google Map on the Contact page; a Privacy Policy page.

**Your turn.**
1. Add a contact form + SMTP plugin to your mini project site and send a test email.
2. Build a WhatsApp click-to-chat link: `https://wa.me/91XXXXXXXXXX?text=...` (your own number for testing).
3. Create a Privacy Policy page (start from WordPress's template and adapt it to the business).

## J – Summary
- Kit: form, SMTP, SEO, cache, security, backups, spam; one plugin per job.
- Forms: few fields, CAPTCHA, SMTP, saved entries, testing.
- WhatsApp button, Google Map, privacy/terms pages, consent.
- Plugin checks: updated, rating, compatible, official source.
## O – What's next
Next module: **WooCommerce**: building an online store. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Plugins**

- Form · SMTP · SEO · Cache · Security · Backup · Spam
- Ek kaam = ek plugin
- Form: kam fields + CAPTCHA + SMTP + entries save
- wa.me/91number?text=...
- Privacy policy + consent
- Updated · rating · compatible · official
===cheat-en===
**Plugins**

- Form · SMTP · SEO · Cache · Security · Backup · Spam
- One job = one plugin
- Form: few fields + CAPTCHA + SMTP + saved entries
- wa.me/91number?text=...
- Privacy policy + consent
- Updated · rating · compatible · official
===questions===
Q: Contact form ki emails spam mein ja rahi hain. Kya theek karega? || Contact form emails go to spam. What fixes it?
- Doosra theme || Another theme
* SMTP plugin se business email ke through bhejna || Sending via a business email with an SMTP plugin
- Form hata dena || Removing the form
> SMTP authenticated sending se delivery bharosemand hoti hai. || Authenticated SMTP sending makes delivery reliable.

Q: Site pe do alag SEO plugins lagana? || Installing two different SEO plugins on a site?
- Achha, double SEO || Good, double SEO
* Galat, aapas mein ladte hain || Wrong, they conflict
- Zaroori hai || Required
> Ek kaam ke liye ek plugin. || One plugin per job.

Q: Plugin install karne se pehle kya check karna chahiye? || What should you check before installing a plugin?
* Recent update, rating, compatibility, official source || Recent updates, rating, compatibility, official source
- Sirf naam || Only the name
- Kitne colors hain || How many colours it has
> Purane/nulled plugins security risk hain. || Old or nulled plugins are a security risk.

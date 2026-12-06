---
title: WordPress SEO, speed aur security
type: text
minutes: 16
free: false
---
===hi===
## S – Story: hacked site aur Google ki chetavni
Ek restaurant ki WordPress site 2 saal update nahi hui. Ek purane plugin ki kamzori se site hack hui, aur Google search mein "This site may be hacked" dikhne laga. Bookings gir gayi. Theek karne mein 4 din aur ₹15,000 lage. Agar updates, backup aur security plugin hota, toh yeh kabhi nahi hota. Isliye freelancers **maintenance plan** bechte hain.

**Is lesson ke baad aap WordPress pe on-page SEO kar paoge (Rank Math/Yoast), site tez kar paoge, aur security + backup set kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Site ban gayi, client ko de di. Kaam khatam?"},
  {"character": "guru", "mood": "explaining", "say": "Website gaadi jaisi hai: servicing chahiye. Updates, backup, speed, security."},
  {"character": "chintu", "mood": "surprised", "say": "Iske paise milte hain?"},
  {"character": "guru", "mood": "happy", "say": "Haan, monthly maintenance plan. Har mahine ki pakki income."}
 ]
}
```

## A – Analogy: gaadi ki servicing
Engine oil (updates), spare tyre (backup), taala aur alarm (security), aur tuning (speed). Bina servicing ke gaadi raste mein dhoka degi.

## M – Chunk 1: WordPress SEO
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Settings → Reading: 'Discourage search engines' OFF (live pe)", "kind": "start"},
  {"id": "b", "label": "Rank Math / Yoast: har page ka focus keyword"},
  {"id": "c", "label": "SEO title + meta description + slug"},
  {"id": "d", "label": "H1 ek, headings, image alt text, internal links"},
  {"id": "e", "label": "Sitemap → Google Search Console mein submit", "kind": "end"}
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
{
 "kind": "warning",
 "title": "Sabse common galti",
 "body": "Development ke waqt 'Discourage search engines from indexing this site' tick hota hai. Live karte waqt untick karna bhool gaye toh Google site ko dikhayega hi nahi."
}
```

Local business ke liye: Google Business Profile, NAP (naam, address, phone) har jagah same, aur "service + city" keywords.

## M – Chunk 2: Speed
| Kaam | Kaise |
|---|---|
| Images | Compress, WebP, sahi size, lazy load |
| Caching | LiteSpeed Cache / WP Super Cache |
| Kam plugins | Faltu plugins delete (sirf deactivate nahi) |
| Halka theme | Astra/Kadence/GeneratePress |
| Hosting | Achha server, India ke paas |
| CDN | Cloudflare (free plan) |

Check: **PageSpeed Insights** (Google) aur mobile pe khud kholke. Core Web Vitals (LCP, INP, CLS) pe dhyan.

## M – Chunk 3: Security aur backup
```mindmap
{
 "center": "Security + backup",
 "branches": [
  {"label": "Updates", "children": ["Core, themes, plugins", "Pehle backup, phir update"]},
  {"label": "Login", "children": ["Unique admin naam, strong password", "2FA, login attempts limit"]},
  {"label": "Plugins", "children": ["Wordfence / Solid Security", "Nulled kabhi nahi", "Faltu delete"]},
  {"label": "Backup", "children": ["UpdraftPlus: daily/weekly", "Offsite (Google Drive)", "Restore test"]}
 ]
}
```

**Maintenance plan (example):** monthly updates, weekly backup, uptime monitoring, security scan, chhote content changes (1-2 ghante) → ₹1,500-4,000/mahina (market aur kaam ke hisaab se).

## H – Hands-on
**Worked example.** Salon site: Rank Math, Home ka focus keyword "salon in Baner Pune", sitemap Search Console mein; images WebP; LiteSpeed Cache; Wordfence + 2FA; UpdraftPlus weekly Google Drive pe. PageSpeed mobile 45 → 85.

**Aapki baari.**
1. Apni practice site pe Rank Math/Yoast lagao, 3 pages ka SEO title, description aur focus keyword set karo.
2. PageSpeed Insights pe site (ya kisi local business ki site) test karo; 3 sudhaar likho.
3. UpdraftPlus se backup lo aur ek restore test karo.
4. Ek maintenance plan ka 1-page offer likho (kya milega, kitna, kab).

## J – Summary
- SEO: search engine visibility ON, Rank Math/Yoast, title/meta/slug, headings/alt, sitemap → Search Console.
- Speed: images, cache, kam plugins, halka theme, achha hosting, CDN; PageSpeed check.
- Security: updates, strong login + 2FA, security plugin, nulled nahi.
- Backup: scheduled + offsite + restore test; maintenance plan = recurring income.
## O – Aage kya
Agla module: **Freelancing aur client handling**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: a hacked site and Google's warning
A restaurant's WordPress site went 2 years without updates. A weakness in an old plugin got it hacked, and Google search started showing "This site may be hacked". Bookings dropped. Fixing it took 4 days and ₹15,000. Updates, backups and a security plugin would have prevented it. That's why freelancers sell **maintenance plans**.

**After this lesson you'll be able to do on-page SEO in WordPress (Rank Math/Yoast), speed up a site, and set up security + backups.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The site's built and handed over. Job done?"},
  {"character": "guru", "mood": "explaining", "say": "A website is like a car: it needs servicing. Updates, backups, speed, security."},
  {"character": "chintu", "mood": "surprised", "say": "Do I get paid for that?"},
  {"character": "guru", "mood": "happy", "say": "Yes, a monthly maintenance plan. Steady income every month."}
 ]
}
```

## A – Analogy: servicing a car
Engine oil (updates), a spare tyre (backups), a lock and alarm (security), and tuning (speed). Without servicing, the car lets you down on the road.

## M – Chunk 1: WordPress SEO
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Settings → Reading: 'Discourage search engines' OFF (when live)", "kind": "start"},
  {"id": "b", "label": "Rank Math / Yoast: a focus keyword per page"},
  {"id": "c", "label": "SEO title + meta description + slug"},
  {"id": "d", "label": "One H1, headings, image alt text, internal links"},
  {"id": "e", "label": "Submit the sitemap in Google Search Console", "kind": "end"}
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
{
 "kind": "warning",
 "title": "The commonest mistake",
 "body": "During development, 'Discourage search engines from indexing this site' is ticked. Forget to untick it at launch and Google won't show the site at all."
}
```

For local businesses: a Google Business Profile, identical NAP (name, address, phone) everywhere, and "service + city" keywords.

## M – Chunk 2: Speed
| Task | How |
|---|---|
| Images | Compress, WebP, right size, lazy load |
| Caching | LiteSpeed Cache / WP Super Cache |
| Fewer plugins | Delete unused plugins (not just deactivate) |
| Light theme | Astra/Kadence/GeneratePress |
| Hosting | A good server close to India |
| CDN | Cloudflare (free plan) |

Check with **PageSpeed Insights** (Google) and by opening it on your phone. Watch the Core Web Vitals (LCP, INP, CLS).

## M – Chunk 3: Security and backups
```mindmap
{
 "center": "Security + backups",
 "branches": [
  {"label": "Updates", "children": ["Core, themes, plugins", "Back up first, then update"]},
  {"label": "Login", "children": ["Unique admin name, strong password", "2FA, limit login attempts"]},
  {"label": "Plugins", "children": ["Wordfence / Solid Security", "Never nulled", "Delete unused"]},
  {"label": "Backups", "children": ["UpdraftPlus: daily/weekly", "Offsite (Google Drive)", "Restore test"]}
 ]
}
```

**Maintenance plan (example):** monthly updates, weekly backups, uptime monitoring, security scans, small content changes (1-2 hours) → ₹1,500-4,000/month (depending on market and scope).

## H – Hands-on
**Worked example.** A salon site: Rank Math, Home's focus keyword "salon in Baner Pune", sitemap in Search Console; WebP images; LiteSpeed Cache; Wordfence + 2FA; weekly UpdraftPlus backups to Google Drive. PageSpeed mobile 45 → 85.

**Your turn.**
1. Add Rank Math/Yoast to your practice site and set the SEO title, description and focus keyword for 3 pages.
2. Test your site (or a local business's) on PageSpeed Insights; list 3 improvements.
3. Take a backup with UpdraftPlus and do a restore test.
4. Write a 1-page maintenance plan offer (what's included, price, schedule).

## J – Summary
- SEO: search engine visibility ON, Rank Math/Yoast, title/meta/slug, headings/alt, sitemap → Search Console.
- Speed: images, caching, fewer plugins, light theme, good hosting, CDN; check PageSpeed.
- Security: updates, strong login + 2FA, a security plugin, no nulled software.
- Backups: scheduled + offsite + restore test; maintenance plans = recurring income.
## O – What's next
Next module: **Freelancing and client handling**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**SEO + speed + security**

- 'Discourage search engines' live pe OFF
- Rank Math/Yoast · sitemap → Search Console
- WebP · cache · kam plugins · CDN · PageSpeed
- Updates (backup pehle) · 2FA · Wordfence
- UpdraftPlus offsite + restore test
- Maintenance plan = monthly income
===cheat-en===
**SEO + speed + security**

- 'Discourage search engines' OFF when live
- Rank Math/Yoast · sitemap → Search Console
- WebP · caching · fewer plugins · CDN · PageSpeed
- Updates (back up first) · 2FA · Wordfence
- UpdraftPlus offsite + restore test
- Maintenance plan = monthly income
===questions===
Q: Site live hai par Google mein bilkul nahi dikh rahi. Pehle kya check karein? || The site is live but doesn't appear on Google at all. What do you check first?
* Settings → Reading mein 'Discourage search engines' off hai ya nahi || Whether 'Discourage search engines' is off in Settings → Reading
- Theme ka color || The theme colour
- Footer ka text || The footer text
> Yeh tick laga reh gaya toh Google index nahi karta. || If this stays ticked, Google won't index the site.

Q: Plugin update karne se pehle kya karna chahiye? || What should you do before updating plugins?
- Kuch nahi || Nothing
* Backup lena || Take a backup
- Site delete || Delete the site
> Update se kuch toote toh backup se wapas laa sakte ho. || If an update breaks something, you can restore from backup.

Q: Website speed check karne ka free Google tool? || Google's free tool for checking website speed?
- Search Console Reading || Search Console Reading
* PageSpeed Insights || PageSpeed Insights
- UpdraftPlus || UpdraftPlus
> PageSpeed Insights mobile/desktop score aur sudhaar batata hai. || PageSpeed Insights gives mobile/desktop scores and fixes.

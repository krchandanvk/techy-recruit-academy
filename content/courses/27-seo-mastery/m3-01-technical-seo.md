---
title: Technical SEO: crawl, index aur speed
type: text
minutes: 15
free: false
---
===hi===
## S – Story: ek line jo poori site chhupa rahi thi
Ek e-commerce startup ka traffic achanak 80% gir gaya. Content same, links same. Developer ne naya design launch kiya tha aur staging ki `robots.txt` line `Disallow: /` live site pe chali gayi thi: Google ko poori site padhne se mana kar diya. Ek line hatai, Search Console mein sitemap dobara bheja, aur 3 hafte mein traffic wapas. Technical SEO dikhta nahi, par ek galti sab rok sakti hai.

**Is lesson ke baad aap robots.txt, XML sitemap, indexing, canonical, Core Web Vitals, mobile-friendliness, HTTPS aur structured data ko check aur theek kar paoge.**

## A – Analogy: ghar ka raasta aur darwaza
Aapki dukaan mein sabse achha maal hai, par galli band hai (robots.txt), address galat hai (sitemap nahi), aur darwaza bahut dheere khulta hai (slow site). Grahak pahunchega hi nahi. Technical SEO = raasta, address aur darwaza theek karna.

## M – Chunk 1: Crawl aur index ke controls
| Cheez | Kaam | Common galti |
|---|---|---|
| robots.txt | Bots ko batata hai kya crawl na karein | `Disallow: /` live pe |
| XML sitemap | Important URLs ki list | Purane / 404 URLs bhare hue |
| noindex tag | Page ko index se bahar rakhta hai | Important pages pe galti se |
| Canonical tag | Duplicate pages mein "asli" URL batata hai | Har page ka canonical home pe |
| 301 redirect | Purana URL naye pe permanently bhejta hai | 302 ya redirect chains |

## M – Chunk 2: Search Console se jaanch
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Page Google pe nahi dikh raha", "kind": "start"},
  {"id": "b", "label": "URL Inspection: indexed hai?", "kind": "decision"},
  {"id": "c", "label": "Wajah dekho: noindex, robots, canonical, 404"},
  {"id": "d", "label": "Theek karo, Request indexing"},
  {"id": "e", "label": "Indexed par ranking nahi: content / links pe kaam", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Nahi"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "Haan"}
 ]
}
```
Search Console ki **Pages** report batati hai kaunse URLs index nahi hue aur kyun.

## M – Chunk 3: Speed aur Core Web Vitals
- **LCP (Largest Contentful Paint):** sabse bada content kitni der mein dikha; ≤2.5 second achha.
- **INP (Interaction to Next Paint):** click ke baad page kitni jaldi react karta hai; ≤200 ms achha.
- **CLS (Cumulative Layout Shift):** load hote waqt cheezein kitna khiskti hain; ≤0.1 achha.
- Jaanch: PageSpeed Insights, Search Console ki Core Web Vitals report.
- Common fix: images compress (WebP) aur sahi size, lazy loading, kam JavaScript, achhi hosting / CDN, image ko width / height do.

```callout
{"kind": "warning", "title": "Mobile pehle", "body": "Google mobile-first indexing karta hai: aapki site ka mobile version hi ranking ke liye dekha jaata hai. Desktop pe sundar, mobile pe toota page nuksaan karega."}
```

## M – Chunk 4: Baaki zaroori cheezein
- **HTTPS:** SSL certificate; bina iske browser "Not secure" dikhata hai.
- **Site structure:** har important page home se 3 clicks ke andar; breadcrumbs.
- **Structured data (schema):** JSON-LD se Google ko batao yeh product hai, FAQ hai, review hai, local business hai; rich results (stars, price) mil sakte hain. Rich Results Test se check karo.
- **Broken links / 404:** Screaming Frog (500 URLs tak free) se crawl karke dhoondho.

## H – Haath se karo
1. Kisi website ka `/robots.txt` aur `/sitemap.xml` kholo aur padho.
2. PageSpeed Insights pe homepage aur ek inner page test karo; LCP, INP, CLS note karo.
3. Screaming Frog se site crawl karo: 404s, missing titles, duplicate titles, redirect chains ki list banao.
4. Agar Search Console access ho, Pages report se top 3 "not indexed" wajah likho.
5. 10 issues ki priority list banao: impact (high / low) aur effort (high / low).

## J – Summary
- robots.txt, sitemap, noindex, canonical, 301: crawl aur index ke controls.
- Search Console: URL Inspection aur Pages report.
- Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; mobile-first.
- HTTPS, saaf structure, schema, aur broken links ka ilaaj.

## O – Aage kya
Site technically theek hai. Ab content strategy: topic clusters aur aisa content plan jo mahino tak traffic laaye.
===en===
## S – Story: one line hiding the whole site
An e-commerce startup's traffic suddenly fell 80%. Same content, same links. The developer had launched a new design, and staging's `robots.txt` line `Disallow: /` had gone live: Google was told not to read the whole site. One line removed, the sitemap resubmitted in Search Console, and traffic was back in 3 weeks. Technical SEO is invisible, but one mistake can stop everything.

**After this lesson you'll be able to check and fix robots.txt, XML sitemaps, indexing, canonicals, Core Web Vitals, mobile-friendliness, HTTPS and structured data.**

## A – Analogy: the road and the door
Your shop has the best goods, but the lane is blocked (robots.txt), the address is wrong (no sitemap), and the door opens very slowly (slow site). Customers will never arrive. Technical SEO = fixing the road, the address and the door.

## M – Chunk 1: Crawl and index controls
| Thing | Job | Common mistake |
|---|---|---|
| robots.txt | Tells bots what not to crawl | `Disallow: /` on the live site |
| XML sitemap | A list of important URLs | Full of old / 404 URLs |
| noindex tag | Keeps a page out of the index | Left on important pages by mistake |
| Canonical tag | Names the "real" URL among duplicates | Every page canonicalised to home |
| 301 redirect | Sends an old URL to a new one permanently | Using 302s or redirect chains |

## M – Chunk 2: Investigating with Search Console
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Page not showing on Google", "kind": "start"},
  {"id": "b", "label": "URL Inspection: is it indexed?", "kind": "decision"},
  {"id": "c", "label": "Find the reason: noindex, robots, canonical, 404"},
  {"id": "d", "label": "Fix it, Request indexing"},
  {"id": "e", "label": "Indexed but not ranking: work on content / links", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "No"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "Yes"}
 ]
}
```
Search Console's **Pages** report shows which URLs aren't indexed and why.

## M – Chunk 3: Speed and Core Web Vitals
- **LCP (Largest Contentful Paint):** how long until the largest content shows; ≤2.5 seconds is good.
- **INP (Interaction to Next Paint):** how quickly the page reacts after a click; ≤200 ms is good.
- **CLS (Cumulative Layout Shift):** how much things move while loading; ≤0.1 is good.
- Check with PageSpeed Insights and Search Console's Core Web Vitals report.
- Common fixes: compress images (WebP) at the right size, lazy loading, less JavaScript, good hosting / a CDN, give images a width / height.

```callout
{"kind": "warning", "title": "Mobile first", "body": "Google uses mobile-first indexing: your site's mobile version is the one judged for ranking. A page that's beautiful on desktop but broken on mobile will suffer."}
```

## M – Chunk 4: Other essentials
- **HTTPS:** an SSL certificate; without it browsers show "Not secure".
- **Site structure:** every important page within 3 clicks of home; breadcrumbs.
- **Structured data (schema):** use JSON-LD to tell Google this is a product, FAQ, review or local business; you may get rich results (stars, price). Check with the Rich Results Test.
- **Broken links / 404s:** find them by crawling with Screaming Frog (free up to 500 URLs).

## H – Hands-on
1. Open and read a website's `/robots.txt` and `/sitemap.xml`.
2. Test the homepage and one inner page on PageSpeed Insights; note LCP, INP, CLS.
3. Crawl the site with Screaming Frog: list 404s, missing titles, duplicate titles, redirect chains.
4. If you have Search Console access, note the top 3 "not indexed" reasons from the Pages report.
5. Build a priority list of 10 issues: impact (high / low) and effort (high / low).

## J – Summary
- robots.txt, sitemap, noindex, canonical, 301: the crawl and index controls.
- Search Console: URL Inspection and the Pages report.
- Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; mobile-first.
- HTTPS, clean structure, schema, and fixing broken links.

## O – What's next
The site is technically sound. Now content strategy: topic clusters and a content plan that brings traffic for months.
===cheat-hi===
**Technical SEO**

- robots.txt · sitemap.xml · noindex · canonical · 301
- Search Console: URL Inspection + Pages report
- LCP ≤2.5s · INP ≤200ms · CLS ≤0.1
- Mobile-first indexing
- HTTPS · 3-click structure · schema (JSON-LD)
- Tools: PageSpeed Insights, Screaming Frog
===cheat-en===
**Technical SEO**

- robots.txt · sitemap.xml · noindex · canonical · 301
- Search Console: URL Inspection + Pages report
- LCP ≤2.5s · INP ≤200ms · CLS ≤0.1
- Mobile-first indexing
- HTTPS · 3-click structure · schema (JSON-LD)
- Tools: PageSpeed Insights, Screaming Frog
===questions===
Q: Live site ki robots.txt mein `Disallow: /` ka asar? || What does `Disallow: /` in a live site's robots.txt do?
* Search engines ko poori site crawl karne se rokta hai || Stops search engines crawling the whole site
- Site ko tez karta hai || Makes the site faster
- Sirf images chhupata hai || Hides only images
> Yeh staging ke liye hota hai; live pe traffic gir sakta hai. || It's meant for staging; on a live site traffic can collapse.

Q: Duplicate pages mein "asli" URL batane ke liye kya use karte hain? || What tells Google the "real" URL among duplicate pages?
- 404 page || A 404 page
* Canonical tag || The canonical tag
- Meta keywords || Meta keywords
> rel="canonical" Google ko preferred version batata hai. || rel="canonical" tells Google the preferred version.

Q: Core Web Vitals mein LCP kya mapta hai? || What does LCP measure in Core Web Vitals?
- Click ke baad response || Response after a click
- Layout kitna khiskta hai || How much the layout shifts
* Sabse bada content kitni der mein dikhta hai || How long the largest content takes to show
> LCP ≤2.5 second achha maana jaata hai. || LCP of 2.5 seconds or less is considered good.

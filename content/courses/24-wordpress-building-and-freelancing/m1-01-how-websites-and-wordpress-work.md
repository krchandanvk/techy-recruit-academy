---
title: Website kaise kaam karti hai, aur WordPress kyun
type: text
minutes: 12
free: true
---
===hi===
## S – Story: bina coding, ₹25,000 ka pehla project
Sana B.A. kar rahi thi, coding nahi aati thi. Uske chacha ki sweet shop ko website chahiye thi. Usne 2 hafte WordPress seekha, Elementor se 5 pages banaye, WhatsApp order button lagaya, aur Google Business Profile joda. Chacha ne ₹8,000 diye, aur unke dost ki bakery ne ₹17,000 ka project diya. Duniya ki bahut badi sankhya ki websites WordPress pe chalti hain, aur chhote business ko aksar aisi hi simple, achhi website chahiye.

**Is lesson ke baad aap samjhoge domain, hosting aur DNS kaise milke website chalate hain, aur WordPress.org vs WordPress.com ka farq bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Website banana matlab coding seekhna padega?"},
  {"character": "guru", "mood": "explaining", "say": "WordPress se nahi. Theme aur page builder se drag-and-drop."},
  {"character": "priya", "mood": "surprised", "say": "Toh developer ki zaroorat hi nahi?"},
  {"character": "guru", "mood": "happy", "say": "Chhoti business sites ke liye aksar nahi. Aur yahi aapka freelancing ka mauka hai."}
 ]
}
```

## A – Analogy: dukaan kholna
**Domain** = dukaan ka naam aur address (sweetshop.in). **Hosting** = kiraye ki jagah jahan saaman rakha hai (server). **DNS** = shehar ka nakshaa jo naam se jagah tak le jaata hai. **WordPress** = dukaan ka furniture aur counter jo aap apne hisaab se sajaate ho.

## M – Chunk 1: Website ka safar
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User browser mein sweetshop.in likhta hai", "kind": "start"},
  {"id": "b", "label": "DNS batata hai: yeh domain kis server (IP) pe hai"},
  {"id": "c", "label": "Hosting server pe WordPress page banata hai (PHP + MySQL)"},
  {"id": "d", "label": "Page browser mein khulta hai (HTTPS ke saath)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: WordPress.org vs WordPress.com
| | WordPress.org (self-hosted) | WordPress.com |
|---|---|---|
| Kya hai | Free software, apni hosting pe | Hosted service (Automattic) |
| Control | Poora: koi bhi theme/plugin | Plan pe depend |
| Kharcha | Domain + hosting | Plan ke hisaab se |
| Freelancing ke liye | **Yahi standard** | Kam |

Is course mein hum **WordPress.org** (self-hosted) seekhenge.

## M – Chunk 3: WordPress ke hisse
```mindmap
{
 "center": "WordPress",
 "branches": [
  {"label": "Core", "children": ["Dashboard (wp-admin)", "Posts, pages, media"]},
  {"label": "Themes", "children": ["Design aur layout", "Astra, Kadence, GeneratePress"]},
  {"label": "Plugins", "children": ["Extra features", "Forms, SEO, store, backup"]},
  {"label": "Page builder", "children": ["Elementor / block editor", "Drag-and-drop"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Kahan kaam hai",
 "body": "Local business (clinic, salon, coaching, restaurant), chhote e-commerce, NGOs, personal brands: sabko simple, fast, mobile-friendly website chahiye. Upwork/Fiverr aur local market dono mein WordPress ki demand rehti hai."
}
```

## H – Haath se karo
**Worked example.** Kisi bhi website ka platform jaanne ke liye: page pe right-click → View page source → "wp-content" dikhe toh aksar WordPress hai.

**Aapki baari.**
1. 5 local businesses ki websites kholo aur check karo kaun WordPress pe hain.
2. Apne shehar ke 3 businesses likho jinki website nahi hai ya bahut purani hai (yeh aapke future clients hain).
3. Domain, hosting, DNS ko apne shabdon mein ek-ek line mein samjhao.

## J – Summary
- Domain = naam, hosting = jagah, DNS = raasta, WordPress = website ka system.
- WordPress.org (self-hosted) freelancing ka standard.
- Core + themes + plugins + page builder.
- Local businesses = sabse aasaan pehle clients.
## O – Aage kya
Agla lesson: **Domain aur hosting kharidna, WordPress install aur SSL**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: no coding, a ₹25,000 first project
Sana was doing a B.A. and couldn't code. Her uncle's sweet shop needed a website. She learned WordPress in 2 weeks, built 5 pages with Elementor, added a WhatsApp order button and connected a Google Business Profile. Her uncle paid ₹8,000, and his friend's bakery gave her a ₹17,000 project. A huge share of the world's websites run on WordPress, and small businesses often need exactly this kind of simple, good website.

**After this lesson you'll understand how domains, hosting and DNS work together to run a website, and the difference between WordPress.org and WordPress.com.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Building a website means learning to code?"},
  {"character": "guru", "mood": "explaining", "say": "Not with WordPress. Themes and page builders are drag-and-drop."},
  {"character": "priya", "mood": "surprised", "say": "So no developer needed?"},
  {"character": "guru", "mood": "happy", "say": "Often not for small business sites. And that's your freelancing opportunity."}
 ]
}
```

## A – Analogy: opening a shop
**Domain** = the shop's name and address (sweetshop.in). **Hosting** = the rented space where the goods are kept (a server). **DNS** = the city map that leads from the name to the place. **WordPress** = the shop's furniture and counter, arranged your way.

## M – Chunk 1: A website's journey
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "The user types sweetshop.in in the browser", "kind": "start"},
  {"id": "b", "label": "DNS says which server (IP) the domain is on"},
  {"id": "c", "label": "WordPress builds the page on the hosting server (PHP + MySQL)"},
  {"id": "d", "label": "The page opens in the browser (over HTTPS)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: WordPress.org vs WordPress.com
| | WordPress.org (self-hosted) | WordPress.com |
|---|---|---|
| What it is | Free software on your own hosting | A hosted service (Automattic) |
| Control | Full: any theme/plugin | Depends on plan |
| Cost | Domain + hosting | By plan |
| For freelancing | **The standard** | Less common |

This course uses **WordPress.org** (self-hosted).

## M – Chunk 3: Parts of WordPress
```mindmap
{
 "center": "WordPress",
 "branches": [
  {"label": "Core", "children": ["Dashboard (wp-admin)", "Posts, pages, media"]},
  {"label": "Themes", "children": ["Design and layout", "Astra, Kadence, GeneratePress"]},
  {"label": "Plugins", "children": ["Extra features", "Forms, SEO, store, backups"]},
  {"label": "Page builder", "children": ["Elementor / block editor", "Drag-and-drop"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Where the work is",
 "body": "Local businesses (clinics, salons, coaching centres, restaurants), small e-commerce, NGOs and personal brands all need a simple, fast, mobile-friendly website. WordPress demand exists on Upwork/Fiverr and in local markets alike."
}
```

## H – Hands-on
**Worked example.** To spot a site's platform: right-click the page → View page source → if you see "wp-content", it's usually WordPress.

**Your turn.**
1. Open 5 local business websites and check which run on WordPress.
2. List 3 businesses in your city with no website or a very old one (your future clients).
3. Explain domain, hosting and DNS in one line each, in your own words.

## J – Summary
- Domain = name, hosting = space, DNS = route, WordPress = the site's system.
- WordPress.org (self-hosted) is the freelancing standard.
- Core + themes + plugins + page builder.
- Local businesses = the easiest first clients.
## O – What's next
Next lesson: **Buying a domain and hosting, installing WordPress and SSL**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Website basics**

- Domain = naam · Hosting = jagah · DNS = raasta
- WordPress.org = self-hosted, freelancing standard
- Core · Themes · Plugins · Page builder
- "wp-content" = WordPress site
===cheat-en===
**Website basics**

- Domain = name · Hosting = space · DNS = route
- WordPress.org = self-hosted, freelancing standard
- Core · Themes · Plugins · Page builder
- "wp-content" = a WordPress site
===questions===
Q: Domain naam ko server ke IP se kaun jodta hai? || What connects a domain name to a server's IP?
- Theme || A theme
* DNS || DNS
- Plugin || A plugin
> DNS internet ka nakshaa hai jo naam ko address mein badalta hai. || DNS is the internet's map that turns names into addresses.

Q: Freelancing mein client sites ke liye aam taur pe kaunsa WordPress? || Which WordPress is usually used for client sites in freelancing?
* WordPress.org (self-hosted) || WordPress.org (self-hosted)
- Sirf WordPress.com free plan || Only the WordPress.com free plan
- Koi bhi nahi || Neither
> Self-hosted mein poora control aur koi bhi theme/plugin. || Self-hosted gives full control and any theme/plugin.

Q: Website ka design aur layout kya badalta hai? || What changes a website's design and layout?
- Hosting || Hosting
* Theme || The theme
- DNS || DNS
> Theme design tay karta hai; plugins features jodte hain. || Themes set the design; plugins add features.

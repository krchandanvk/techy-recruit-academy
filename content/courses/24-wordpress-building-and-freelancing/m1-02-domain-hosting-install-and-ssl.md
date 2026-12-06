---
title: Domain, hosting, WordPress install aur SSL
type: text
minutes: 14
free: false
---
===hi===
## S – Story: client ke naam pe domain
Rahul ne ek client ki website apne account ke domain aur hosting pe bana di. Saal baad dono ka jhagda hua, aur client ko pata chala uska domain uske naam pe hai hi nahi. Business ka naam online bandhak ban gaya. Sabak: **domain aur hosting hamesha client ke naam/account pe**, aapko sirf access mile.

**Is lesson ke baad aap sahi domain chun paoge, hosting ka type samjhoge, WordPress install kar paoge, aur SSL (HTTPS) laga paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Sabse sasta hosting le loon? ₹49 mahina wala?"},
  {"character": "guru", "mood": "explaining", "say": "Sasta aur slow hosting se website dheemi, client naraz. Renewal price bhi dekho, intro price nahi."},
  {"character": "chintu", "mood": "surprised", "say": "Renewal alag hota hai?"},
  {"character": "guru", "mood": "happy", "say": "Aksar zyada. Client ko pehle hi bata do."}
 ]
}
```

## A – Analogy: dukaan ki jagah
Gali mein sasti dukaan jahan koi nahi aata (bahut sasta shared hosting), main market mein achhi dukaan (achha managed hosting), ya apni building (VPS/cloud). Business ke size ke hisaab se jagah chuno.

## M – Chunk 1: Domain chunna
- Chhota, bolne-likhne mein aasaan, brand naam wala.
- India-focused business: `.in` ya `.co.in`; global: `.com`.
- Hyphen aur numbers avoid; trademark wale naam nahi.
- Registrar: GoDaddy, Hostinger, Namecheap, BigRock jaise. **WHOIS privacy** on rakho.
- Auto-renew on, aur client ke email/account se.

## M – Chunk 2: Hosting ke types
| Type | Kab | Note |
|---|---|---|
| Shared | Chhoti business site, kam traffic | Sasta; dusron ke saath server |
| Managed WordPress | Business sites, kam technical kaam | Backups, caching, security included |
| VPS / Cloud | Bada traffic, WooCommerce | Zyada control, zyada zimmedari |

Dekhne ki cheezein: server location (India users ke liye India/Singapore), free SSL, daily backups, support, **renewal price**.

## M – Chunk 3: Install aur SSL
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Domain ka DNS hosting ke nameservers pe point", "kind": "start"},
  {"id": "b", "label": "Hosting panel: 1-click WordPress install"},
  {"id": "c", "label": "Admin username (admin nahi!) + strong password"},
  {"id": "d", "label": "Free SSL (Let's Encrypt) on, HTTPS redirect"},
  {"id": "e", "label": "Settings: site title, timezone, permalinks", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- DNS badalne ke baad propagate hone mein kuch ghante lag sakte hain.
- Login: `yourdomain.com/wp-admin`.

```callout
{
 "kind": "tip",
 "title": "Practice ke liye free tareeka",
 "body": "Seekhne ke liye paise lagane ki zaroorat nahi: LocalWP (Local) app se apne laptop pe WordPress chalao. Client site live karni ho tab hosting lo."
}
```

## H – Hands-on
**Worked example.** Client "Sharma Dental, Pune": domain `sharmadental.in` (client ke account pe), managed WordPress hosting (India server, daily backups), admin user `drsharma_admin`, SSL on.

**Aapki baari.**
1. LocalWP install karo aur ek practice site banao.
2. Ek kaalpanik client ke liye 3 domain options likho aur sabse achha chuno, kaaran ke saath.
3. 2 hosting companies ke plans compare karo: intro price, renewal price, backups, SSL.

## J – Summary
- Domain chhota, brand wala; client ke naam pe; auto-renew + WHOIS privacy.
- Hosting: shared, managed WordPress, VPS/cloud; renewal price aur backups dekho.
- Install: DNS → 1-click install → unique admin user → SSL → settings.
- Practice: LocalWP free.
## O – Aage kya
Agla module: **Dashboard basics**: posts, pages, menus, settings. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the domain in the client's name
Rahul built a client's website on a domain and hosting in his own account. A year later they fell out, and the client discovered his domain wasn't in his name at all. The business's online name was held hostage. The lesson: **domain and hosting always in the client's name/account**; you just get access.

**After this lesson you'll be able to choose a good domain, understand hosting types, install WordPress, and set up SSL (HTTPS).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Shall I take the cheapest hosting? The ₹49 a month one?"},
  {"character": "guru", "mood": "explaining", "say": "Cheap, slow hosting means a slow site and an unhappy client. Check the renewal price too, not just the intro price."},
  {"character": "chintu", "mood": "surprised", "say": "Renewal is different?"},
  {"character": "guru", "mood": "happy", "say": "Usually higher. Tell the client upfront."}
 ]
}
```

## A – Analogy: a shop's location
A cheap shop in a back lane where nobody comes (very cheap shared hosting), a good shop in the main market (good managed hosting), or your own building (VPS/cloud). Choose the space to fit the business's size.

## M – Chunk 1: Choosing a domain
- Short, easy to say and spell, with the brand name.
- India-focused business: `.in` or `.co.in`; global: `.com`.
- Avoid hyphens and numbers; no trademarked names.
- Registrars: GoDaddy, Hostinger, Namecheap, BigRock and similar. Keep **WHOIS privacy** on.
- Auto-renew on, under the client's email/account.

## M – Chunk 2: Hosting types
| Type | When | Note |
|---|---|---|
| Shared | Small business site, low traffic | Cheap; shares a server with others |
| Managed WordPress | Business sites, less technical work | Backups, caching, security included |
| VPS / Cloud | High traffic, WooCommerce | More control, more responsibility |

Check: server location (India/Singapore for Indian users), free SSL, daily backups, support, and the **renewal price**.

## M – Chunk 3: Install and SSL
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Point the domain's DNS to the host's nameservers", "kind": "start"},
  {"id": "b", "label": "Hosting panel: 1-click WordPress install"},
  {"id": "c", "label": "Admin username (not 'admin'!) + strong password"},
  {"id": "d", "label": "Free SSL (Let's Encrypt) on, HTTPS redirect"},
  {"id": "e", "label": "Settings: site title, timezone, permalinks", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- DNS changes can take a few hours to propagate.
- Log in at `yourdomain.com/wp-admin`.

```callout
{
 "kind": "tip",
 "title": "A free way to practise",
 "body": "You don't need to pay to learn: run WordPress on your laptop with the LocalWP (Local) app. Buy hosting when a client site needs to go live."
}
```

## H – Hands-on
**Worked example.** Client "Sharma Dental, Pune": domain `sharmadental.in` (in the client's account), managed WordPress hosting (India server, daily backups), admin user `drsharma_admin`, SSL on.

**Your turn.**
1. Install LocalWP and create a practice site.
2. Write 3 domain options for an imaginary client and pick the best, with reasons.
3. Compare 2 hosting companies' plans: intro price, renewal price, backups, SSL.

## J – Summary
- Domain: short, branded; in the client's name; auto-renew + WHOIS privacy.
- Hosting: shared, managed WordPress, VPS/cloud; check renewal price and backups.
- Install: DNS → 1-click install → unique admin user → SSL → settings.
- Practise free with LocalWP.
## O – What's next
Next module: **Dashboard basics**: posts, pages, menus, settings. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Domain + hosting**

- Domain client ke naam pe · auto-renew · WHOIS privacy
- Shared · Managed WP · VPS/Cloud
- Renewal price + backups + server location
- DNS → install → unique admin → SSL
- Practice: LocalWP
===cheat-en===
**Domain + hosting**

- Domain in the client's name · auto-renew · WHOIS privacy
- Shared · Managed WP · VPS/Cloud
- Renewal price + backups + server location
- DNS → install → unique admin → SSL
- Practise: LocalWP
===questions===
Q: Client ki website ka domain kiske account mein hona chahiye? || Whose account should hold a client website's domain?
- Freelancer ke || The freelancer's
* Client ke || The client's
- Hosting company ke employee ke || A hosting company employee's
> Business ka naam client ki property hai; aapko sirf access chahiye. || The business name is the client's property; you only need access.

Q: WordPress admin username ke liye kya avoid karna chahiye? || What should you avoid as a WordPress admin username?
* "admin" || "admin"
- Client ka naam + _admin || Client's name + _admin
- Unique naam || A unique name
> "admin" sabse pehle guess hota hai brute-force hamlon mein. || "admin" is the first guess in brute-force attacks.

Q: Bina paise ke laptop pe WordPress practice karne ka tool? || A tool to practise WordPress on your laptop for free?
- Shared hosting || Shared hosting
* LocalWP (Local) || LocalWP (Local)
- WHOIS || WHOIS
> LocalWP laptop pe poora WordPress chala deta hai. || LocalWP runs full WordPress on your laptop.

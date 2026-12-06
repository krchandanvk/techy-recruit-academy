---
title: Dashboard basics: pages, posts, menus, settings
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "About Us" blog post ban gaya
Ek naye freelancer ne client ki "About Us", "Services" aur "Contact" ko **posts** ki tarah bana diya. Homepage pe ye teeno blog ki tarah date ke saath dikhne lage, aur menu mein jodna mushkil. Client confuse. Farq simple tha: **pages** hamesha rehne wale (About, Services), **posts** samay ke saath aane wale (blog, news).

**Is lesson ke baad aap dashboard mein ghoom paoge, pages aur posts sahi jagah use karoge, menu bana paoge, aur zaroori settings (permalinks, homepage) set kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Page aur post mein farq kya hai? Dono mein likhna hi toh hai."},
  {"character": "guru", "mood": "explaining", "say": "Page = dukaan ka board, hamesha wahi. Post = akhbaar, roz naya."},
  {"character": "chintu", "mood": "surprised", "say": "Toh Services page, aur 'Diwali offer' post?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul sahi."}
 ]
}
```

## A – Analogy: dukaan aur notice board
Dukaan ka naam, menu card, contact board: kabhi-kabhi hi badalte hain (pages). Notice board pe aaj ka offer, nayi arrival: roz badalta hai (posts).

## M – Chunk 1: Dashboard ka naksha
```mindmap
{
 "center": "wp-admin",
 "branches": [
  {"label": "Content", "children": ["Posts", "Pages", "Media", "Comments"]},
  {"label": "Design", "children": ["Appearance → Themes", "Menus / Site Editor", "Customize"]},
  {"label": "Features", "children": ["Plugins", "Users (roles)"]},
  {"label": "Settings", "children": ["General, Reading", "Permalinks", "Discussion"]}
 ]
}
```

## M – Chunk 2: Pages vs posts
| | Pages | Posts |
|---|---|---|
| Kab | About, Services, Contact, Privacy | Blog, news, updates |
| Date | Nahi dikhti | Dikhti hai |
| Categories/tags | Nahi | Haan |
| Menu mein | Haan | Category ke through |

**Block editor (Gutenberg):** har cheez ek "block" hai: heading, paragraph, image, button, columns. `/` daba ke block dhoondho.

## M – Chunk 3: Zaroori settings aur menu
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Settings → General: site title, tagline, timezone (Asia/Kolkata)", "kind": "start"},
  {"id": "b", "label": "Settings → Permalinks: 'Post name'"},
  {"id": "c", "label": "Settings → Reading: static homepage = Home page"},
  {"id": "d", "label": "Menu: Home, About, Services, Contact"},
  {"id": "e", "label": "Users: client ko Editor/Admin, roles sahi", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**User roles:** Administrator (sab), Editor (saara content), Author (apne posts), Contributor (likh sakta, publish nahi), Subscriber (sirf profile). Client ke staff ko utna hi role do jitna zaroori.

```callout
{
 "kind": "tip",
 "title": "Permalink pehle din set karo",
 "body": "'Post name' permalink (site.com/services) SEO aur yaad rakhne ke liye achha hai. Site live hone ke baad badloge toh purane links toot sakte hain."
}
```

## H – Hands-on
**Worked example.** Coaching institute: Pages: Home, Courses, Results, About, Contact. Posts: "JEE 2026 tips", "Naya batch". Menu: Home · Courses · Results · Blog · Contact.

**Aapki baari.**
1. LocalWP site pe 5 pages banao (Home, About, Services, Blog, Contact).
2. Permalinks "Post name" karo aur Home ko static homepage, Blog ko posts page banao.
3. 2 sample posts likho aur ek menu banao.

## J – Summary
- Dashboard: content, design, features, settings.
- Pages = hamesha wala content; posts = date wala, categories ke saath.
- Settings: timezone, permalinks "Post name", static homepage.
- Menu banao; users ko sahi role do.
## O – Aage kya
Agla lesson: **Themes aur Elementor**: sundar pages bina coding. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "About Us" became a blog post
A new freelancer created the client's "About Us", "Services" and "Contact" as **posts**. They showed up on the homepage like blog entries with dates, and adding them to the menu was awkward. The client was confused. The difference was simple: **pages** are permanent (About, Services); **posts** come over time (blog, news).

**After this lesson you'll be able to navigate the dashboard, use pages and posts correctly, build a menu, and set the key settings (permalinks, homepage).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "What's the difference between a page and a post? Both are just writing."},
  {"character": "guru", "mood": "explaining", "say": "A page is the shop's signboard, always the same. A post is the newspaper, new every day."},
  {"character": "chintu", "mood": "surprised", "say": "So Services is a page, and 'Diwali offer' is a post?"},
  {"character": "guru", "mood": "happy", "say": "Exactly right."}
 ]
}
```

## A – Analogy: the shop and its notice board
The shop's name, menu card and contact board rarely change (pages). The notice board with today's offer and new arrivals changes daily (posts).

## M – Chunk 1: Map of the dashboard
```mindmap
{
 "center": "wp-admin",
 "branches": [
  {"label": "Content", "children": ["Posts", "Pages", "Media", "Comments"]},
  {"label": "Design", "children": ["Appearance → Themes", "Menus / Site Editor", "Customize"]},
  {"label": "Features", "children": ["Plugins", "Users (roles)"]},
  {"label": "Settings", "children": ["General, Reading", "Permalinks", "Discussion"]}
 ]
}
```

## M – Chunk 2: Pages vs posts
| | Pages | Posts |
|---|---|---|
| When | About, Services, Contact, Privacy | Blog, news, updates |
| Date | Not shown | Shown |
| Categories/tags | No | Yes |
| In menus | Yes | Via categories |

**Block editor (Gutenberg):** everything is a "block": heading, paragraph, image, button, columns. Press `/` to find a block.

## M – Chunk 3: Key settings and the menu
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Settings → General: site title, tagline, timezone (Asia/Kolkata)", "kind": "start"},
  {"id": "b", "label": "Settings → Permalinks: 'Post name'"},
  {"id": "c", "label": "Settings → Reading: static homepage = Home page"},
  {"id": "d", "label": "Menu: Home, About, Services, Contact"},
  {"id": "e", "label": "Users: client as Editor/Admin, correct roles", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**User roles:** Administrator (everything), Editor (all content), Author (own posts), Contributor (can write, can't publish), Subscriber (profile only). Give the client's staff only the role they need.

```callout
{
 "kind": "tip",
 "title": "Set permalinks on day one",
 "body": "'Post name' permalinks (site.com/services) are better for SEO and memory. Changing them after launch can break old links."
}
```

## H – Hands-on
**Worked example.** A coaching institute: Pages: Home, Courses, Results, About, Contact. Posts: "JEE 2026 tips", "New batch". Menu: Home · Courses · Results · Blog · Contact.

**Your turn.**
1. Create 5 pages on your LocalWP site (Home, About, Services, Blog, Contact).
2. Set permalinks to "Post name", Home as the static homepage and Blog as the posts page.
3. Write 2 sample posts and build a menu.

## J – Summary
- Dashboard: content, design, features, settings.
- Pages = permanent content; posts = dated, with categories.
- Settings: timezone, "Post name" permalinks, static homepage.
- Build the menu; give users the right roles.
## O – What's next
Next lesson: **Themes and Elementor**: beautiful pages without code. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Dashboard**

- Pages = About/Services/Contact · Posts = blog/news
- Block editor: / se block
- Permalinks: Post name
- Reading: static homepage
- Roles: Admin · Editor · Author · Contributor · Subscriber
===cheat-en===
**Dashboard**

- Pages = About/Services/Contact · Posts = blog/news
- Block editor: / for blocks
- Permalinks: Post name
- Reading: static homepage
- Roles: Admin · Editor · Author · Contributor · Subscriber
===questions===
Q: "Our Services" kis cheez se banana chahiye? || What should "Our Services" be built as?
* Page || A page
- Post || A post
- Comment || A comment
> Hamesha rehne wala content page hota hai. || Permanent content is a page.

Q: SEO ke liye achha permalink setting? || A good permalink setting for SEO?
- Plain (?p=123) || Plain (?p=123)
* Post name || Post name
- Numeric || Numeric
> Post name se URL saaf aur keyword wala banta hai. || Post name creates clean URLs with keywords.

Q: Client ka staff blog likhe par publish na kar sake. Kaunsa role? || The client's staff should write posts but not publish. Which role?
- Administrator || Administrator
- Editor || Editor
* Contributor || Contributor
> Contributor likh sakta hai, publish ke liye Editor/Admin chahiye. || Contributors write; publishing needs an Editor/Admin.

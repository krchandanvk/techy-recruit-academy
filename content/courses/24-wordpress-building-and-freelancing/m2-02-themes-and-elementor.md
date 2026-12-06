---
title: Themes aur Elementor: sundar pages bina coding
type: text
minutes: 16
free: false
---
===hi===
## S – Story: 40 plugins wali bhaari site
Ek freelancer ne "premium" multipurpose theme liya jismein 15 demo, 40 plugins aur slider bundled the. Site 9 second mein khulti thi, mobile pe tooti. Naye freelancer ne halka theme (Astra/Kadence) + Elementor (free) se wahi design dobara banaya: 2 second load, saaf mobile layout. Client ki enquiries badh gayi. Sundar se pehle **tez aur saaf**.

**Is lesson ke baad aap sahi theme chun paoge, Elementor se sections, columns aur widgets wala page bana paoge, aur mobile ke liye responsive design kar paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Sabse zyada features wala theme best hoga na?"},
  {"character": "guru", "mood": "explaining", "say": "Zyada features = bhaari site. Halka theme lo, design page builder se karo."},
  {"character": "priya", "mood": "surprised", "say": "Page builder kaise kaam karta hai?"},
  {"character": "guru", "mood": "happy", "say": "Lego jaisa: section, uske andar column, uske andar widget."}
 ]
}
```

## A – Analogy: Lego ka ghar
Theme = ghar ki neev aur deewarein. Elementor = Lego blocks: pehle bada dabba (section/container), andar khaane (columns), phir cheezein (heading, image, button). Jaisa chahe jodo-todo.

## M – Chunk 1: Theme kaise chunein
- **Halka aur fast:** Astra, Kadence, GeneratePress, Hello (Elementor ke liye).
- **Updated aur popular:** recent update, achhe reviews, active installs.
- **Responsive** aur page builder compatible.
- Sirf official source (wordpress.org ya theme developer) se; **nulled/pirated themes kabhi nahi** (malware ka raasta).
- Ek **child theme** tab chahiye jab theme ki files mein code badalna ho.

## M – Chunk 2: Elementor ka dhaancha
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Container / Section (poori width ka hissa)", "kind": "start"},
  {"id": "b", "label": "Columns / inner containers (layout)"},
  {"id": "c", "label": "Widgets: heading, text, image, button, icon list, form"},
  {"id": "d", "label": "Style: colors, typography, spacing (Site Settings se global)"},
  {"id": "e", "label": "Responsive: desktop, tablet, mobile check", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Business homepage ke sections:** Hero (headline + CTA) → Services (3-4 cards) → Kyun hum (proof, numbers) → Testimonials → FAQ → Contact/CTA.

## M – Chunk 3: Design ke niyam
```mindmap
{
 "center": "Achha design",
 "branches": [
  {"label": "Colors", "children": ["2-3 brand colors", "Global colors set karo"]},
  {"label": "Fonts", "children": ["1-2 fonts", "Body 16px+ readable"]},
  {"label": "Spacing", "children": ["Sections ke beech khaali jagah", "Har jagah same padding"]},
  {"label": "Mobile", "children": ["Har page phone pe check", "Button bade, text chhota nahi"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Images ka copyright",
 "body": "Google Images se photo uthana copyright todna hai. Client ki asli photos ya free stock (Unsplash, Pexels) use karo, aur upload se pehle compress karo (WebP, 200 KB ke aas-paas)."
}
```

## H – Hands-on
**Worked example.** Salon homepage: Hero "Pune mein bridal makeup, 8 saal ka experience" + "WhatsApp pe booking" button → 4 service cards → 6 photo gallery → 3 reviews → map + timing.

**Aapki baari.**
1. Practice site pe Astra/Kadence theme aur Elementor (free) install karo.
2. Global colors aur fonts set karo (Site Settings).
3. Ek homepage banao 5 sections ke saath, phir mobile view mein check karke 3 cheezein theek karo.

## J – Summary
- Theme: halka, updated, responsive; nulled theme kabhi nahi.
- Elementor: container → columns → widgets → style → responsive.
- Homepage: hero, services, proof, testimonials, FAQ, contact.
- 2-3 colors, 1-2 fonts, consistent spacing, mobile check; images legal aur compressed.
## O – Aage kya
Agla lesson: **Mini project**: ek local business ki 5-page website. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the heavy 40-plugin site
A freelancer bought a "premium" multipurpose theme bundled with 15 demos, 40 plugins and a slider. The site took 9 seconds to load and broke on mobile. A newer freelancer rebuilt the same design with a lightweight theme (Astra/Kadence) + Elementor (free): a 2-second load and a clean mobile layout. The client's enquiries went up. **Fast and clean** before beautiful.

**After this lesson you'll be able to choose the right theme, build a page with sections, columns and widgets in Elementor, and make it responsive for mobile.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "The theme with the most features must be best, right?"},
  {"character": "guru", "mood": "explaining", "say": "More features = a heavier site. Take a light theme and design with a page builder."},
  {"character": "priya", "mood": "surprised", "say": "How does a page builder work?"},
  {"character": "guru", "mood": "happy", "say": "Like Lego: a section, columns inside it, widgets inside those."}
 ]
}
```

## A – Analogy: a Lego house
The theme = the house's foundation and walls. Elementor = Lego blocks: first a big box (section/container), then compartments (columns), then items (heading, image, button). Combine and rearrange as you like.

## M – Chunk 1: Choosing a theme
- **Light and fast:** Astra, Kadence, GeneratePress, Hello (for Elementor).
- **Updated and popular:** recent updates, good reviews, active installs.
- **Responsive** and page-builder compatible.
- Only from official sources (wordpress.org or the theme developer); **never nulled/pirated themes** (a route for malware).
- A **child theme** is needed when you change code in theme files.

## M – Chunk 2: How Elementor is structured
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Container / Section (a full-width band)", "kind": "start"},
  {"id": "b", "label": "Columns / inner containers (layout)"},
  {"id": "c", "label": "Widgets: heading, text, image, button, icon list, form"},
  {"id": "d", "label": "Style: colours, typography, spacing (global via Site Settings)"},
  {"id": "e", "label": "Responsive: check desktop, tablet, mobile", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Business homepage sections:** Hero (headline + CTA) → Services (3-4 cards) → Why us (proof, numbers) → Testimonials → FAQ → Contact/CTA.

## M – Chunk 3: Design rules
```mindmap
{
 "center": "Good design",
 "branches": [
  {"label": "Colours", "children": ["2-3 brand colours", "Set global colours"]},
  {"label": "Fonts", "children": ["1-2 fonts", "Body 16px+ readable"]},
  {"label": "Spacing", "children": ["White space between sections", "Same padding everywhere"]},
  {"label": "Mobile", "children": ["Check every page on a phone", "Big buttons, text not tiny"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Image copyright",
 "body": "Taking photos from Google Images breaks copyright. Use the client's real photos or free stock (Unsplash, Pexels), and compress before uploading (WebP, around 200 KB)."
}
```

## H – Hands-on
**Worked example.** A salon homepage: Hero "Bridal makeup in Pune, 8 years' experience" + a "Book on WhatsApp" button → 4 service cards → a 6-photo gallery → 3 reviews → map + hours.

**Your turn.**
1. Install an Astra/Kadence theme and Elementor (free) on your practice site.
2. Set global colours and fonts (Site Settings).
3. Build a 5-section homepage, then check mobile view and fix 3 things.

## J – Summary
- Theme: light, updated, responsive; never nulled themes.
- Elementor: container → columns → widgets → style → responsive.
- Homepage: hero, services, proof, testimonials, FAQ, contact.
- 2-3 colours, 1-2 fonts, consistent spacing, mobile check; legal, compressed images.
## O – What's next
Next lesson: **Mini project**: a 5-page website for a local business. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Themes + Elementor**

- Theme: Astra / Kadence / GeneratePress / Hello
- Nulled theme kabhi nahi
- Container → columns → widgets
- Global colors + fonts
- Hero → Services → Proof → Reviews → FAQ → Contact
- Mobile check · images compress (WebP)
===cheat-en===
**Themes + Elementor**

- Theme: Astra / Kadence / GeneratePress / Hello
- Never nulled themes
- Container → columns → widgets
- Global colours + fonts
- Hero → Services → Proof → Reviews → FAQ → Contact
- Mobile check · compress images (WebP)
===questions===
Q: Client site ke liye kaunsa theme choice sabse sahi hai? || Which theme choice is best for a client site?
- Free mein mila nulled premium theme || A nulled premium theme found for free
* Halka, updated theme official source se || A light, updated theme from an official source
- 40 plugins bundled wala theme || A theme bundling 40 plugins
> Nulled themes mein malware ho sakta hai; bhaari themes site slow karte hain. || Nulled themes can contain malware; heavy themes slow the site.

Q: Elementor mein layout ka sahi order? || The right layout order in Elementor?
* Container → columns → widgets || Container → columns → widgets
- Widgets → theme → plugin || Widgets → theme → plugin
- Menu → footer → header || Menu → footer → header
> Pehle bada dabba, phir khaane, phir cheezein. || The big box first, then compartments, then items.

Q: Website ke liye photos kahan se lena sahi hai? || Where is it right to get website photos from?
- Google Images se kuch bhi || Anything from Google Images
* Client ki apni photos ya Unsplash/Pexels || The client's own photos or Unsplash/Pexels
- Competitor ki website se || A competitor's website
> Copyright ka dhyan; free stock ya apni photos. || Respect copyright: free stock or your own photos.

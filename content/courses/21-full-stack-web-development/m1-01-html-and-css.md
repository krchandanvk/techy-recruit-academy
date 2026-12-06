---
title: HTML aur CSS: web page ki neev
type: text
minutes: 15
free: true
---
===hi===
## S – Story: pehla page, pehla client
Bhopal ki Sana ne YouTube se HTML-CSS seekha aur apne papa ki stationery dukaan ka ek page banaya: naam, timing, map aur WhatsApp button. Do hafte mein 30 naye customers ne kaha "website pe dekha". Har website, chahe kitni badi ho, isi HTML aur CSS ki neev pe khadi hai.

**Is lesson ke baad aap HTML ka structure, semantic tags, forms, CSS selectors, box model, Flexbox, Grid aur responsive design (media queries) seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Full-stack seekhna hai, seedha React se shuru karun?"},
  {"character": "guru", "mood": "explaining", "say": "React bhi aakhir mein HTML aur CSS hi banata hai. Neev pehle."},
  {"character": "chintu", "mood": "surprised", "say": "Kitne din lagenge?"},
  {"character": "guru", "mood": "happy", "say": "2-3 hafte roz practice. Phir har page aap bana sakte ho."}
 ]
}
```

## A – Analogy: ghar banana
HTML ghar ka dhaancha hai (deewarein, kamre, darwaze). CSS paint, furniture aur sajavat hai. JavaScript bijli hai: switch dabao, pankha chale. Is lesson mein dhaancha aur sajavat.

## M – Chunk 1: HTML structure aur semantic tags
```html
<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sharma Stationery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header><h1>Sharma Stationery</h1><nav><a href="#contact">Contact</a></nav></header>
  <main>
    <section>
      <h2>Hum kya bechte hain</h2>
      <ul><li>Notebooks</li><li>Pens</li></ul>
      <img src="shop.jpg" alt="Dukaan ka front">
    </section>
  </main>
  <footer id="contact">📞 98xxxxxx10</footer>
</body>
</html>
```
Semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`) se SEO aur accessibility dono behtar. Har `img` pe `alt` likho.

## M – Chunk 2: Forms
```html
<form>
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <label for="msg">Message</label>
  <textarea id="msg" rows="4"></textarea>
  <button type="submit">Bhejo</button>
</form>
```
`type="email"`, `required`, `minlength` jaise attributes browser mein basic validation dete hain (server pe bhi validate karna zaroori).

## M – Chunk 3: CSS basics aur box model
```css
body { font-family: system-ui, sans-serif; margin: 0; color: #222; }
h1 { font-size: 2rem; }
.btn { background: #1e2148; color: white; padding: 12px 20px; border-radius: 8px; }
#contact { text-align: center; }
```
| Selector | Kis pe |
|---|---|
| `p` | Saare p tags |
| `.btn` | class="btn" |
| `#contact` | id="contact" |
| `nav a` | nav ke andar ke links |
| `a:hover` | Mouse upar ho tab |

**Box model:** content → padding → border → margin. `box-sizing: border-box;` lagao taaki width mein padding shaamil rahe.

## M – Chunk 4: Flexbox, Grid aur responsive
```css
.navbar { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cards  { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }

@media (max-width: 600px) {
  .navbar { flex-direction: column; }
}
```

```mindmap
{
 "center": "Layout tools",
 "branches": [
  {"label": "Flexbox", "children": ["Ek line (row / column)", "Navbar, buttons"]},
  {"label": "Grid", "children": ["Rows + columns", "Cards, page layout"]},
  {"label": "Responsive", "children": ["Mobile-first", "@media queries"]},
  {"label": "Units", "children": ["rem, %, vw", "px kam"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Design / sketch dekho", "kind": "start"},
  {"id": "b", "label": "Semantic HTML structure likho"},
  {"id": "c", "label": "Mobile ke liye CSS pehle"},
  {"id": "d", "label": "Bade screen ke liye @media"},
  {"id": "e", "label": "Browser DevTools mein test", "kind": "end"}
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
 "kind": "tip",
 "title": "DevTools aapka best dost",
 "body": "Chrome mein right-click → Inspect. Yahan kisi bhi element ka HTML / CSS live badal ke dekh sakte ho, mobile view (device toolbar) check kar sakte ho. India mein zyada users mobile pe hain: hamesha mobile-first socho."
}
```

## H – Haath se karo
**Worked example.** Ek "link-in-bio" page: profile photo, naam, 4 buttons (Instagram, WhatsApp, Portfolio, Email). Flexbox `flex-direction: column`, buttons full width, mobile pe achha dikhe.

**Aapki baari.**
1. VS Code install karo, "Live Server" extension lagao.
2. Apni ya kisi local dukaan ki ek page website banao: header, services (Grid cards), contact form, footer.
3. Mobile aur desktop dono pe DevTools se check karo.
4. Code GitHub pe daalo (agle module mein Git detail mein).

## J – Summary
- HTML = structure; semantic tags; alt text; forms with validation attributes.
- CSS selectors, box model (border-box).
- Flexbox (ek disha), Grid (rows + columns), mobile-first media queries.
- DevTools se debug aur mobile view test.
## O – Aage kya
Agla module: **JavaScript**.
===en===
## S – Story: the first page, the first client
Sana from Bhopal learned HTML-CSS from YouTube and built a page for her father's stationery shop: name, hours, map and a WhatsApp button. Within two weeks, 30 new customers said "we saw your website". Every website, however big, stands on this foundation of HTML and CSS.

**After this lesson you'll know HTML structure, semantic tags, forms, CSS selectors, the box model, Flexbox, Grid and responsive design (media queries).**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I want to learn full-stack. Should I start straight with React?"},
  {"character": "guru", "mood": "explaining", "say": "React produces HTML and CSS in the end too. Foundation first."},
  {"character": "chintu", "mood": "surprised", "say": "How long will it take?"},
  {"character": "guru", "mood": "happy", "say": "2-3 weeks of daily practice. Then you can build any page."}
 ]
}
```

## A – Analogy: building a house
HTML is the structure of the house (walls, rooms, doors). CSS is the paint, furniture and decoration. JavaScript is the electricity: press a switch and the fan runs. This lesson covers the structure and decoration.

## M – Chunk 1: HTML structure and semantic tags
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sharma Stationery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header><h1>Sharma Stationery</h1><nav><a href="#contact">Contact</a></nav></header>
  <main>
    <section>
      <h2>What we sell</h2>
      <ul><li>Notebooks</li><li>Pens</li></ul>
      <img src="shop.jpg" alt="The shop front">
    </section>
  </main>
  <footer id="contact">📞 98xxxxxx10</footer>
</body>
</html>
```
Semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`) improve both SEO and accessibility. Write `alt` on every `img`.

## M – Chunk 2: Forms
```html
<form>
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <label for="msg">Message</label>
  <textarea id="msg" rows="4"></textarea>
  <button type="submit">Send</button>
</form>
```
Attributes like `type="email"`, `required` and `minlength` give basic validation in the browser (validating on the server is also essential).

## M – Chunk 3: CSS basics and the box model
```css
body { font-family: system-ui, sans-serif; margin: 0; color: #222; }
h1 { font-size: 2rem; }
.btn { background: #1e2148; color: white; padding: 12px 20px; border-radius: 8px; }
#contact { text-align: center; }
```
| Selector | Targets |
|---|---|
| `p` | All p tags |
| `.btn` | class="btn" |
| `#contact` | id="contact" |
| `nav a` | Links inside nav |
| `a:hover` | When the mouse is over it |

**Box model:** content → padding → border → margin. Use `box-sizing: border-box;` so the width includes padding.

## M – Chunk 4: Flexbox, Grid and responsive design
```css
.navbar { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cards  { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }

@media (max-width: 600px) {
  .navbar { flex-direction: column; }
}
```

```mindmap
{
 "center": "Layout tools",
 "branches": [
  {"label": "Flexbox", "children": ["One line (row / column)", "Navbars, buttons"]},
  {"label": "Grid", "children": ["Rows + columns", "Cards, page layout"]},
  {"label": "Responsive", "children": ["Mobile-first", "@media queries"]},
  {"label": "Units", "children": ["rem, %, vw", "Less px"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Look at the design / sketch", "kind": "start"},
  {"id": "b", "label": "Write the semantic HTML structure"},
  {"id": "c", "label": "CSS for mobile first"},
  {"id": "d", "label": "@media for bigger screens"},
  {"id": "e", "label": "Test in browser DevTools", "kind": "end"}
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
 "kind": "tip",
 "title": "DevTools is your best friend",
 "body": "In Chrome, right-click → Inspect. You can change any element's HTML / CSS live and check the mobile view (device toolbar). Most users in India are on mobile: always think mobile-first."
}
```

## H – Hands-on
**Worked example.** A "link-in-bio" page: profile photo, name, 4 buttons (Instagram, WhatsApp, Portfolio, Email). Flexbox with `flex-direction: column`, full-width buttons, good on mobile.

**Your turn.**
1. Install VS Code and add the "Live Server" extension.
2. Build a one-page website for yourself or a local shop: header, services (Grid cards), contact form, footer.
3. Check it on mobile and desktop with DevTools.
4. Put the code on GitHub (Git in detail in the next module).

## J – Summary
- HTML = structure; semantic tags; alt text; forms with validation attributes.
- CSS selectors, the box model (border-box).
- Flexbox (one direction), Grid (rows + columns), mobile-first media queries.
- Debug and test the mobile view with DevTools.
## O – What's next
Next module: **JavaScript**.
===cheat-hi===
**HTML + CSS**

- header · nav · main · section · footer · img alt
- form · label · input type="email" required
- .class · #id · nav a · :hover
- content → padding → border → margin · border-box
- flex (ek line) · grid (rows + cols) · @media mobile-first
===cheat-en===
**HTML + CSS**

- header · nav · main · section · footer · img alt
- form · label · input type="email" required
- .class · #id · nav a · :hover
- content → padding → border → margin · border-box
- flex (one line) · grid (rows + cols) · @media mobile-first
===questions===
Q: Navbar mein items ek line mein, beech mein barabar gap ke liye? || To lay out navbar items in one line with even spacing?
* display: flex; justify-content: space-between || display: flex; justify-content: space-between
- display: none || display: none
- position: absolute || position: absolute
> Flexbox ek disha mein items arrange karta hai. || Flexbox arranges items in one direction.

Q: Box model ka sahi order (andar se bahar)? || The correct box-model order (inside out)?
- margin → border → padding → content || margin → border → padding → content
* content → padding → border → margin || content → padding → border → margin
- padding → content → margin → border || padding → content → margin → border
> Padding andar ka gap, margin bahar ka. || Padding is the inner gap, margin the outer one.

Q: img tag pe alt kyun likhte hain? || Why write alt on an img tag?
- Image tez load ho || So the image loads faster
* Screen reader aur SEO ke liye; image na dikhe to text dikhe || For screen readers and SEO; shows text if the image doesn't load
- Image ka size badalne ke liye || To change the image size
> alt accessibility aur search dono ke liye zaroori. || alt matters for both accessibility and search.

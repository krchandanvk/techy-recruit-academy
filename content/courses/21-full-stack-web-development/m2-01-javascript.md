---
title: JavaScript: page ko zinda banana
type: text
minutes: 17
free: false
---
===hi===
## S – Story: form jo kuch karta hi nahi tha
Rahul ne sundar contact form banaya, par "Submit" dabane pe kuch nahi hota tha: na error, na message. Usne JavaScript joda: khaali field pe laal message, sahi hone pe "Shukriya!" aur data server ko. Website ab kaam karne lagi. JavaScript hi woh language hai jo browser mein bhi chalti hai aur (Node.js se) server pe bhi.

**Is lesson ke baad aap variables, data types, functions, arrays / objects aur unke methods, DOM manipulation, events, fetch aur async / await seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "HTML-CSS se page ban gaya, ab JavaScript kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Click pe kuch ho, data aaye-jaaye, page badle: yeh sab JS karta hai."},
  {"character": "chintu", "mood": "surprised", "say": "Aur server pe bhi?"},
  {"character": "guru", "mood": "happy", "say": "Haan, Node.js se. Ek language, poora stack."}
 ]
}
```

## A – Analogy: ghar ki bijli
HTML-CSS ghar aur sajavat; JavaScript wiring aur switches: button dabao to light jale, darwaza khule to bell baje. Events aur actions.

## M – Chunk 1: Basics
```js
const name = "Asha";        // badlega nahi
let count = 0;              // badal sakta hai
const price = 499;
const isMember = true;
const tags = ["html", "css", "js"];
const user = { name: "Asha", city: "Pune", age: 22 };

function gst(amount, rate = 18) {
  return amount + (amount * rate) / 100;
}
const double = (n) => n * 2;          // arrow function

if (count === 0) console.log(`Hello ${name}`);   // template string
for (const t of tags) console.log(t);
```
`===` use karo (type bhi check), `==` nahi. `var` ki jagah `let` / `const`.

## M – Chunk 2: Arrays aur objects ke methods
```js
const products = [
  { name: "Pen", price: 20, stock: 100 },
  { name: "Bag", price: 899, stock: 0 },
  { name: "Book", price: 250, stock: 12 },
];
const names = products.map((p) => p.name);                 // ["Pen","Bag","Book"]
const inStock = products.filter((p) => p.stock > 0);
const total = products.reduce((sum, p) => sum + p.price, 0);
const bag = products.find((p) => p.name === "Bag");
const { city, age } = user;                                 // destructuring
const updated = { ...user, city: "Mumbai" };                // spread
```

## M – Chunk 3: DOM aur events
```js
const form = document.querySelector("#contact-form");
const msg = document.querySelector("#msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!email.includes("@")) {
    msg.textContent = "Sahi email likho";
    msg.classList.add("error");
    return;
  }
  msg.textContent = "Shukriya! Hum jaldi sampark karenge.";
});
```
| Kaam | Code |
|---|---|
| Element chuno | document.querySelector(".card") |
| Text badlo | el.textContent = "..." |
| Class jodo / hatao | el.classList.add / remove / toggle |
| Naya element | document.createElement("li") + append |
| Event | el.addEventListener("click", fn) |

## M – Chunk 4: fetch aur async / await
```js
async function loadJobs() {
  try {
    const res = await fetch("https://api.example.com/jobs");
    if (!res.ok) throw new Error("Server error " + res.status);
    const jobs = await res.json();
    render(jobs);
  } catch (err) {
    console.error(err);
    showError("Jobs load nahi hue, dobara try karo");
  }
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User click / page load (event)", "kind": "start"},
  {"id": "b", "label": "fetch se API request (async)"},
  {"id": "c", "label": "await response → JSON"},
  {"id": "d", "label": "DOM update: list / message dikhao"},
  {"id": "e", "label": "Error ho to try / catch se friendly message", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```mindmap
{
 "center": "JavaScript core",
 "branches": [
  {"label": "Language", "children": ["let / const", "functions, arrow", "=== not =="]},
  {"label": "Data", "children": ["map, filter, reduce", "destructuring, spread"]},
  {"label": "Browser", "children": ["querySelector", "addEventListener"]},
  {"label": "Async", "children": ["fetch", "async / await, try / catch"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "innerHTML aur user input",
 "body": "User ka likha text innerHTML se page pe mat daalo; koi script inject kar sakta hai (XSS). Text ke liye textContent use karo. Browser ki JavaScript mein kabhi API keys ya passwords mat rakho: page ka code koi bhi dekh sakta hai."
}
```

## H – Haath se karo
**Worked example.** "Todo list": input + Add button → `li` banake list mein jodo, click pe `classList.toggle("done")`, delete button se `remove()`, aur `localStorage` mein save taaki refresh pe bhi rahe.

**Aapki baari.**
1. Todo app banao (add, done, delete, localStorage).
2. Products array pe map / filter / reduce se: naam ki list, in-stock items, total value.
3. Ek free public API (jaise jsonplaceholder.typicode.com/users) se data fetch karke cards banao.
4. Contact form mein JS validation jodo.

## J – Summary
- let / const, functions, arrow functions, template strings, ===.
- Arrays: map, filter, reduce, find; objects: destructuring, spread.
- DOM: querySelector, textContent, classList, createElement; events.
- fetch + async / await + try / catch; textContent (XSS se bachao), browser mein secrets nahi.
## O – Aage kya
Agla module: **Git**.
===en===
## S – Story: the form that did nothing
Rahul built a beautiful contact form, but clicking "Submit" did nothing: no error, no message. He added JavaScript: a red message for empty fields, "Thank you!" when valid, and the data sent to the server. Now the website worked. JavaScript is the language that runs in the browser and (with Node.js) on the server too.

**After this lesson you'll know variables, data types, functions, arrays / objects and their methods, DOM manipulation, events, fetch and async / await.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "HTML-CSS built the page, so why JavaScript?"},
  {"character": "guru", "mood": "explaining", "say": "Something happening on click, data coming and going, the page changing: JS does all that."},
  {"character": "chintu", "mood": "surprised", "say": "And on the server too?"},
  {"character": "guru", "mood": "happy", "say": "Yes, with Node.js. One language, the whole stack."}
 ]
}
```

## A – Analogy: a house's electricity
HTML-CSS is the house and decoration; JavaScript is the wiring and switches: press a button and the light comes on, open the door and the bell rings. Events and actions.

## M – Chunk 1: Basics
```js
const name = "Asha";        // won't change
let count = 0;              // can change
const price = 499;
const isMember = true;
const tags = ["html", "css", "js"];
const user = { name: "Asha", city: "Pune", age: 22 };

function gst(amount, rate = 18) {
  return amount + (amount * rate) / 100;
}
const double = (n) => n * 2;          // arrow function

if (count === 0) console.log(`Hello ${name}`);   // template string
for (const t of tags) console.log(t);
```
Use `===` (it checks the type too), not `==`. `let` / `const` instead of `var`.

## M – Chunk 2: Array and object methods
```js
const products = [
  { name: "Pen", price: 20, stock: 100 },
  { name: "Bag", price: 899, stock: 0 },
  { name: "Book", price: 250, stock: 12 },
];
const names = products.map((p) => p.name);                 // ["Pen","Bag","Book"]
const inStock = products.filter((p) => p.stock > 0);
const total = products.reduce((sum, p) => sum + p.price, 0);
const bag = products.find((p) => p.name === "Bag");
const { city, age } = user;                                 // destructuring
const updated = { ...user, city: "Mumbai" };                // spread
```

## M – Chunk 3: The DOM and events
```js
const form = document.querySelector("#contact-form");
const msg = document.querySelector("#msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!email.includes("@")) {
    msg.textContent = "Enter a valid email";
    msg.classList.add("error");
    return;
  }
  msg.textContent = "Thank you! We'll be in touch soon.";
});
```
| Task | Code |
|---|---|
| Select an element | document.querySelector(".card") |
| Change text | el.textContent = "..." |
| Add / remove a class | el.classList.add / remove / toggle |
| A new element | document.createElement("li") + append |
| Event | el.addEventListener("click", fn) |

## M – Chunk 4: fetch and async / await
```js
async function loadJobs() {
  try {
    const res = await fetch("https://api.example.com/jobs");
    if (!res.ok) throw new Error("Server error " + res.status);
    const jobs = await res.json();
    render(jobs);
  } catch (err) {
    console.error(err);
    showError("Jobs didn't load, please try again");
  }
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User click / page load (event)", "kind": "start"},
  {"id": "b", "label": "An API request with fetch (async)"},
  {"id": "c", "label": "await the response → JSON"},
  {"id": "d", "label": "Update the DOM: show a list / message"},
  {"id": "e", "label": "On error, a friendly message via try / catch", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```mindmap
{
 "center": "JavaScript core",
 "branches": [
  {"label": "Language", "children": ["let / const", "functions, arrows", "=== not =="]},
  {"label": "Data", "children": ["map, filter, reduce", "destructuring, spread"]},
  {"label": "Browser", "children": ["querySelector", "addEventListener"]},
  {"label": "Async", "children": ["fetch", "async / await, try / catch"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "innerHTML and user input",
 "body": "Don't put user-typed text on the page with innerHTML; someone could inject a script (XSS). Use textContent for text. Never keep API keys or passwords in browser JavaScript: anyone can see a page's code."
}
```

## H – Hands-on
**Worked example.** A "todo list": input + Add button → create an `li` and add it to the list, `classList.toggle("done")` on click, `remove()` with a delete button, and save to `localStorage` so it survives a refresh.

**Your turn.**
1. Build a todo app (add, done, delete, localStorage).
2. On a products array, use map / filter / reduce for: the list of names, in-stock items, total value.
3. Fetch data from a free public API (such as jsonplaceholder.typicode.com/users) and build cards.
4. Add JS validation to your contact form.

## J – Summary
- let / const, functions, arrow functions, template strings, ===.
- Arrays: map, filter, reduce, find; objects: destructuring, spread.
- DOM: querySelector, textContent, classList, createElement; events.
- fetch + async / await + try / catch; textContent (prevents XSS), no secrets in the browser.
## O – What's next
Next module: **Git**.
===cheat-hi===
**JavaScript**

- const / let · === · arrow fn · `${x}`
- map · filter · reduce · find · {...obj}
- querySelector · textContent · classList · addEventListener
- async / await · fetch · try / catch
- textContent (XSS safe) · browser mein secrets nahi
===cheat-en===
**JavaScript**

- const / let · === · arrow fn · `${x}`
- map · filter · reduce · find · {...obj}
- querySelector · textContent · classList · addEventListener
- async / await · fetch · try / catch
- textContent (XSS-safe) · no secrets in the browser
===questions===
Q: Price array ka total nikaalne ke liye? || To total a price array?
- map || map
- filter || filter
* reduce || reduce
> reduce saare items ko ek value mein jodta hai. || reduce combines all items into one value.

Q: Form submit pe page reload rokne ke liye? || To stop the page reloading on form submit?
* e.preventDefault() || e.preventDefault()
- e.stop() || e.stop()
- return true || return true
> preventDefault browser ka default action rokta hai. || preventDefault stops the browser's default action.

Q: User ka text page pe dikhane ka safe tareeka? || The safe way to show a user's text on the page?
- innerHTML || innerHTML
* textContent || textContent
- eval() || eval()
> textContent HTML / script ko text ki tarah dikhata hai, chalata nahi. || textContent shows HTML / scripts as text without running them.

---
title: React: components se UI banana
type: text
minutes: 17
free: false
---
===hi===
## S – Story: 50 job cards, ek component
Priya ko job portal ke liye 50 job cards banane the. Plain JS mein har card ka HTML, filter pe sab dobara banana: code uljha. React mein ek `JobCard` component banaya aur data se 50 baar render; filter badla to React ne sirf zaroori hissa update kiya. India mein frontend jobs mein React sabse zyada maangi jaane wali library hai.

**Is lesson ke baad aap components, JSX, props, state (useState), lists aur keys, events, forms, useEffect se data fetch, aur React Router ka basic idea seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "JavaScript se kaam chal raha hai, React kyun?"},
  {"character": "guru", "mood": "explaining", "say": "Bade app mein UI ko chhote, reusable tukdon mein todna padta hai. Wahi components."},
  {"character": "chintu", "mood": "surprised", "say": "Aur data badle to?"},
  {"character": "guru", "mood": "happy", "say": "State badlo, React UI khud update karega."}
 ]
}
```

## A – Analogy: LEGO blocks
LEGO ke chhote blocks jod ke ghar, car, kuch bhi. React components LEGO blocks hain: Navbar, JobCard, Footer; jodo to poora app.

## M – Chunk 1: Setup, components aur JSX
```bash
npm create vite@latest jobs-ui -- --template react
cd jobs-ui && npm install && npm run dev
```
```jsx
function JobCard({ title, company, city, salary }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{company} · {city}</p>
      {salary && <p>₹{salary} LPA</p>}
    </article>
  );
}

export default function App() {
  return <JobCard title="Frontend Intern" company="Acme" city="Pune" salary={4} />;
}
```
JSX = JavaScript ke andar HTML jaisa likhna; `class` ki jagah `className`, `{}` mein JS.

## M – Chunk 2: State, events aur lists
```jsx
import { useState } from "react";

export default function Jobs({ jobs }) {
  const [query, setQuery] = useState("");
  const filtered = jobs.filter((j) => j.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jobs" />
      <p>{filtered.length} jobs</p>
      {filtered.map((j) => (
        <JobCard key={j.id} {...j} />
      ))}
    </>
  );
}
```
| Concept | Matlab |
|---|---|
| Props | Parent se child ko data (read-only) |
| State | Component ka apna badalne wala data |
| key | List ke har item ki unique ID |
| Controlled input | Input ki value state se |

## M – Chunk 3: useEffect se data fetch
```jsx
import { useEffect, useState } from "react";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setJobs)
      .catch(() => setError("Jobs load nahi hue"))
      .finally(() => setLoading(false));
  }, []);   // [] = sirf pehli baar

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  return jobs.map((j) => <JobCard key={j.id} {...j} />);
}
```

## M – Chunk 4: Routing aur structure
```mindmap
{
 "center": "React app",
 "branches": [
  {"label": "Pages", "children": ["Home, Jobs, Job detail", "React Router"]},
  {"label": "Components", "children": ["Navbar, JobCard, Form", "Reusable"]},
  {"label": "State", "children": ["useState (local)", "Context (global: user)"]},
  {"label": "Data", "children": ["useEffect + fetch", "Loading / error states"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "UI ko components mein todo", "kind": "start"},
  {"id": "b", "label": "Static version: props se"},
  {"id": "c", "label": "Kya state hai? (search, list, form)"},
  {"id": "d", "label": "Events se state update"},
  {"id": "e", "label": "API se data (useEffect) + loading / error", "kind": "end"}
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
 "title": "State seedha mat badlo",
 "body": "jobs.push(x) se React ko pata nahi chalta. Hamesha nayi copy do: setJobs([...jobs, x]). List mein index ko key mat banao agar items add / delete hote hain; database ki id use karo. Next.js React ka popular framework hai: routing aur server rendering ke saath; React pakka hone ke baad seekho."
}
```

## H – Haath se karo
**Worked example.** Vite React app → `jobs.json` mein 10 dummy jobs → `JobCard` component → search input (state) → city dropdown filter → "Apply" button pe `alert` ki jagah ek chhota message state.

**Aapki baari.**
1. Vite se React app banao.
2. JobCard, JobList, SearchBar components banao; 10 jobs ka dummy data.
3. Search + city filter + "saved jobs" (state mein) jodo.
4. React Router se 2 pages: /jobs aur /jobs/:id (detail).

## J – Summary
- Components + JSX (className, {} mein JS); Vite se setup.
- Props (parent → child), state (useState), events, lists with key.
- useEffect + fetch with loading / error states.
- React Router; state ki nayi copy do; Next.js baad mein.
## O – Aage kya
Agla module: **Node.js + Express**: apna backend.
===en===
## S – Story: 50 job cards, one component
Priya had to build 50 job cards for a job portal. In plain JS: the HTML for every card, rebuilding them all on each filter: messy code. In React she made one `JobCard` component and rendered it 50 times from data; when the filter changed, React updated only the parts that needed it. React is the most requested library in frontend jobs in India.

**After this lesson you'll know components, JSX, props, state (useState), lists and keys, events, forms, fetching data with useEffect, and the basic idea of React Router.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "JavaScript does the job, so why React?"},
  {"character": "guru", "mood": "explaining", "say": "In a big app you have to break the UI into small reusable pieces. Those are components."},
  {"character": "chintu", "mood": "surprised", "say": "And when data changes?"},
  {"character": "guru", "mood": "happy", "say": "Change the state, and React updates the UI itself."}
 ]
}
```

## A – Analogy: LEGO blocks
Join small LEGO blocks to make a house, a car, anything. React components are LEGO blocks: Navbar, JobCard, Footer; put them together and you have the whole app.

## M – Chunk 1: Setup, components and JSX
```bash
npm create vite@latest jobs-ui -- --template react
cd jobs-ui && npm install && npm run dev
```
```jsx
function JobCard({ title, company, city, salary }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{company} · {city}</p>
      {salary && <p>₹{salary} LPA</p>}
    </article>
  );
}

export default function App() {
  return <JobCard title="Frontend Intern" company="Acme" city="Pune" salary={4} />;
}
```
JSX = writing HTML-like markup inside JavaScript; `className` instead of `class`, JS inside `{}`.

## M – Chunk 2: State, events and lists
```jsx
import { useState } from "react";

export default function Jobs({ jobs }) {
  const [query, setQuery] = useState("");
  const filtered = jobs.filter((j) => j.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jobs" />
      <p>{filtered.length} jobs</p>
      {filtered.map((j) => (
        <JobCard key={j.id} {...j} />
      ))}
    </>
  );
}
```
| Concept | Meaning |
|---|---|
| Props | Data from parent to child (read-only) |
| State | A component's own changing data |
| key | A unique ID for each item in a list |
| Controlled input | The input's value comes from state |

## M – Chunk 3: Fetching data with useEffect
```jsx
import { useEffect, useState } from "react";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setJobs)
      .catch(() => setError("Jobs didn't load"))
      .finally(() => setLoading(false));
  }, []);   // [] = only the first time

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  return jobs.map((j) => <JobCard key={j.id} {...j} />);
}
```

## M – Chunk 4: Routing and structure
```mindmap
{
 "center": "A React app",
 "branches": [
  {"label": "Pages", "children": ["Home, Jobs, Job detail", "React Router"]},
  {"label": "Components", "children": ["Navbar, JobCard, Form", "Reusable"]},
  {"label": "State", "children": ["useState (local)", "Context (global: user)"]},
  {"label": "Data", "children": ["useEffect + fetch", "Loading / error states"]}
 ]
}
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Break the UI into components", "kind": "start"},
  {"id": "b", "label": "A static version: with props"},
  {"id": "c", "label": "What is state? (search, list, form)"},
  {"id": "d", "label": "Update state from events"},
  {"id": "e", "label": "Data from the API (useEffect) + loading / error", "kind": "end"}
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
 "title": "Don't mutate state directly",
 "body": "React doesn't notice jobs.push(x). Always pass a new copy: setJobs([...jobs, x]). Don't use the index as the key if items are added / deleted; use the database id. Next.js is a popular React framework with routing and server rendering; learn it once React is solid."
}
```

## H – Hands-on
**Worked example.** A Vite React app → 10 dummy jobs in `jobs.json` → a `JobCard` component → a search input (state) → a city dropdown filter → a short message in state on the "Apply" button instead of an `alert`.

**Your turn.**
1. Create a React app with Vite.
2. Build JobCard, JobList and SearchBar components; dummy data for 10 jobs.
3. Add search + a city filter + "saved jobs" (in state).
4. Use React Router for 2 pages: /jobs and /jobs/:id (detail).

## J – Summary
- Components + JSX (className, JS inside {}); set up with Vite.
- Props (parent → child), state (useState), events, lists with keys.
- useEffect + fetch with loading / error states.
- React Router; pass a new copy of state; Next.js later.
## O – What's next
Next module: **Node.js + Express**: your own backend.
===cheat-hi===
**React**

- npm create vite@latest · component = function → JSX
- className · {js} · props (read-only)
- const [x, setX] = useState() · setX(nayi copy)
- list.map → key={id}
- useEffect(() => fetch…, []) · loading / error · React Router
===cheat-en===
**React**

- npm create vite@latest · component = function → JSX
- className · {js} · props (read-only)
- const [x, setX] = useState() · setX(new copy)
- list.map → key={id}
- useEffect(() => fetch…, []) · loading / error · React Router
===questions===
Q: Parent se child component ko data kaise jaata hai? || How does data go from a parent to a child component?
* Props se || Through props
- State se || Through state
- CSS se || Through CSS
> Props parent bhejta hai; child unhe badalta nahi. || The parent sends props; the child doesn't change them.

Q: List render karte waqt key kyun? || Why a key when rendering a list?
- Styling ke liye || For styling
* React har item ko pehchaan ke sahi update kare || So React can identify each item and update correctly
- Speed ke liye zaroori nahi || It's not needed
> Unique, stable key (jaise id) se React efficient update karta hai. || A unique, stable key (like an id) lets React update efficiently.

Q: useEffect(() => {...}, []) kab chalta hai? || When does useEffect(() => {...}, []) run?
- Har render pe || On every render
* Sirf pehli baar component dikhne pe || Only when the component first appears
- Kabhi nahi || Never
> Khaali dependency array = sirf mount pe. || An empty dependency array = only on mount.

---
title: Node.js + Express: apna backend API
type: text
minutes: 16
free: false
---
===hi===
## S – Story: frontend tha, data kahan rakhein?
Kabir ka React job portal sundar tha, par jobs ek JSON file mein hardcoded thi. Naya job daalne ke liye code badalna padta. Usne Node.js + Express mein ek API banayi: `GET /api/jobs`, `POST /api/jobs`. Ab admin form se job daalta hai, sab users ko turant dikhti hai. Backend = data, rules aur security ka ghar.

**Is lesson ke baad aap Node.js aur npm, Express server, REST API design, routes aur HTTP methods, middleware, validation, error handling, environment variables aur CORS seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Backend matlab koi alag language seekhni hogi?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Node.js se wahi JavaScript server pe chalti hai."},
  {"character": "chintu", "mood": "surprised", "say": "Express kya hai?"},
  {"character": "guru", "mood": "happy", "say": "Node ka chhota framework: routes aur middleware aasaan."}
 ]
}
```

## A – Analogy: restaurant ka kitchen
Frontend dining hall hai jahan customer menu dekhta hai. Backend kitchen hai: order (request) aata hai, rules ke hisaab se khana banta hai (logic + database), aur waiter (API response) laata hai. Customer kitchen mein nahi ghusta.

## M – Chunk 1: Pehla Express server
```bash
mkdir jobs-api && cd jobs-api
npm init -y
npm install express cors dotenv
```
```js
// server.js
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL }));

let jobs = [{ id: 1, title: "Frontend Intern", city: "Pune" }];

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.get("/api/jobs", (req, res) => res.json(jobs));
app.get("/api/jobs/:id", (req, res) => {
  const job = jobs.find((j) => j.id === Number(req.params.id));
  if (!job) return res.status(404).json({ error: "Job not found" });
  res.json(job);
});

app.listen(process.env.PORT || 4000, () => console.log("API running"));
```
(`package.json` mein `"type": "module"` daalo import ke liye.)

## M – Chunk 2: REST API design
| Method | Route | Kaam | Success code |
|---|---|---|---|
| GET | /api/jobs | Saari jobs (filter: ?city=Pune) | 200 |
| GET | /api/jobs/:id | Ek job | 200 / 404 |
| POST | /api/jobs | Nayi job | 201 |
| PATCH | /api/jobs/:id | Update | 200 |
| DELETE | /api/jobs/:id | Hatao | 204 |

Nouns (jobs) URL mein, verbs HTTP method mein. Galat input → 400, login nahi → 401, permission nahi → 403.

## M – Chunk 3: Middleware, validation aur errors
```js
// Middleware: har request pe chalta hai
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.post("/api/jobs", (req, res) => {
  const { title, city } = req.body;
  if (!title || title.length < 3) return res.status(400).json({ error: "Title zaroori (3+ chars)" });
  const job = { id: Date.now(), title: title.trim(), city: city?.trim() || "Remote" };
  jobs.push(job);
  res.status(201).json(job);
});

// Error handler (aakhri mein)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Kuch galat hua" });
});
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Request: POST /api/jobs", "kind": "start"},
  {"id": "b", "label": "Middleware: JSON parse, CORS, logging"},
  {"id": "c", "label": "Auth check (agle module)"},
  {"id": "d", "label": "Validation: galat → 400"},
  {"id": "e", "label": "Database mein save"},
  {"id": "f", "label": "Response 201 + JSON", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 4: Project structure aur testing
```mindmap
{
 "center": "Backend structure",
 "branches": [
  {"label": "routes/", "children": ["jobs.js, auth.js"]},
  {"label": "controllers/", "children": ["Logic"]},
  {"label": "models/", "children": ["Database schema"]},
  {"label": "Config", "children": [".env (Git mein nahi)", ".env.example"]}
 ]
}
```
API test karo **Postman / Thunder Client** (VS Code) ya `curl` se:
```bash
curl -X POST http://localhost:4000/api/jobs -H "Content-Type: application/json" -d '{"title":"Backend Intern","city":"Bengaluru"}'
```

```callout
{
 "kind": "warning",
 "title": "Server pe hamesha validate karo",
 "body": "Frontend validation sirf user ki suvidha hai; koi bhi Postman se seedha API ko galat data bhej sakta hai. Har input server pe check karo. Error response mein andar ki detail (stack trace, SQL) mat dikhao. Secrets .env mein, CORS sirf apne frontend domain ke liye."
}
```

## H – Haath se karo
**Worked example.** Upar ka server chalao → Thunder Client se GET /api/jobs (200) → POST bina title (400) → POST sahi (201) → GET /api/jobs/999 (404).

**Aapki baari.**
1. Express API banao: jobs ke liye 5 REST routes (GET list, GET one, POST, PATCH, DELETE).
2. `?city=` query filter jodo.
3. Validation aur central error handler jodo.
4. React app ko is API se jodo (fetch + CORS).

## J – Summary
- Node.js = server pe JavaScript; npm; Express routes.
- REST: GET / POST / PATCH / DELETE; status codes 200, 201, 204, 400, 401, 403, 404, 500.
- Middleware, server-side validation, central error handler.
- Structure (routes, controllers, models), .env, CORS; Postman / curl se test.
## O – Aage kya
Agla module: **MongoDB / SQL**: data ko permanent save karna.
===en===
## S – Story: there was a frontend, but where to keep the data?
Kabir's React job portal looked great, but the jobs were hardcoded in a JSON file. Adding a new job meant changing the code. He built an API in Node.js + Express: `GET /api/jobs`, `POST /api/jobs`. Now an admin adds a job through a form and every user sees it instantly. The backend = the home of data, rules and security.

**After this lesson you'll know Node.js and npm, an Express server, REST API design, routes and HTTP methods, middleware, validation, error handling, environment variables and CORS.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Does backend mean learning a different language?"},
  {"character": "guru", "mood": "explaining", "say": "No. With Node.js the same JavaScript runs on the server."},
  {"character": "chintu", "mood": "surprised", "say": "What's Express?"},
  {"character": "guru", "mood": "happy", "say": "A small framework for Node: routes and middleware made easy."}
 ]
}
```

## A – Analogy: a restaurant kitchen
The frontend is the dining hall where the customer sees the menu. The backend is the kitchen: an order (request) comes in, food is made according to rules (logic + database), and the waiter brings it out (the API response). The customer doesn't walk into the kitchen.

## M – Chunk 1: A first Express server
```bash
mkdir jobs-api && cd jobs-api
npm init -y
npm install express cors dotenv
```
```js
// server.js
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL }));

let jobs = [{ id: 1, title: "Frontend Intern", city: "Pune" }];

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.get("/api/jobs", (req, res) => res.json(jobs));
app.get("/api/jobs/:id", (req, res) => {
  const job = jobs.find((j) => j.id === Number(req.params.id));
  if (!job) return res.status(404).json({ error: "Job not found" });
  res.json(job);
});

app.listen(process.env.PORT || 4000, () => console.log("API running"));
```
(Add `"type": "module"` to `package.json` for imports.)

## M – Chunk 2: REST API design
| Method | Route | Job | Success code |
|---|---|---|---|
| GET | /api/jobs | All jobs (filter: ?city=Pune) | 200 |
| GET | /api/jobs/:id | One job | 200 / 404 |
| POST | /api/jobs | A new job | 201 |
| PATCH | /api/jobs/:id | Update | 200 |
| DELETE | /api/jobs/:id | Remove | 204 |

Nouns (jobs) in the URL, verbs in the HTTP method. Bad input → 400, not logged in → 401, no permission → 403.

## M – Chunk 3: Middleware, validation and errors
```js
// Middleware: runs on every request
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.post("/api/jobs", (req, res) => {
  const { title, city } = req.body;
  if (!title || title.length < 3) return res.status(400).json({ error: "Title required (3+ chars)" });
  const job = { id: Date.now(), title: title.trim(), city: city?.trim() || "Remote" };
  jobs.push(job);
  res.status(201).json(job);
});

// Error handler (last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
```

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Request: POST /api/jobs", "kind": "start"},
  {"id": "b", "label": "Middleware: JSON parsing, CORS, logging"},
  {"id": "c", "label": "Auth check (next module)"},
  {"id": "d", "label": "Validation: bad → 400"},
  {"id": "e", "label": "Save to the database"},
  {"id": "f", "label": "Response 201 + JSON", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 4: Project structure and testing
```mindmap
{
 "center": "Backend structure",
 "branches": [
  {"label": "routes/", "children": ["jobs.js, auth.js"]},
  {"label": "controllers/", "children": ["Logic"]},
  {"label": "models/", "children": ["Database schema"]},
  {"label": "Config", "children": [".env (not in Git)", ".env.example"]}
 ]
}
```
Test the API with **Postman / Thunder Client** (VS Code) or `curl`:
```bash
curl -X POST http://localhost:4000/api/jobs -H "Content-Type: application/json" -d '{"title":"Backend Intern","city":"Bengaluru"}'
```

```callout
{
 "kind": "warning",
 "title": "Always validate on the server",
 "body": "Frontend validation is only a convenience for users; anyone can send bad data straight to the API with Postman. Check every input on the server. Don't expose internal details (stack traces, SQL) in error responses. Secrets in .env, CORS only for your own frontend domain."
}
```

## H – Hands-on
**Worked example.** Run the server above → GET /api/jobs in Thunder Client (200) → POST without a title (400) → a valid POST (201) → GET /api/jobs/999 (404).

**Your turn.**
1. Build an Express API: 5 REST routes for jobs (GET list, GET one, POST, PATCH, DELETE).
2. Add a `?city=` query filter.
3. Add validation and a central error handler.
4. Connect your React app to this API (fetch + CORS).

## J – Summary
- Node.js = JavaScript on the server; npm; Express routes.
- REST: GET / POST / PATCH / DELETE; status codes 200, 201, 204, 400, 401, 403, 404, 500.
- Middleware, server-side validation, a central error handler.
- Structure (routes, controllers, models), .env, CORS; test with Postman / curl.
## O – What's next
Next module: **MongoDB / SQL**: saving data permanently.
===cheat-hi===
**Node + Express**

- npm init · express.json() · cors · dotenv
- app.get / post / patch / delete("/api/x/:id")
- 200 · 201 · 204 · 400 · 401 · 403 · 404 · 500
- Middleware → validation → logic → response
- Server pe validate · .env · Postman / curl
===cheat-en===
**Node + Express**

- npm init · express.json() · cors · dotenv
- app.get / post / patch / delete("/api/x/:id")
- 200 · 201 · 204 · 400 · 401 · 403 · 404 · 500
- Middleware → validation → logic → response
- Validate on the server · .env · Postman / curl
===questions===
Q: Nayi job banane ke liye sahi REST method aur success code? || The right REST method and success code to create a new job?
* POST, 201 || POST, 201
- GET, 200 || GET, 200
- DELETE, 204 || DELETE, 204
> POST naya resource banata hai; 201 = Created. || POST creates a resource; 201 = Created.

Q: Galat / adhoora input pe server kya lautaye? || What should the server return for bad / incomplete input?
- 200 || 200
* 400 Bad Request || 400 Bad Request
- 500 || 500
> 400 = client ki galti; 500 = server ki galti. || 400 = the client's mistake; 500 = the server's.

Q: Frontend pe validation hai to server pe zaroori? || If there's frontend validation, is it needed on the server?
- Nahi || No
* Haan, koi bhi seedha API ko request bhej sakta hai || Yes, anyone can send requests straight to the API
- Sirf weekends pe || Only at weekends
> Server hi aakhri suraksha hai. || The server is the last line of defence.

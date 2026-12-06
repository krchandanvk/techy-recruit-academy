---
title: Deploy: app ko internet pe live karna
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "link bhejo" sun ke chup
Interview mein Neha se poochha: "Apna project dikhao." Usne laptop pe localhost chalaya; interviewer ne kaha "live link bhejo, team dekhegi." Link nahi tha. Agle hafte usne frontend Vercel pe, backend Render pe aur database Atlas pe daala. Ab har resume pe live link. Recruiter ke liye "live" = "kaam karta hai".

**Is lesson ke baad aap frontend aur backend deploy karna, environment variables, custom domain aur HTTPS, build errors debug karna, aur basic production checklist seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Mera app localhost pe perfect chal raha hai!"},
  {"character": "guru", "mood": "explaining", "say": "Localhost sirf aapke laptop pe hai. Duniya ko dikhana hai to deploy."},
  {"character": "chintu", "mood": "thinking", "say": "Server kharidna padega?"},
  {"character": "guru", "mood": "happy", "say": "Shuruaat free tiers se: Vercel, Render, Atlas."}
 ]
}
```

## A – Analogy: ghar ki rasoi se restaurant
Ghar pe khana bana lena ek baat; restaurant kholna matlab address (domain), license (HTTPS), kitchen ka setup (server) aur rozana chalana (monitoring). Deploy apni rasoi ko restaurant banana hai.

## M – Chunk 1: Kahan kya deploy karein
| Hissa | Free / sasta option | Note |
|---|---|---|
| React / static frontend | Vercel, Netlify, GitHub Pages | Git push = auto deploy |
| Node / Express API | Render, Railway, Fly.io | Free tier pe "sleep" ho sakta hai |
| Database | MongoDB Atlas, Supabase, Neon | Free tier limits |
| Full-stack Next.js | Vercel | Frontend + API ek saath |
| Files / images | Cloudinary, S3 | DB mein sirf URL |

Free tiers ki limits aur pricing badalti rehti hai; signup karte waqt check karo.

## M – Chunk 2: Deploy steps
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Code GitHub pe (secrets .gitignore mein)", "kind": "start"},
  {"id": "b", "label": "Backend: Render pe repo connect, start command, env vars"},
  {"id": "c", "label": "Database URL aur JWT_SECRET env vars mein"},
  {"id": "d", "label": "Frontend: Vercel pe repo, VITE_API_URL env var"},
  {"id": "e", "label": "CORS mein frontend ka live URL"},
  {"id": "f", "label": "Live test: signup, login, create job", "kind": "end"}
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
```js
// React (Vite) mein API URL env se
const API = import.meta.env.VITE_API_URL;   // .env: VITE_API_URL=https://jobs-api.onrender.com
```
Frontend env vars build ke waqt code mein chale jaate hain: unmein kabhi secret mat daalo, sirf public URLs.

## M – Chunk 3: Domain, HTTPS aur cookies
- Custom domain (jaise yourname.dev): registrar se lo, Vercel / Render mein add karo, DNS records (A / CNAME) set karo.
- HTTPS free (Let's Encrypt) Vercel / Render apne aap dete hain.
- Frontend aur backend alag domain pe ho to cookies ke liye `sameSite: "none"`, `secure: true` aur CORS mein `credentials: true` chahiye; ya dono ko same domain (api.yourname.dev) pe rakho.

## M – Chunk 4: Debug aur production checklist
```mindmap
{
 "center": "Deploy checklist",
 "branches": [
  {"label": "Config", "children": ["Saare env vars set", "NODE_ENV=production"]},
  {"label": "Security", "children": ["HTTPS", "CORS sirf apna domain", "Secrets repo mein nahi"]},
  {"label": "Reliability", "children": ["/health route", "Error logging", "DB backups"]},
  {"label": "UX", "children": ["Loading states", "404 page", "Mobile test"]}
 ]
}
```
| Problem | Aksar wajah |
|---|---|
| Build failed | Missing dependency, galat build command, Node version |
| 500 on live | Env var missing (DB URL, secret) → logs dekho |
| CORS error | Backend mein frontend ka URL allow nahi |
| Blank page (React) | Galat API URL / router ke liye rewrite missing |

```callout
{
 "kind": "tip",
 "title": "Logs pehle dekho",
 "body": "Vercel / Render dashboard mein build logs aur runtime logs hote hain: 90% problems wahan likhi hoti hain. Har deploy ke baad 5 minute ka smoke test: home page, signup, login, ek create, ek delete, mobile view."
}
```

## H – Hands-on
**Worked example.** Jobs API → Render (start: `node server.js`, env: MONGO_URI, JWT_SECRET, CLIENT_URL) → `https://jobs-api.onrender.com/api/health` pe `{ok:true}` → React → Vercel (env: VITE_API_URL) → live site pe login aur job create.

**Aapki baari.**
1. Backend ko Render / Railway pe deploy karo.
2. Frontend ko Vercel / Netlify pe deploy karo.
3. CORS aur cookies live pe theek karo; smoke test karo.
4. README mein live links aur screenshot jodo.

## J – Summary
- Frontend: Vercel / Netlify; backend: Render / Railway; DB: Atlas / Supabase / Neon.
- Env vars dashboard mein; frontend env mein secrets nahi.
- Domain + DNS, HTTPS, cross-domain cookies aur CORS.
- Logs se debug; production checklist aur smoke test.
## O – Aage kya
Agla module: **AI coding tools**: tez aur samajhdaari se code likhna.
===en===
## S – Story: silence at "send the link"
In an interview Neha was asked: "Show us your project." She ran it on localhost on her laptop; the interviewer said, "Send a live link, the team will look." There wasn't one. The next week she put the frontend on Vercel, the backend on Render and the database on Atlas. Now every resume has a live link. To a recruiter, "live" = "it works".

**After this lesson you'll be able to deploy a frontend and backend, use environment variables, set up a custom domain and HTTPS, debug build errors, and follow a basic production checklist.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "My app runs perfectly on localhost!"},
  {"character": "guru", "mood": "explaining", "say": "Localhost exists only on your laptop. To show the world, deploy."},
  {"character": "chintu", "mood": "thinking", "say": "Do I have to buy a server?"},
  {"character": "guru", "mood": "happy", "say": "Start with free tiers: Vercel, Render, Atlas."}
 ]
}
```

## A – Analogy: from a home kitchen to a restaurant
Cooking at home is one thing; opening a restaurant means an address (domain), a licence (HTTPS), a kitchen setup (server) and running it every day (monitoring). Deploying turns your kitchen into a restaurant.

## M – Chunk 1: What to deploy where
| Part | Free / cheap option | Note |
|---|---|---|
| React / static frontend | Vercel, Netlify, GitHub Pages | Git push = auto-deploy |
| Node / Express API | Render, Railway, Fly.io | Free tiers may "sleep" |
| Database | MongoDB Atlas, Supabase, Neon | Free-tier limits |
| Full-stack Next.js | Vercel | Frontend + API together |
| Files / images | Cloudinary, S3 | Only the URL in the DB |

Free-tier limits and pricing keep changing; check when you sign up.

## M – Chunk 2: Deploy steps
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Code on GitHub (secrets in .gitignore)", "kind": "start"},
  {"id": "b", "label": "Backend: connect the repo on Render, start command, env vars"},
  {"id": "c", "label": "Database URL and JWT_SECRET in env vars"},
  {"id": "d", "label": "Frontend: repo on Vercel, VITE_API_URL env var"},
  {"id": "e", "label": "The frontend's live URL in CORS"},
  {"id": "f", "label": "Live test: signup, login, create a job", "kind": "end"}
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
```js
// The API URL from env in React (Vite)
const API = import.meta.env.VITE_API_URL;   // .env: VITE_API_URL=https://jobs-api.onrender.com
```
Frontend env vars are baked into the code at build time: never put secrets in them, only public URLs.

## M – Chunk 3: Domains, HTTPS and cookies
- A custom domain (like yourname.dev): buy it from a registrar, add it in Vercel / Render, set DNS records (A / CNAME).
- Vercel / Render provide free HTTPS (Let's Encrypt) automatically.
- If the frontend and backend are on different domains, cookies need `sameSite: "none"`, `secure: true` and `credentials: true` in CORS; or keep both on the same domain (api.yourname.dev).

## M – Chunk 4: Debugging and a production checklist
```mindmap
{
 "center": "Deploy checklist",
 "branches": [
  {"label": "Config", "children": ["All env vars set", "NODE_ENV=production"]},
  {"label": "Security", "children": ["HTTPS", "CORS for your own domain only", "No secrets in the repo"]},
  {"label": "Reliability", "children": ["/health route", "Error logging", "DB backups"]},
  {"label": "UX", "children": ["Loading states", "A 404 page", "Mobile test"]}
 ]
}
```
| Problem | Usual cause |
|---|---|
| Build failed | A missing dependency, wrong build command, Node version |
| 500 on live | A missing env var (DB URL, secret) → check the logs |
| CORS error | The backend doesn't allow the frontend's URL |
| Blank page (React) | Wrong API URL / missing rewrite for the router |

```callout
{
 "kind": "tip",
 "title": "Check the logs first",
 "body": "Vercel / Render dashboards have build logs and runtime logs: 90% of problems are written there. After every deploy, a 5-minute smoke test: home page, signup, login, one create, one delete, the mobile view."
}
```

## H – Hands-on
**Worked example.** Jobs API → Render (start: `node server.js`, env: MONGO_URI, JWT_SECRET, CLIENT_URL) → `{ok:true}` at `https://jobs-api.onrender.com/api/health` → React → Vercel (env: VITE_API_URL) → log in and create a job on the live site.

**Your turn.**
1. Deploy the backend to Render / Railway.
2. Deploy the frontend to Vercel / Netlify.
3. Fix CORS and cookies on live; run a smoke test.
4. Add the live links and a screenshot to the README.

## J – Summary
- Frontend: Vercel / Netlify; backend: Render / Railway; DB: Atlas / Supabase / Neon.
- Env vars in the dashboard; no secrets in frontend env.
- Domain + DNS, HTTPS, cross-domain cookies and CORS.
- Debug with logs; a production checklist and smoke test.
## O – What's next
Next module: **AI coding tools**: writing code faster and wisely.
===cheat-hi===
**Deploy**

- Frontend → Vercel / Netlify · API → Render / Railway · DB → Atlas / Neon
- Env vars dashboard mein · VITE_ vars public hain
- CORS = live frontend URL · cookies: secure + sameSite
- Domain → DNS → HTTPS
- Logs dekho · smoke test · /health
===cheat-en===
**Deploy**

- Frontend → Vercel / Netlify · API → Render / Railway · DB → Atlas / Neon
- Env vars in the dashboard · VITE_ vars are public
- CORS = live frontend URL · cookies: secure + sameSite
- Domain → DNS → HTTPS
- Check logs · smoke test · /health
===questions===
Q: Live API 500 de raha hai, localhost pe theek. Sabse common wajah? || The live API returns 500 but works on localhost. The most common cause?
* Env var missing (jaise DB URL) || A missing env var (like the DB URL)
- Font galat || The wrong font
- Git branch ka naam || The Git branch name
> Server logs mein aksar "undefined" connection string dikhta hai. || Server logs often show an "undefined" connection string.

Q: React (Vite) ke env var mein secret API key rakhna? || Keeping a secret API key in a React (Vite) env var?
- Theek hai || Fine
* Galat: frontend env build mein public ho jaata hai || Wrong: frontend env becomes public in the build
- Sirf production mein theek || Fine in production only
> Secrets sirf backend env mein. || Secrets go only in backend env.

Q: Frontend ka CORS error aaya. Kya check karein? || The frontend gets a CORS error. What do you check?
- Database size || The database size
* Backend mein frontend ka live URL allowed hai ya nahi || Whether the backend allows the frontend's live URL
- Image format || The image format
> CORS backend decide karta hai kaunse origins allowed hain. || The backend's CORS decides which origins are allowed.

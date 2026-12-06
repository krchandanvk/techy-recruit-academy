---
title: Authentication: signup, login aur protected routes
type: text
minutes: 16
free: false
---
===hi===
## S – Story: koi bhi kisi ki job delete kar sakta tha
Kabir ke job portal mein `DELETE /api/jobs/:id` pe koi check nahi tha. Ek user ne Postman se doosri company ki 15 jobs delete kar di. Phir usne authentication (kaun hai?) aur authorization (kya kar sakta hai?) joda: sirf login kiya hua recruiter apni hi job edit / delete kar sakta hai.

**Is lesson ke baad aap authentication vs authorization, password hashing (bcrypt), sessions vs JWT, secure cookies, protected routes, roles, aur common security galtiyan seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Password database mein save kar deta hoon."},
  {"character": "guru", "mood": "explaining", "say": "Plain text mein kabhi nahi! Hash karo, taaki leak ho to bhi password na mile."},
  {"character": "chintu", "mood": "surprised", "say": "Aur login ke baad user ko kaise yaad rakhein?"},
  {"character": "guru", "mood": "happy", "say": "Session ya JWT, ek httpOnly cookie mein."}
 ]
}
```

## A – Analogy: office ka ID card
Gate pe guard ID card dekhta hai: aap kaun ho (authentication). Andar har kamre mein jaane ki permission alag: HR ka kamra sirf HR ke liye (authorization). Login = ID card banna, token = card jo har request pe dikhate ho.

## M – Chunk 1: Signup aur password hashing
```js
import bcrypt from "bcryptjs";

app.post("/api/auth/signup", async (req, res) => {
  const { email, password, name } = req.body;
  if (!email?.includes("@") || !password || password.length < 8)
    return res.status(400).json({ error: "Valid email aur 8+ character password" });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ error: "Email already registered" });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ email: email.toLowerCase(), name, passwordHash, role: "candidate" });
  res.status(201).json({ id: user.id, email: user.email });
});
```
Hash ek taraf ka hota hai: database leak ho to bhi asli password nahi milta.

## M – Chunk 2: Login, JWT aur secure cookie
```js
import jwt from "jsonwebtoken";

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: "Email ya password galat" });

  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 7 * 864e5 });
  res.json({ id: user.id, name: user.name, role: user.role });
});
```
| Option | Kaise | Note |
|---|---|---|
| Session | Server pe session, browser mein session id cookie | Revoke aasaan |
| JWT | Signed token, server ko yaad nahi rakhna padta | Expiry chhoti rakho |
| httpOnly cookie | JS se padha nahi ja sakta | XSS se token chori kam |

## M – Chunk 3: Protected routes aur roles
```js
function requireAuth(req, res, next) {
  try {
    const payload = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Login karo" });
  }
}
const requireRole = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ error: "Permission nahi" });

app.post("/api/jobs", requireAuth, requireRole("recruiter"), createJob);
app.delete("/api/jobs/:id", requireAuth, async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).end();
  if (String(job.postedBy) !== req.user.sub) return res.status(403).json({ error: "Sirf apni job" });
  await job.deleteOne();
  res.status(204).end();
});
```
(Cookie padhne ke liye `cookie-parser` middleware.)

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Login: email + password", "kind": "start"},
  {"id": "b", "label": "bcrypt.compare → sahi?"},
  {"id": "c", "label": "JWT banao → httpOnly cookie"},
  {"id": "d", "label": "Har request: requireAuth (token verify)"},
  {"id": "e", "label": "requireRole / ownership check"},
  {"id": "f", "label": "Allow ya 401 / 403", "kind": "end"}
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

## M – Chunk 4: Security checklist
```mindmap
{
 "center": "Auth security",
 "branches": [
  {"label": "Passwords", "children": ["bcrypt hash", "8+ chars", "Plain text kabhi nahi"]},
  {"label": "Tokens", "children": ["httpOnly + secure cookie", "Short expiry", "JWT_SECRET .env mein"]},
  {"label": "Limits", "children": ["Login rate limit", "Generic error message"]},
  {"label": "Access", "children": ["Server pe har route check", "Ownership + role"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Frontend chhupana security nahi",
 "body": "Button chhupa dena ya React route band kar dena kaafi nahi; API pe har request mein auth aur permission check karo. Login error mein 'email nahi mila' mat batao (attackers ko hint); 'email ya password galat' likho. Bade projects mein ready auth (Auth.js, Clerk, Supabase Auth) bhi achha option hai."
}
```

## H – Hands-on
**Worked example.** Signup → Atlas mein user ka `passwordHash` dekho (asli password nahi) → login → browser DevTools → Application → Cookies mein `token` (httpOnly) → bina login `POST /api/jobs` (401) → candidate se (403) → recruiter se (201).

**Aapki baari.**
1. User model mein passwordHash aur role; signup + login routes.
2. requireAuth aur requireRole middleware; jobs create sirf recruiter.
3. Job edit / delete sirf owner kare.
4. React mein login form, "My jobs" page, logout (cookie clear).

## J – Summary
- Authentication = kaun; authorization = kya kar sakta hai.
- bcrypt hash (plain text nahi); login pe compare.
- JWT / session in httpOnly, secure cookie; short expiry; secret .env mein.
- Har API route pe requireAuth + role / ownership; rate limit; generic errors.
## O – Aage kya
Agla module: **Deploy**: app ko internet pe live karna.
===en===
## S – Story: anyone could delete anyone's job
Kabir's job portal had no check on `DELETE /api/jobs/:id`. A user deleted 15 of another company's jobs with Postman. Then he added authentication (who are you?) and authorization (what can you do?): only a logged-in recruiter can edit / delete their own jobs.

**After this lesson you'll understand authentication vs authorization, password hashing (bcrypt), sessions vs JWT, secure cookies, protected routes, roles and common security mistakes.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "I'll save the password in the database."},
  {"character": "guru", "mood": "explaining", "say": "Never in plain text! Hash it, so even a leak doesn't reveal it."},
  {"character": "chintu", "mood": "surprised", "say": "And how do we remember the user after login?"},
  {"character": "guru", "mood": "happy", "say": "A session or JWT, in an httpOnly cookie."}
 ]
}
```

## A – Analogy: an office ID card
At the gate the guard checks your ID card: who you are (authentication). Inside, each room needs its own permission: the HR room is only for HR (authorization). Login = getting the ID card; the token = the card you show on every request.

## M – Chunk 1: Signup and password hashing
```js
import bcrypt from "bcryptjs";

app.post("/api/auth/signup", async (req, res) => {
  const { email, password, name } = req.body;
  if (!email?.includes("@") || !password || password.length < 8)
    return res.status(400).json({ error: "A valid email and an 8+ character password" });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ error: "Email already registered" });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ email: email.toLowerCase(), name, passwordHash, role: "candidate" });
  res.status(201).json({ id: user.id, email: user.email });
});
```
A hash is one-way: even if the database leaks, the real password isn't revealed.

## M – Chunk 2: Login, JWT and secure cookies
```js
import jwt from "jsonwebtoken";

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: "Wrong email or password" });

  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 7 * 864e5 });
  res.json({ id: user.id, name: user.name, role: user.role });
});
```
| Option | How | Note |
|---|---|---|
| Session | A session on the server, a session-id cookie in the browser | Easy to revoke |
| JWT | A signed token; the server doesn't need to remember it | Keep expiry short |
| httpOnly cookie | Can't be read from JS | Less token theft via XSS |

## M – Chunk 3: Protected routes and roles
```js
function requireAuth(req, res, next) {
  try {
    const payload = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
}
const requireRole = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ error: "No permission" });

app.post("/api/jobs", requireAuth, requireRole("recruiter"), createJob);
app.delete("/api/jobs/:id", requireAuth, async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).end();
  if (String(job.postedBy) !== req.user.sub) return res.status(403).json({ error: "Only your own jobs" });
  await job.deleteOne();
  res.status(204).end();
});
```
(Use the `cookie-parser` middleware to read cookies.)

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Login: email + password", "kind": "start"},
  {"id": "b", "label": "bcrypt.compare → correct?"},
  {"id": "c", "label": "Create a JWT → httpOnly cookie"},
  {"id": "d", "label": "Every request: requireAuth (verify the token)"},
  {"id": "e", "label": "requireRole / ownership check"},
  {"id": "f", "label": "Allow or 401 / 403", "kind": "end"}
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

## M – Chunk 4: Security checklist
```mindmap
{
 "center": "Auth security",
 "branches": [
  {"label": "Passwords", "children": ["bcrypt hash", "8+ chars", "Never plain text"]},
  {"label": "Tokens", "children": ["httpOnly + secure cookie", "Short expiry", "JWT_SECRET in .env"]},
  {"label": "Limits", "children": ["Login rate limit", "Generic error messages"]},
  {"label": "Access", "children": ["Check every route on the server", "Ownership + role"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Hiding things in the frontend isn't security",
 "body": "Hiding a button or blocking a React route isn't enough; check auth and permission on every API request. Don't say 'email not found' in a login error (a hint for attackers); write 'wrong email or password'. For bigger projects, ready-made auth (Auth.js, Clerk, Supabase Auth) is also a good option."
}
```

## H – Hands-on
**Worked example.** Sign up → see the user's `passwordHash` in Atlas (not the real password) → log in → browser DevTools → Application → Cookies shows `token` (httpOnly) → `POST /api/jobs` without login (401) → as a candidate (403) → as a recruiter (201).

**Your turn.**
1. Add passwordHash and role to the User model; signup + login routes.
2. requireAuth and requireRole middleware; only recruiters create jobs.
3. Only the owner can edit / delete a job.
4. In React: a login form, a "My jobs" page, logout (clear the cookie).

## J – Summary
- Authentication = who; authorization = what they may do.
- bcrypt hashes (no plain text); compare at login.
- JWT / session in an httpOnly, secure cookie; short expiry; secret in .env.
- requireAuth + role / ownership on every API route; rate limits; generic errors.
## O – What's next
Next module: **Deploy**: putting the app live on the internet.
===cheat-hi===
**Auth**

- Authentication = kaun · Authorization = kya
- bcrypt.hash(pw, 12) · bcrypt.compare
- jwt.sign → httpOnly, secure cookie · short expiry
- requireAuth → requireRole / owner check → 401 / 403
- Har API route pe check · rate limit · generic error
===cheat-en===
**Auth**

- Authentication = who · Authorization = what
- bcrypt.hash(pw, 12) · bcrypt.compare
- jwt.sign → httpOnly, secure cookie · short expiry
- requireAuth → requireRole / owner check → 401 / 403
- Check every API route · rate limit · generic errors
===questions===
Q: Password database mein kaise save karein? || How should passwords be saved in the database?
- Plain text || Plain text
* bcrypt jaisa hash || As a hash like bcrypt
- Base64 || Base64
> Hash ek taraf ka hai; base64 aasaani se decode ho jaata hai. || A hash is one-way; base64 decodes easily.

Q: Login hai par permission nahi. Status code? || Logged in but no permission. Status code?
- 401 || 401
* 403 || 403
- 200 || 200
> 401 = login nahi; 403 = login hai, permission nahi. || 401 = not logged in; 403 = logged in, no permission.

Q: Token ke liye httpOnly cookie kyun? || Why an httpOnly cookie for the token?
* JavaScript use padh nahi sakti, XSS se chori kam || JavaScript can't read it, so less theft via XSS
- Token chhota ho jaata hai || The token gets shorter
- Login tez hota hai || Login gets faster
> httpOnly cookie browser JS se chhupi rehti hai. || An httpOnly cookie stays hidden from browser JS.

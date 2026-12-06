---
title: API testing with Postman
type: text
minutes: 17
free: false
---
===hi===
## S – Story: screen pe sahi, andar galat
Ek banking app mein UI pe sab theek dikh raha tha. Tester ne Postman se "transfer" API seedha call ki aur amount mein **-500** bheja. API ne accept kar liya aur paisa ulta jud gaya! UI mein minus likhne nahi deta tha, par API khud check nahi kar rahi thi. API testing UI ke peeche ki asli cheez test karti hai, aur isiliye QA jobs mein Postman ki maang hai.

**Is lesson ke baad aap API, HTTP methods aur status codes samjhoge, Postman mein request bhej paoge, aur automatic tests (assertions) likh paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "API kya hai? Kahin dikhti toh nahi."},
  {"character": "guru", "mood": "explaining", "say": "App aur server ke beech ka waiter. App order deta hai, API server se jawab laati hai."},
  {"character": "priya", "mood": "surprised", "say": "Toh hum waiter ko seedha test kar sakte hain?"},
  {"character": "guru", "mood": "happy", "say": "Haan, Postman se. Bina screen ke, tez aur gehra."}
 ]
}
```

## A – Analogy: restaurant ka menu aur waiter
Menu (API documentation) batata hai kya order kar sakte ho. Waiter (API) order kitchen (server/database) tak le jaata hai aur plate (response) laata hai. Galat order (galat data) pe achha waiter mana karta hai; bura waiter kuch bhi le aata hai. Tester check karta hai ki waiter achha hai.

## M – Chunk 1: Request aur response
```mindmap
{
 "center": "API request",
 "branches": [
  {"label": "Method", "children": ["GET: padhna", "POST: banana", "PUT/PATCH: badalna", "DELETE: hatana"]},
  {"label": "URL / endpoint", "children": ["https://api.site.com/users/5", "Query: ?page=2"]},
  {"label": "Headers", "children": ["Content-Type: application/json", "Authorization: Bearer <token>"]},
  {"label": "Body (JSON)", "children": ["{ \"name\": \"Asha\" }"]}
 ]
}
```

| Status code | Matlab |
|---|---|
| 200 OK | Safal |
| 201 Created | Naya record bana |
| 204 No Content | Safal, body nahi (aksar DELETE) |
| 400 Bad Request | Galat data bheja |
| 401 Unauthorized | Login/token nahi |
| 403 Forbidden | Token hai par permission nahi |
| 404 Not Found | Record nahi mila |
| 500 Internal Server Error | Server mein dikkat (aksar bug) |

## M – Chunk 2: Postman workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Collection banao (jaise 'Users API')", "kind": "start"},
  {"id": "b", "label": "Environment variable: baseUrl, token"},
  {"id": "c", "label": "Request: method + {{baseUrl}}/users + body"},
  {"id": "d", "label": "Tests tab mein assertions"},
  {"id": "e", "label": "Collection Runner se saari requests ek saath", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Tests tab ka example (JavaScript):**
```
pm.test("Status 200 hai", () => {
  pm.response.to.have.status(200);
});
pm.test("Title sahi hai", () => {
  const json = pm.response.json();
  pm.expect(json.id).to.eql(1);
  pm.expect(json.title).to.be.a("string");
});
pm.test("Response 1 second se kam", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});
```

## M – Chunk 3: Kya-kya test karein
- **Positive:** sahi data → sahi status aur sahi fields.
- **Negative:** zaroori field missing, galat type ("age": "abc"), minus amount, bahut lamba text → 400 aur saaf error message.
- **Auth:** bina token 401, doosre user ka data maangne pe 403/404.
- **Schema:** har field ka type aur naam same rahe.
- **Chaining:** POST se mili id ko variable mein save karke GET/DELETE mein use karo: `pm.environment.set("userId", pm.response.json().id);`

```callout
{
 "kind": "warning",
 "title": "Sirf practice APIs pe",
 "body": "Practice ke liye public test APIs use karo, jaise jsonplaceholder.typicode.com (fake data, POST/PUT kuch save nahi karta). Kisi company ki live API pe bina permission request bhejna galat hai. Token aur passwords kabhi screenshot ya GitHub pe mat daalo."
}
```

## H – Haath se karo
**Worked example.** JSONPlaceholder: `GET https://jsonplaceholder.typicode.com/posts/1` → 200, id 1. `POST /posts` body `{"title":"Test","body":"Hi","userId":1}` → 201, response mein id. `GET /posts/99999` → 404.

**Aapki baari.**
1. Postman install karo (ya web version) aur "JSONPlaceholder" collection banao, environment variable `baseUrl` ke saath.
2. 6 requests banao: GET list, GET one, GET invalid id, POST, PUT, DELETE.
3. Har request mein kam se kam 2 tests likho (status + ek field/time).
4. Collection Runner se sab chalao aur result ka screenshot lo.

## J – Summary
- API = app aur server ke beech ka waiter; method, URL, headers, body.
- Status codes: 2xx safal, 4xx client ki galti, 5xx server ki galti.
- Postman: collection, environment variables, tests tab (pm.test, pm.expect), runner.
- Positive, negative, auth, schema, chaining; sirf practice/allowed APIs.
## O – Aage kya
Agla module: **SQL for testers**: database mein data khud check karna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: right on screen, wrong underneath
In a banking app, everything looked fine in the UI. A tester called the "transfer" API directly in Postman and sent an amount of **-500**. The API accepted it, and money was added the wrong way! The UI blocked minus signs, but the API wasn't validating anything itself. API testing checks the real logic behind the UI, which is why QA jobs ask for Postman.

**After this lesson you'll understand APIs, HTTP methods and status codes, send requests in Postman, and write automatic tests (assertions).**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "What's an API? You can't even see it."},
  {"character": "guru", "mood": "explaining", "say": "The waiter between the app and the server. The app orders; the API brings back the server's answer."},
  {"character": "priya", "mood": "surprised", "say": "So we can test the waiter directly?"},
  {"character": "guru", "mood": "happy", "say": "Yes, with Postman. No screen needed, faster and deeper."}
 ]
}
```

## A – Analogy: the restaurant menu and waiter
The menu (API documentation) shows what you can order. The waiter (API) takes the order to the kitchen (server/database) and brings the plate (response). A good waiter refuses a wrong order (bad data); a bad one brings anything. The tester checks the waiter is good.

## M – Chunk 1: Requests and responses
```mindmap
{
 "center": "API request",
 "branches": [
  {"label": "Method", "children": ["GET: read", "POST: create", "PUT/PATCH: update", "DELETE: remove"]},
  {"label": "URL / endpoint", "children": ["https://api.site.com/users/5", "Query: ?page=2"]},
  {"label": "Headers", "children": ["Content-Type: application/json", "Authorization: Bearer <token>"]},
  {"label": "Body (JSON)", "children": ["{ \"name\": \"Asha\" }"]}
 ]
}
```

| Status code | Meaning |
|---|---|
| 200 OK | Success |
| 201 Created | A new record was created |
| 204 No Content | Success, no body (often DELETE) |
| 400 Bad Request | Invalid data sent |
| 401 Unauthorized | No login/token |
| 403 Forbidden | Token present but no permission |
| 404 Not Found | Record not found |
| 500 Internal Server Error | A server problem (often a bug) |

## M – Chunk 2: The Postman workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Create a collection (e.g. 'Users API')", "kind": "start"},
  {"id": "b", "label": "Environment variables: baseUrl, token"},
  {"id": "c", "label": "Request: method + {{baseUrl}}/users + body"},
  {"id": "d", "label": "Assertions in the Tests tab"},
  {"id": "e", "label": "Run all requests with the Collection Runner", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**A Tests tab example (JavaScript):**
```
pm.test("Status is 200", () => {
  pm.response.to.have.status(200);
});
pm.test("Title is correct", () => {
  const json = pm.response.json();
  pm.expect(json.id).to.eql(1);
  pm.expect(json.title).to.be.a("string");
});
pm.test("Response under 1 second", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});
```

## M – Chunk 3: What to test
- **Positive:** valid data → correct status and correct fields.
- **Negative:** missing required field, wrong type ("age": "abc"), negative amount, very long text → 400 with a clear error message.
- **Auth:** no token → 401; asking for another user's data → 403/404.
- **Schema:** every field keeps the same name and type.
- **Chaining:** save the id from a POST into a variable and use it in GET/DELETE: `pm.environment.set("userId", pm.response.json().id);`

```callout
{
 "kind": "warning",
 "title": "Practice APIs only",
 "body": "Practise on public test APIs such as jsonplaceholder.typicode.com (fake data; POST/PUT don't persist). Sending requests to a company's live API without permission is wrong. Never put tokens or passwords in screenshots or on GitHub."
}
```

## H – Hands-on
**Worked example.** JSONPlaceholder: `GET https://jsonplaceholder.typicode.com/posts/1` → 200, id 1. `POST /posts` with body `{"title":"Test","body":"Hi","userId":1}` → 201, with an id in the response. `GET /posts/99999` → 404.

**Your turn.**
1. Install Postman (or use the web version) and create a "JSONPlaceholder" collection with a `baseUrl` environment variable.
2. Create 6 requests: GET list, GET one, GET invalid id, POST, PUT, DELETE.
3. Write at least 2 tests per request (status + one field/time).
4. Run them all with the Collection Runner and screenshot the result.

## J – Summary
- API = the waiter between app and server; method, URL, headers, body.
- Status codes: 2xx success, 4xx client error, 5xx server error.
- Postman: collections, environment variables, Tests tab (pm.test, pm.expect), runner.
- Positive, negative, auth, schema, chaining; only practice/permitted APIs.
## O – What's next
Next module: **SQL for testers**: checking data in the database yourself. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**API testing**

- GET padho · POST banao · PUT/PATCH badlo · DELETE hatao
- 200 · 201 · 204 · 400 · 401 · 403 · 404 · 500
- Postman: collection · {{baseUrl}} · Tests tab · Runner
- pm.test + pm.expect · responseTime
- Negative: missing field, galat type, minus amount
===cheat-en===
**API testing**

- GET read · POST create · PUT/PATCH update · DELETE remove
- 200 · 201 · 204 · 400 · 401 · 403 · 404 · 500
- Postman: collection · {{baseUrl}} · Tests tab · Runner
- pm.test + pm.expect · responseTime
- Negative: missing field, wrong type, negative amount
===questions===
Q: Naya record banane ke liye aam taur pe kaunsa HTTP method? || Which HTTP method usually creates a new record?
- GET || GET
* POST || POST
- DELETE || DELETE
> POST naya resource banata hai, aksar 201 deta hai. || POST creates a resource, often returning 201.

Q: Bina token ke protected API call kiya. Sahi response? || A protected API is called without a token. The right response?
* 401 Unauthorized || 401 Unauthorized
- 200 OK || 200 OK
- 201 Created || 201 Created
> Login/token na ho toh 401. || No login/token means 401.

Q: API ne amount -500 accept kar liya. Yeh kya hai? || The API accepted an amount of -500. What is this?
- Sahi behaviour || Correct behaviour
* Bug: server pe validation missing || A bug: missing server-side validation
- Network ki dikkat || A network problem
> UI ke bharose nahi; API ko khud galat data rokna chahiye (400). || Don't rely on the UI; the API must reject bad data itself (400).

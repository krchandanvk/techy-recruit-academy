---
title: AI API connect: app mein dimaag jodna
type: text
minutes: 14
free: false
---
===hi===
## S – Story: browser mein chhupi key
Ek founder ne Bubble app mein AI chatbot banaya aur OpenAI API key page ke frontend mein daal di. Kisi ne browser ke developer tools se key nikaali aur hafte bhar mein ₹70,000 ka bill. Sahi tareeka: API call server-side (backend workflow / API connector "private" key ke saath), aur har user ki daily limit. AI jodna aasaan hai; surakshit jodna seekhna padta hai.

**Is lesson ke baad aap API kya hai, no-code mein API connector, AI API call setup, prompts, JSON responses, keys ki suraksha aur cost control seekhoge.**

## A – Analogy: restaurant ka waiter
Aap (app) kitchen (AI model) mein seedha nahi jaate; waiter (API) order le jaata hai aur khaana laata hai. Order ka format (request) aur bill (tokens) samajhna zaroori.

## M – Chunk 1: API basics
| Term | Matlab |
|---|---|
| Endpoint | URL jahan request jaati hai |
| Method | POST (data bhejo), GET (data lo) |
| Headers | Authorization: Bearer [key], Content-Type |
| Body (JSON) | model, messages, settings |
| Response | JSON jisme jawab aur usage |

## M – Chunk 2: No-code mein AI call
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "API Connector / HTTP module setup", "kind": "start"},
  {"id": "b", "label": "Key: private / server-side field mein"},
  {"id": "c", "label": "Body mein dynamic values (user ka text)"},
  {"id": "d", "label": "Initialize / test call, response fields map"},
  {"id": "e", "label": "Workflow: button → backend call → DB mein save → UI", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Example body:
```json
{
  "model": "gpt-4o-mini",
  "messages": [
    {"role": "system", "content": "You are a friendly maths tutor for class 8. Explain in simple Hinglish, max 120 words."},
    {"role": "user", "content": "<doubt>[student ka sawaal]</doubt>"}
  ],
  "max_tokens": 300
}
```
Bubble: API Connector plugin (key "private"); FlutterFlow: API calls (secrets / backend); Make / n8n: HTTP module ya ready OpenAI / Gemini modules.

## M – Chunk 3: Prompts aur structured output
- System prompt: role, tone, length, kya nahi karna.
- User input ko tags mein: prompt injection se bachav.
- JSON chahiye to "Return only JSON with keys..." + JSON mode; app mein fields map karna aasaan.
- AI output ko seedha bharosa nahi: zaroori ho to "AI se bana, check karein" label.

```callout
{"kind": "warning", "title": "Key kabhi frontend mein nahi", "body": "Jo cheez browser / app mein chalti hai, wo user dekh sakta hai. AI key server-side (backend workflow, private API connector, Supabase edge function, Make / n8n) mein rakho. Per-user daily limit aur provider pe monthly spending cap lagao."}
```

## M – Chunk 4: Cost aur quality
- Sasta model default, mushkil kaam pe bada.
- max_tokens, per-user limits, caching (same sawaal ka jawab dobara use).
- Har AI call DB mein log: user, tokens, cost, time.
- Bachchon / health / finance jaise sensitive cases mein extra safety prompts aur human review.

## H – Haath se karo
1. Kisi AI provider ka key lo (free credits / tier) aur Postman / platform tester se ek call chalao.
2. Apne platform mein API connector setup karo, key private rakh ke.
3. Ek button workflow: user ka text → AI → jawab DB mein save → screen pe dikhao.
4. JSON output wala ek feature: jaise "homework ke 3 hint" list.
5. Har call ka log table aur per-user daily limit (jaise 20 calls) lagao.

## J – Summary
- API: endpoint, method, headers, JSON body, response.
- No-code: API Connector / HTTP modules; dynamic values; response mapping.
- Prompts + tags + JSON output.
- Key server-side, limits, logging, sasta model, caching.

## O – Aage kya
Ab mini project: ek chhota AI feature wala app.
===en===
## S – Story: a key hidden in the browser
A founder built an AI chatbot in a Bubble app and put the OpenAI API key in the page's frontend. Someone pulled the key out with the browser's developer tools, and within a week there was a ₹70,000 bill. The right way: make the API call server-side (a backend workflow / API connector with a "private" key) and set a daily limit per user. Adding AI is easy; adding it safely has to be learned.

**After this lesson you'll learn what an API is, API connectors in no-code, setting up AI API calls, prompts, JSON responses, securing keys and controlling cost.**

## A – Analogy: the restaurant waiter
You (the app) don't walk into the kitchen (the AI model) yourself; the waiter (the API) takes the order and brings the food. You need to understand the order format (the request) and the bill (tokens).

## M – Chunk 1: API basics
| Term | Meaning |
|---|---|
| Endpoint | The URL the request goes to |
| Method | POST (send data), GET (get data) |
| Headers | Authorization: Bearer [key], Content-Type |
| Body (JSON) | model, messages, settings |
| Response | JSON with the answer and usage |

## M – Chunk 2: An AI call in no-code
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Set up the API Connector / HTTP module", "kind": "start"},
  {"id": "b", "label": "Key: in a private / server-side field"},
  {"id": "c", "label": "Dynamic values in the body (the user's text)"},
  {"id": "d", "label": "Initialize / test the call, map response fields"},
  {"id": "e", "label": "Workflow: button → backend call → save to DB → UI", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
Example body:
```json
{
  "model": "gpt-4o-mini",
  "messages": [
    {"role": "system", "content": "You are a friendly maths tutor for class 8. Explain in simple Hinglish, max 120 words."},
    {"role": "user", "content": "<doubt>[the student's question]</doubt>"}
  ],
  "max_tokens": 300
}
```
Bubble: the API Connector plugin (key "private"); FlutterFlow: API calls (secrets / backend); Make / n8n: the HTTP module or ready-made OpenAI / Gemini modules.

## M – Chunk 3: Prompts and structured output
- System prompt: role, tone, length, what not to do.
- Put user input in tags: protection against prompt injection.
- Need JSON? "Return only JSON with keys..." + JSON mode; mapping fields in the app gets easy.
- Don't trust AI output blindly: label it "AI-generated, please check" where needed.

```callout
{"kind": "warning", "title": "Never put the key in the frontend", "body": "Anything that runs in the browser / app can be seen by the user. Keep AI keys server-side (backend workflows, a private API connector, a Supabase edge function, Make / n8n). Set a per-user daily limit and a monthly spending cap with the provider."}
```

## M – Chunk 4: Cost and quality
- A cheap model by default, a bigger one for hard tasks.
- max_tokens, per-user limits, caching (reuse answers to the same question).
- Log every AI call in the DB: user, tokens, cost, time.
- For sensitive cases like children / health / finance, extra safety prompts and human review.

## H – Hands-on
1. Get a key from an AI provider (free credits / tier) and run one call from Postman / the platform's tester.
2. Set up the API connector in your platform, keeping the key private.
3. A button workflow: the user's text → AI → save the answer to the DB → show it on screen.
4. A feature with JSON output: e.g. a list of "3 hints for the homework".
5. Add a log table for every call and a per-user daily limit (e.g. 20 calls).

## J – Summary
- API: endpoint, method, headers, JSON body, response.
- No-code: API Connector / HTTP modules; dynamic values; response mapping.
- Prompts + tags + JSON output.
- Server-side keys, limits, logging, cheap models, caching.

## O – What's next
Now a mini project: a small app with an AI feature.
===cheat-hi===
**AI API connect**

- Endpoint · POST · headers (Bearer key) · JSON body · response
- Bubble API Connector · FlutterFlow API calls · Make / n8n HTTP
- Key server-side / private · frontend mein kabhi nahi
- System prompt + user input tags mein + JSON output
- max_tokens · per-user limit · spending cap · logs
- Sensitive cases: human review
===cheat-en===
**AI API connect**

- Endpoint · POST · headers (Bearer key) · JSON body · response
- Bubble API Connector · FlutterFlow API calls · Make / n8n HTTP
- Key server-side / private · never in the frontend
- System prompt + user input in tags + JSON output
- max_tokens · per-user limits · spending cap · logs
- Sensitive cases: human review
===questions===
Q: AI API key app mein kahan rakhni chahiye? || Where should the AI API key live in an app?
- Page ke frontend / JavaScript mein || In the page frontend / JavaScript
* Server-side (private connector, backend workflow, edge function) || Server-side (a private connector, backend workflow, edge function)
- App ke naam mein || In the app's name
> Frontend ki cheez user dekh sakta hai. || Users can see anything in the frontend.

Q: AI request ka body kis format mein jaata hai aam taur pe? || What format is an AI request body usually in?
* JSON || JSON
- PDF || PDF
- MP3 || MP3
> model, messages aur settings JSON mein. || model, messages and settings go in JSON.

Q: AI kharcha control karne ka tareeka? || A way to control AI cost?
- Sabse bada model hamesha || Always the biggest model
* max_tokens, per-user daily limit, spending cap || max_tokens, a per-user daily limit, a spending cap
- Limits hata do || Remove the limits
> Limits ke bina bill bekaabu ho sakta hai. || Without limits the bill can spiral.

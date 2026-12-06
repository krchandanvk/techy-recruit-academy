---
title: Webhooks aur APIs: jab ready-made app na ho
type: text
minutes: 14
free: false
---
===hi===
## S – Story: jis app ka Zapier module hi nahi tha
Arjun ki company ek chhota Indian billing software use karti thi. Zapier mein uska koi module nahi tha. Arjun ne docs khole: software "payment received" pe ek **webhook** bhej sakta tha, aur uski **API** se invoice nikal sakte the. Usne webhook ko Make se joda, aur har payment pe accounts team ko alert aur sheet mein entry hone lagi. Webhook aur API aate hain to lagbhag har app se baat kar sakte ho.

**Is lesson ke baad aap API aur webhook ka fark, HTTP methods, JSON padhna, API key / auth, aur Zapier / Make / n8n mein HTTP request aur webhook trigger use karna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "Is app ka koi module hi nahi hai!"},
  {"character": "guru", "mood": "explaining", "say": "Docs mein 'API' ya 'Webhook' dhoondo. Wahi universal plug hai."},
  {"character": "chintu", "mood": "thinking", "say": "JSON dekh ke darr lagta hai..."},
  {"character": "guru", "mood": "happy", "say": "Woh bas naam: value ki list hai. 10 minute mein padhna aa jaayega."}
 ]
}
```

## A – Analogy: restaurant ka waiter aur doorbell
**API** = waiter. Aap menu (docs) dekh ke order (request) dete ho, waiter kitchen se khana (response) laata hai. Aap poochhte ho tab milta hai.
**Webhook** = doorbell. Courier aata hai to khud ghanti bajata hai. Aapko baar-baar darwaza nahi dekhna padta.

## M – Chunk 1: API vs webhook
| Point | API (aap poochhte ho) | Webhook (app batata hai) |
|---|---|---|
| Kaun shuru karta hai | Aapka workflow | Doosra app |
| Kab | Jab aap request bhejo | Event hote hi |
| Example | "Mujhe aaj ke invoices do" | "Abhi payment aaya, yeh raha data" |
| Automation mein | HTTP / API request action | Webhook trigger (ek unique URL) |

## M – Chunk 2: HTTP request ke hisse
| Hissa | Matlab | Example |
|---|---|---|
| URL / endpoint | Kahan request jaayegi | https://api.example.com/v1/invoices |
| Method | Kya karna hai | GET padho, POST naya banao, PUT / PATCH update, DELETE hatao |
| Headers | Extra info, jaise auth | Authorization: Bearer <API key> |
| Body | Bheja jaane wala data (POST / PATCH mein) | JSON |
| Status code | Result | 200 OK, 201 Created, 400 galat data, 401 auth fail, 404 nahi mila, 429 zyada requests, 500 server error |

## M – Chunk 3: JSON padhna
```callout
{
 "kind": "example",
 "title": "Ek webhook ka JSON",
 "body": "{ \"event\": \"payment.received\", \"amount\": 4999, \"currency\": \"INR\", \"customer\": { \"name\": \"Neha Gupta\", \"email\": \"neha@example.com\" }, \"items\": [ { \"name\": \"Course A\", \"qty\": 1 } ] }. Yahan customer.name = Neha Gupta, aur items ek list (array) hai."
}
```

- `{ }` = object (naam: value ke jode).
- `[ ]` = list / array (kai items).
- Andar ka field aise padhte hain: `customer.email`, `items[0].name`.
- Automation tool test run ke baad yeh fields khud dikha deta hai; aap bas map karte ho.

## M – Chunk 4: Teeno tools mein
| Kaam | Zapier | Make | n8n |
|---|---|---|---|
| Webhook trigger | Webhooks by Zapier (Catch Hook) | Custom webhook | Webhook node |
| API call | Webhooks by Zapier (GET / POST) ya API Request | HTTP "Make a request" | HTTP Request node |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Tool mein webhook trigger banao, URL copy karo", "kind": "start"},
  {"id": "b", "label": "Doosre app ki settings mein URL paste karo"},
  {"id": "c", "label": "Ek test event bhejo (test payment / test form)"},
  {"id": "d", "label": "Tool mein aaya JSON dekho, fields map karo"},
  {"id": "e", "label": "Actions jodo aur end-to-end test karo", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 5: API key aur security
```mindmap
{
 "center": "API security",
 "branches": [
  {"label": "API key", "children": ["Password jaisi secret", "Tool ke credentials mein rakho"]},
  {"label": "Kabhi nahi", "children": ["Email / chat mein share", "Screenshot mein dikhana"]},
  {"label": "Webhook URL", "children": ["Secret rakho", "Signature / secret verify karo"]},
  {"label": "Limits", "children": ["Rate limit (429)", "Retry baad mein"]}
 ]
}
```

Leak ho jaaye to turant app mein key **revoke / regenerate** karo. Webhook URL bhi secret hai: jisko mil gaya woh nakli data bhej sakta hai. Jahan app signature ya secret deta hai, use verify karo.

## H – Haath se karo
**Worked example (free public API).** n8n mein HTTP Request node: method GET, URL `https://api.github.com/repos/n8n-io/n8n`. Response mein `stargazers_count` field milta hai. Use Edit Fields se nikaalo aur Gmail se khud ko "Aaj n8n ke itne stars hain" email karo.

**Aapki baari.**
1. Apne tool mein ek webhook trigger banao aur URL copy karo.
2. Browser ke kisi free API tester (jaise Hoppscotch) se us URL pe ek POST bhejo: `{"name": "Test Lead", "email": "test@example.com"}`.
3. Aaye hue fields ko sheet ki ek nayi row mein map karo.
4. Status codes ki table yaad karo: 200, 201, 400, 401, 404, 429, 500.

## J – Summary
- API = aap poochhte ho (request); webhook = app khud batata hai (event pe).
- HTTP: URL, method (GET / POST / PUT / PATCH / DELETE), headers, body, status code.
- JSON: object `{}`, list `[]`, field `customer.email`.
- API key aur webhook URL secret; leak ho to regenerate.
## O – Aage kya
Agla module: **AI steps**: workflow mein ChatGPT / Gemini jodna.
===en===
## S – Story: the app with no Zapier module
Arjun's company used a small Indian billing software. Zapier had no module for it. Arjun opened the docs: the software could send a **webhook** on "payment received", and invoices could be fetched through its **API**. He connected the webhook to Make, and every payment started alerting the accounts team and adding a row to a sheet. Once you know webhooks and APIs, you can talk to almost any app.

**After this lesson you'll know how APIs and webhooks differ, the HTTP methods, how to read JSON, API keys / auth, and how to use HTTP requests and webhook triggers in Zapier / Make / n8n.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "surprised", "say": "This app has no module at all!"},
  {"character": "guru", "mood": "explaining", "say": "Look for 'API' or 'Webhook' in the docs. That's the universal plug."},
  {"character": "chintu", "mood": "thinking", "say": "JSON looks scary..."},
  {"character": "guru", "mood": "happy", "say": "It's just a list of name: value. You'll read it in 10 minutes."}
 ]
}
```

## A – Analogy: a restaurant waiter and a doorbell
**API** = the waiter. You check the menu (docs), place an order (request), and the waiter brings food (response) from the kitchen. You get it when you ask.
**Webhook** = a doorbell. When the courier arrives, they ring the bell. You don't have to keep checking the door.

## M – Chunk 1: API vs webhook
| Point | API (you ask) | Webhook (the app tells you) |
|---|---|---|
| Who starts it | Your workflow | The other app |
| When | When you send a request | As soon as the event happens |
| Example | "Give me today's invoices" | "A payment just arrived, here's the data" |
| In automation | HTTP / API request action | Webhook trigger (a unique URL) |

## M – Chunk 2: Parts of an HTTP request
| Part | Meaning | Example |
|---|---|---|
| URL / endpoint | Where the request goes | https://api.example.com/v1/invoices |
| Method | What to do | GET read, POST create, PUT / PATCH update, DELETE remove |
| Headers | Extra info, such as auth | Authorization: Bearer <API key> |
| Body | Data being sent (in POST / PATCH) | JSON |
| Status code | The result | 200 OK, 201 Created, 400 bad data, 401 auth failed, 404 not found, 429 too many requests, 500 server error |

## M – Chunk 3: Reading JSON
```callout
{
 "kind": "example",
 "title": "A webhook's JSON",
 "body": "{ \"event\": \"payment.received\", \"amount\": 4999, \"currency\": \"INR\", \"customer\": { \"name\": \"Neha Gupta\", \"email\": \"neha@example.com\" }, \"items\": [ { \"name\": \"Course A\", \"qty\": 1 } ] }. Here customer.name = Neha Gupta, and items is a list (array)."
}
```

- `{ }` = an object (name: value pairs).
- `[ ]` = a list / array (several items).
- Read nested fields like `customer.email` and `items[0].name`.
- After a test run, the automation tool shows these fields for you; you just map them.

## M – Chunk 4: In the three tools
| Task | Zapier | Make | n8n |
|---|---|---|---|
| Webhook trigger | Webhooks by Zapier (Catch Hook) | Custom webhook | Webhook node |
| API call | Webhooks by Zapier (GET / POST) or API Request | HTTP "Make a request" | HTTP Request node |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Create a webhook trigger in the tool, copy the URL", "kind": "start"},
  {"id": "b", "label": "Paste the URL in the other app's settings"},
  {"id": "c", "label": "Send a test event (test payment / test form)"},
  {"id": "d", "label": "Look at the JSON that arrived, map the fields"},
  {"id": "e", "label": "Add actions and test end to end", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 5: API keys and security
```mindmap
{
 "center": "API security",
 "branches": [
  {"label": "API key", "children": ["A secret like a password", "Keep it in the tool's credentials"]},
  {"label": "Never", "children": ["Share by email / chat", "Show in screenshots"]},
  {"label": "Webhook URL", "children": ["Keep it secret", "Verify signature / secret"]},
  {"label": "Limits", "children": ["Rate limit (429)", "Retry later"]}
 ]
}
```

If a key leaks, **revoke / regenerate** it in the app straight away. The webhook URL is a secret too: anyone who has it can send fake data. Where the app provides a signature or secret, verify it.

## H – Hands-on
**Worked example (a free public API).** In n8n, an HTTP Request node: method GET, URL `https://api.github.com/repos/n8n-io/n8n`. The response has a `stargazers_count` field. Pull it out with Edit Fields and email yourself with Gmail: "n8n has this many stars today".

**Your turn.**
1. Create a webhook trigger in your tool and copy the URL.
2. From a free browser API tester (such as Hoppscotch), send a POST to that URL: `{"name": "Test Lead", "email": "test@example.com"}`.
3. Map the fields that arrived into a new sheet row.
4. Learn the status-code table: 200, 201, 400, 401, 404, 429, 500.

## J – Summary
- API = you ask (request); webhook = the app tells you (on an event).
- HTTP: URL, method (GET / POST / PUT / PATCH / DELETE), headers, body, status code.
- JSON: object `{}`, list `[]`, field `customer.email`.
- API keys and webhook URLs are secrets; regenerate if leaked.
## O – What's next
Next module: **AI steps**: adding ChatGPT / Gemini to a workflow.
===cheat-hi===
**Webhooks aur APIs**

- API = aap poochho · Webhook = app bataye
- GET padho · POST banao · PATCH update · DELETE hatao
- 200 OK · 401 auth · 404 nahi mila · 429 zyada · 500 server
- JSON: {} object · [] list · customer.email
- Key / URL secret; leak = regenerate
===cheat-en===
**Webhooks and APIs**

- API = you ask · Webhook = the app tells you
- GET read · POST create · PATCH update · DELETE remove
- 200 OK · 401 auth · 404 not found · 429 too many · 500 server
- JSON: {} object · [] list · customer.email
- Keys / URLs are secret; leaked = regenerate
===questions===
Q: Payment aate hi app khud data bheje, yeh kya hai? || The app sends data on its own as soon as a payment arrives. What is this?
* Webhook || Webhook
- GET request || GET request
- Formatter || Formatter
> Webhook event pe khud aata hai; API mein aap request bhejte ho. || A webhook arrives on its own on an event; with an API you send the request.

Q: Status code 401 ka matlab? || What does status code 401 mean?
- Sab theek || All OK
* Authentication fail (API key galat / missing) || Authentication failed (API key wrong / missing)
- Server crash || Server crash
> 401 = auth problem; key aur header check karo. || 401 = an auth problem; check the key and header.

Q: API key galti se chat mein share ho gayi. Kya karein? || An API key was shared in a chat by mistake. What should you do?
- Kuch nahi, chalta hai || Nothing, it's fine
- Chat delete kar do bas || Just delete the chat
* App mein key turant revoke / regenerate karo || Revoke / regenerate the key in the app right away
> Leak hui key koi bhi use kar sakta hai; nayi key banao aur tool mein update karo. || Anyone can use a leaked key; create a new one and update it in the tool.

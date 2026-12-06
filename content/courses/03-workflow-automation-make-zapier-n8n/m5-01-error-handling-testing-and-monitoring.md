---
title: Error handling, testing aur monitoring
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 4 din tak chupchaap band workflow
Ek institute ka lead workflow chal raha tha. Ek din kisi ne CRM ka password badla; connection toot gaya. Workflow fail hota raha, par kisi ko alert nahi gaya. 4 din baad pata chala: 160 leads CRM mein pahunche hi nahi. Us din ke baad unhone teen cheezein lagayi: error alert, failed runs ka retry, aur har lead ki backup row sheet mein.

**Is lesson ke baad aap common errors pehchanna, retry aur error routes lagana, workflow ko test karna, monitoring aur documentation rakhna seekhoge, taaki aapka automation production mein bharose ke saath chale.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Workflow ban gaya, ab main free!"},
  {"character": "guru", "mood": "explaining", "say": "Asli kaam ab shuru. Har automation kabhi na kabhi fail hota hai."},
  {"character": "chintu", "mood": "surprised", "say": "To pata kaise chalega?"},
  {"character": "guru", "mood": "happy", "say": "Error alert, logs aur weekly check. Professional ka yahi farak hai."}
 ]
}
```

## A – Analogy: building ka fire alarm
Aag kabhi-kabhi lagti hai, par alarm, extinguisher aur exit plan pehle se rakhte hain. Error handling automation ka fire safety plan hai.

## M – Chunk 1: Common errors aur unka matlab
| Error | Wajah | Kya karein |
|---|---|---|
| Auth / connection expired (401) | Password badla, token expire | Connection reconnect; integration ke liye alag account |
| Required field missing (400) | Khaali email, galat format | Pehle filter / formatter |
| Not found (404) | Record delete ho gaya, galat ID | Lookup step + "not found" route |
| Rate limit (429) | Ek saath zyada requests | Delay, batch, retry baad mein |
| Server error (500 / 503) | Doosre app ki dikkat | Auto retry (thodi der baad) |
| Duplicate | Ek event do baar | Lookup / upsert, unique ID check |
| Timeout | Bada data ya slow API | Chhote batch |

## M – Chunk 2: Teeno tools mein error handling
| Feature | Zapier | Make | n8n |
|---|---|---|---|
| Run history / logs | Zap history | Scenario history | Executions list |
| Auto retry | Autoreplay (plan pe depend) | Break handler se retry | Node settings: Retry On Fail |
| Error route | Error handling paths (jahan available) | Error handler routes (Resume, Ignore, Break, Rollback) | Error Trigger workflow; node "On Error: continue" |
| Alert | Failure email notifications | Error notifications | Error workflow se email / Slack |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Step chala", "kind": "start"},
  {"id": "b", "label": "Success?", "kind": "decision"},
  {"id": "c", "label": "Agla step", "kind": "end"},
  {"id": "d", "label": "Temporary error (429 / 500)?", "kind": "decision"},
  {"id": "e", "label": "Retry: 1, 5, 15 minute baad; phir bhi fail to error route"},
  {"id": "f", "label": "Error route: backup sheet mein row + team ko alert", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "b", "to": "d", "label": "Nahi"},
  {"from": "d", "to": "e", "label": "Haan"},
  {"from": "d", "to": "f", "label": "Nahi"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 3: Testing checklist
```mindmap
{
 "center": "Go-live se pehle test",
 "branches": [
  {"label": "Happy path", "children": ["Normal data, sab sahi"]},
  {"label": "Edge cases", "children": ["Khaali field", "Lamba naam, emoji", "Duplicate entry"]},
  {"label": "Failure", "children": ["Galat API key", "App down jaisa test"]},
  {"label": "Volume", "children": ["20-50 entries ek saath", "Limit check"]}
 ]
}
```

- **Test data alag rakho:** test sheet, test CRM pipeline ya "TEST" tag; asli customers ko test email kabhi nahi.
- **Ek-ek step test karo**, phir poora workflow end-to-end.
- Test cases ki table rakho: input, expected, actual, pass / fail.

## M – Chunk 4: Monitoring aur documentation
- **Alert kisko jaaye:** ek insaan + ek backup (team email ya Slack channel).
- **Weekly check:** run history, failed runs, task usage (limit ke paas to nahi?).
- **Naming:** "LEADS | Website form → HubSpot | v2" jaisa saaf naam.
- **Runbook (1 page):** workflow kya karta hai, trigger, apps aur kis account se jude hain, fail ho to kya karein, owner kaun.

```callout
{
 "kind": "remember",
 "title": "Credentials personal account pe nahi",
 "body": "Client ya company ke workflows company ke integration account se jodo, apne personal Gmail se nahi. Aap job chhodo ya password badlo to workflow nahi tootega. Passwords aur API keys hamesha tool ke credentials vault mein rakho."
}
```

## H – Haath se karo
**Worked example (n8n).** Ek alag workflow banao: **Error Trigger** node → Gmail node: "Workflow {{workflow.name}} fail hua, node {{execution.lastNodeExecuted}}, link {{execution.url}}". Phir main workflow ki settings mein yeh error workflow select karo. CRM node mein "Retry On Fail" (3 tries, wait) on karo.

**Aapki baari.**
1. Mini project wale workflow mein ek error alert lagao (aapke email pe).
2. Jaan-boojh ke ek galti karo (galat sheet ID ya galat email format) aur dekho alert aata hai ya nahi.
3. Apne workflow ka 1-page runbook likho.
4. 8 test cases ki table banao: 3 normal, 3 edge case, 2 failure.

## J – Summary
- Common errors: auth, missing field, not found, rate limit, server error, duplicate.
- Temporary error → retry; permanent → error route + backup + alert.
- Go-live se pehle: happy path, edge cases, failure, volume test.
- Monitoring: alert, weekly check, saaf naam, runbook, company credentials.
## O – Aage kya
Agla lesson: **Capstone**: Lead-to-CRM automation, demo video ke saath.
===en===
## S – Story: a workflow that quietly stopped for 4 days
An institute's lead workflow was running. One day someone changed the CRM password; the connection broke. The workflow kept failing, but nobody got an alert. Four days later they found out: 160 leads had never reached the CRM. After that they added three things: an error alert, retries for failed runs, and a backup row in a sheet for every lead.

**After this lesson you'll be able to recognise common errors, add retries and error routes, test a workflow, and keep monitoring and documentation, so your automation runs reliably in production.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "The workflow's built, I'm free now!"},
  {"character": "guru", "mood": "explaining", "say": "The real work starts now. Every automation fails sometime."},
  {"character": "chintu", "mood": "surprised", "say": "So how will we know?"},
  {"character": "guru", "mood": "happy", "say": "Error alerts, logs and a weekly check. That's what makes a professional."}
 ]
}
```

## A – Analogy: a building's fire alarm
Fires are rare, but you install alarms, extinguishers and an exit plan in advance. Error handling is your automation's fire safety plan.

## M – Chunk 1: Common errors and what they mean
| Error | Cause | What to do |
|---|---|---|
| Auth / connection expired (401) | Password changed, token expired | Reconnect; use a separate account for integrations |
| Required field missing (400) | Empty email, wrong format | Filter / format first |
| Not found (404) | Record deleted, wrong ID | Lookup step + a "not found" route |
| Rate limit (429) | Too many requests at once | Delay, batch, retry later |
| Server error (500 / 503) | A problem on the other app's side | Auto retry (after a while) |
| Duplicate | The same event twice | Lookup / upsert, unique ID check |
| Timeout | Big data or a slow API | Smaller batches |

## M – Chunk 2: Error handling in the three tools
| Feature | Zapier | Make | n8n |
|---|---|---|---|
| Run history / logs | Zap history | Scenario history | Executions list |
| Auto retry | Autoreplay (depends on plan) | Retry with the Break handler | Node settings: Retry On Fail |
| Error route | Error handling paths (where available) | Error handler routes (Resume, Ignore, Break, Rollback) | Error Trigger workflow; node "On Error: continue" |
| Alerts | Failure email notifications | Error notifications | Email / Slack from an error workflow |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A step runs", "kind": "start"},
  {"id": "b", "label": "Success?", "kind": "decision"},
  {"id": "c", "label": "Next step", "kind": "end"},
  {"id": "d", "label": "Temporary error (429 / 500)?", "kind": "decision"},
  {"id": "e", "label": "Retry after 1, 5, 15 minutes; still failing → error route"},
  {"id": "f", "label": "Error route: row in a backup sheet + alert the team", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "b", "to": "d", "label": "No"},
  {"from": "d", "to": "e", "label": "Yes"},
  {"from": "d", "to": "f", "label": "No"},
  {"from": "e", "to": "f"}
 ]
}
```

## M – Chunk 3: Testing checklist
```mindmap
{
 "center": "Test before go-live",
 "branches": [
  {"label": "Happy path", "children": ["Normal data, all correct"]},
  {"label": "Edge cases", "children": ["Empty field", "Long name, emoji", "Duplicate entry"]},
  {"label": "Failure", "children": ["Wrong API key", "Simulate the app being down"]},
  {"label": "Volume", "children": ["20-50 entries at once", "Check limits"]}
 ]
}
```

- **Keep test data separate:** a test sheet, a test CRM pipeline or a "TEST" tag; never send test emails to real customers.
- **Test one step at a time**, then the whole workflow end to end.
- Keep a test-case table: input, expected, actual, pass / fail.

## M – Chunk 4: Monitoring and documentation
- **Who gets alerts:** one person + a backup (a team email or Slack channel).
- **Weekly check:** run history, failed runs, task usage (close to the limit?).
- **Naming:** a clear name like "LEADS | Website form → HubSpot | v2".
- **Runbook (1 page):** what the workflow does, the trigger, which apps and accounts it's connected through, what to do if it fails, who owns it.

```callout
{
 "kind": "remember",
 "title": "Not on personal accounts",
 "body": "Connect client or company workflows through the company's integration account, not your personal Gmail. Then the workflow won't break if you leave the job or change your password. Always keep passwords and API keys in the tool's credentials vault."
}
```

## H – Hands-on
**Worked example (n8n).** Build a separate workflow: **Error Trigger** node → Gmail node: "Workflow {{workflow.name}} failed at node {{execution.lastNodeExecuted}}, link {{execution.url}}". Then select this error workflow in the main workflow's settings. Turn on "Retry On Fail" (3 tries, with a wait) on the CRM node.

**Your turn.**
1. Add an error alert (to your email) to the mini-project workflow.
2. Make a deliberate mistake (wrong sheet ID or wrong email format) and see whether the alert arrives.
3. Write a 1-page runbook for your workflow.
4. Make a table of 8 test cases: 3 normal, 3 edge cases, 2 failures.

## J – Summary
- Common errors: auth, missing field, not found, rate limit, server error, duplicate.
- Temporary error → retry; permanent → error route + backup + alert.
- Before go-live: happy path, edge cases, failure and volume tests.
- Monitoring: alerts, weekly check, clear names, runbook, company credentials.
## O – What's next
Next lesson: **Capstone**: a lead-to-CRM automation with a demo video.
===cheat-hi===
**Error handling**

- 401 reconnect · 400 filter · 404 lookup · 429 delay · 500 retry
- Temporary → retry · Permanent → error route + alert
- Test: happy · edge · failure · volume
- Runbook + saaf naam + weekly check
- Company account, personal nahi
===cheat-en===
**Error handling**

- 401 reconnect · 400 filter · 404 lookup · 429 delay · 500 retry
- Temporary → retry · Permanent → error route + alert
- Test: happy · edge · failure · volume
- Runbook + clear names + weekly check
- Company account, not personal
===questions===
Q: 429 error aaye to sabse sahi kya hai? || What's the best response to a 429 error?
- API key delete karo || Delete the API key
* Delay / batch lagao aur baad mein retry || Add a delay / batching and retry later
- Workflow band karo || Turn the workflow off
> 429 = zyada requests; thoda ruk ke dobara bhejo. || 429 = too many requests; wait a bit and send again.

Q: CRM password badalne se workflow chupchaap fail hota raha. Kya missing tha? || A workflow kept failing silently after the CRM password changed. What was missing?
* Error alert / notification || An error alert / notification
- Zyada actions || More actions
- AI step || An AI step
> Error alert hota to usi din pata chal jaata. || With an error alert, they'd have known the same day.

Q: Client ka workflow kis account se jodna chahiye? || Which account should a client's workflow be connected through?
- Aapke personal Gmail se || Your personal Gmail
* Company / client ke integration account se || The company / client's integration account
- Kisi dost ke account se || A friend's account
> Personal account pe workflow aapke jaane ya password badalne pe toot jaata hai. || On a personal account, the workflow breaks when you leave or change your password.

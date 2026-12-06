---
title: AI steps: workflow mein ChatGPT / Gemini
type: text
minutes: 14
free: false
---
===hi===
## S – Story: 200 enquiries, 3 minute mein sorted
Ek travel agency ko roz 200 WhatsApp aur email enquiries aati thi: kuch booking, kuch complaint, kuch sirf "price?" Team pehle har message padh ke tag lagati thi. Phir unhone workflow mein ek AI step joda: message → AI se category (Booking / Complaint / Price query), language aur urgency → sahi team ko assign. Galat tags kam hue, aur complaints pehle ghante mein handle hone lagi. Par ek rule rakha: refund ya paise wale decision hamesha insaan karega.

**Is lesson ke baad aap workflow mein AI steps kahan lagate hain, achha prompt aur structured (JSON) output kaise lete hain, cost aur limits kaise sambhalte hain, aur AI ki galti se kaise bachte hain, yeh seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "AI jod do, sab apne aap ho jaayega!"},
  {"character": "guru", "mood": "explaining", "say": "AI ek smart intern hai: tez, par kabhi-kabhi confident galti karta hai."},
  {"character": "chintu", "mood": "thinking", "say": "To use control kaise karein?"},
  {"character": "guru", "mood": "happy", "say": "Saaf prompt, fixed output format, aur zaroori jagah insaan ka check."}
 ]
}
```

## A – Analogy: naya intern
Naye intern ko aap kaam dete ho: "Har email padho, ek shabd mein batao kis team ka hai, sirf in 3 options mein se." Saaf instruction, fixed options, aur shuru mein uska kaam check karte ho. AI step bilkul aisa hi hai.

## M – Chunk 1: AI kahan kaam aata hai
| Kaam | Input | Output |
|---|---|---|
| Classify | Email / message | Category: Booking / Complaint / Price |
| Extract | Resume, invoice, form ka free text | Naam, phone, amount, date (fields) |
| Summarise | Lamba email ya call notes | 3 line summary |
| Draft | Lead ki details | Personal reply ka draft (insaan bheje) |
| Translate | Hindi / regional message | English (ya ulta) |
| Score | Lead ka budget, need, timeline | Hot / Warm / Cold + wajah |

Tools: Zapier mein ChatGPT / OpenAI aur AI by Zapier steps; Make mein OpenAI, Gemini, Anthropic Claude modules; n8n mein OpenAI node, AI Agent node aur Basic LLM Chain. Sab mein API key ya account connect karna hota hai.

## M – Chunk 2: Achha AI prompt workflow ke liye
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Role: 'Tum travel agency ke support classifier ho'", "kind": "start"},
  {"id": "b", "label": "Task: message padh ke category do"},
  {"id": "c", "label": "Options fixed: Booking, Complaint, Price, Other"},
  {"id": "d", "label": "Output format: sirf JSON"},
  {"id": "e", "label": "Data: {{message}} variable", "kind": "end"}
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
 "kind": "example",
 "title": "Workflow wala prompt",
 "body": "Tum ek travel agency ke support classifier ho. Neeche diya message padho. Sirf yeh JSON lautao, aur kuch nahi: {\"category\": \"Booking | Complaint | Price | Other\", \"urgency\": \"High | Normal\", \"language\": \"Hindi | English | Other\", \"summary\": \"ek line\"}. Agar samajh na aaye to category Other rakho. Message: {{message}}"
}
```

**Structured output kyun?** Agle step (router) ko "Complaint" jaisi fixed value chahiye, lambi kahani nahi. Kai tools mein "JSON mode" / structured output ka option hota hai; use on karo, phir JSON parse step se fields nikaalo.

## M – Chunk 3: AI ki galti se bachna
```mindmap
{
 "center": "Safe AI step",
 "branches": [
  {"label": "Fixed options", "children": ["Category list do", "Unknown = Other"]},
  {"label": "Check", "children": ["Galat format → fallback", "Shuru mein insaan review"]},
  {"label": "Human in loop", "children": ["Paise, refund, legal", "Bahar jaane wale reply"]},
  {"label": "Data", "children": ["Zaroori data hi bhejo", "OTP / card kabhi nahi"]}
 ]
}
```

- **Fallback:** AI ka output expected values mein na ho to "Other / Needs review" route.
- **Draft, auto-send nahi:** customer ko jaane wala reply pehle draft ya "approval" step mein, jab tak quality pakki na ho.
- **Data privacy:** customer ka sirf utna data AI ko bhejo jitna task ke liye zaroori hai. Company ki AI policy follow karo.

## M – Chunk 4: Cost aur limits
| Cheez | Kya dhyan rakhein |
|---|---|
| Tokens | AI ka bill input + output tokens pe; lamba prompt = zyada cost |
| Model | Classify / extract ke liye chhota sasta model kaafi; mushkil likhai ke liye bada |
| Tasks / operations | AI step bhi automation tool mein ek task / operation gina jaata hai |
| Rate limit | Ek saath zyada requests pe 429; batch ya delay lagao |
| Budget | AI provider mein monthly spending limit set karo |

## H – Haath se karo
**Worked example (Make).** Gmail "Watch emails" (label: enquiries) → OpenAI "Create a completion" (upar wala prompt, JSON mode) → "Parse JSON" → Router: Complaint → support head ko alert + sheet; Booking → sales sheet; Price → auto draft reply Gmail Drafts mein; Other → "Needs review" sheet.

**Aapki baari.**
1. 10 dummy customer messages likho (Hinglish aur English mix).
2. Upar wala classifier prompt apne business ke hisaab se badlo.
3. Pehle seedhe ChatGPT / Gemini mein 10 messages pe test karo; kitne sahi aaye, likho.
4. Phir apne tool mein AI step jodo aur output ko sheet ke columns mein map karo.

## J – Summary
- AI steps: classify, extract, summarise, draft, translate, score.
- Prompt: role + task + fixed options + JSON format + {{data}}.
- Fallback route, insaan ka approval, sirf zaroori data.
- Cost: tokens, sahi model, spending limit.
## O – Aage kya
Agla module: **Error handling, testing aur monitoring**.
===en===
## S – Story: 200 enquiries sorted in 3 minutes
A travel agency got 200 WhatsApp and email enquiries a day: some bookings, some complaints, some just "price?" The team used to read and tag every message. Then they added an AI step to the workflow: message → AI gives the category (Booking / Complaint / Price query), language and urgency → assigned to the right team. Wrong tags dropped, and complaints started getting handled within the first hour. But they kept one rule: refunds and money decisions are always made by a person.

**After this lesson you'll know where AI steps fit in a workflow, how to get a good prompt and structured (JSON) output, how to manage cost and limits, and how to guard against AI mistakes.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Add AI and everything will happen on its own!"},
  {"character": "guru", "mood": "explaining", "say": "AI is a smart intern: fast, but sometimes confidently wrong."},
  {"character": "chintu", "mood": "thinking", "say": "So how do we control it?"},
  {"character": "guru", "mood": "happy", "say": "A clear prompt, a fixed output format, and a human check where it matters."}
 ]
}
```

## A – Analogy: a new intern
You give a new intern a task: "Read each email and tell me in one word which team it's for, choosing only from these 3 options." Clear instructions, fixed options, and you check their work at first. An AI step is exactly like that.

## M – Chunk 1: Where AI helps
| Task | Input | Output |
|---|---|---|
| Classify | An email / message | Category: Booking / Complaint / Price |
| Extract | Free text in a resume, invoice or form | Name, phone, amount, date (fields) |
| Summarise | A long email or call notes | A 3-line summary |
| Draft | Lead details | A personal reply draft (a person sends it) |
| Translate | A Hindi / regional message | English (or the reverse) |
| Score | A lead's budget, need, timeline | Hot / Warm / Cold + the reason |

Tools: Zapier has ChatGPT / OpenAI and AI by Zapier steps; Make has OpenAI, Gemini and Anthropic Claude modules; n8n has the OpenAI node, the AI Agent node and the Basic LLM Chain. Each needs an API key or account connected.

## M – Chunk 2: A good AI prompt for workflows
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Role: 'You are a travel agency's support classifier'", "kind": "start"},
  {"id": "b", "label": "Task: read the message and give a category"},
  {"id": "c", "label": "Fixed options: Booking, Complaint, Price, Other"},
  {"id": "d", "label": "Output format: JSON only"},
  {"id": "e", "label": "Data: the {{message}} variable", "kind": "end"}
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
 "kind": "example",
 "title": "A workflow prompt",
 "body": "You are a travel agency's support classifier. Read the message below. Return only this JSON and nothing else: {\"category\": \"Booking | Complaint | Price | Other\", \"urgency\": \"High | Normal\", \"language\": \"Hindi | English | Other\", \"summary\": \"one line\"}. If unclear, use the category Other. Message: {{message}}"
}
```

**Why structured output?** The next step (the router) needs a fixed value like "Complaint", not a long story. Many tools have a "JSON mode" / structured output option; turn it on, then pull out the fields with a JSON parse step.

## M – Chunk 3: Guarding against AI mistakes
```mindmap
{
 "center": "A safe AI step",
 "branches": [
  {"label": "Fixed options", "children": ["Give a category list", "Unknown = Other"]},
  {"label": "Check", "children": ["Wrong format → fallback", "Human review at first"]},
  {"label": "Human in the loop", "children": ["Money, refunds, legal", "Outgoing replies"]},
  {"label": "Data", "children": ["Send only needed data", "Never OTP / card"]}
 ]
}
```

- **Fallback:** if the AI's output isn't one of the expected values, route it to "Other / Needs review".
- **Draft, don't auto-send:** replies going to customers go into a draft or an "approval" step until the quality is proven.
- **Data privacy:** send the AI only as much customer data as the task needs. Follow the company's AI policy.

## M – Chunk 4: Cost and limits
| Item | What to watch |
|---|---|
| Tokens | AI bills on input + output tokens; a long prompt costs more |
| Model | A small, cheap model is enough to classify / extract; use a bigger one for hard writing |
| Tasks / operations | The AI step also counts as a task / operation in the automation tool |
| Rate limits | Too many requests at once give a 429; add batching or a delay |
| Budget | Set a monthly spending limit with the AI provider |

## H – Hands-on
**Worked example (Make).** Gmail "Watch emails" (label: enquiries) → OpenAI "Create a completion" (the prompt above, JSON mode) → "Parse JSON" → Router: Complaint → alert the support head + sheet; Booking → sales sheet; Price → an auto draft reply in Gmail Drafts; Other → "Needs review" sheet.

**Your turn.**
1. Write 10 dummy customer messages (a mix of Hinglish and English).
2. Adapt the classifier prompt above to your business.
3. Test it first directly in ChatGPT / Gemini on the 10 messages; note how many came out right.
4. Then add the AI step in your tool and map the output to sheet columns.

## J – Summary
- AI steps: classify, extract, summarise, draft, translate, score.
- Prompt: role + task + fixed options + JSON format + {{data}}.
- A fallback route, human approval, only the data needed.
- Cost: tokens, the right model, a spending limit.
## O – What's next
Next module: **Error handling, testing and monitoring**.
===cheat-hi===
**AI steps**

- Classify · Extract · Summarise · Draft · Translate · Score
- Prompt = Role + Task + Fixed options + JSON + {{data}}
- Unknown → Other / Needs review
- Paise / refund / bahar ka reply = insaan approve
- Chhota model + spending limit
===cheat-en===
**AI steps**

- Classify · Extract · Summarise · Draft · Translate · Score
- Prompt = Role + Task + Fixed options + JSON + {{data}}
- Unknown → Other / Needs review
- Money / refunds / outgoing replies = human approves
- Small model + spending limit
===questions===
Q: AI step se router ke liye output kaisa hona chahiye? || What output should an AI step give a router?
- Lamba paragraph || A long paragraph
* Fixed options wala structured JSON || Structured JSON with fixed options
- Emoji || Emojis
> Router ko "Complaint" jaisi fixed value chahiye; JSON se fields nikalna aasaan hai. || The router needs a fixed value like "Complaint"; fields are easy to pull from JSON.

Q: AI ne category "Angry customer" di jo list mein nahi hai. Kya hona chahiye? || The AI returned "Angry customer", which isn't in the list. What should happen?
* Fallback route: "Needs review" || Fallback route: "Needs review"
- Workflow band kar do hamesha ke liye || Shut the workflow down for good
- Kisi bhi team ko bhej do || Send it to any team
> Unexpected output ko insaan ke review mein bhejo. || Send unexpected output for human review.

Q: Refund ka decision workflow mein kaun le? || Who makes refund decisions in the workflow?
- AI khud || The AI itself
* Insaan (AI sirf summary / draft de) || A person (the AI only gives a summary / draft)
- Koi nahi || No one
> Paise aur legal decisions mein human in the loop rakho. || Keep a human in the loop for money and legal decisions.

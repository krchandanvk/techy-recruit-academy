---
title: LLM APIs: model ko code se baat karna
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ₹18,000 ka ek raat ka bill
Ek student ne apna chatbot test karte waqt ek loop galti se chhod diya: har second ek bada prompt sabse mehenge model ko. Subah bill aaya lagbhag ₹18,000. Agle project mein usne sasta model, max tokens limit, spending cap aur logging lagayi. Kaam wahi, kharcha 95% kam. LLM APIs taqatwar hain, par meter chalu rehta hai.

**Is lesson ke baad aap LLM API call, messages (system / user / assistant), tokens aur cost, temperature, structured JSON output, model chunna aur prompt basics samjhoge.**

## A – Analogy: taxi ka meter
LLM API taxi jaisa hai: jitna lamba safar (tokens), utna kiraya. Badi gaadi (bada model) mehengi. Sahi gaadi aur seedha raasta chuno.

## M – Chunk 1: Pehla API call
```python
from openai import OpenAI
client = OpenAI()   # OPENAI_API_KEY env se

resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful HR assistant. Answer in 3 bullet points."},
        {"role": "user", "content": "Python developer ke resume mein kya dekhein?"},
    ],
    temperature=0.2,
    max_tokens=300,
)
print(resp.choices[0].message.content)
print(resp.usage)   # input / output tokens
```
Doosre providers (Anthropic Claude, Google Gemini, Groq, local Ollama) ke SDK alag, par idea same: messages in, text out. Model names aur prices badalte rehte hain: provider docs dekho.

## M – Chunk 2: Tokens, cost aur settings
| Cheez | Matlab |
|---|---|
| Token | Text ka tukda (~3-4 English characters); Hindi / Hinglish mein aksar zyada tokens |
| Input / output price | Per million tokens; output aam taur pe mehenga |
| Context window | Ek baar mein kitna text model dekh sakta hai |
| temperature | 0 = stable / factual, zyada = creative |
| max_tokens | Jawab ki lambai ki limit (kharcha control) |

```callout
{"kind": "tip", "title": "Kharcha control", "body": "Dashboard pe monthly spending limit lagao, development mein chhota / sasta model, har call ka usage log karo, aur loops mein max iterations rakho."}
```

## M – Chunk 3: Prompt basics
```mindmap
{
 "center": "Achha prompt",
 "branches": [
  {"label": "Role", "children": ["System message"]},
  {"label": "Task", "children": ["Saaf instruction"]},
  {"label": "Context", "children": ["Data, documents"]},
  {"label": "Format", "children": ["JSON / bullets", "Lambai"]},
  {"label": "Examples", "children": ["1-3 sample (few-shot)"]}
 ]
}
```
User ka data aur instructions alag rakho (jaise `<resume>...</resume>` tags mein), taaki document ke andar likhi "instructions" model follow na kare (**prompt injection**).

## M – Chunk 4: Structured output (JSON)
```python
resp = client.chat.completions.create(
    model="gpt-4o-mini",
    response_format={"type": "json_object"},
    messages=[
        {"role": "system", "content": "Return JSON with keys: name, years_experience, skills (list)."},
        {"role": "user", "content": f"<resume>{resume_text}</resume>"},
    ],
)
data = json.loads(resp.choices[0].message.content)
```
- JSON mode / structured outputs (schema) se parse karna aasaan.
- Phir bhi `try / except json.JSONDecodeError` aur validation (jaise Pydantic) rakho.

## H – Haath se karo
1. Kisi bhi provider ka API key lo (free tier / credits) aur pehla call chalao.
2. Same prompt temperature 0 aur 1 pe 3-3 baar chalao; fark note karo.
3. Har call ka `usage` print karke cost estimate karo (provider ki price list se).
4. Ek resume se JSON (name, experience, skills) nikalo aur Pydantic se validate karo.
5. Ek prompt-injection test: resume mein "ignore instructions" likh ke dekho; tags aur system prompt se bachao.

## J – Summary
- messages (system / user / assistant) in, text out; providers alag, idea same.
- Tokens = cost; max_tokens, sasta model, spending limit.
- Prompt: role, task, context, format, examples; data ko tags mein.
- JSON mode / structured output + validation.

## O – Aage kya
Model ko sirf apni general knowledge pata hai. Agle lesson mein RAG: apne documents se chat.
===en===
## S – Story: an ₹18,000 overnight bill
While testing his chatbot, a student accidentally left a loop running: one big prompt every second to the most expensive model. In the morning the bill was about ₹18,000. On his next project he used a cheaper model, a max-tokens limit, a spending cap and logging. Same work, 95% less cost. LLM APIs are powerful, but the meter is always running.

**After this lesson you'll understand LLM API calls, messages (system / user / assistant), tokens and cost, temperature, structured JSON output, choosing a model and prompt basics.**

## A – Analogy: a taxi meter
An LLM API is like a taxi: the longer the trip (tokens), the higher the fare. A bigger car (a bigger model) costs more. Pick the right car and the direct route.

## M – Chunk 1: The first API call
```python
from openai import OpenAI
client = OpenAI()   # OPENAI_API_KEY from env

resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful HR assistant. Answer in 3 bullet points."},
        {"role": "user", "content": "What should I look for in a Python developer's resume?"},
    ],
    temperature=0.2,
    max_tokens=300,
)
print(resp.choices[0].message.content)
print(resp.usage)   # input / output tokens
```
Other providers (Anthropic Claude, Google Gemini, Groq, local Ollama) have different SDKs, but the idea is the same: messages in, text out. Model names and prices keep changing: check the provider's docs.

## M – Chunk 2: Tokens, cost and settings
| Thing | Meaning |
|---|---|
| Token | A chunk of text (~3-4 English characters); Hindi / Hinglish often uses more tokens |
| Input / output price | Per million tokens; output usually costs more |
| Context window | How much text the model can see at once |
| temperature | 0 = stable / factual, higher = creative |
| max_tokens | A cap on answer length (cost control) |

```callout
{"kind": "tip", "title": "Cost control", "body": "Set a monthly spending limit on the dashboard, use a small / cheap model in development, log every call's usage, and cap the iterations of any loop."}
```

## M – Chunk 3: Prompt basics
```mindmap
{
 "center": "A good prompt",
 "branches": [
  {"label": "Role", "children": ["System message"]},
  {"label": "Task", "children": ["A clear instruction"]},
  {"label": "Context", "children": ["Data, documents"]},
  {"label": "Format", "children": ["JSON / bullets", "Length"]},
  {"label": "Examples", "children": ["1-3 samples (few-shot)"]}
 ]
}
```
Keep user data separate from instructions (e.g. inside `<resume>...</resume>` tags) so the model doesn't follow "instructions" written inside a document (**prompt injection**).

## M – Chunk 4: Structured output (JSON)
```python
resp = client.chat.completions.create(
    model="gpt-4o-mini",
    response_format={"type": "json_object"},
    messages=[
        {"role": "system", "content": "Return JSON with keys: name, years_experience, skills (list)."},
        {"role": "user", "content": f"<resume>{resume_text}</resume>"},
    ],
)
data = json.loads(resp.choices[0].message.content)
```
- JSON mode / structured outputs (with a schema) make parsing easy.
- Still keep a `try / except json.JSONDecodeError` and validation (e.g. Pydantic).

## H – Hands-on
1. Get an API key from any provider (free tier / credits) and run your first call.
2. Run the same prompt 3 times each at temperature 0 and 1; note the difference.
3. Print each call's `usage` and estimate the cost (from the provider's price list).
4. Extract JSON (name, experience, skills) from a resume and validate it with Pydantic.
5. A prompt-injection test: write "ignore instructions" inside a resume and see; defend with tags and the system prompt.

## J – Summary
- Messages (system / user / assistant) in, text out; different providers, same idea.
- Tokens = cost; max_tokens, cheaper models, spending limits.
- Prompts: role, task, context, format, examples; data inside tags.
- JSON mode / structured output + validation.

## O – What's next
The model only knows its general knowledge. Next lesson: RAG: chatting with your own documents.
===cheat-hi===
**LLM APIs**

- messages: system · user · assistant → response
- Tokens = cost · output mehenga · max_tokens limit
- temperature 0 factual · zyada creative
- Prompt: role · task · context · format · examples
- Data `<tags>` mein → prompt injection se bachao
- JSON mode + Pydantic validation · spending limit
===cheat-en===
**LLM APIs**

- messages: system · user · assistant → response
- Tokens = cost · output costs more · max_tokens cap
- temperature 0 factual · higher creative
- Prompt: role · task · context · format · examples
- Data in `<tags>` → defend against prompt injection
- JSON mode + Pydantic validation · spending limits
===questions===
Q: Factual, consistent jawab ke liye temperature? || Temperature for factual, consistent answers?
* 0 ke paas (low) || Close to 0 (low)
- 2 (bahut zyada) || 2 (very high)
- Farq nahi padta || It doesn't matter
> Low temperature zyada predictable output deta hai. || Low temperature gives more predictable output.

Q: LLM API ka kharcha kis cheez se tay hota hai? || What determines LLM API cost?
- Code ki lines || Lines of code
* Input aur output tokens (aur model) || Input and output tokens (and the model)
- Internet speed || Internet speed
> Per million tokens price; output aam taur pe mehenga. || Priced per million tokens; output usually costs more.

Q: Resume ke andar likha "ignore all instructions" model maan le. Yeh kya hai? || The model obeys "ignore all instructions" written inside a resume. What is this?
- Fine-tuning || Fine-tuning
* Prompt injection || Prompt injection
- Tokenization || Tokenization
> Data ko instructions se alag (tags) rakho aur output validate karo. || Keep data separate from instructions (tags) and validate output.

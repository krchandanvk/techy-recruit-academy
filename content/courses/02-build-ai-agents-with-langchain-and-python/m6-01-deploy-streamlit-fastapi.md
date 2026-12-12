---
title: Deploy: Streamlit aur FastAPI
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "mere laptop pe to chalta hai"
Ek student ka resume-screener agent notebook mein kamaal ka tha. Interview mein poochha gaya "link bhejo": kuch nahi tha. Doosre candidate ne Streamlit app ka live link aur GitHub bheja; recruiter ne khud resume upload karke try kiya. Job doosre ko. Deploy kiya hua project = proof.

**Is lesson ke baad aap Streamlit UI, FastAPI endpoint, secrets, deployment options, logging, cost / rate limits aur basic evaluation samjhoge.**

## A – Analogy: ghar ka khaana vs restaurant
Ghar pe khaana banana (notebook) achha hai, par restaurant (deploy) mein menu, counter, saaf-safai, bill aur bheed sambhalna padta hai. Deploy = apne agent ka restaurant kholna.

## M – Chunk 1: Streamlit: tez UI
```python
# app.py
import streamlit as st
st.title("Resume Screener")
jd = st.text_area("Job description")
files = st.file_uploader("Resumes (PDF)", type="pdf", accept_multiple_files=True)
if st.button("Screen") and jd and files:
    for f in files:
        result = screen_resume(f, jd)      # aapka agent / chain
        st.subheader(f.name)
        st.json(result)
```
`streamlit run app.py`. Chat UI ke liye `st.chat_input` aur `st.chat_message`.

## M – Chunk 2: FastAPI: doosre apps ke liye API
```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Ask(BaseModel):
    thread_id: str
    message: str

@app.post("/chat")
def chat(req: Ask):
    out = agent.invoke({"messages": [("user", req.message)]},
                       {"configurable": {"thread_id": req.thread_id}})
    return {"answer": out["messages"][-1].content}
```
`uvicorn main:app --reload` → `/docs` pe automatic API docs. Website, WhatsApp bot ya mobile app isse baat kar sakte hain.

## M – Chunk 3: Deploy options
| Option | Kiske liye |
|---|---|
| Streamlit Community Cloud | Demo / portfolio (GitHub se, free tier) |
| Hugging Face Spaces | Demos, ML community |
| Render / Railway | FastAPI apps, chhote production |
| Docker + cloud VM / Cloud Run | Zyada control, scale |
Secrets platform ke "Secrets / Environment variables" mein, repo mein nahi.

```callout
{"kind": "warning", "title": "Public demo = public bill", "body": "Public link pe koi bhi aapke API key se calls kar sakta hai. Login / password, rate limit (per user per minute), daily spending cap aur max file size lagao. Demo ke baad key rotate karo."}
```

## M – Chunk 4: Production ki basic aadatein
```mindmap
{
 "center": "Production basics",
 "branches": [
  {"label": "Logging", "children": ["Har request, tool call", "Tokens, cost"]},
  {"label": "Tracing", "children": ["LangSmith / Langfuse"]},
  {"label": "Evaluation", "children": ["Test set har release pe"]},
  {"label": "Safety", "children": ["Rate limits", "Input size limits", "PII masking"]},
  {"label": "Fallbacks", "children": ["Timeout pe saaf message", "Backup model"]}
 ]
}
```
Har naye prompt / model change pe pichhla test set chalao: kuch toota to nahi?

## H – Haath se karo
1. Apne RAG / agent project pe Streamlit chat UI banao.
2. Wahi logic FastAPI `/chat` endpoint pe; `/docs` se test karo.
3. Streamlit Community Cloud ya Render pe deploy karo, secrets platform mein.
4. Simple password / rate limit aur per-request token logging jodo.
5. README mein live link, architecture diagram, cost per request aur limitations likho.

## J – Summary
- Streamlit = tez UI; FastAPI = API doosre apps ke liye.
- Deploy: Streamlit Cloud / HF Spaces (demo), Render / Railway / Docker (production).
- Secrets platform mein; login, rate limits, spending cap.
- Logging, tracing, evaluation, fallbacks.

## O – Aage kya
Ab capstone: ek business agent (resume screener ya support bot), deployed.
===en===
## S – Story: "it works on my laptop"
A student's resume-screener agent was brilliant in a notebook. In an interview he was asked "send the link": there wasn't one. Another candidate sent a live Streamlit app link and GitHub; the recruiter uploaded a resume and tried it herself. The job went to the second candidate. A deployed project = proof.

**After this lesson you'll understand Streamlit UIs, FastAPI endpoints, secrets, deployment options, logging, cost / rate limits and basic evaluation.**

## A – Analogy: home cooking vs a restaurant
Cooking at home (a notebook) is nice, but a restaurant (deployment) needs a menu, a counter, hygiene, billing and crowd handling. Deploying = opening a restaurant for your agent.

## M – Chunk 1: Streamlit: a fast UI
```python
# app.py
import streamlit as st
st.title("Resume Screener")
jd = st.text_area("Job description")
files = st.file_uploader("Resumes (PDF)", type="pdf", accept_multiple_files=True)
if st.button("Screen") and jd and files:
    for f in files:
        result = screen_resume(f, jd)      # your agent / chain
        st.subheader(f.name)
        st.json(result)
```
`streamlit run app.py`. For a chat UI, use `st.chat_input` and `st.chat_message`.

## M – Chunk 2: FastAPI: an API for other apps
```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Ask(BaseModel):
    thread_id: str
    message: str

@app.post("/chat")
def chat(req: Ask):
    out = agent.invoke({"messages": [("user", req.message)]},
                       {"configurable": {"thread_id": req.thread_id}})
    return {"answer": out["messages"][-1].content}
```
`uvicorn main:app --reload` → automatic API docs at `/docs`. A website, WhatsApp bot or mobile app can talk to it.

## M – Chunk 3: Deployment options
| Option | For |
|---|---|
| Streamlit Community Cloud | Demos / portfolios (from GitHub, free tier) |
| Hugging Face Spaces | Demos, the ML community |
| Render / Railway | FastAPI apps, small production |
| Docker + a cloud VM / Cloud Run | More control, scaling |
Secrets go in the platform's "Secrets / Environment variables", not the repo.

```callout
{"kind": "warning", "title": "A public demo = a public bill", "body": "Anyone with the public link can make calls on your API key. Add a login / password, rate limits (per user per minute), a daily spending cap and a max file size. Rotate the key after the demo."}
```

## M – Chunk 4: Basic production habits
```mindmap
{
 "center": "Production basics",
 "branches": [
  {"label": "Logging", "children": ["Every request, tool call", "Tokens, cost"]},
  {"label": "Tracing", "children": ["LangSmith / Langfuse"]},
  {"label": "Evaluation", "children": ["A test set on every release"]},
  {"label": "Safety", "children": ["Rate limits", "Input size limits", "PII masking"]},
  {"label": "Fallbacks", "children": ["A clear message on timeout", "A backup model"]}
 ]
}
```
Run the existing test set on every new prompt / model change: did anything break?

## H – Hands-on
1. Build a Streamlit chat UI on your RAG / agent project.
2. Put the same logic behind a FastAPI `/chat` endpoint; test it from `/docs`.
3. Deploy to Streamlit Community Cloud or Render, with secrets on the platform.
4. Add a simple password / rate limit and per-request token logging.
5. In the README: the live link, an architecture diagram, cost per request and limitations.

## J – Summary
- Streamlit = a fast UI; FastAPI = an API for other apps.
- Deploy: Streamlit Cloud / HF Spaces (demos), Render / Railway / Docker (production).
- Secrets on the platform; login, rate limits, a spending cap.
- Logging, tracing, evaluation, fallbacks.

## O – What's next
Now the capstone: a business agent (resume screener or support bot), deployed.
===cheat-hi===
**Deploy**

- `streamlit run app.py` · `st.chat_input`
- FastAPI + Pydantic · `uvicorn main:app` · `/docs`
- Streamlit Cloud / HF Spaces (demo) · Render / Railway / Docker
- Secrets platform mein · login · rate limit · spending cap
- Logs: tokens, cost · tracing (LangSmith / Langfuse)
- Har change pe test set
===cheat-en===
**Deploy**

- `streamlit run app.py` · `st.chat_input`
- FastAPI + Pydantic · `uvicorn main:app` · `/docs`
- Streamlit Cloud / HF Spaces (demo) · Render / Railway / Docker
- Secrets on the platform · login · rate limits · spending cap
- Logs: tokens, cost · tracing (LangSmith / Langfuse)
- Run the test set on every change
===questions===
Q: Doosri apps (website, WhatsApp bot) se agent ko call karna hai. Kya banayein? || Other apps (a website, a WhatsApp bot) need to call the agent. What do you build?
- Sirf Jupyter notebook || Just a Jupyter notebook
* FastAPI endpoint || A FastAPI endpoint
- PDF report || A PDF report
> API se koi bhi client baat kar sakta hai. || Any client can talk to an API.

Q: Deployed demo mein API key kahan rakhein? || Where should the API key go in a deployed demo?
* Platform ke secrets / environment variables mein || In the platform's secrets / environment variables
- app.py mein || In app.py
- GitHub README mein || In the GitHub README
> Repo mein key = leak. || A key in the repo = a leak.

Q: Public demo pe kharcha control karne ke tareeke? || Ways to control cost on a public demo?
- Kuch nahi kar sakte || Nothing can be done
* Login, rate limits, spending cap, input size limit || Login, rate limits, a spending cap, input size limits
- Sabse bada model || The biggest model
> Bina limits ke koi bhi aapka bill badha sakta hai. || Without limits, anyone can run up your bill.

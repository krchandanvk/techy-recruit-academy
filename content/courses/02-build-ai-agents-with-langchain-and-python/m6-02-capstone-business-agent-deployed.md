---
title: Capstone: business agent (resume screener ya support bot), deployed
type: task
minutes: 900
free: false
---
===hi===
## S – Project ka goal
Ek asli business problem ke liye AI agent banao aur deploy karo: **Option A** resume screener (JD + resumes → ranked shortlist, reasons, interview questions) ya **Option B** support bot (FAQ / policy docs se RAG + tools jaise order status, ticket banana). Yahi aapka AI Engineer / LLM Developer portfolio hai.

## H – Kya karna hai
1. **Problem doc (1 page):** user kaun, kya dard, success metric (jaise screening time 80% kam, 70% sawaal bina human ke hal).
2. **Architecture:** diagram: UI → API → agent (LangGraph) → tools / RAG → DB; model choice aur kyun.
3. **Build:** RAG (citations), 3+ tools (kam se kam ek write tool human approval ke saath), memory (thread + profile), structured JSON outputs + validation.
4. **Safety:** prompt-injection defence (data tags), PII handling, max steps, rate limits, spending cap, "pata nahi" behaviour.
5. **Evaluation:** 30+ test cases (expected output), accuracy / faithfulness table, 2 versions compare.
6. **Deploy:** Streamlit / FastAPI live link (password protected), secrets platform mein, logging (tokens, cost).
7. **Docs + demo:** README (setup, architecture, results, cost per request, limitations), 5-minute demo video.

## J – Submit karne se pehle check
- Live link + GitHub repo (bina keys) + evaluation sheet + demo video.
- Sirf dummy / public data: asli candidates ya customers ka personal data nahi.
- Resume screener mein bias check: naam, gender, umar, dharm jaise factors score mein na aayein; final faisla insaan ka.
- Cost aur limitations imaandari se likhe.
- LinkedIn post: problem → solution → result (link ke saath).
===en===
## S – Project goal
Build and deploy an AI agent for a real business problem: **Option A** a resume screener (JD + resumes → a ranked shortlist, reasons, interview questions) or **Option B** a support bot (RAG over FAQ / policy docs + tools such as order status and creating tickets). This is your AI Engineer / LLM Developer portfolio.

## H – What to do
1. **Problem doc (1 page):** who the user is, the pain, a success metric (e.g. 80% less screening time, 70% of questions solved without a human).
2. **Architecture:** a diagram: UI → API → agent (LangGraph) → tools / RAG → DB; the model choice and why.
3. **Build:** RAG (citations), 3+ tools (at least one write tool with human approval), memory (thread + profile), structured JSON outputs + validation.
4. **Safety:** prompt-injection defence (data tags), PII handling, max steps, rate limits, a spending cap, "I don't know" behaviour.
5. **Evaluation:** 30+ test cases (expected output), an accuracy / faithfulness table, compare 2 versions.
6. **Deploy:** a live Streamlit / FastAPI link (password protected), secrets on the platform, logging (tokens, cost).
7. **Docs + demo:** README (setup, architecture, results, cost per request, limitations), a 5-minute demo video.

## J – Check before you submit
- The live link + GitHub repo (no keys) + evaluation sheet + demo video.
- Dummy / public data only: no real candidates' or customers' personal data.
- For the resume screener, a bias check: factors like name, gender, age and religion must not affect the score; the final decision stays with a human.
- Cost and limitations written honestly.
- A LinkedIn post: problem → solution → result (with the link).

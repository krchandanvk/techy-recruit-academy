---
title: Mini project: document Q&A bot (RAG)
type: task
minutes: 240
free: false
---
===hi===
## S – Project ka goal
Ek RAG bot banao jo 3-5 documents (jaise company HR policies, ek product manual, ya ek course syllabus) se sawaalon ke jawab de, page citation ke saath, aur "pata nahi" bolna jaane.

## H – Kya karna hai
1. **Documents:** 3-5 public / apne PDFs (koi confidential data nahi).
2. **Indexing script:** load, chunk (size aur overlap likho kyun), embeddings, FAISS / Chroma save.
3. **Q&A script / notebook:** retriever (k), prompt (sirf context, citations, pata nahi), answer + sources print.
4. **Test set:** 20 sawaal + expected answers (5 aise jinka jawab documents mein nahi).
5. **Evaluation table:** har sawaal: sahi chunk mila? jawab sahi? citation sahi? 2 settings compare (chunk size ya k).
6. **README:** setup steps, .env example, results, limitations.

## J – Submit karne se pehle check
- GitHub repo (bina API key ke) + README + evaluation Sheet.
- `.env` commit nahi hua; `.env.example` hai.
- "Pata nahi" wale 5 test pass.
- Cost note: kitne tokens / rupaye lage.
===en===
## S – Project goal
Build a RAG bot that answers questions from 3-5 documents (e.g. company HR policies, a product manual or a course syllabus) with page citations, and knows how to say "I don't know".

## H – What to do
1. **Documents:** 3-5 public / your own PDFs (no confidential data).
2. **Indexing script:** load, chunk (note why you chose the size and overlap), embeddings, save to FAISS / Chroma.
3. **Q&A script / notebook:** a retriever (k), a prompt (context only, citations, "I don't know"), print the answer + sources.
4. **Test set:** 20 questions + expected answers (5 whose answers aren't in the documents).
5. **Evaluation table:** for each question: right chunk found? answer correct? citation correct? Compare 2 settings (chunk size or k).
6. **README:** setup steps, a .env example, results, limitations.

## J – Check before you submit
- A GitHub repo (no API keys) + README + evaluation Sheet.
- `.env` not committed; a `.env.example` exists.
- The 5 "I don't know" tests pass.
- A cost note: how many tokens / rupees it took.

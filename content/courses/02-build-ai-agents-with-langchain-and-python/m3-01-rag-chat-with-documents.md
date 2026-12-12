---
title: RAG: apne documents se chat
type: text
minutes: 16
free: false
---
===hi===
## S – Story: HR policy bot jo jhooth bolta tha
Ek company ne ChatGPT jaisa bot employees ke liye lagaya. Kisi ne poochha "kitni paid leave milti hai?" Bot ne aatmavishwas se kaha "24 din": company mein 18 thi. Bot ne company ki policy kabhi padhi hi nahi thi. Developer ne RAG lagaya: policy PDF ke tukde vector database mein, har sawaal pe sahi tukde dhoondh ke model ko diye, aur jawab ke saath source page. Ab jawab "18 din (Leave Policy, page 4)".

**Is lesson ke baad aap RAG kya hai, chunking, embeddings, vector database, retrieval, prompt mein context dena, citations aur RAG ki quality check karna samjhoge.**

## A – Analogy: open-book exam
Closed-book exam mein student yaad se likhta hai (galti ho sakti hai). Open-book mein pehle sahi page dhoondhta hai, phir jawab likhta hai. RAG model ko open-book exam deta hai.

## M – Chunk 1: RAG ka flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Documents load (PDF, docs, web)", "kind": "start"},
  {"id": "b", "label": "Chunks mein todo (500-1000 characters, overlap)"},
  {"id": "c", "label": "Har chunk ka embedding (number vector)"},
  {"id": "d", "label": "Vector DB mein save"},
  {"id": "e", "label": "Sawaal → embedding → top-k similar chunks"},
  {"id": "f", "label": "LLM: sirf in chunks se jawab + source", "kind": "end"}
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
Pehle 4 steps ek baar (indexing); aakhri 2 har sawaal pe (query).

## M – Chunk 2: LangChain se RAG (example)
```python
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS

docs = PyPDFLoader("leave_policy.pdf").load()
chunks = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100).split_documents(docs)
store = FAISS.from_documents(chunks, OpenAIEmbeddings())
retriever = store.as_retriever(search_kwargs={"k": 4})

question = "Kitni paid leave milti hai?"
hits = retriever.invoke(question)
context = "\n\n".join(f"[p{d.metadata.get('page')}] {d.page_content}" for d in hits)
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
answer = llm.invoke(
    "Answer ONLY from the context. If not found, say you don't know. Cite pages.\n\n"
    f"<context>{context}</context>\n\nQuestion: {question}"
)
print(answer.content)
```
LangChain packages aur function names versions ke saath badalte hain: install ke waqt current docs follow karo.

## M – Chunk 3: Quality ke levers
| Lever | Asar |
|---|---|
| Chunk size / overlap | Bahut chhota = context toota; bahut bada = noise |
| k (kitne chunks) | Kam = jawab miss; zyada = mehenga, confusion |
| Metadata | Page, section, date: filter aur citation |
| Hybrid search | Keyword (BM25) + vector: naam / codes ke liye behtar |
| Re-ranking | Top results ko dobara sort |
| Prompt | "Sirf context se, nahi mile to 'pata nahi'" |

```callout
{"kind": "remember", "title": "Hallucination kam, khatam nahi", "body": "RAG galat jawab kam karta hai par zero nahi. Citations dikhao, 'pata nahi' bolne do, aur 20-50 sawaalon ka test set rakho jiske sahi jawab pata hon."}
```

## M – Chunk 4: Vector DB options aur evaluation
- Local / free: FAISS, Chroma; managed: Pinecone, Weaviate, Qdrant Cloud; Postgres ke saath **pgvector**.
- Evaluation: kya sahi chunk retrieve hua (retrieval hit rate)? jawab context se juda (faithfulness)? sawaal ka jawab diya (relevance)?
- Private data: access control (har user ko sirf apne documents), PII na bhejo jahan zaroori na ho.

## H – Haath se karo
1. Koi 2-3 public PDFs lo (jaise company policy samples, government scheme guide).
2. Upar wala pipeline chalao: load → chunk → embed → FAISS.
3. 10 sawaal poochho; har jawab ke saath page citation print karo.
4. Chunk size 300 vs 1200 aur k = 2 vs 6 try karke 10 sawaalon pe score karo.
5. Ek sawaal jiska jawab document mein nahi: check karo bot "pata nahi" bolta hai.

## J – Summary
- RAG = retrieve (sahi chunks) + generate (unse jawab).
- Load → chunk → embed → vector DB; query → top-k → LLM + citations.
- Quality: chunk size, k, metadata, hybrid search, re-ranking, prompt.
- Test set se evaluate; access control aur privacy.

## O – Aage kya
Ab mini project: documents wala Q&A bot.
===en===
## S – Story: the HR policy bot that lied
A company set up a ChatGPT-style bot for employees. Someone asked "how much paid leave do we get?" The bot confidently said "24 days": the company gave 18. The bot had never read the company's policy. The developer added RAG: chunks of the policy PDF in a vector database, the right chunks fetched and given to the model for every question, and the source page with the answer. Now the answer is "18 days (Leave Policy, page 4)".

**After this lesson you'll understand what RAG is, chunking, embeddings, vector databases, retrieval, giving context in the prompt, citations, and checking RAG quality.**

## A – Analogy: an open-book exam
In a closed-book exam the student writes from memory (and may be wrong). In an open-book exam they first find the right page, then write. RAG gives the model an open-book exam.

## M – Chunk 1: The RAG flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Load documents (PDF, docs, web)", "kind": "start"},
  {"id": "b", "label": "Split into chunks (500-1000 characters, overlap)"},
  {"id": "c", "label": "Embed each chunk (a number vector)"},
  {"id": "d", "label": "Save in a vector DB"},
  {"id": "e", "label": "Question → embedding → top-k similar chunks"},
  {"id": "f", "label": "LLM: answer only from these chunks + source", "kind": "end"}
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
The first 4 steps run once (indexing); the last 2 run for every question (query).

## M – Chunk 2: RAG with LangChain (example)
```python
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS

docs = PyPDFLoader("leave_policy.pdf").load()
chunks = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100).split_documents(docs)
store = FAISS.from_documents(chunks, OpenAIEmbeddings())
retriever = store.as_retriever(search_kwargs={"k": 4})

question = "How much paid leave do we get?"
hits = retriever.invoke(question)
context = "\n\n".join(f"[p{d.metadata.get('page')}] {d.page_content}" for d in hits)
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
answer = llm.invoke(
    "Answer ONLY from the context. If not found, say you don't know. Cite pages.\n\n"
    f"<context>{context}</context>\n\nQuestion: {question}"
)
print(answer.content)
```
LangChain packages and function names change between versions: follow the current docs when you install.

## M – Chunk 3: Quality levers
| Lever | Effect |
|---|---|
| Chunk size / overlap | Too small = broken context; too big = noise |
| k (how many chunks) | Too few = missed answers; too many = cost, confusion |
| Metadata | Page, section, date: filters and citations |
| Hybrid search | Keyword (BM25) + vector: better for names / codes |
| Re-ranking | Re-sort the top results |
| Prompt | "Only from the context; if not found, say 'I don't know'" |

```callout
{"kind": "remember", "title": "Fewer hallucinations, not zero", "body": "RAG reduces wrong answers but doesn't eliminate them. Show citations, allow 'I don't know', and keep a test set of 20-50 questions with known answers."}
```

## M – Chunk 4: Vector DB options and evaluation
- Local / free: FAISS, Chroma; managed: Pinecone, Weaviate, Qdrant Cloud; with Postgres: **pgvector**.
- Evaluation: was the right chunk retrieved (retrieval hit rate)? is the answer grounded in the context (faithfulness)? does it answer the question (relevance)?
- Private data: access control (each user sees only their own documents); don't send PII where it isn't needed.

## H – Hands-on
1. Take 2-3 public PDFs (e.g. sample company policies, a government scheme guide).
2. Run the pipeline above: load → chunk → embed → FAISS.
3. Ask 10 questions; print a page citation with every answer.
4. Try chunk size 300 vs 1200 and k = 2 vs 6, and score them on the 10 questions.
5. Ask a question whose answer isn't in the documents: check that the bot says "I don't know".

## J – Summary
- RAG = retrieve (the right chunks) + generate (an answer from them).
- Load → chunk → embed → vector DB; query → top-k → LLM + citations.
- Quality: chunk size, k, metadata, hybrid search, re-ranking, the prompt.
- Evaluate with a test set; access control and privacy.

## O – What's next
Now a mini project: a document Q&A bot.
===cheat-hi===
**RAG**

- Indexing: load → chunk → embed → vector DB
- Query: sawaal → embed → top-k → LLM + citations
- Chunk 500-1000 chars + overlap · k ~3-6
- "Sirf context se; nahi mile to pata nahi"
- FAISS / Chroma (local) · pgvector · Pinecone
- Test set: retrieval hit · faithfulness · relevance
===cheat-en===
**RAG**

- Indexing: load → chunk → embed → vector DB
- Query: question → embed → top-k → LLM + citations
- Chunks 500-1000 chars + overlap · k ~3-6
- "Only from the context; if not found, say I don't know"
- FAISS / Chroma (local) · pgvector · Pinecone
- Test set: retrieval hit · faithfulness · relevance
===questions===
Q: RAG ka main fayda? || The main benefit of RAG?
* Model apne private / latest documents se jawab de sake || The model can answer from your private / latest documents
- Model ki training free ho jaati hai || Model training becomes free
- Internet ki zaroorat nahi || No internet is needed
> Retrieval se sahi context milta hai, phir generation. || Retrieval supplies the right context, then generation.

Q: Embedding kya hai? || What is an embedding?
- Ek PDF || A PDF
* Text ka matlab dikhane wala number vector || A number vector representing the meaning of text
- Ek password || A password
> Similar matlab wale text ke vectors paas hote hain. || Texts with similar meaning have nearby vectors.

Q: Document mein jawab nahi hai. Achha RAG bot kya kare? || The answer isn't in the documents. What should a good RAG bot do?
- Andaaze se jawab || Guess an answer
* "Pata nahi / document mein nahi" bole || Say "I don't know / it's not in the documents"
- Crash ho jaaye || Crash
> Prompt mein yeh instruction aur test cases dono rakho. || Put this instruction in the prompt and in your test cases.

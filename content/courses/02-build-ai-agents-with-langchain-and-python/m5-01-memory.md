---
title: Memory: agent ko yaad rehna
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "aapka naam kya hai?" teesri baar
Ek candidate ne job bot ko apna naam, experience aur city bataya. Teen message baad bot ne phir poochha "aapka naam kya hai?". Candidate ne chat band kar di. Developer ne conversation history (short-term memory) aur user profile (long-term memory) joda: ab bot yaad rakhta tha, aur agle din wapas aane pe bhi "Welcome back, Neha: Pune mein Python jobs dekhein?" kehta tha.

**Is lesson ke baad aap short-term vs long-term memory, conversation history, summarisation, LangGraph checkpointer / threads, user profile memory aur privacy samjhoge.**

## A – Analogy: doctor ki file
Achha doctor aapki file rakhta hai: aaj kya bola (short-term), aur pichhle saal ki allergy (long-term). Har visit pe zero se shuru nahi karta.

## M – Chunk 1: Memory ke type
| Type | Kya | Kahan |
|---|---|---|
| Short-term | Isi conversation ke messages | Messages list / thread state |
| Summary | Purani baaton ka chhota saar | Ek summary message |
| Long-term (profile) | User ke facts: naam, preferences | Database (Postgres, Redis) |
| Semantic | Purani baatein jo similar ho | Vector store |
LLM khud kuch yaad nahi rakhta: har call mein jo bhejoge, wahi "yaad" hai.

## M – Chunk 2: Conversation history
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Naya user message", "kind": "start"},
  {"id": "b", "label": "Thread ID se pichhle messages load"},
  {"id": "c", "label": "Bahut lamba? Purane ko summary mein badlo"},
  {"id": "d", "label": "System + profile + history + naya message → LLM"},
  {"id": "e", "label": "Jawab save, thread update", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
LangGraph mein **checkpointer** (jaise memory / SQLite / Postgres saver) aur `thread_id` se har conversation ka state save hota hai.

```python
from langgraph.checkpoint.memory import MemorySaver
agent = create_react_agent(llm, tools, checkpointer=MemorySaver())
config = {"configurable": {"thread_id": "user-42"}}
agent.invoke({"messages": [("user", "Mera naam Neha hai")]}, config)
agent.invoke({"messages": [("user", "Mera naam kya hai?")]}, config)   # yaad rahega
```

## M – Chunk 3: Long-term memory
- Important facts extract karo ("city: Pune, skills: Python") aur DB mein user ke saath save.
- Har conversation ki shuruaat mein profile system prompt mein do.
- User ko dikhao / edit / delete karne do ("meri jaankari bhool jao").
- Sab kuch save mat karo: sirf jo kaam ka ho.

```callout
{"kind": "warning", "title": "Memory = personal data", "body": "Yaad rakha gaya naam, phone, salary personal data hai. India ka DPDP Act consent, maqsad ki seema aur delete karne ka haq maangta hai. Sensitive cheezein (health, financial IDs) bina zaroorat save mat karo, aur encryption + access control rakho."}
```

## M – Chunk 4: Context window ka dhyaan
```mindmap
{
 "center": "Context budget",
 "branches": [
  {"label": "System prompt", "children": ["Chhota, saaf"]},
  {"label": "Profile", "children": ["Sirf zaroori facts"]},
  {"label": "History", "children": ["Last N messages", "Purana = summary"]},
  {"label": "RAG context", "children": ["Top-k chunks"]}
 ]
}
```
Zyada context = zyada kharcha aur kabhi kabhi kharab jawab; sirf relevant bhejo.

## H – Haath se karo
1. Pichhle lesson ke agent mein MemorySaver + thread_id jodo; 2 alag threads test karo.
2. 20 messages ke baad purani baaton ki summary banane wala step jodo.
3. Ek SQLite table `user_profile` banao; conversation se city / skills extract karke save karo.
4. Naye session mein profile load karke personalised greeting do.
5. "Meri jaankari delete karo" command banao jo profile aur thread hata de.

## J – Summary
- LLM stateless; memory = jo aap har call mein bhejte ho.
- Short-term (thread history), summary, long-term (profile DB), semantic (vector).
- LangGraph checkpointer + thread_id.
- Context budget; privacy: consent, minimum data, delete ka option.

## O – Aage kya
Agent ready. Ab use duniya tak pahunchao: Streamlit / FastAPI deploy.
===en===
## S – Story: "what's your name?" for the third time
A candidate told a job bot her name, experience and city. Three messages later the bot asked again, "what's your name?". The candidate closed the chat. The developer added conversation history (short-term memory) and a user profile (long-term memory): now the bot remembered, and even when she returned the next day it said "Welcome back, Neha: shall we look at Python jobs in Pune?".

**After this lesson you'll understand short-term vs long-term memory, conversation history, summarisation, LangGraph checkpointers / threads, user-profile memory and privacy.**

## A – Analogy: the doctor's file
A good doctor keeps your file: what you said today (short-term) and last year's allergy (long-term). They don't start from zero at every visit.

## M – Chunk 1: Types of memory
| Type | What | Where |
|---|---|---|
| Short-term | This conversation's messages | A messages list / thread state |
| Summary | A short digest of older talk | A summary message |
| Long-term (profile) | Facts about the user: name, preferences | A database (Postgres, Redis) |
| Semantic | Similar past conversations | A vector store |
The LLM remembers nothing itself: whatever you send in each call is its "memory".

## M – Chunk 2: Conversation history
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "A new user message", "kind": "start"},
  {"id": "b", "label": "Load earlier messages by thread ID"},
  {"id": "c", "label": "Too long? Turn the old ones into a summary"},
  {"id": "d", "label": "System + profile + history + new message → LLM"},
  {"id": "e", "label": "Save the answer, update the thread", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
In LangGraph, a **checkpointer** (e.g. a memory / SQLite / Postgres saver) and a `thread_id` save each conversation's state.

```python
from langgraph.checkpoint.memory import MemorySaver
agent = create_react_agent(llm, tools, checkpointer=MemorySaver())
config = {"configurable": {"thread_id": "user-42"}}
agent.invoke({"messages": [("user", "My name is Neha")]}, config)
agent.invoke({"messages": [("user", "What's my name?")]}, config)   # remembered
```

## M – Chunk 3: Long-term memory
- Extract important facts ("city: Pune, skills: Python") and save them with the user in a DB.
- Put the profile in the system prompt at the start of each conversation.
- Let users see / edit / delete it ("forget my information").
- Don't save everything: only what's useful.

```callout
{"kind": "warning", "title": "Memory = personal data", "body": "A remembered name, phone number or salary is personal data. India's DPDP Act requires consent, purpose limitation and the right to deletion. Don't store sensitive things (health, financial IDs) unless necessary, and use encryption + access control."}
```

## M – Chunk 4: Mind the context window
```mindmap
{
 "center": "Context budget",
 "branches": [
  {"label": "System prompt", "children": ["Short, clear"]},
  {"label": "Profile", "children": ["Only the facts needed"]},
  {"label": "History", "children": ["The last N messages", "Older = summary"]},
  {"label": "RAG context", "children": ["Top-k chunks"]}
 ]
}
```
More context = more cost and sometimes worse answers; send only what's relevant.

## H – Hands-on
1. Add MemorySaver + thread_id to last lesson's agent; test 2 separate threads.
2. Add a step that summarises older messages after 20 messages.
3. Create a SQLite table `user_profile`; extract city / skills from the conversation and save them.
4. In a new session, load the profile and give a personalised greeting.
5. Build a "delete my information" command that removes the profile and the thread.

## J – Summary
- LLMs are stateless; memory = what you send in each call.
- Short-term (thread history), summary, long-term (profile DB), semantic (vector).
- LangGraph checkpointer + thread_id.
- A context budget; privacy: consent, minimum data, a delete option.

## O – What's next
The agent is ready. Now take it to the world: deploy with Streamlit / FastAPI.
===cheat-hi===
**Memory**

- LLM stateless: jo bhejo wahi yaad
- Short-term (thread) · summary · long-term (profile DB) · semantic (vector)
- LangGraph: checkpointer + thread_id
- Profile system prompt mein · last N messages + summary
- DPDP: consent · zaroori data hi · delete ka option
- Context budget = kharcha + quality
===cheat-en===
**Memory**

- LLMs are stateless: what you send is what they remember
- Short-term (thread) · summary · long-term (profile DB) · semantic (vector)
- LangGraph: checkpointer + thread_id
- Profile in the system prompt · last N messages + summary
- DPDP: consent · only necessary data · a delete option
- Context budget = cost + quality
===questions===
Q: LLM pichhli baat kaise "yaad" rakhta hai? || How does an LLM "remember" earlier conversation?
- Model mein apne aap save hota hai || It's saved inside the model automatically
* Aap pichhle messages / summary har call mein bhejte ho || You send earlier messages / a summary in every call
- Internet se || From the internet
> Model stateless hai; memory aapka code sambhalta hai. || The model is stateless; your code handles memory.

Q: Conversation bahut lambi ho gayi. Best approach? || The conversation has become very long. The best approach?
* Purane messages ki summary + recent messages || A summary of older messages + the recent ones
- Sab kuch bhejte raho || Keep sending everything
- History delete || Delete the history
> Context budget aur kharcha dono bachte hain. || It saves both context budget and cost.

Q: User ne bola "meri jaankari bhool jao". Kya karein? || A user says "forget my information". What do you do?
- Ignore || Ignore it
* Profile aur conversation data delete karo || Delete their profile and conversation data
- Sirf chat window band || Just close the chat window
> Deletion ka haq privacy kanoon (DPDP) ka hissa hai. || The right to deletion is part of privacy law (DPDP).

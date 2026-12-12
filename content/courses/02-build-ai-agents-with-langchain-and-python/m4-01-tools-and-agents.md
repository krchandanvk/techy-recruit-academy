---
title: Tools aur agents: model jo kaam karta hai
type: text
minutes: 16
free: false
---
===hi===
## S – Story: bot jo sirf baat karta tha
Ek travel company ka chatbot har sawaal ka sundar jawab deta tha, par "mera booking status batao" pe kehta "kripya website dekhein". Developer ne use **tools** diye: `get_booking(pnr)`, `check_refund(pnr)`, `create_ticket(issue)`. Ab model khud tay karta hai kaunsa tool, kis argument ke saath, result padh ke jawab deta hai. Customer care ke 40% calls kam. Agent = LLM + tools + ek loop.

**Is lesson ke baad aap tool calling, agent loop (ReAct), LangChain / LangGraph mein agent, tool design, guardrails aur human-in-the-loop samjhoge.**

## A – Analogy: manager aur team
LLM ek manager hai jo khud excel nahi chalata; wo decide karta hai "accountant se balance poochho, phir HR se leave". Tools team ke log hain; agent loop meeting hai jahan manager poochhta, sunta aur agla kadam tay karta hai.

## M – Chunk 1: Tool calling kaise kaam karta hai
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User ka sawaal + tools ki list (naam, description, schema)", "kind": "start"},
  {"id": "b", "label": "LLM: tool chahiye?", "kind": "decision"},
  {"id": "c", "label": "Tool call: naam + arguments (JSON)"},
  {"id": "d", "label": "Aapka code tool chalata hai, result wapas"},
  {"id": "e", "label": "Final jawab user ko", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Haan"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "Nahi"}
 ]
}
```
Model tool khud nahi chalata: wo sirf **request** karta hai; aapka code chalata hai aur result model ko deta hai. Yeh loop tab tak chalta hai jab tak model final jawab na de (max steps limit ke saath).

## M – Chunk 2: LangChain mein agent (example)
```python
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent

@tool
def get_booking(pnr: str) -> dict:
    """Get booking status for a PNR (6 characters)."""
    return {"pnr": pnr, "status": "CONFIRMED", "date": "2026-12-20"}   # asli mein DB / API

@tool
def create_ticket(issue: str) -> str:
    """Create a support ticket when the user has a problem we cannot solve."""
    return "TCK-1042"

agent = create_react_agent(ChatOpenAI(model="gpt-4o-mini", temperature=0), [get_booking, create_ticket])
result = agent.invoke({"messages": [("user", "Mera PNR AB12CD ka status kya hai?")]})
print(result["messages"][-1].content)
```
LangChain / LangGraph ke APIs tezi se badalte hain (jaise naye versions mein `create_agent`): current docs ka pattern follow karo, concept same rehta hai.

## M – Chunk 3: Achhe tools kaise banayein
| Niyam | Kyun |
|---|---|
| Saaf naam + description | Model description padh ke tool chunta hai |
| Chhote, ek kaam wale tools | Galti kam |
| Typed arguments, validation | Galat input pe saaf error |
| Read vs write alag | Write (paisa, email, delete) pe extra checks |
| Results chhote aur structured | Tokens bachte hain |

```callout
{"kind": "warning", "title": "Guardrails aur human-in-the-loop", "body": "Jo tool paisa bheje, email kare, data delete kare ya customer ko message bheje, usse pehle insaan ka approval (human-in-the-loop) rakho. Max steps, allowed tools list, aur har tool call ka log zaroori."}
```

## M – Chunk 4: Agent kab, workflow kab
- **Fixed steps** (har baar same order)? Normal code / chain (sasta, predictable).
- **Steps situation pe depend** karte hain? Agent.
- **LangGraph:** state + nodes + edges se controlled agent workflows (loops, branches, approvals).
- Multi-agent (researcher + writer) tab jab ek agent se kaam saaf na ho; shuruaat ek agent se.

## H – Haath se karo
1. 3 tools banao: ek read (jaise `search_jobs`), ek calculator, ek write (`create_ticket`, sirf print).
2. LangGraph / LangChain agent banao aur 10 sawaal poochho; har baar kaunsa tool chala, log karo.
3. Ek tool ka description kharab karo aur dekho agent ki galtiyan kaise badhti hain.
4. Write tool se pehle `input("Approve? y/n")` jaisa human approval jodo.
5. Max iterations 5 set karo aur ek infinite-loop jaisa sawaal test karo.

## J – Summary
- Agent = LLM + tools + loop; model request karta, code chalata.
- LangChain `@tool`, LangGraph agents; versions badalte, concept same.
- Tools: saaf description, chhote, typed, read / write alag.
- Guardrails: approvals, max steps, logs; fixed steps ke liye workflow behtar.

## O – Aage kya
Agent ko pichhli baat yaad rehni chahiye. Agla lesson: memory.
===en===
## S – Story: the bot that only talked
A travel company's chatbot gave lovely answers to everything, but for "tell me my booking status" it said "please check the website". The developer gave it **tools**: `get_booking(pnr)`, `check_refund(pnr)`, `create_ticket(issue)`. Now the model decides which tool to use with which argument, reads the result and answers. Customer-care calls fell 40%. Agent = LLM + tools + a loop.

**After this lesson you'll understand tool calling, the agent loop (ReAct), agents in LangChain / LangGraph, tool design, guardrails and human-in-the-loop.**

## A – Analogy: a manager and a team
The LLM is a manager who doesn't run Excel himself; he decides "ask accounts for the balance, then HR about leave". Tools are the team members; the agent loop is the meeting where the manager asks, listens and decides the next step.

## M – Chunk 1: How tool calling works
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User question + tool list (name, description, schema)", "kind": "start"},
  {"id": "b", "label": "LLM: is a tool needed?", "kind": "decision"},
  {"id": "c", "label": "Tool call: name + arguments (JSON)"},
  {"id": "d", "label": "Your code runs the tool, returns the result"},
  {"id": "e", "label": "Final answer to the user", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c", "label": "Yes"},
  {"from": "c", "to": "d"},
  {"from": "b", "to": "e", "label": "No"}
 ]
}
```
The model doesn't run the tool itself: it only **requests** it; your code runs it and gives the result back to the model. This loop continues until the model gives a final answer (with a max-steps limit).

## M – Chunk 2: An agent in LangChain (example)
```python
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent

@tool
def get_booking(pnr: str) -> dict:
    """Get booking status for a PNR (6 characters)."""
    return {"pnr": pnr, "status": "CONFIRMED", "date": "2026-12-20"}   # really a DB / API

@tool
def create_ticket(issue: str) -> str:
    """Create a support ticket when the user has a problem we cannot solve."""
    return "TCK-1042"

agent = create_react_agent(ChatOpenAI(model="gpt-4o-mini", temperature=0), [get_booking, create_ticket])
result = agent.invoke({"messages": [("user", "What's the status of my PNR AB12CD?")]})
print(result["messages"][-1].content)
```
LangChain / LangGraph APIs change fast (e.g. `create_agent` in newer versions): follow the current docs' pattern; the concept stays the same.

## M – Chunk 3: How to build good tools
| Rule | Why |
|---|---|
| A clear name + description | The model picks tools by reading descriptions |
| Small, single-purpose tools | Fewer mistakes |
| Typed arguments, validation | Clear errors on bad input |
| Separate read vs write | Extra checks on writes (money, email, delete) |
| Short, structured results | Saves tokens |

```callout
{"kind": "warning", "title": "Guardrails and human-in-the-loop", "body": "Before any tool that sends money, sends email, deletes data or messages a customer, require human approval (human-in-the-loop). Max steps, an allowed-tools list and a log of every tool call are essential."}
```

## M – Chunk 4: When an agent, when a workflow
- **Fixed steps** (the same order every time)? Plain code / a chain (cheaper, predictable).
- **Steps depend on the situation**? An agent.
- **LangGraph:** controlled agent workflows with state + nodes + edges (loops, branches, approvals).
- Multi-agent (researcher + writer) only when one agent can't do the job cleanly; start with one agent.

## H – Hands-on
1. Build 3 tools: one read (e.g. `search_jobs`), a calculator, one write (`create_ticket`, just printing).
2. Build a LangGraph / LangChain agent and ask 10 questions; log which tool ran each time.
3. Break one tool's description and watch how the agent's mistakes increase.
4. Add a human approval like `input("Approve? y/n")` before the write tool.
5. Set max iterations to 5 and test a question that could loop forever.

## J – Summary
- Agent = LLM + tools + loop; the model requests, your code runs.
- LangChain `@tool`, LangGraph agents; versions change, the concept doesn't.
- Tools: clear descriptions, small, typed, read / write separated.
- Guardrails: approvals, max steps, logs; workflows are better for fixed steps.

## O – What's next
An agent should remember earlier conversation. Next lesson: memory.
===cheat-hi===
**Tools aur agents**

- Agent = LLM + tools + loop (ReAct)
- Model tool request karta · code chalata · result wapas
- `@tool` + saaf docstring = description
- Tools: chhote · typed · read / write alag
- Write tools pe human approval · max steps · logs
- Fixed steps → workflow · dynamic → agent (LangGraph)
===cheat-en===
**Tools and agents**

- Agent = LLM + tools + loop (ReAct)
- The model requests a tool · code runs it · result goes back
- `@tool` + a clear docstring = the description
- Tools: small · typed · read / write separated
- Human approval on write tools · max steps · logs
- Fixed steps → workflow · dynamic → agent (LangGraph)
===questions===
Q: Tool calling mein tool asal mein kaun chalata hai? || In tool calling, who actually runs the tool?
- LLM khud || The LLM itself
* Aapka code (LLM sirf request karta hai) || Your code (the LLM only requests it)
- User || The user
> Model naam + arguments deta hai; execution aapke control mein. || The model gives a name + arguments; execution stays in your control.

Q: Agent tool kaise chunta hai? || How does an agent choose a tool?
* Tool ke naam aur description / schema padh ke || By reading the tool's name and description / schema
- Random || At random
- Alphabetical order || Alphabetical order
> Isliye description saaf aur specific likho. || That's why descriptions must be clear and specific.

Q: Customer ko refund bhejne wale tool se pehle kya zaroori? || What's essential before a tool that sends a customer a refund?
- Kuch nahi || Nothing
* Human approval + limits + logging || Human approval + limits + logging
- Temperature 1 || Temperature 1
> Write / money tools pe human-in-the-loop. || Human-in-the-loop on write / money tools.

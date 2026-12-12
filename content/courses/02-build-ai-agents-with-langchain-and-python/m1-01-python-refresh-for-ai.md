---
title: Python refresh: AI apps ke liye zaroori Python
type: text
minutes: 13
free: true
---
===hi===
## S – Story: 400 resumes, 4 ghante
Ek recruiter roz 400 resumes padhti thi. Uske dost ne Python ki 40 line likhi: folder se PDFs padho, text nikalo, keywords gino, Excel mein score likho. 4 ghante ka kaam 4 minute. Phir usi script mein ek LLM call joda aur wo har resume ka 3 line summary bhi likhne lagi. AI agent banane ki shuruaat yahi hai: achha Python + ek smart model.

**Is lesson ke baad aap AI apps ke liye zaroori Python: virtual environment, packages, functions, dicts / JSON, files, API calls, .env secrets aur async ka basic idea samjhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "AI agent banana hai! Seedha LangChain se shuru?"},
  {"character": "guru", "mood": "thinking", "say": "JSON, API call aur error handling aata hai?"},
  {"character": "chintu", "mood": "surprised", "say": "Thoda thoda..."},
  {"character": "guru", "mood": "explaining", "say": "Agent ka 70% kaam normal Python hai. Pehle wo pakka karo."}
 ]
}
```

## A – Analogy: rasoi aur chef
LLM ek talented chef hai, par sabzi kaatna, bartan dhona, saman laana (data padhna, API call, save karna) rasoi ka staff karta hai. Python aapka rasoi ka staff hai.

## M – Chunk 1: Project setup
```bash
mkdir ai-agent && cd ai-agent
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install openai python-dotenv requests
pip freeze > requirements.txt
```
- Har project ka apna **virtual environment**.
- API keys `.env` file mein, code mein kabhi nahi; `.env` ko `.gitignore` mein daalo.

## M – Chunk 2: AI apps mein sabse zyada use hone wala Python
| Cheez | Kyun |
|---|---|
| dict / list | LLM messages, JSON responses |
| `json.loads / dumps` | Structured output padhna / likhna |
| Functions + type hints | Tools jo agent call karega |
| f-strings | Prompts banana |
| try / except | API fail, timeout, galat JSON |
| `pathlib`, file read | Documents load karna |
| `requests` / `httpx` | Doosri APIs (weather, CRM) |

```python
import json, os
from dotenv import load_dotenv
load_dotenv()
api_key = os.environ["OPENAI_API_KEY"]   # key .env se

def score_resume(text: str, skills: list[str]) -> dict:
    found = [s for s in skills if s.lower() in text.lower()]
    return {"score": len(found), "found": found}

print(json.dumps(score_resume("Python, SQL, Excel", ["python", "sql", "aws"]), indent=2))
```

## M – Chunk 3: Errors, retries aur async
```mindmap
{
 "center": "Reliable AI code",
 "branches": [
  {"label": "Errors", "children": ["try / except", "Saaf error message"]},
  {"label": "Retries", "children": ["Rate limit (429)", "Backoff ke saath dobara"]},
  {"label": "Timeouts", "children": ["Har API call pe limit"]},
  {"label": "Async", "children": ["Kai calls ek saath", "asyncio basics"]}
 ]
}
```

```callout
{"kind": "warning", "title": "API key leak = bill", "body": "GitHub pe galti se push hui API key minuton mein bots dhoondh lete hain aur bill aapke naam. Key sirf .env / secrets manager mein, .gitignore zaroor, aur leak ho to turant rotate karo."}
```

## M – Chunk 4: Notebook vs script
- **Jupyter / Colab:** experiment, prompts try karna.
- **.py scripts / modules:** jo deploy hoga.
- Code ko chhote functions mein todo: `load_docs()`, `ask_llm()`, `save_result()`; baad mein agent ke tools yahi banenge.

## H – Haath se karo
1. Naya project folder, venv, requirements.txt banao.
2. `.env` mein dummy key daalo aur `load_dotenv()` se padho; `.gitignore` banao.
3. Ek function likho jo folder ki saari .txt files padh ke dict list return kare.
4. `score_resume()` jaisa function apne use-case ke liye likho aur JSON print karo.
5. Ek public API (jaise weather / exchange rate) `requests` se call karo, try / except aur timeout ke saath.

## J – Summary
- venv, pip, requirements.txt; secrets `.env` mein.
- dict / JSON, functions + type hints, f-strings, files, requests.
- try / except, retries, timeouts; async ka idea.
- Notebook mein experiment, scripts mein production; chhote functions = future tools.

## O – Aage kya
Agle lesson mein LLM APIs: model ko Python se call karna, prompts, tokens aur kharcha.
===en===
## S – Story: 400 resumes, 4 hours
A recruiter read 400 resumes a day. A friend wrote 40 lines of Python: read the PDFs in a folder, extract the text, count keywords, write a score to Excel. Four hours of work became four minutes. Then she added one LLM call to the same script and it started writing a 3-line summary of each resume too. This is where building AI agents begins: good Python + a smart model.

**After this lesson you'll understand the Python AI apps need: virtual environments, packages, functions, dicts / JSON, files, API calls, .env secrets, and the basic idea of async.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I want to build an AI agent! Straight into LangChain?"},
  {"character": "guru", "mood": "thinking", "say": "Can you handle JSON, API calls and errors?"},
  {"character": "chintu", "mood": "surprised", "say": "A little..."},
  {"character": "guru", "mood": "explaining", "say": "70% of an agent is ordinary Python. Nail that first."}
 ]
}
```

## A – Analogy: the kitchen and the chef
The LLM is a talented chef, but chopping vegetables, washing dishes and fetching supplies (reading data, calling APIs, saving results) is the kitchen staff's job. Python is your kitchen staff.

## M – Chunk 1: Project setup
```bash
mkdir ai-agent && cd ai-agent
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install openai python-dotenv requests
pip freeze > requirements.txt
```
- Every project gets its own **virtual environment**.
- API keys go in a `.env` file, never in code; add `.env` to `.gitignore`.

## M – Chunk 2: The Python AI apps use most
| Thing | Why |
|---|---|
| dict / list | LLM messages, JSON responses |
| `json.loads / dumps` | Reading / writing structured output |
| Functions + type hints | The tools an agent will call |
| f-strings | Building prompts |
| try / except | Failed APIs, timeouts, bad JSON |
| `pathlib`, file reads | Loading documents |
| `requests` / `httpx` | Other APIs (weather, CRM) |

```python
import json, os
from dotenv import load_dotenv
load_dotenv()
api_key = os.environ["OPENAI_API_KEY"]   # key from .env

def score_resume(text: str, skills: list[str]) -> dict:
    found = [s for s in skills if s.lower() in text.lower()]
    return {"score": len(found), "found": found}

print(json.dumps(score_resume("Python, SQL, Excel", ["python", "sql", "aws"]), indent=2))
```

## M – Chunk 3: Errors, retries and async
```mindmap
{
 "center": "Reliable AI code",
 "branches": [
  {"label": "Errors", "children": ["try / except", "Clear error messages"]},
  {"label": "Retries", "children": ["Rate limits (429)", "Retry with backoff"]},
  {"label": "Timeouts", "children": ["A limit on every API call"]},
  {"label": "Async", "children": ["Many calls at once", "asyncio basics"]}
 ]
}
```

```callout
{"kind": "warning", "title": "A leaked API key = a bill", "body": "Bots find an API key accidentally pushed to GitHub within minutes, and the bill is in your name. Keep keys only in .env / a secrets manager, always use .gitignore, and rotate a leaked key immediately."}
```

## M – Chunk 4: Notebooks vs scripts
- **Jupyter / Colab:** experiments, trying prompts.
- **.py scripts / modules:** what gets deployed.
- Break code into small functions: `load_docs()`, `ask_llm()`, `save_result()`; these later become the agent's tools.

## H – Hands-on
1. Create a new project folder, venv and requirements.txt.
2. Put a dummy key in `.env` and read it with `load_dotenv()`; create a `.gitignore`.
3. Write a function that reads every .txt file in a folder and returns a list of dicts.
4. Write a function like `score_resume()` for your own use case and print the JSON.
5. Call a public API (e.g. weather / exchange rates) with `requests`, with try / except and a timeout.

## J – Summary
- venv, pip, requirements.txt; secrets in `.env`.
- dict / JSON, functions + type hints, f-strings, files, requests.
- try / except, retries, timeouts; the idea of async.
- Experiment in notebooks, ship scripts; small functions = future tools.

## O – What's next
Next lesson: LLM APIs: calling a model from Python, prompts, tokens and cost.
===cheat-hi===
**Python for AI**

- `python -m venv .venv` · `pip freeze > requirements.txt`
- Secrets `.env` mein · `.gitignore` · leak → rotate
- dict / JSON · functions + type hints · f-strings
- try / except · retries (429) · timeouts · async idea
- Notebook = experiment · script = deploy
- Chhote functions = agent ke tools
===cheat-en===
**Python for AI**

- `python -m venv .venv` · `pip freeze > requirements.txt`
- Secrets in `.env` · `.gitignore` · leaked → rotate
- dict / JSON · functions + type hints · f-strings
- try / except · retries (429) · timeouts · the idea of async
- Notebook = experiment · script = deploy
- Small functions = the agent's tools
===questions===
Q: API key kahan rakhni chahiye? || Where should an API key be kept?
- Code mein seedha || Directly in the code
* .env file / secrets manager, .gitignore ke saath || A .env file / secrets manager, with .gitignore
- README mein || In the README
> Code mein key = leak ka khatra aur bill. || A key in code = leak risk and a bill.

Q: LLM API 429 (rate limit) error de. Sahi tareeka? || An LLM API returns a 429 (rate limit) error. The right approach?
* Thoda ruk ke (backoff) retry || Wait a little (backoff) and retry
- Loop mein turant baar baar call || Call again instantly in a loop
- Program band || Stop the program
> Backoff ke saath retry rate limit ko respect karta hai. || Retrying with backoff respects the rate limit.

Q: Har Python project ka alag virtual environment kyun? || Why does every Python project get its own virtual environment?
- Tez chalta hai || It runs faster
* Packages ke version aapas mein na takrayein || So package versions don't clash between projects
- Zaroori nahi || It isn't needed
> venv dependencies ko project tak seemit rakhta hai. || A venv keeps dependencies scoped to the project.

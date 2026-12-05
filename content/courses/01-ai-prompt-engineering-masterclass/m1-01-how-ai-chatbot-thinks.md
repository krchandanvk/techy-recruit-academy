---
title: AI chatbot asal mein kaise sochta hai
type: text
minutes: 10
free: true
---
===hi===
## S – Story: ek hi tool, do alag nateeje
Aman aur Riya dono ek hi office mein kaam karte hain aur dono ChatGPT use karte hain. Aman likhta hai "email likho" aur jo milta hai woh boring aur ghisa-pita hota hai. Riya likhti hai "Tum ek polite HR executive ho. Candidate ko interview reschedule ka email likho, 80 shabdon mein, naya time Friday 3 baje." Riya ka email seedha bhejne layak hota hai.

Tool same hai. Farak sirf **prompt** ka hai, yaani AI ko diya gaya instruction.

**Is lesson ke baad aap samjhoge ki AI chatbot jawab kaise banata hai, aur isi wajah se achha prompt itna zaroori kyun hai.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "AI toh smart hai na? Phir mujhe har baar bekaar jawab kyun deta hai?"},
  {"character": "guru", "mood": "explaining", "say": "AI tumhara mann nahi padhta. Woh sirf tumhare **shabd** padhta hai, aur unke hisaab se agla shabd andaaza lagata hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab jitna saaf likhunga, utna achha jawab?"},
  {"character": "guru", "mood": "happy", "say": "Bilkul. Isi ko prompt engineering kehte hain."}
 ]
}
```

## A – Analogy: AI ek bahut padha-likha naya intern hai
Socho aapke office mein ek naya intern aaya hai jisne duniya ki lakhon kitaabein padhi hain. Woh tez hai, par use aapki company, aapka client aur aapka mood kuch nahi pata. Aap bas "report bana do" bologe toh woh kuch bhi bana dega. Aap bologe "Sales team ke liye, pichhle mahine ke numbers se, 5 bullet points, simple Hindi-English mein" toh woh wahi dega jo chahiye.

AI chatbot bhi aisa hi intern hai: gyaan bahut, par **context zero**, jab tak aap na do.

## M – Chunk 1: AI jawab kaise banata hai (agla shabd)
Large Language Model (LLM), jaise ChatGPT, Gemini ya Claude, ne bahut saara text padha hai. Ab woh ek kaam bahut achha karta hai: **diye gaye shabdon ke baad sabse sahi agla shabd andaaza lagana**. Phir agla, phir agla. Aise poora jawab banta hai.

Isliye:
- Aapke prompt ke shabd hi decide karte hain ki jawab kis taraf jayega.
- Vague prompt = AI "average" jawab deta hai, jo sabke liye thoda-thoda sahi ho.
- Specific prompt = AI aapke kaam ka jawab deta hai.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "p", "label": "Aapka prompt", "kind": "start"},
  {"id": "t", "label": "Shabdon ko tokens mein todna"},
  {"id": "g", "label": "Agla sabse sahi token andaaza"},
  {"id": "r", "label": "Baar-baar repeat"},
  {"id": "a", "label": "Poora jawab", "kind": "end"}
 ],
 "edges": [
  {"from": "p", "to": "t"},
  {"from": "t", "to": "g"},
  {"from": "g", "to": "r"},
  {"from": "r", "to": "a"}
 ]
}
```

## M – Chunk 2: Token, context window aur memory
- **Token:** shabd ka chhota tukda. "Interview" ek ya do token ho sakta hai. AI tokens mein padhta aur likhta hai.
- **Context window:** ek baar mein AI kitna text yaad rakh sakta hai. Bahut lambi chat mein shuru ki baatein woh bhool sakta hai.
- **Memory:** ek nayi chat mein AI ko pichhli chat yaad nahi rehti (jab tak tool mein memory feature on na ho). Isliye zaroori context har nayi chat mein dobara do.

## M – Chunk 3: AI ko kya nahi pata hota
| AI ko nahi pata | Kyun | Aap kya karo |
|---|---|---|
| Aapki company, client, deadline | Aapne bataya hi nahi | Prompt mein likho |
| Aaj ki taaza khabar | Training ek date tak hui hai | Search wala tool use karo ya source do |
| Aap kaisa tone chahte ho | Andaaza lagata hai | Tone aur length saaf likho |
| Sach aur galat mein farak hamesha | Woh "sahi lagne wala" shabd chunta hai | Facts khud check karo |

```callout
{
 "kind": "remember",
 "title": "Ek line yaad rakho",
 "body": "AI aapka **mann nahi padhta**, sirf aapke **shabd** padhta hai. Jo likhoge, wahi milega."
}
```

## H – Haath se karo
**Worked example.**
- Kharab prompt: "Excel ke baare mein batao."
- Behtar prompt: "Main B.Com fresher hoon aur accounts job ke interview ki tayaari kar raha hoon. Excel ke 5 sabse zaroori formulas batao, har ek ka ek line mein use aur ek chhota example."

**Aapki baari.**
1. Koi bhi AI chatbot kholo (ChatGPT, Gemini, Copilot ya koi aur).
2. Pehle ek vague sawaal poochho apne kaam ke baare mein.
3. Ab wahi sawaal dobara poochho, par saath mein batao: aap kaun ho, kis kaam ke liye chahiye, aur jawab kis format mein chahiye.
4. Dono jawab compare karo. Kaunsa seedha kaam aa sakta hai?

## J – Summary
- LLM agla shabd andaaza lagakar jawab banata hai; isliye prompt ke shabd hi direction tay karte hain.
- AI ko aapka context, tone aur aaj ki khabar nahi pata, jab tak aap na do.
- Har nayi chat mein zaroori context dobara do, aur facts hamesha khud check karo.
## O – Aage kya
Agla: **Achha prompt vs kharab prompt**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: same tool, different results
Aman and Riya work in the same office and both use ChatGPT. Aman types "write an email" and gets something bland and generic. Riya types "You are a polite HR executive. Write an email to a candidate rescheduling their interview, 80 words, new time Friday 3 pm." Riya's email is ready to send.

The tool is the same. The only difference is the **prompt**, the instruction given to the AI.

**After this lesson you will understand how an AI chatbot builds its answers, and why that makes a good prompt so important.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "AI is smart, right? So why do I keep getting useless answers?"},
  {"character": "guru", "mood": "explaining", "say": "AI doesn't read your mind. It only reads your **words**, and guesses the next word from them."},
  {"character": "chintu", "mood": "surprised", "say": "So the clearer I write, the better the answer?"},
  {"character": "guru", "mood": "happy", "say": "Exactly. That's what prompt engineering is."}
 ]
}
```

## A – Analogy: AI is a very well-read new intern
Imagine a new intern who has read millions of books. They're quick, but they know nothing about your company, your client or your mood. Say "make a report" and they'll make anything. Say "for the sales team, from last month's numbers, 5 bullet points, in simple language" and you get exactly what you need.

An AI chatbot is that intern: lots of knowledge, but **zero context** until you give it.

## M – Chunk 1: How AI builds an answer (the next word)
A Large Language Model (LLM), like ChatGPT, Gemini or Claude, has read a huge amount of text. It does one thing very well: **guess the most likely next word after the words it's given**. Then the next, and the next. That's how a full answer is built.

So:
- The words in your prompt decide which direction the answer takes.
- A vague prompt gets an "average" answer that's a bit right for everyone.
- A specific prompt gets an answer that fits your task.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "p", "label": "Your prompt", "kind": "start"},
  {"id": "t", "label": "Words split into tokens"},
  {"id": "g", "label": "Most likely next token guessed"},
  {"id": "r", "label": "Repeated again and again"},
  {"id": "a", "label": "Full answer", "kind": "end"}
 ],
 "edges": [
  {"from": "p", "to": "t"},
  {"from": "t", "to": "g"},
  {"from": "g", "to": "r"},
  {"from": "r", "to": "a"}
 ]
}
```

## M – Chunk 2: Tokens, context window and memory
- **Token:** a small piece of a word. "Interview" may be one or two tokens. AI reads and writes in tokens.
- **Context window:** how much text the AI can keep in mind at once. In a very long chat it may forget the early parts.
- **Memory:** a new chat doesn't remember the previous one (unless the tool's memory feature is on). So give the key context again in each new chat.

## M – Chunk 3: What AI doesn't know
| AI doesn't know | Why | What you do |
|---|---|---|
| Your company, client, deadline | You didn't say | Put it in the prompt |
| Today's news | Training stopped at a date | Use a tool with search, or give a source |
| The tone you want | It guesses | State tone and length clearly |
| True from false, every time | It picks words that "sound right" | Check facts yourself |

```callout
{
 "kind": "remember",
 "title": "Remember one line",
 "body": "AI **doesn't read your mind**, it only reads your **words**. What you write is what you get."
}
```

## H – Hands-on
**Worked example.**
- Weak prompt: "Tell me about Excel."
- Better prompt: "I'm a B.Com fresher preparing for an accounts job interview. List the 5 most important Excel formulas, each with a one-line use and a small example."

**Your turn.**
1. Open any AI chatbot (ChatGPT, Gemini, Copilot or another).
2. First ask a vague question about your work.
3. Now ask the same question again, but say who you are, what it's for, and the format you want.
4. Compare the two answers. Which one could you use straight away?

## J – Summary
- An LLM builds answers by guessing the next word, so the words in your prompt set the direction.
- AI doesn't know your context, tone or today's news unless you give them.
- Give key context again in every new chat, and always check facts yourself.
## O – What's next
Next: **Good vs bad prompts**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**AI kaise kaam karta hai:** prompt → tokens → agla shabd andaaza → baar-baar → jawab

- Vague prompt = average jawab; specific prompt = kaam ka jawab
- Token = shabd ka tukda; context window = ek baar mein kitna yaad
- Nayi chat = purani chat yaad nahi (memory off ho toh)
- AI ko nahi pata: aapka context, tone, aaj ki khabar
- Facts hamesha khud check karo
===cheat-en===
**How AI works:** prompt → tokens → guess next word → repeat → answer

- Vague prompt = average answer; specific prompt = useful answer
- Token = piece of a word; context window = how much it keeps in mind
- New chat = old chat not remembered (if memory is off)
- AI doesn't know: your context, tone, today's news
- Always check facts yourself
===questions===
Q: LLM jawab kaise banata hai? || How does an LLM build an answer?
- Internet pe har jawab live dhoondh ke || By searching the internet live for every answer
* Diye gaye shabdon ke baad agla sabse sahi shabd andaaza lagakar || By guessing the most likely next word after the words given
- Pehle se likhe hue jawab copy karke || By copying pre-written answers
> LLM agla token predict karta hai, phir agla, aur aise poora jawab banta hai. || An LLM predicts the next token, then the next, building the full answer.

Q: Nayi chat shuru karne pe kya karna chahiye? || What should you do when you start a new chat?
- Kuch nahi, AI ko sab yaad rehta hai || Nothing, AI remembers everything
* Zaroori context dobara dena || Give the key context again
- Sirf ek shabd ka prompt likhna || Write a one-word prompt
> Memory off ho toh nayi chat ko pichhli baatein yaad nahi rehti. || With memory off, a new chat doesn't remember earlier conversations.

Q: Riya ka email Aman se behtar kyun tha? || Why was Riya's email better than Aman's?
- Riya ke paas paid tool tha || Riya had a paid tool
* Riya ne role, kaam, length aur details prompt mein di || Riya gave role, task, length and details in the prompt
- Riya ne English mein likha || Riya wrote in English
> Tool same tha; specific prompt ne farak banaya. || The tool was the same; the specific prompt made the difference.

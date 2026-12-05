---
title: Examples dena (few-shot) aur tone, length control
type: text
minutes: 10
free: false
---
===hi===
## S – Story: "hamari style mein likho"
Karan ek clothing brand ke Instagram captions likhta hai. Brand ki style hai: chhote vaakya, thoda desi mazaak, ek emoji, end mein sawaal. AI ko "hamari style mein caption likho" bolne pe kuch aur hi aata tha. Phir usne prompt mein apne **3 purane captions** example ke taur pe paste kiye. Ab AI bilkul brand jaisa likhne laga.

**Is lesson ke baad aap AI ko examples dekar apni style copy karwa paoge, aur tone aur length ko apne control mein rakh paoge.**

## A – Analogy: naye cook ko ek baar bana ke dikhana
Naye cook ko "hamare ghar jaisi dal banao" bolna kaafi nahi. Ek baar bana ke dikha do, ya pichhli dal chakha do, toh woh turant samajh jaata hai. AI ko example dena wahi "chakha dena" hai.

## M – Chunk 1: Zero-shot vs few-shot
- **Zero-shot:** bina example ke kaam dena. Simple kaam ke liye theek.
- **Few-shot:** 2-3 example dekar kaam dena. Jab style, format ya pattern copy karwana ho, tab sabse kaam ka.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "k", "label": "Kya style ya pattern copy karna hai?", "kind": "decision"},
  {"id": "z", "label": "Zero-shot: seedha RCTF prompt"},
  {"id": "f", "label": "Few-shot: 2-3 achhe examples jodo"},
  {"id": "o", "label": "Jawab check karo", "kind": "end"}
 ],
 "edges": [
  {"from": "k", "to": "z", "label": "Nahi"},
  {"from": "k", "to": "f", "label": "Haan"},
  {"from": "z", "to": "o"},
  {"from": "f", "to": "o"}
 ]
}
```

## M – Chunk 2: Few-shot prompt kaise likhein
1. Kaam batao.
2. Examples ko saaf label do: "Example 1:", "Example 2:".
3. Batao examples se kya copy karna hai (tone, length, structure), aur kya **nahi** (wahi shabd dobara nahi).
4. Naya input do aur kaho "isi style mein".

Example: "Neeche hamare 3 product descriptions hain. Inki length (30-40 shabd), tone (friendly, fayda pehle) aur structure (fayda → feature → use) copy karo, par shabd naye ho. Ab is product ke liye likho: steel water bottle, 1 litre, 12 ghante thanda."

## M – Chunk 3: Tone aur length ke control
| Control | Kaise likhein |
|---|---|
| Tone | "Formal aur respectful", "dost jaisa", "seedha, bina ghuma-phira ke" |
| Padhne wale ka level | "12 saal ke bachche ko samjhao jaisa", "expert ke liye, basics chhod do" |
| Length | Shabd ya bullets mein: "60 shabd", "5 bullets", "1 paragraph" |
| Bhasha | "Hinglish, Roman script", "simple English", "Hindi Devanagari" |
| Structure | "Pehle 1 line ka jawab, phir 3 reasons" |

```callout
{
 "kind": "remember",
 "title": "Length ka number do",
 "body": "'Chhota likho' har AI ke liye alag hai. '**50 shabd**' ya '**3 bullets**' sabke liye ek hi hai."
}
```

## H – Haath se karo
**Worked example.** "Neeche hamare 2 purane customer reply hain. Inki tone (maafi + solution + timeline) copy karo. Example 1: 'Sorry for the delay, Ramesh ji! Aapka order kal tak pahunch jayega...' Example 2: '...'. Ab is complaint ka reply likho: 'Galat size aaya hai.' 50 shabd se kam."

**Aapki baari.**
1. Apne kaam ke 2-3 achhe purane examples chuno (email, post, report line).
2. Few-shot prompt likho: kaam + examples + kya copy karna hai + naya input.
3. Ek baar length "30 shabd" aur ek baar "100 shabd" karke farak dekho.

## J – Summary
- Style ya pattern copy karwana ho toh 2-3 examples do (few-shot).
- Batao examples se kya copy karna hai aur kya nahi.
- Tone, level, length, bhasha aur structure saaf aur number mein likho.
## O – Aage kya
Agla: **Pehla jawab final nahi: follow-up aur refine**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: "write it in our style"
Karan writes Instagram captions for a clothing brand. The brand's style: short sentences, a bit of desi humour, one emoji, a question at the end. Asking AI to "write a caption in our style" gave something else entirely. Then he pasted **3 old captions** into the prompt as examples. Now the AI writes exactly like the brand.

**After this lesson you'll be able to make AI copy your style using examples, and keep tone and length under your control.**

## A – Analogy: showing a new cook once
Telling a new cook "make dal like we do at home" isn't enough. Cook it once in front of them, or let them taste yesterday's dal, and they get it immediately. Giving AI an example is that "taste".

## M – Chunk 1: Zero-shot vs few-shot
- **Zero-shot:** giving the task without examples. Fine for simple tasks.
- **Few-shot:** giving the task with 2-3 examples. Best when you want a style, format or pattern copied.

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "k", "label": "Do you need a style or pattern copied?", "kind": "decision"},
  {"id": "z", "label": "Zero-shot: a direct RCTF prompt"},
  {"id": "f", "label": "Few-shot: add 2-3 good examples"},
  {"id": "o", "label": "Check the answer", "kind": "end"}
 ],
 "edges": [
  {"from": "k", "to": "z", "label": "No"},
  {"from": "k", "to": "f", "label": "Yes"},
  {"from": "z", "to": "o"},
  {"from": "f", "to": "o"}
 ]
}
```

## M – Chunk 2: How to write a few-shot prompt
1. State the task.
2. Label the examples clearly: "Example 1:", "Example 2:".
3. Say what to copy from them (tone, length, structure), and what **not** to (don't reuse the same words).
4. Give the new input and say "in the same style".

Example: "Below are 3 of our product descriptions. Copy their length (30-40 words), tone (friendly, benefit first) and structure (benefit → feature → use), but with new words. Now write one for this product: steel water bottle, 1 litre, keeps cold for 12 hours."

## M – Chunk 3: Controlling tone and length
| Control | How to write it |
|---|---|
| Tone | "formal and respectful", "like a friend", "direct, no beating around the bush" |
| Reader's level | "explain like to a 12-year-old", "for an expert, skip the basics" |
| Length | In words or bullets: "60 words", "5 bullets", "1 paragraph" |
| Language | "Hinglish in Roman script", "simple English", "Hindi in Devanagari" |
| Structure | "First a one-line answer, then 3 reasons" |

```callout
{
 "kind": "remember",
 "title": "Give length a number",
 "body": "'Keep it short' means different things to each AI. '**50 words**' or '**3 bullets**' means the same to all."
}
```

## H – Hands-on
**Worked example.** "Below are 2 of our old customer replies. Copy their tone (apology + solution + timeline). Example 1: 'Sorry for the delay, Ramesh ji! Your order will reach you by tomorrow...' Example 2: '...'. Now reply to this complaint: 'Wrong size delivered.' Under 50 words."

**Your turn.**
1. Pick 2-3 good old examples from your work (an email, post, report line).
2. Write a few-shot prompt: task + examples + what to copy + new input.
3. Try length "30 words" once and "100 words" once and compare.

## J – Summary
- To copy a style or pattern, give 2-3 examples (few-shot).
- Say what to copy from the examples and what not to.
- State tone, level, length, language and structure clearly, with numbers.
## O – What's next
Next: **The first answer isn't final: follow up and refine**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Zero-shot** = bina example · **Few-shot** = 2-3 examples (style/pattern copy ke liye)

**Few-shot prompt:** kaam → "Example 1/2/3" → kya copy karna hai, kya nahi → naya input

- Tone: formal / dost jaisa / seedha
- Length hamesha number mein: 50 shabd, 3 bullets
- Level: "12 saal ke bachche jaisa" ya "expert ke liye"
===cheat-en===
**Zero-shot** = no examples · **Few-shot** = 2-3 examples (to copy a style/pattern)

**Few-shot prompt:** task → "Example 1/2/3" → what to copy, what not → new input

- Tone: formal / friendly / direct
- Length always as a number: 50 words, 3 bullets
- Level: "like a 12-year-old" or "for an expert"
===questions===
Q: Few-shot prompting kab sabse kaam ka hai? || When is few-shot prompting most useful?
- Jab sirf ek fact chahiye || When you need just one fact
* Jab koi style, format ya pattern copy karwana ho || When you want a style, format or pattern copied
- Jab prompt chhota rakhna ho || When you want a short prompt
> Examples AI ko dikhate hain ki output kaisa dikhna chahiye. || Examples show the AI what the output should look like.

Q: Length control karne ka sabse pakka tareeka kya hai? || What's the most reliable way to control length?
- "Chhota likho" bolna || Saying "keep it short"
* Number dena, jaise "50 shabd" ya "3 bullets" || Giving a number, like "50 words" or "3 bullets"
- Kuch nahi bolna || Saying nothing
> "Chhota" har AI ke liye alag hai; number sabke liye ek. || "Short" varies by AI; a number is the same for all.

Q: Few-shot prompt mein examples ke saath aur kya batana chahiye? || What else should you say along with examples in a few-shot prompt?
- Kuch nahi, examples kaafi hain || Nothing, examples are enough
* Examples se kya copy karna hai aur kya nahi || What to copy from the examples and what not to
- Examples kahan se mile || Where the examples came from
> Warna AI wahi shabd dobara likh sakta hai ya galat cheez copy kar sakta hai. || Otherwise AI may reuse the same words or copy the wrong thing.

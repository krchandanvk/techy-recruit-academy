---
title: Pehla jawab final nahi: follow-up aur refine
type: text
minutes: 10
free: false
---
===hi===
## S – Story: ek prompt se perfect ki ummeed
Sameer AI se ek baar report ka intro likhwata, pasand na aata toh naya chat kholke shuru se likhta. 20 minute barbaad. Uski senior Pooja wahi chat mein bas likhti: "Achha hai, par pehli line zyada lambi hai. Aur number pehle daalo." 2 follow-up mein kaam ho jaata.

**Is lesson ke baad aap pehle jawab ko 2-3 chhote follow-up se behtar karna seekhoge, aur AI se apna kaam khud check karwana bhi.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Jawab thoda sahi hai, thoda galat. Naya chat kholun?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi! Usi chat mein batao **kya rakhna hai** aur **kya badalna hai**. AI ko context yaad hai."},
  {"character": "chintu", "mood": "surprised", "say": "Matlab baat-cheet ki tarah sudharna?"},
  {"character": "guru", "mood": "happy", "say": "Haan. Pehla jawab draft hai, final nahi."}
 ]
}
```

## A – Analogy: photo editing
Photo kheenchne ke baad seedha delete nahi karte. Brightness thodi badhate ho, crop karte ho, filter lagate ho. Follow-up prompt wahi editing hai.

## M – Chunk 1: Achhe follow-up ka formula
**Kya achha hai + kya badalna hai + kyun.**
- "Structure achha hai. Tone thoda zyada formal hai, client purana dost hai, thoda friendly karo."
- "Point 2 aur 4 rakho, baaki hata do. Har point mein ek number daalo."
- "Ye 300 shabd hai, 120 mein lao, koi point mat chhodo."

## M – Chunk 2: Kaam ke follow-up commands
| Kaam | Follow-up |
|---|---|
| Chhota karo | "Isse aadha karo, matlab wahi rakho" |
| Simple karo | "Isse 10th class ke bachche ke liye likho" |
| Options lo | "Isi ke 3 alag version do: formal, friendly, short" |
| Galti dhoondho | "Is jawab mein kya galat ya kamzor hai? Pehle list karo, phir sudhar ke likho" |
| Format badlo | "Isse table mein badlo: point, matlab, example" |

## M – Chunk 3: AI se khud ka kaam check karwana
Sabse powerful follow-up: AI ko apna hi jawab **critic** ki tarah dekhne ko bolo.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "d", "label": "Draft lo", "kind": "start"},
  {"id": "c", "label": "'Ek strict reviewer ki tarah 3 kamiyan batao'"},
  {"id": "i", "label": "'Ab in kamiyon ko theek karke likho'"},
  {"id": "y", "label": "Aap padhkar final karo", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "c"},
  {"from": "c", "to": "i"},
  {"from": "i", "to": "y"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Kab naya chat kholna chahiye?",
 "body": "Jab topic poora badal jaye, ya chat itni lambi ho jaye ki AI purani baatein bhoolne lage. Tab naye chat mein ek **summary** ke saath shuru karo."
}
```

## H – Haath se karo
**Worked example.**
1. Prompt: "Hamari dukaan ke liye Google review ka reply likho, customer ne late delivery ki shikayat ki hai."
2. Follow-up 1: "Achha hai. Customer ka naam 'Anjali ji' use karo, aur ek line mein batao ki hum kya badal rahe hain."
3. Follow-up 2: "Ek strict manager ki tarah iski 2 kamiyan batao aur theek karke likho, 60 shabd mein."

**Aapki baari.**
1. Apne kaam ka koi bhi draft AI se likhwao.
2. Kam se kam 2 follow-up do: ek "kya rakhna/badalna" wala, ek "kamiyan batao aur theek karo" wala.
3. Pehle aur aakhri version ko compare karo.

## J – Summary
- Pehla jawab draft hai; usi chat mein follow-up se sudharo.
- Follow-up formula: kya achha hai + kya badalna hai + kyun.
- AI se khud critic banwao: kamiyan batao, phir theek karo.
## O – Aage kya
Agla: **Mini project: apne kaam ke 5 RCTF prompts**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: expecting perfection from one prompt
Sameer would ask AI for a report intro once, and if he didn't like it, open a new chat and start over. 20 minutes wasted. His senior Pooja would just write in the same chat: "Good, but the first line is too long. And put the number first." Two follow-ups and done.

**After this lesson you'll be able to improve a first answer with 2-3 short follow-ups, and get the AI to check its own work.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The answer is half right, half wrong. Should I open a new chat?"},
  {"character": "guru", "mood": "explaining", "say": "No! In the same chat, say **what to keep** and **what to change**. The AI remembers the context."},
  {"character": "chintu", "mood": "surprised", "say": "So I improve it like a conversation?"},
  {"character": "guru", "mood": "happy", "say": "Yes. The first answer is a draft, not the final."}
 ]
}
```

## A – Analogy: editing a photo
You don't delete a photo right after taking it. You raise the brightness a little, crop it, add a filter. A follow-up prompt is that editing.

## M – Chunk 1: The formula for a good follow-up
**What's good + what to change + why.**
- "The structure is good. The tone is a bit too formal; the client is an old friend, so make it friendlier."
- "Keep points 2 and 4, drop the rest. Add a number to each point."
- "This is 300 words; bring it to 120 without dropping any point."

## M – Chunk 2: Useful follow-up commands
| Job | Follow-up |
|---|---|
| Shorten | "Make this half as long, same meaning" |
| Simplify | "Rewrite this for a 10th-class student" |
| Get options | "Give 3 versions: formal, friendly, short" |
| Find mistakes | "What's wrong or weak in this answer? List first, then rewrite" |
| Change format | "Turn this into a table: point, meaning, example" |

## M – Chunk 3: Getting AI to check its own work
The most powerful follow-up: ask the AI to look at its own answer like a **critic**.

```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "d", "label": "Get a draft", "kind": "start"},
  {"id": "c", "label": "'As a strict reviewer, list 3 weaknesses'"},
  {"id": "i", "label": "'Now rewrite fixing these'"},
  {"id": "y", "label": "You read and finalise", "kind": "end"}
 ],
 "edges": [
  {"from": "d", "to": "c"},
  {"from": "c", "to": "i"},
  {"from": "i", "to": "y"}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "When to open a new chat?",
 "body": "When the topic changes completely, or the chat gets so long the AI starts forgetting earlier parts. Then start a new chat with a **summary**."
}
```

## H – Hands-on
**Worked example.**
1. Prompt: "Write a reply to a Google review for our shop; the customer complained about late delivery."
2. Follow-up 1: "Good. Use the customer's name 'Anjali ji', and say in one line what we're changing."
3. Follow-up 2: "As a strict manager, list 2 weaknesses and rewrite it in 60 words."

**Your turn.**
1. Get any draft from your work written by AI.
2. Give at least 2 follow-ups: one "keep/change" and one "list weaknesses and fix".
3. Compare the first and last versions.

## J – Summary
- The first answer is a draft; improve it with follow-ups in the same chat.
- Follow-up formula: what's good + what to change + why.
- Make the AI its own critic: list weaknesses, then fix them.
## O – What's next
Next: **Mini project: 5 RCTF prompts for your work**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Pehla jawab = draft.** Usi chat mein sudharo.

**Follow-up formula:** kya achha + kya badlo + kyun

- "Aadha karo, matlab wahi" · "3 version do" · "table mein badlo"
- Critic trick: "strict reviewer ki tarah 3 kamiyan batao" → "ab theek karke likho"
- Naya chat: topic badle ya chat bahut lambi ho (summary ke saath)
===cheat-en===
**First answer = draft.** Improve it in the same chat.

**Follow-up formula:** what's good + what to change + why

- "Half as long, same meaning" · "give 3 versions" · "turn into a table"
- Critic trick: "as a strict reviewer, list 3 weaknesses" → "now rewrite fixing them"
- New chat: when the topic changes or the chat is very long (with a summary)
===questions===
Q: Jawab thoda sahi, thoda galat ho toh pehle kya karna chahiye? || If an answer is partly right, what should you do first?
- Naya chat kholke shuru se likhna || Open a new chat and start over
* Usi chat mein batana kya rakhna hai aur kya badalna hai || Say in the same chat what to keep and what to change
- AI band kar dena || Close the AI
> Usi chat mein AI ko context yaad hai, isliye chhote follow-up se kaam ho jaata hai. || The AI keeps the context in the same chat, so short follow-ups work.

Q: "Critic trick" kya hai? || What is the "critic trick"?
* AI se apne hi jawab ki kamiyan likhwana aur phir theek karwana || Getting the AI to list weaknesses in its own answer and then fix them
- AI ko daantna || Scolding the AI
- Doosre AI se same sawaal poochna || Asking another AI the same question
> Pehle kamiyan list karne se sudhaar zyada focused hota hai. || Listing weaknesses first makes the fix more focused.

Q: Naya chat kab kholna behtar hai? || When is it better to open a new chat?
- Har follow-up ke baad || After every follow-up
* Jab topic poora badal jaye ya chat bahut lambi ho jaye || When the topic changes completely or the chat gets very long
- Kabhi nahi || Never
> Lambi chat mein AI purani baatein bhool sakta hai; naye chat mein summary ke saath shuru karo. || In long chats AI may forget early parts; start fresh with a summary.

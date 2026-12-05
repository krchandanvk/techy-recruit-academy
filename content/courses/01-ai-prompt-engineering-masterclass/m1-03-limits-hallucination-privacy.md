---
title: AI ki limits: galat jawab, purani jaankari aur privacy
type: text
minutes: 10
free: false
---
===hi===
## S – Story: confident par galat
Rohit ne AI se poochha "GST registration ki limit kya hai?" AI ne bade confidence se ek number bataya aur ek "rule number" bhi. Rohit ne woh client ko bhej diya. Baad mein pata chala ki rule number exist hi nahi karta tha, aur limit bhi state aur business ke type pe depend karti thi.

AI ne jhooth nahi bola. Usne bas **sahi lagne wala** jawab banaya.

**Is lesson ke baad aap jaanoge ki AI kahan galti karta hai, kaunsi jaankari AI ko kabhi nahi deni, aur jawab kaise check karna hai.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "AI ne toh bilkul pakka bataya tha! Phir galat kaise?"},
  {"character": "guru", "mood": "explaining", "say": "AI ka confidence aur sach do alag cheezein hain. Isse **hallucination** kehte hain."},
  {"character": "priya", "mood": "thinking", "say": "Toh main AI pe bharosa hi na karun?"},
  {"character": "guru", "mood": "happy", "say": "Bharosa karo, par **check** karke. Draft AI ka, final decision tumhara."}
 ]
}
```

## A – Analogy: GPS jo kabhi-kabhi band gali dikhata hai
GPS 95% baar sahi raasta batata hai. Par kabhi naya flyover nahi pata hota, ya band gali mein bhej deta hai. Samajhdaar driver GPS use karta hai, par aankhen khuli rakhta hai. AI bhi aisa hi hai.

## M – Chunk 1: AI kahan galti karta hai
1. **Hallucination:** naam, numbers, laws, quotes, links ya research paper jo exist nahi karte.
2. **Purani jaankari:** training ek date tak hui hai; nayi policy, price ya khabar nahi pata.
3. **Maths aur counting:** lambi calculation mein chhoti galti.
4. **Bias:** training data ki soch jawab mein aa sakti hai (jaise kisi job ko sirf ladkon ka maan lena).

## M – Chunk 2: AI ko kabhi mat do
```callout
{
 "kind": "warning",
 "title": "Ye kabhi paste mat karo",
 "body": "Password, OTP, bank ya card number, Aadhaar/PAN, client ka confidential data, salary sheets, ya company ka secret code. Free AI tools mein daala gaya data training ya review mein ja sakta hai."
}
```

Company ka data use karna ho toh pehle naam aur numbers hata do (jaise "Client A", "₹X"), ya company ka approved AI tool use karo.

## M – Chunk 3: Jawab check karne ka 3-step tareeka
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "AI ka jawab mila", "kind": "start"},
  {"id": "q", "label": "Isme fact, number, law ya link hai?", "kind": "decision"},
  {"id": "s", "label": "Official source pe check karo (govt site, company page)"},
  {"id": "u", "label": "Seedha use karo, apni bhasha mein edit karke"},
  {"id": "f", "label": "Final: aap zimmedar ho", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "q"},
  {"from": "q", "to": "s", "label": "Haan"},
  {"from": "q", "to": "u", "label": "Nahi"},
  {"from": "s", "to": "f"},
  {"from": "u", "to": "f"}
 ]
}
```

Ek aur trick: AI se hi poochho "Is jawab mein kaunsi baatein tumhe pakka nahi pata? Unhe alag likho." Isse kamzor hisse turant dikh jaate hain.

## H – Haath se karo
**Worked example.** Prompt: "Section 80C mein kitni chhoot milti hai? Jawab ke saath likho kaunsi baat check karni chahiye aur kahan (official website ka naam)." Ab jawab ke saath check karne ki list bhi milti hai.

**Aapki baari.**
1. AI se apne field ka ek fact-wala sawaal poochho (rule, price, date).
2. Prompt ke end mein jodo: "Jo baat pakki nahi, use alag likho."
3. Ek fact ko official source pe khud check karo. Sahi tha ya galat?

## J – Summary
- AI galti karta hai: hallucination, purani jaankari, calculation, bias.
- Password, OTP, ID numbers, confidential data kabhi mat do.
- Fact, number, law ya link ho toh official source pe check karo; final zimmedari aapki.
## O – Aage kya
Agla: **Mini project: 3 prompts ka before / after**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: confident but wrong
Rohit asked AI "What is the GST registration limit?" It answered confidently with a number and even a "rule number". Rohit sent it to a client. Later it turned out the rule number didn't exist, and the limit depended on the state and type of business.

The AI didn't lie. It just built an answer that **sounded right**.

**After this lesson you'll know where AI goes wrong, what information you must never give it, and how to check an answer.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "surprised", "say": "But the AI sounded so sure! How was it wrong?"},
  {"character": "guru", "mood": "explaining", "say": "An AI's confidence and the truth are two different things. This is called **hallucination**."},
  {"character": "priya", "mood": "thinking", "say": "So I shouldn't trust AI at all?"},
  {"character": "guru", "mood": "happy", "say": "Trust it, but **check**. The draft is the AI's; the final call is yours."}
 ]
}
```

## A – Analogy: a GPS that sometimes shows a dead end
A GPS gets the route right 95% of the time. But sometimes it doesn't know a new flyover, or sends you into a dead end. A sensible driver uses GPS with eyes open. AI is the same.

## M – Chunk 1: Where AI goes wrong
1. **Hallucination:** names, numbers, laws, quotes, links or research papers that don't exist.
2. **Old information:** training stopped at a date; it doesn't know new policies, prices or news.
3. **Maths and counting:** small slips in long calculations.
4. **Bias:** patterns in training data can show up in answers (like assuming a job is only for men).

## M – Chunk 2: Never give AI these
```callout
{
 "kind": "warning",
 "title": "Never paste these",
 "body": "Passwords, OTPs, bank or card numbers, Aadhaar/PAN, a client's confidential data, salary sheets, or your company's secret code. Data put into free AI tools may be used for training or review."
}
```

If you need to use company data, first remove names and numbers (like "Client A", "₹X"), or use your company's approved AI tool.

## M – Chunk 3: A 3-step way to check an answer
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "You get the AI's answer", "kind": "start"},
  {"id": "q", "label": "Does it have a fact, number, law or link?", "kind": "decision"},
  {"id": "s", "label": "Check it on an official source (govt site, company page)"},
  {"id": "u", "label": "Use it, edited into your own words"},
  {"id": "f", "label": "Final: you are responsible", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "q"},
  {"from": "q", "to": "s", "label": "Yes"},
  {"from": "q", "to": "u", "label": "No"},
  {"from": "s", "to": "f"},
  {"from": "u", "to": "f"}
 ]
}
```

One more trick: ask the AI itself, "Which parts of this answer are you not sure about? List them separately." The weak parts show up right away.

## H – Hands-on
**Worked example.** Prompt: "How much deduction is allowed under Section 80C? Along with the answer, list what should be checked and where (name the official website)." Now the answer comes with a checklist.

**Your turn.**
1. Ask AI a factual question from your field (a rule, price or date).
2. End the prompt with: "List anything you're not sure about separately."
3. Check one fact yourself on an official source. Was it right or wrong?

## J – Summary
- AI goes wrong with hallucinations, old information, calculations and bias.
- Never give passwords, OTPs, ID numbers or confidential data.
- For facts, numbers, laws or links, check an official source; the final responsibility is yours.
## O – What's next
Next: **Mini project: before / after for 3 prompts**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**AI ki 4 galtiyan:** hallucination · purani jaankari · calculation · bias

**Kabhi mat do:** password, OTP, bank/card, Aadhaar/PAN, client ka confidential data

- Fact / number / law / link → official source pe check
- Trick: "Jo pakka nahi, use alag likho"
- Company data: naam-numbers hatao ya approved tool use karo
===cheat-en===
**AI's 4 mistakes:** hallucination · old info · calculation · bias

**Never give:** passwords, OTPs, bank/card, Aadhaar/PAN, client confidential data

- Fact / number / law / link → check an official source
- Trick: "List anything you're not sure about separately"
- Company data: remove names-numbers or use an approved tool
===questions===
Q: "Hallucination" ka matlab kya hai? || What does "hallucination" mean?
- AI ka jawab dene se mana karna || The AI refusing to answer
* AI ka confidently aisi baat banana jo sach nahi hai || The AI confidently making up something untrue
- AI ka bahut slow chalna || The AI running very slowly
> AI sahi lagne wale shabd chunta hai, chahe woh fact ho ya nahi. || AI picks words that sound right, whether or not they're facts.

Q: Inme se kya AI tool mein kabhi paste nahi karna chahiye? || Which of these should you never paste into an AI tool?
- Ek public news article ka summary || A summary of a public news article
* Client ki salary sheet || A client's salary sheet
- Apna resume ka draft (bina ID numbers ke) || Your resume draft (without ID numbers)
> Confidential data free tools mein review ya training mein ja sakta hai. || Confidential data in free tools may go into review or training.

Q: AI ke jawab mein ek law ka number hai. Aap kya karoge? || An AI answer quotes a law number. What do you do?
- Seedha client ko bhej doge || Send it straight to the client
* Official source pe check karoge || Check it on an official source
- AI se dobara wahi sawaal poochoge || Ask the AI the same question again
> Laws, numbers aur links hamesha official source pe verify karo. || Always verify laws, numbers and links on an official source.

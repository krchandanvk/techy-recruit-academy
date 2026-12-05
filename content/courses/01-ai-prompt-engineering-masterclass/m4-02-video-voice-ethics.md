---
title: Video aur voice prompts, aur AI media ki zimmedari
type: text
minutes: 12
free: false
---
===hi===
## S – Story: viral video, bada nuksaan
Ek local business ne AI se ek famous cricketer ki awaaz aur chehra bana ke apne product ka "review" video banaya. Video viral hua, par cricketer ki team ne legal notice bhej diya aur account band ho gaya. AI ne video bana diya, par **zimmedari business ki thi**.

**Is lesson ke baad aap short video aur voice ke liye prompt likh paoge, aur jaanoge ki AI media mein kya karna galat aur gair-kanooni ho sakta hai.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "happy", "say": "AI se kisi bhi celebrity ki awaaz ban jaati hai! Ad mein daal dun?"},
  {"character": "guru", "mood": "explaining", "say": "Bina permission kisi asli insaan ki awaaz ya chehra use karna **galat aur risky** hai."},
  {"character": "priya", "mood": "thinking", "say": "Toh AI video kis kaam ka?"},
  {"character": "guru", "mood": "happy", "say": "Apne product, apne characters, apni awaaz ke liye. Wahan kamaal ka hai."}
 ]
}
```

## A – Analogy: film ka director
Video AI ek film crew hai jo aapke kehne pe shoot karta hai. Director (aap) ko batana padta hai: scene kya hai, camera kaise chalega, kitni der, kaisa mood. Aur director hi zimmedar hai ki film mein kisi ka haq na maara jaaye.

## M – Chunk 1: Short video prompt ka formula
Image formula + **movement + time**.
- **Scene:** kya ho raha hai (subject + action + setting)
- **Camera:** close-up, slowly zoom in, pan left to right, drone shot
- **Time:** 5-8 second ka clip
- **Mood + style:** cinematic, cheerful, real, animation
- **Audio (agar tool support kare):** background music ka mood, koi dialogue nahi

Example: "Ek mitti ke kulhad mein chai daali ja rahi hai, slow motion, camera dheere zoom in, subah ki warm roshni, 6 second, cinematic, koi text nahi."

## M – Chunk 2: Voice aur script prompts
Voiceover ke liye pehle **script** AI se likhwao, phir voice tool mein daalo.
- Script prompt: "30 second ka voiceover script, Hinglish, friendly tone, 75 shabd, pehli line mein sawaal, end mein call-to-action."
- Voice settings: male/female, speed (thoda dheere), tone (warm, energetic).
- Sirf woh voice use karo jo tool ki apni ho ya **aapki apni** awaaz ho.

## M – Chunk 3: AI media ke niyam
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "s", "label": "AI image / video / voice banane se pehle", "kind": "start"},
  {"id": "q1", "label": "Kisi asli insaan ka chehra ya awaaz?", "kind": "decision"},
  {"id": "n", "label": "Ruko: likhit permission ke bina nahi"},
  {"id": "q2", "label": "Kisi brand ka logo, character ya copyrighted kaam?", "kind": "decision"},
  {"id": "n2", "label": "Ruko: apna original design use karo"},
  {"id": "ok", "label": "Banao + 'AI se bana' label lagao jahan zaroori", "kind": "end"}
 ],
 "edges": [
  {"from": "s", "to": "q1"},
  {"from": "q1", "to": "n", "label": "Haan"},
  {"from": "q1", "to": "q2", "label": "Nahi"},
  {"from": "q2", "to": "n2", "label": "Haan"},
  {"from": "q2", "to": "ok", "label": "Nahi"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Deepfake = khatra",
 "body": "Kisi asli insaan ki nakli video ya awaaz banakar dhokha dena, badnaam karna ya bina permission ad mein use karna India mein **kanooni karwai** tak le ja sakta hai. Social platforms bhi AI content pe label maangte hain."
}
```

## H – Haath se karo
**Worked example.** Ek bakery ke liye: (1) "15 second Instagram reel ka script, 3 scenes, Hinglish voiceover 40 shabd." (2) Har scene ka video prompt: "Fresh bread oven se nikalti hui, close-up, bhaap, warm light, 5 second." (3) Voice: tool ki apni female warm voice.

**Aapki baari.**
1. Apne kaam ke liye 15 second video ka idea socho.
2. AI se 3 scene ka script likhwao.
3. Har scene ka video prompt likho (scene + camera + time + mood). Agar tool ho toh ek scene banake dekho.
4. Check karo: kisi asli insaan ya brand ka use to nahi?

## J – Summary
- Video prompt = image formula + camera movement + time (5-8 sec).
- Voiceover: pehle script, phir tool ki apni ya apni awaaz.
- Asli insaan ki awaaz/chehra aur brand/copyright bina permission nahi; zarurat ho toh "AI se bana" label.
## O – Aage kya
Agla: **Mini project: ek chhota campaign ke visuals**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: a viral video, a big loss
A local business used AI to recreate a famous cricketer's voice and face for a product "review" video. It went viral, but the cricketer's team sent a legal notice and the account was shut down. The AI made the video, but **the responsibility was the business's**.

**After this lesson you'll be able to write prompts for short videos and voice, and you'll know what's wrong or illegal with AI media.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "happy", "say": "AI can make any celebrity's voice! Should I put it in our ad?"},
  {"character": "guru", "mood": "explaining", "say": "Using a real person's voice or face without permission is **wrong and risky**."},
  {"character": "priya", "mood": "thinking", "say": "Then what is AI video good for?"},
  {"character": "guru", "mood": "happy", "say": "For your product, your characters, your own voice. It's brilliant there."}
 ]
}
```

## A – Analogy: a film director
A video AI is a film crew that shoots on your command. The director (you) has to say: what the scene is, how the camera moves, how long, what mood. And the director is responsible for not trampling anyone's rights.

## M – Chunk 1: The short-video prompt formula
Image formula + **movement + time**.
- **Scene:** what's happening (subject + action + setting)
- **Camera:** close-up, slow zoom in, pan left to right, drone shot
- **Time:** a 5-8 second clip
- **Mood + style:** cinematic, cheerful, realistic, animation
- **Audio (if the tool supports it):** background music mood, no dialogue

Example: "Tea being poured into a clay kulhad, slow motion, camera slowly zooms in, warm morning light, 6 seconds, cinematic, no text."

## M – Chunk 2: Voice and script prompts
For a voiceover, first get the **script** from AI, then put it into a voice tool.
- Script prompt: "A 30-second voiceover script, friendly tone, 75 words, a question in the first line, a call-to-action at the end."
- Voice settings: male/female, speed (slightly slow), tone (warm, energetic).
- Use only the tool's own voices or **your own** voice.

## M – Chunk 3: Rules for AI media
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "s", "label": "Before making an AI image / video / voice", "kind": "start"},
  {"id": "q1", "label": "A real person's face or voice?", "kind": "decision"},
  {"id": "n", "label": "Stop: not without written permission"},
  {"id": "q2", "label": "A brand logo, character or copyrighted work?", "kind": "decision"},
  {"id": "n2", "label": "Stop: use your own original design"},
  {"id": "ok", "label": "Make it + add an 'AI-generated' label where needed", "kind": "end"}
 ],
 "edges": [
  {"from": "s", "to": "q1"},
  {"from": "q1", "to": "n", "label": "Yes"},
  {"from": "q1", "to": "q2", "label": "No"},
  {"from": "q2", "to": "n2", "label": "Yes"},
  {"from": "q2", "to": "ok", "label": "No"}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Deepfakes = danger",
 "body": "Making a fake video or voice of a real person to deceive, defame, or use in an ad without permission can lead to **legal action** in India. Social platforms also ask for labels on AI content."
}
```

## H – Hands-on
**Worked example.** For a bakery: (1) "A script for a 15-second Instagram reel, 3 scenes, a 40-word voiceover." (2) A video prompt per scene: "Fresh bread coming out of the oven, close-up, steam, warm light, 5 seconds." (3) Voice: the tool's own warm female voice.

**Your turn.**
1. Think of a 15-second video idea for your work.
2. Get a 3-scene script from AI.
3. Write a video prompt for each scene (scene + camera + time + mood). If you have a tool, try making one scene.
4. Check: no real person or brand used?

## J – Summary
- Video prompt = image formula + camera movement + time (5-8 sec).
- Voiceover: script first, then the tool's own voice or your own.
- No real person's voice/face or brand/copyright without permission; add an "AI-generated" label where needed.
## O – What's next
Next: **Mini project: visuals for a small campaign**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Video formula:** scene + camera (zoom, pan, close-up) + time (5-8 sec) + mood/style

- Voiceover: pehle script (shabd ginti ke saath), phir voice tool
- Sirf tool ki ya apni awaaz
- **Nahi:** asli insaan ka chehra/awaaz bina permission, brand logo, copyrighted character
- Zaroorat ho toh "AI se bana" label
===cheat-en===
**Video formula:** scene + camera (zoom, pan, close-up) + time (5-8 sec) + mood/style

- Voiceover: script first (with a word count), then a voice tool
- Only the tool's voices or your own
- **Never:** a real person's face/voice without permission, brand logos, copyrighted characters
- Add an "AI-generated" label where needed
===questions===
Q: Video prompt mein image prompt se zyada kya jodna padta hai? || What does a video prompt add beyond an image prompt?
- Sirf colours || Only colours
* Camera movement aur clip ka time || Camera movement and clip length
- Font ka naam || A font name
> Video mein cheezein chalti hain, isliye camera aur time batana zaroori hai. || Things move in video, so camera and time matter.

Q: Ad ke liye kisi famous actor ki AI awaaz banana kaisa hai? || Is it OK to make a famous actor's AI voice for an ad?
- Theek hai, AI ne banayi hai || Fine, the AI made it
* Galat aur risky, bina likhit permission ke nahi || Wrong and risky, not without written permission
- Theek hai agar video chhota ho || Fine if the video is short
> Asli insaan ki awaaz ya chehra bina permission use karna kanooni karwai tak ja sakta hai. || Using a real person's voice or face without permission can lead to legal action.

Q: Voiceover banane ka sahi order kya hai? || What's the right order for making a voiceover?
* Pehle script likhwao, phir voice tool mein daalo || Get the script first, then put it into a voice tool
- Pehle voice, phir script || Voice first, then script
- Script ki zaroorat nahi || No script needed
> Script se shabd, length aur tone pehle pakke ho jaate hain. || A script locks in words, length and tone first.

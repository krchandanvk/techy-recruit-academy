---
title: Colour correction aur grading
type: text
minutes: 12
free: false
---
===hi===
## S – Story: do camera, do rang
Ek wedding film mein ek camera ki footage peeli aur doosre ki neeli thi. Har cut pe dulhan ki saree ka rang badal jaata tha; client naraaz. Editor ne pehle har clip ka white balance aur exposure theek kiya (correction), phir dono ko ek jaisa match karke halka garam "look" diya (grading). Film ek kahani jaisi lagi, do alag videos jaisi nahi.

**Is lesson ke baad aap correction vs grading, scopes, white balance, exposure, shot matching, LUTs aur skin tones samjhoge.**

## A – Analogy: makeup ka base aur style
Pehle base: chehra saaf aur barabar (correction). Phir style: party look ya natural look (grading). Bina base ke style kharab dikhta hai.

## M – Chunk 1: Correction vs grading
| Correction | Grading |
|---|---|
| Sahi aur natural banana | Mood / style dena |
| White balance, exposure, contrast | Teal-orange, warm, moody, vintage |
| Har clip pe, pehle | Poori video pe, baad mein |
| Shots ko match karna | Brand / kahani ka look |

## M – Chunk 2: Premiere Lumetri workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Log footage? Pehle conversion LUT", "kind": "start"},
  {"id": "b", "label": "Basic: white balance (temp / tint)"},
  {"id": "c", "label": "Exposure, contrast, highlights, shadows"},
  {"id": "d", "label": "Saturation / vibrance halka"},
  {"id": "e", "label": "Shots match (Color Match / comparison view)"},
  {"id": "f", "label": "Adjustment layer pe creative look", "kind": "end"}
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

## M – Chunk 3: Scopes: aankh nahi, data
- **Waveform:** brightness; 0 (kaala) se 100 (safed); skin aam taur pe 50-70 ke beech.
- **Vectorscope:** rang; skin tones ek line ("skin tone line") ke paas honi chahiye.
- **RGB parade:** teeno rang barabar to safed / grey neutral.
- Screen brightness badalne se aankh dhokha deti hai; scopes nahi.

```callout
{"kind": "tip", "title": "Adjustment layer", "body": "Creative look (LUT, grade) har clip pe alag lagane ki jagah upar ek adjustment layer pe lagao. Badalna ho to ek jagah badlo; correction clips pe, look layer pe."}
```

## M – Chunk 4: LUTs aur skin tones
- **LUT:** ready-made colour preset; conversion LUT (Log → Rec.709) aur creative LUT alag.
- LUT hamesha correction ke baad, kam intensity (30-60%) pe.
- Skin tones natural raho: zyada orange / green nahi; Indian skin pe over-saturation jaldi dikhta hai.
- Night / low light: noise kam karne ke liye shadows zyada mat uthao.

## H – Haath se karo
1. 3 alag lighting ki clips lo (din, tubelight, shaam).
2. Har clip ka white balance aur exposure waveform dekh ke theek karo.
3. Teeno ko ek doosre se match karo (Color Match / comparison view).
4. Adjustment layer pe 2 looks banao (warm, cool) aur compare karo.
5. Vectorscope pe skin tone line check karo aur before / after screenshots lo.

## J – Summary
- Pehle correction (sahi), phir grading (mood).
- Lumetri: WB → exposure → saturation → match → look.
- Scopes: waveform, vectorscope, RGB parade; aankh pe bharosa kam.
- LUT correction ke baad, kam intensity; skin tones natural.

## O – Aage kya
Ab mini project: ek 3-5 minute ki video poori editing ke saath.
===en===
## S – Story: two cameras, two colours
In a wedding film, one camera's footage was yellow and the other's blue. The bride's saree changed colour at every cut; the client was upset. The editor first fixed each clip's white balance and exposure (correction), then matched them and added a light warm "look" (grading). The film felt like one story, not two different videos.

**After this lesson you'll understand correction vs grading, scopes, white balance, exposure, shot matching, LUTs and skin tones.**

## A – Analogy: a makeup base and a style
First the base: a clean, even face (correction). Then the style: a party look or a natural look (grading). Without the base, the style looks wrong.

## M – Chunk 1: Correction vs grading
| Correction | Grading |
|---|---|
| Making it accurate and natural | Adding mood / style |
| White balance, exposure, contrast | Teal-orange, warm, moody, vintage |
| On every clip, first | On the whole video, afterwards |
| Matching shots | The brand / story look |

## M – Chunk 2: The Premiere Lumetri workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Log footage? Conversion LUT first", "kind": "start"},
  {"id": "b", "label": "Basic: white balance (temp / tint)"},
  {"id": "c", "label": "Exposure, contrast, highlights, shadows"},
  {"id": "d", "label": "A light touch of saturation / vibrance"},
  {"id": "e", "label": "Match shots (Color Match / comparison view)"},
  {"id": "f", "label": "Creative look on an adjustment layer", "kind": "end"}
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

## M – Chunk 3: Scopes: data, not eyes
- **Waveform:** brightness from 0 (black) to 100 (white); skin usually sits around 50-70.
- **Vectorscope:** colour; skin tones should sit near one line (the "skin tone line").
- **RGB parade:** all three colours equal means neutral white / grey.
- Changing screen brightness fools the eye; scopes don't lie.

```callout
{"kind": "tip", "title": "Adjustment layers", "body": "Instead of applying the creative look (LUT, grade) to each clip separately, apply it on an adjustment layer above. To change it, change it in one place: correction on the clips, the look on the layer."}
```

## M – Chunk 4: LUTs and skin tones
- **LUT:** a ready-made colour preset; conversion LUTs (Log → Rec.709) and creative LUTs are different.
- Always apply a LUT after correction, at low intensity (30-60%).
- Keep skin tones natural: not too orange / green; over-saturation shows quickly on Indian skin.
- Night / low light: don't lift the shadows too much, to keep noise down.

## H – Hands-on
1. Take 3 clips in different lighting (daylight, tubelight, evening).
2. Fix each clip's white balance and exposure using the waveform.
3. Match the three to each other (Color Match / comparison view).
4. Make 2 looks (warm, cool) on an adjustment layer and compare.
5. Check the skin tone line on the vectorscope and take before / after screenshots.

## J – Summary
- Correction first (accurate), then grading (mood).
- Lumetri: WB → exposure → saturation → match → look.
- Scopes: waveform, vectorscope, RGB parade; trust your eyes less.
- LUTs after correction, at low intensity; natural skin tones.

## O – What's next
Now a mini project: one 3-5 minute video with full editing.
===cheat-hi===
**Colour**

- Correction (sahi) → Grading (mood)
- WB → exposure / contrast → saturation → match → look
- Waveform: 0-100, skin ~50-70 · vectorscope: skin tone line
- RGB parade barabar = neutral
- Look adjustment layer pe · LUT 30-60%
- Log footage: conversion LUT pehle
===cheat-en===
**Colour**

- Correction (accurate) → Grading (mood)
- WB → exposure / contrast → saturation → match → look
- Waveform: 0-100, skin ~50-70 · vectorscope: skin tone line
- Even RGB parade = neutral
- The look on an adjustment layer · LUT at 30-60%
- Log footage: conversion LUT first
===questions===
Q: Pehle kya karna chahiye? || What should come first?
* Colour correction (WB, exposure) || Colour correction (WB, exposure)
- Creative LUT || A creative LUT
- Vintage grade || A vintage grade
> Galat base pe look kharab dikhta hai. || A look on a wrong base looks bad.

Q: Skin tones check karne ke liye kaunsa scope? || Which scope do you use to check skin tones?
- Audio meter || The audio meter
* Vectorscope (skin tone line) || The vectorscope (skin tone line)
- Timeline || The timeline
> Skin tones vectorscope ki skin tone line ke paas hone chahiye. || Skin tones should sit near the vectorscope's skin tone line.

Q: Poori video pe ek jaisa look lagane ka smart tareeka? || The smart way to apply one look to the whole video?
- Har clip pe alag LUT || A separate LUT on every clip
* Adjustment layer pe look || The look on an adjustment layer
- Export ke baad filter || A filter after export
> Ek jagah badlo, poori video pe asar. || Change it once, and it affects the whole video.

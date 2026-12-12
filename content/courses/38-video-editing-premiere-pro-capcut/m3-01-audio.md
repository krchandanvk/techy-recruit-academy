---
title: Audio: saaf awaaz, sahi music
type: text
minutes: 12
free: false
---
===hi===
## S – Story: ek copyright strike
Ek fitness YouTuber ke editor ne ek Bollywood gaana background mein daal diya: "sirf 20 second hai, chalega". Video pe copyright claim aaya, kamaai gaane ke maalik ko chali gayi, aur doosri video pe strike. Saath mein viewers ki shikayat: "music itna tez ki baat sunai nahi deti." Audio ka kaam do hai: saaf awaaz, aur legal, sahi level ka music.

**Is lesson ke baad aap audio cleanup, levels (dB), music ducking, sound effects, aur copyright-safe music ke source seekhoge.**

## A – Analogy: restaurant ka background music
Restaurant mein halka music achha lagta hai; itna tez ho ki saath wala sunai na de, to log chale jaate hain. Video mein awaaz mehmaan ki baat hai, music sirf mahaul.

## M – Chunk 1: Audio cleanup
- **Noise reduction:** Premiere Essential Sound → Dialogue → Reduce Noise; ya **Enhance Speech** (AI, ek click).
- **Hum / AC ki awaaz** hatao; **DeReverb** se kamre ki goonj kam.
- **EQ:** low cut (~80 Hz) se dhamak hatao.
- **Compression:** dheemi aur tez awaaz ko barabar.
- Cleanup ka hadd: kharab recording ko poora theek nahi kar sakte; over-processing se awaaz robot jaisi.

## M – Chunk 2: Levels (dB)
| Cheez | Target (aam taur pe) |
|---|---|
| Dialogue | −12 se −6 dB peaks |
| Music (bolne ke neeche) | −25 se −20 dB |
| Music (bina bolne ke) | −12 se −8 dB |
| SFX | Dialogue se thoda neeche |
| Overall loudness (YouTube) | ~−14 LUFS |
Kabhi 0 dB cross na ho (clipping = phati awaaz).

## M – Chunk 3: Ducking aur mixing
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Dialogue tracks: Essential Sound → Dialogue", "kind": "start"},
  {"id": "b", "label": "Music track: Music tag"},
  {"id": "c", "label": "Ducking ON: bolne pe music apne aap neeche"},
  {"id": "d", "label": "SFX: transitions, pops, kam matra"},
  {"id": "e", "label": "Loudness normalize ~−14 LUFS, headphone + speaker pe suno", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{"kind": "warning", "title": "Copyright-safe music", "body": "Film / popular gaane bina licence ke = copyright claim ya strike. Use karo: YouTube Audio Library (free), Pixabay Music, ya paid licence (Epidemic Sound, Artlist). Client ke liye licence ka record rakho."}
```

## M – Chunk 4: Sound design
- Whoosh (transition), pop / click (text aana), riser (build-up), ambience (jagah ka mahaul).
- Silence bhi tool hai: punchline se pehle 0.5 sec chuppi.
- Music ka beat pe cut karna (cut on beat) energy deta hai.

## H – Haath se karo
1. Ek noisy voice recording lo (ya pankhe ke paas record karo).
2. Enhance Speech / Reduce Noise lagao; pehle aur baad ka 10 sec export karke compare karo.
3. Dialogue −12 to −6 dB, music −22 dB set karo; ducking try karo.
4. YouTube Audio Library se 3 tracks download karo aur licence terms note karo.
5. 5 SFX jodo aur ek jagah cut on beat banao.

## J – Summary
- Cleanup: noise reduction, Enhance Speech, EQ, compression; over-processing nahi.
- Dialogue −12 to −6 dB; music bolne ke neeche −25 to −20 dB; ~−14 LUFS.
- Ducking, kam aur sahi SFX, silence aur beat pe cut.
- Sirf licensed / free library music.

## O – Aage kya
Agle lesson mein colour correction aur grading: video ko pro look.
===en===
## S – Story: a copyright strike
A fitness YouTuber's editor put a Bollywood song in the background: "it's only 20 seconds, it'll be fine". The video got a copyright claim, its earnings went to the song's owner, and another video got a strike. Viewers complained too: "the music is so loud I can't hear what he's saying." Audio has two jobs: clean voice, and legal music at the right level.

**After this lesson you'll learn audio cleanup, levels (dB), music ducking, sound effects, and sources of copyright-safe music.**

## A – Analogy: restaurant background music
Soft music in a restaurant is pleasant; make it so loud you can't hear the person next to you and people leave. In a video, the voice is the guest's conversation; music is just ambience.

## M – Chunk 1: Audio cleanup
- **Noise reduction:** Premiere Essential Sound → Dialogue → Reduce Noise; or **Enhance Speech** (AI, one click).
- Remove **hum / AC noise**; reduce room echo with **DeReverb**.
- **EQ:** a low cut (~80 Hz) removes rumble.
- **Compression:** evens out quiet and loud speech.
- Cleanup has limits: a bad recording can't be fully fixed, and over-processing makes the voice sound robotic.

## M – Chunk 2: Levels (dB)
| Thing | Target (generally) |
|---|---|
| Dialogue | −12 to −6 dB peaks |
| Music (under speech) | −25 to −20 dB |
| Music (no speech) | −12 to −8 dB |
| SFX | A little below dialogue |
| Overall loudness (YouTube) | ~−14 LUFS |
Never cross 0 dB (clipping = distorted sound).

## M – Chunk 3: Ducking and mixing
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Dialogue tracks: Essential Sound → Dialogue", "kind": "start"},
  {"id": "b", "label": "Music track: Music tag"},
  {"id": "c", "label": "Ducking ON: music drops automatically under speech"},
  {"id": "d", "label": "SFX: transitions, pops, sparingly"},
  {"id": "e", "label": "Normalise loudness to ~−14 LUFS, check on headphones + speakers", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{"kind": "warning", "title": "Copyright-safe music", "body": "Film / popular songs without a licence = a copyright claim or strike. Use the YouTube Audio Library (free), Pixabay Music, or a paid licence (Epidemic Sound, Artlist). Keep a record of the licence for clients."}
```

## M – Chunk 4: Sound design
- Whooshes (transitions), pops / clicks (text appearing), risers (build-ups), ambience (a sense of place).
- Silence is a tool too: 0.5 sec of quiet before a punchline.
- Cutting on the music's beat adds energy.

## H – Hands-on
1. Take a noisy voice recording (or record next to a fan).
2. Apply Enhance Speech / Reduce Noise; export 10 sec before and after and compare.
3. Set dialogue at −12 to −6 dB and music at −22 dB; try ducking.
4. Download 3 tracks from the YouTube Audio Library and note their licence terms.
5. Add 5 SFX and make one cut on the beat.

## J – Summary
- Cleanup: noise reduction, Enhance Speech, EQ, compression; no over-processing.
- Dialogue −12 to −6 dB; music under speech −25 to −20 dB; ~−14 LUFS.
- Ducking, few and well-chosen SFX, silence and cutting on the beat.
- Licensed / free-library music only.

## O – What's next
Next lesson: colour correction and grading: a pro look for your video.
===cheat-hi===
**Audio**

- Enhance Speech / Reduce Noise · DeReverb · EQ low cut · compression
- Dialogue −12 to −6 dB · music (bolne ke neeche) −25 to −20 dB
- YouTube ~−14 LUFS · 0 dB cross nahi
- Ducking: bolne pe music neeche
- SFX kam · silence bhi tool · cut on beat
- Sirf licensed / free library music
===cheat-en===
**Audio**

- Enhance Speech / Reduce Noise · DeReverb · EQ low cut · compression
- Dialogue −12 to −6 dB · music (under speech) −25 to −20 dB
- YouTube ~−14 LUFS · never cross 0 dB
- Ducking: music drops under speech
- Few SFX · silence is a tool · cut on the beat
- Licensed / free-library music only
===questions===
Q: Bolne ke neeche background music ka sahi level? || The right level for background music under speech?
- 0 dB || 0 dB
* Lagbhag −25 se −20 dB || Around −25 to −20 dB
- Dialogue se tez || Louder than the dialogue
> Music mahaul hai; awaaz saaf sunni chahiye. || Music is ambience; the voice must be clear.

Q: "Ducking" ka matlab? || What does "ducking" mean?
* Jab koi bole, music apne aap dheema ho || Music automatically lowers when someone speaks
- Awaaz ko robot jaisa banana || Making the voice sound robotic
- Music delete karna || Deleting the music
> Essential Sound mein Music track pe ducking on karo. || Turn on ducking on the Music track in Essential Sound.

Q: Client ki YouTube video ke liye music kahan se? || Where should music for a client's YouTube video come from?
- Koi bhi trending film gaana || Any trending film song
* YouTube Audio Library ya licensed library (Epidemic, Artlist) || The YouTube Audio Library or a licensed library (Epidemic, Artlist)
- Doosre creator ki video se rip || Ripped from another creator's video
> Bina licence ke music se claim / strike. || Unlicensed music brings claims / strikes.

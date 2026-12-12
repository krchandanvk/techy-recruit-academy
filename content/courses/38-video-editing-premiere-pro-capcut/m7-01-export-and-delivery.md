---
title: Export aur delivery: sahi settings, sahi file
type: text
minutes: 11
free: false
---
===hi===
## S – Story: 8 GB ki file aur dhundhli video
Ek editor ne client ko 8 GB ki "highest quality" file bheji; client ka WhatsApp aur email dono pe nahi chali. Doosri baar bahut kam bitrate pe export kiya: video upload hone ke baad dhundhli. Teesri baar sahi preset: 1080p H.264, ~16 Mbps, 900 MB, YouTube pe saaf. Export ek setting nahi, platform ke hisaab se faisla hai.

**Is lesson ke baad aap codec, container, resolution, frame rate, bitrate, platform presets, aur professional file delivery samjhoge.**

## A – Analogy: suitcase packing
Zyada samaan bhar do to suitcase uthta nahi (badi file); bahut kam rakho to zaroori cheezein chhoot jaati hain (kam quality). Sahi packing = sahi bitrate.

## M – Chunk 1: Basics
| Term | Matlab |
|---|---|
| Container | File type: .mp4, .mov |
| Codec | Compression ka tareeka: H.264 (sabse common), H.265 / HEVC (chhoti file), ProRes (editing / master) |
| Resolution | 1920×1080, 3840×2160 (4K), 1080×1920 (vertical) |
| Frame rate | Footage jaisa: 25 / 30 / 60 fps; badlo mat |
| Bitrate | Har second kitna data; zyada = behtar quality, badi file |

## M – Chunk 2: Platform presets (aam taur pe)
| Platform | Settings |
|---|---|
| YouTube 1080p | H.264, 1920×1080, VBR ~10-16 Mbps, AAC 320 kbps |
| YouTube 4K | H.264 / H.265, 3840×2160, ~35-45 Mbps |
| Instagram Reels / Shorts | H.264, 1080×1920, ~8-15 Mbps, 30 fps |
| Client master / archive | ProRes 422 ya high-bitrate H.264 |
| WhatsApp preview | H.264, 720p, chhota bitrate |
Premiere mein **Match Source - High Bitrate** ya YouTube preset se shuru karo, phir adjust.

```callout
{"kind": "tip", "title": "Render se pehle check", "body": "Export se pehle poori timeline ek baar 1x speed pe dekho: missing media (laal frame), galat spelling, audio pop, black frame. Re-export ka time bachega."}
```

## M – Chunk 3: Delivery workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Final QC: video, audio, spelling", "kind": "start"},
  {"id": "b", "label": "Platform preset se export"},
  {"id": "c", "label": "Exported file dobara dekho (phone pe bhi)"},
  {"id": "d", "label": "Naming: Client_Project_v3_FINAL_2026-12-12.mp4"},
  {"id": "e", "label": "Drive / WeTransfer link + thumbnail + captions (.srt)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 4: Professional delivery aur freelance basics
- Captions alag `.srt` file mein bhi do (YouTube upload ke liye).
- Version control: v1, v2... "FINAL_final2" nahi.
- Project archive: Premiere **Project Manager** se consolidate (client ko chahiye to).
- Freelance: rate per video / per minute ya monthly retainer; 50% advance; revisions ki ginti contract mein; invoice.
- Portfolio: Behance / YouTube playlist / Google Drive showreel; 60-90 sec showreel sabse pehle.

## H – Haath se karo
1. Mini project ki video 3 presets mein export karo (YouTube 1080p, Reels, WhatsApp) aur file size note karo.
2. Teeno ko phone pe dekh ke quality compare karo.
3. Captions ki `.srt` file export karo.
4. Naming aur folder ke saath ek "delivery package" banao.
5. Apna freelance rate card draft karo (Reel, 5-min YouTube, 10-min YouTube).

## J – Summary
- Container, codec, resolution, fps, bitrate: har ek ka matlab.
- YouTube 1080p ~10-16 Mbps H.264; Reels 1080×1920; master ProRes.
- QC → export → phone pe check → naming → delivery package.
- .srt captions, versioning, archive, contract aur rate card.

## O – Aage kya
Ab capstone: 1 YouTube video + 5 Reels ka portfolio.
===en===
## S – Story: an 8 GB file and a blurry video
An editor sent a client an 8 GB "highest quality" file; it wouldn't go through on the client's WhatsApp or email. The second time he exported at a very low bitrate: the video was blurry after upload. The third time, the right preset: 1080p H.264, ~16 Mbps, 900 MB, sharp on YouTube. Export isn't one setting; it's a decision based on the platform.

**After this lesson you'll understand codecs, containers, resolution, frame rate, bitrate, platform presets and professional file delivery.**

## A – Analogy: packing a suitcase
Pack too much and you can't lift the suitcase (a huge file); pack too little and essentials get left behind (low quality). Good packing = the right bitrate.

## M – Chunk 1: The basics
| Term | Meaning |
|---|---|
| Container | The file type: .mp4, .mov |
| Codec | The compression method: H.264 (most common), H.265 / HEVC (smaller files), ProRes (editing / master) |
| Resolution | 1920×1080, 3840×2160 (4K), 1080×1920 (vertical) |
| Frame rate | Match the footage: 25 / 30 / 60 fps; don't change it |
| Bitrate | Data per second; more = better quality, bigger file |

## M – Chunk 2: Platform presets (generally)
| Platform | Settings |
|---|---|
| YouTube 1080p | H.264, 1920×1080, VBR ~10-16 Mbps, AAC 320 kbps |
| YouTube 4K | H.264 / H.265, 3840×2160, ~35-45 Mbps |
| Instagram Reels / Shorts | H.264, 1080×1920, ~8-15 Mbps, 30 fps |
| Client master / archive | ProRes 422 or high-bitrate H.264 |
| WhatsApp preview | H.264, 720p, low bitrate |
In Premiere, start from **Match Source - High Bitrate** or the YouTube preset, then adjust.

```callout
{"kind": "tip", "title": "Check before rendering", "body": "Before exporting, watch the whole timeline once at 1x: missing media (red frames), wrong spellings, audio pops, black frames. It saves re-export time."}
```

## M – Chunk 3: The delivery workflow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Final QC: video, audio, spelling", "kind": "start"},
  {"id": "b", "label": "Export with the platform preset"},
  {"id": "c", "label": "Rewatch the exported file (on a phone too)"},
  {"id": "d", "label": "Naming: Client_Project_v3_FINAL_2026-12-12.mp4"},
  {"id": "e", "label": "Drive / WeTransfer link + thumbnail + captions (.srt)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

## M – Chunk 4: Professional delivery and freelance basics
- Also deliver captions as a separate `.srt` file (for YouTube uploads).
- Version control: v1, v2... not "FINAL_final2".
- Project archive: consolidate with Premiere's **Project Manager** (if the client needs it).
- Freelance: price per video / per minute or a monthly retainer; 50% advance; the number of revisions in the contract; an invoice.
- Portfolio: Behance / a YouTube playlist / a Google Drive showreel; a 60-90 sec showreel first.

## H – Hands-on
1. Export your mini-project video with 3 presets (YouTube 1080p, Reels, WhatsApp) and note the file sizes.
2. Watch all three on a phone and compare quality.
3. Export a `.srt` captions file.
4. Build a "delivery package" with naming and folders.
5. Draft your freelance rate card (Reel, 5-min YouTube, 10-min YouTube).

## J – Summary
- Container, codec, resolution, fps, bitrate: what each means.
- YouTube 1080p ~10-16 Mbps H.264; Reels 1080×1920; ProRes masters.
- QC → export → check on a phone → naming → delivery package.
- .srt captions, versioning, archiving, contracts and a rate card.

## O – What's next
Now the capstone: a portfolio of 1 YouTube video + 5 Reels.
===cheat-hi===
**Export aur delivery**

- Container .mp4 · codec H.264 (common) / H.265 / ProRes (master)
- Frame rate footage jaisa
- YT 1080p: H.264 ~10-16 Mbps · 4K ~35-45 Mbps
- Reels: 1080×1920, ~8-15 Mbps
- QC → export → phone check → naming → .srt
- Freelance: 50% advance · revisions contract mein
===cheat-en===
**Export and delivery**

- Container .mp4 · codec H.264 (common) / H.265 / ProRes (master)
- Frame rate matches the footage
- YT 1080p: H.264 ~10-16 Mbps · 4K ~35-45 Mbps
- Reels: 1080×1920, ~8-15 Mbps
- QC → export → phone check → naming → .srt
- Freelance: 50% advance · revisions in the contract
===questions===
Q: YouTube 1080p ke liye common codec? || The common codec for YouTube 1080p?
* H.264 || H.264
- WAV || WAV
- PNG || PNG
> H.264 .mp4 sabse compatible hai. || H.264 in an .mp4 is the most compatible.

Q: Footage 25 fps pe shoot hua. Export fps? || Footage was shot at 25 fps. Export fps?
- 60 fps karo, smooth lagega || Make it 60 fps, it'll look smooth
* 25 fps hi rakho || Keep it at 25 fps
- 12 fps || 12 fps
> Frame rate badalne se jhatke / ghost frames aate hain. || Changing the frame rate causes judder / ghost frames.

Q: YouTube ke liye captions alag file mein kis format mein? || In which format do you deliver captions as a separate file for YouTube?
- .mp3 || .mp3
* .srt || .srt
- .psd || .psd
> SRT standard subtitle format hai. || SRT is the standard subtitle format.

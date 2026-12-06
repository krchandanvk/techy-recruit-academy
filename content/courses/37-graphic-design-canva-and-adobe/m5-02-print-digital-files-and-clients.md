---
title: Print vs digital files, client handling aur portfolio
type: text
minutes: 15
free: false
---
===hi===
## S – Story: 5,000 visiting cards, rang hi badal gaya
Ek designer ne visiting card RGB mein, bina bleed ke bheja. Printer ne chhaap diya: neela rang feeka purple jaisa aaya, aur kinaron pe safed patti reh gayi. Client ne 5,000 cards ka paisa maanga. Agle project mein designer ne printer se specs pehle poochhe: CMYK, 300 DPI, 3 mm bleed, fonts outlined, PDF/X. Card perfect aaya. Print aur screen ki duniya alag hai.

**Is lesson ke baad aap print aur digital ke liye sahi file bana paoge, client brief se final delivery tak kaam sambhal paoge, aur ek portfolio bana paoge jo kaam dilaye.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Screen pe toh rang ekdum sahi lag raha tha!"},
  {"character": "guru", "mood": "explaining", "say": "Screen roshni se rang banati hai (RGB), printer syahi se (CMYK). Kuch chamakdaar rang print ho hi nahi paate."},
  {"character": "chintu", "mood": "surprised", "say": "Toh kya karun?"},
  {"character": "guru", "mood": "happy", "say": "Printer se specs poochho, CMYK mein check karo, aur ek test print lo."}
 ]
}
```

## A – Analogy: radio aur akhbaar
Ek hi khabar radio pe (screen) aur akhbaar mein (print) alag tareeke se banti hai. Format alag, niyam alag. Designer ko dono bhasha aani chahiye.

## M – Chunk 1: Print vs digital
| | Digital | Print |
|---|---|---|
| Color mode | RGB | CMYK (ya printer ke spec) |
| Resolution | 72-144 ppi chalega (pixel size zaroori) | 300 DPI |
| Extra | Pixel dimensions | Bleed (aam taur pe 3 mm), safe margin |
| Format | PNG, JPG, WebP, SVG, MP4 | PDF (print-ready), TIFF, AI/EPS |
| Fonts | — | Outline/embed |

**Bleed:** design kinare se thoda bahar tak, taaki kaatne pe safed patti na rahe. **Safe zone:** zaroori text kinare se andar.

## M – Chunk 2: Client project flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Brief + references + deadline + budget", "kind": "start"},
  {"id": "b", "label": "Quote: scope, revisions (2), timeline, 50% advance"},
  {"id": "c", "label": "First draft (2-3 options ya ek strong)"},
  {"id": "d", "label": "Feedback ek list mein, revisions"},
  {"id": "e", "label": "Final payment → final files (source + exports)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Final delivery folder:** `Logo/` (AI, SVG, PDF, PNG transparent, JPG), color versions (full, black, white), brand guidelines PDF, fonts ke naam/links. Naming: `brand_logo_horizontal_full-color.svg`.

## M – Chunk 3: Portfolio jo kaam dilaye
```mindmap
{
 "center": "Portfolio",
 "branches": [
  {"label": "Kahan", "children": ["Behance", "Dribbble", "Instagram design page", "Apni website / PDF"]},
  {"label": "Kya dikhayein", "children": ["6-10 best projects", "Har project: problem → process → result", "Mockups mein"]},
  {"label": "Niche", "children": ["Jaise: restaurant branding, social media, packaging"]},
  {"label": "Kaam kahan milega", "children": ["Agencies, startups", "Fiverr/Upwork", "Local businesses, referrals"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Kaalpanik projects bhi chalenge",
 "body": "Pehle clients se pehle 'self-initiated' brand projects banao aur unhe saaf 'concept project' likho. Kisi asli brand ka 'redesign' dikhao toh likho ki yeh unofficial concept hai, aur unka asli logo copy mat karo."
}
```

## H – Hands-on
**Worked example.** Visiting card (90 × 54 mm): document 96 × 60 mm (3 mm bleed har taraf), text 5 mm andar, CMYK, logo vector, fonts outlined, export "PDF/X" printer ke kehne pe; saath mein social post RGB PNG 1080 × 1080.

**Aapki baari.**
1. Ek visiting card print-ready banao (bleed, safe zone, CMYK, PDF).
2. Wahi design ko Instagram post (RGB PNG) mein adapt karo.
3. Behance/PDF portfolio ka dhaancha banao: 3 projects ke liye problem → process → result likho.

## J – Summary
- Digital: RGB, pixel size, PNG/JPG/WebP/SVG. Print: CMYK, 300 DPI, bleed, safe zone, print PDF, fonts outlined.
- Printer se specs pehle poochho; test print.
- Client flow: brief → quote/advance → draft → revisions → final files.
- Portfolio: 6-10 projects, process ke saath, niche; concept projects saaf likho.
## O – Aage kya
Agla module: **AI design tools**: tez kaam, par sahi tareeke se. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 5,000 visiting cards, the colour changed
A designer sent a visiting card in RGB with no bleed. The printer printed it: the blue came out a dull purple, and a white strip was left at the edges. The client wanted the cost of 5,000 cards back. On the next project the designer asked the printer for specs first: CMYK, 300 DPI, 3 mm bleed, outlined fonts, PDF/X. The card came out perfect. Print and screen are different worlds.

**After this lesson you'll be able to prepare the right files for print and digital, manage work from client brief to final delivery, and build a portfolio that gets you work.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The colour looked perfect on screen!"},
  {"character": "guru", "mood": "explaining", "say": "Screens make colour with light (RGB), printers with ink (CMYK). Some bright colours just can't be printed."},
  {"character": "chintu", "mood": "surprised", "say": "So what do I do?"},
  {"character": "guru", "mood": "happy", "say": "Ask the printer for specs, check in CMYK, and get a test print."}
 ]
}
```

## A – Analogy: radio and newspaper
The same news is made differently for radio (screen) and newspaper (print). Different formats, different rules. A designer must speak both languages.

## M – Chunk 1: Print vs digital
| | Digital | Print |
|---|---|---|
| Colour mode | RGB | CMYK (or the printer's spec) |
| Resolution | 72-144 ppi is fine (pixel size matters) | 300 DPI |
| Extra | Pixel dimensions | Bleed (usually 3 mm), safe margin |
| Format | PNG, JPG, WebP, SVG, MP4 | PDF (print-ready), TIFF, AI/EPS |
| Fonts | — | Outlined/embedded |

**Bleed:** the design extends slightly past the edge so no white strip remains after cutting. **Safe zone:** important text stays inside the edge.

## M – Chunk 2: The client project flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Brief + references + deadline + budget", "kind": "start"},
  {"id": "b", "label": "Quote: scope, revisions (2), timeline, 50% advance"},
  {"id": "c", "label": "First draft (2-3 options or one strong one)"},
  {"id": "d", "label": "Feedback in one list, revisions"},
  {"id": "e", "label": "Final payment → final files (source + exports)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Final delivery folder:** `Logo/` (AI, SVG, PDF, transparent PNG, JPG), colour versions (full, black, white), the brand guidelines PDF, font names/links. Naming: `brand_logo_horizontal_full-color.svg`.

## M – Chunk 3: A portfolio that gets work
```mindmap
{
 "center": "Portfolio",
 "branches": [
  {"label": "Where", "children": ["Behance", "Dribbble", "An Instagram design page", "Your own website / PDF"]},
  {"label": "What to show", "children": ["6-10 best projects", "Each: problem → process → result", "In mockups"]},
  {"label": "Niche", "children": ["e.g. restaurant branding, social media, packaging"]},
  {"label": "Where work comes from", "children": ["Agencies, startups", "Fiverr/Upwork", "Local businesses, referrals"]}
 ]
}
```

```callout
{
 "kind": "tip",
 "title": "Imaginary projects count too",
 "body": "Before your first clients, build self-initiated brand projects and label them clearly as 'concept projects'. If you show a 'redesign' of a real brand, say it's an unofficial concept, and don't copy their actual logo."
}
```

## H – Hands-on
**Worked example.** A visiting card (90 × 54 mm): document 96 × 60 mm (3 mm bleed each side), text 5 mm inside, CMYK, vector logo, outlined fonts, export "PDF/X" if the printer asks; plus a social post as an RGB PNG at 1080 × 1080.

**Your turn.**
1. Make a print-ready visiting card (bleed, safe zone, CMYK, PDF).
2. Adapt the same design into an Instagram post (RGB PNG).
3. Outline a Behance/PDF portfolio: problem → process → result for 3 projects.

## J – Summary
- Digital: RGB, pixel size, PNG/JPG/WebP/SVG. Print: CMYK, 300 DPI, bleed, safe zone, print PDF, outlined fonts.
- Ask the printer for specs first; do a test print.
- Client flow: brief → quote/advance → draft → revisions → final files.
- Portfolio: 6-10 projects with process, a niche; label concept projects clearly.
## O – What's next
Next module: **AI design tools**: faster work, done the right way. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Print vs digital**

- Digital: RGB · pixels · PNG/JPG/WebP/SVG
- Print: CMYK · 300 DPI · bleed 3 mm · safe zone · PDF · fonts outline
- Printer se specs + test print
- Brief → quote/advance → draft → 2 revisions → final files
- Portfolio: 6-10 projects, problem → process → result
===cheat-en===
**Print vs digital**

- Digital: RGB · pixels · PNG/JPG/WebP/SVG
- Print: CMYK · 300 DPI · 3 mm bleed · safe zone · PDF · outlined fonts
- Printer specs + test print
- Brief → quote/advance → draft → 2 revisions → final files
- Portfolio: 6-10 projects, problem → process → result
===questions===
Q: Print file mein "bleed" kyun chahiye? || Why does a print file need "bleed"?
* Kaatne ke baad kinaron pe safed patti na rahe || So no white strip remains at the edges after cutting
- Rang chamkile ho || To make colours brighter
- File chhoti ho || To make the file smaller
> Design kinare se thoda bahar tak jaata hai. || The design extends slightly past the edge.

Q: Print ke liye aam color mode? || The usual colour mode for print?
- RGB || RGB
* CMYK || CMYK
- HEX || HEX
> Printer syahi (CMYK) se chhaapta hai. || Printers use ink (CMYK).

Q: Portfolio mein har project ke saath kya dikhana sabse achha? || What's best to show with each portfolio project?
- Sirf final image || Only the final image
* Problem → process → result || Problem → process → result
- Software ka naam || The software name
> Process dikhata hai ki aap sochte kaise ho. || Process shows how you think.

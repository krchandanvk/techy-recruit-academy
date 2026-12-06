---
title: Photoshop: retouching, compositing aur export
type: text
minutes: 15
free: false
---
===hi===
## S – Story: plastic jaisa chehra
Ek studio ne shaadi ki photos mein skin itni smooth kar di ki dulhan "plastic doll" jaisi lagne lagi, pores aur expressions gayab. Family naraz. Achha retoucher sirf **daag-dhabbe aur distractions** hatata hai, insaan ko insaan rehne deta hai. Retouching ka niyam: badlav dikhe nahi, bas photo achhi lage.

**Is lesson ke baad aap healing tools se retouch kar paoge, do-teen photos jodke ek composite (jaise ad banner) bana paoge, aur web aur print ke liye sahi export kar paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Retouching matlab sabko gora aur smooth karna?"},
  {"character": "guru", "mood": "explaining", "say": "Nahi. Daag, dhool, faltu cheezein hatao. Chehre ki banawat aur rang asli rakho."},
  {"character": "priya", "mood": "surprised", "say": "Kitna karna sahi hai?"},
  {"character": "guru", "mood": "happy", "say": "Itna ki kisi ko pata na chale ki edit hua."}
 ]
}
```

## A – Analogy: makeup artist
Achha makeup artist chehra badalta nahi, bas nikharta hai. Zyada makeup = nakli. Retouching bhi waise hi.

## M – Chunk 1: Retouching tools
| Tool | Kaam |
|---|---|
| Spot Healing Brush | Chhote daag, dhool (ek click) |
| Healing Brush | Source chunke texture ke saath theek |
| Clone Stamp | Exact copy (patterns, kinare) |
| Content-Aware Fill / Remove tool | Badi faltu cheez (wire, insaan) hatana |
| Dodge/Burn (curves layers se) | Roshni aur shadow shape karna |

**Workflow:** ek **khaali naya layer** banao, "Sample All Layers" on karke uspe heal karo. Original photo surakshit.

## M – Chunk 2: Compositing: ad banner
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Canvas size tay (jaise 1200 × 628 web banner)", "kind": "start"},
  {"id": "b", "label": "Background photo + product (mask se cut-out)"},
  {"id": "c", "label": "Light/color match: Curves, Color Balance (clipping mask se sirf product pe)"},
  {"id": "d", "label": "Shadow: naye layer pe soft brush, low opacity"},
  {"id": "e", "label": "Text + logo + CTA (hierarchy ke saath)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Clipping mask (Alt + layers ke beech click):** adjustment sirf neeche wali layer pe lage, poori image pe nahi. Composite ko asli dikhane ki chaabi: roshni ki disha, rang aur shadow match.

## M – Chunk 3: Export
```mindmap
{
 "center": "Export",
 "branches": [
  {"label": "Web", "children": ["JPG photos (quality 70-85)", "PNG transparency", "WebP chhoti file", "sRGB, 72 ppi chalega"]},
  {"label": "Print", "children": ["PDF/TIFF", "300 DPI", "CMYK (printer se poochho)", "Bleed 3 mm"]},
  {"label": "Master", "children": ["PSD layers ke saath", "Naming: client_project_v2"]}
 ]
}
```

File > Export > Export As (web), ya Save a Copy (print PDF/TIFF).

```callout
{
 "kind": "warning",
 "title": "Ethics aur copyright",
 "body": "Kisi aur ki photo bina permission composite mein mat lagao. Product photos mein product ko itna mat badlo ki customer dhokha khaye (rang, size). Logon ke chehre/body ko unki marzi ke bina badalna galat hai."
}
```

## H – Hands-on
**Worked example.** Headphones ka sale banner (1200 × 628): city background (blur), headphones cut-out, Curves se brightness match, neeche soft shadow, left mein "Flat 30% Off" headline, CTA "Shop now" button, logo kone mein. Export JPG quality 80 + PSD.

**Aapki baari.**
1. Ek portrait photo (free stock) lo aur naye layer pe 5 chhote daag/distractions heal karo; before/after rakho.
2. Ek product + background se 1200 × 628 banner composite banao: light match + shadow + text.
3. Banner ko web (JPG/WebP) aur ek A5 flyer version print (PDF, 300 DPI, bleed) mein export karo.

## J – Summary
- Retouch: spot healing, healing, clone, content-aware/remove; naye layer pe.
- Natural rakho: texture aur expression mat mitao.
- Composite: cut-out + light/color match (clipping mask) + shadow + text.
- Export: web JPG/PNG/WebP sRGB; print PDF/TIFF 300 DPI, CMYK, bleed; PSD master.
## O – Aage kya
Agla module: **Illustrator**: vectors, pen tool aur logo banana. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the plastic face
A studio smoothed skin in wedding photos so much that the bride looked like a "plastic doll", with pores and expressions gone. The family was upset. A good retoucher removes only **blemishes and distractions** and lets people stay human. The retouching rule: the change shouldn't show; the photo should just look good.

**After this lesson you'll be able to retouch with healing tools, combine two or three photos into a composite (like an ad banner), and export correctly for web and print.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Retouching means making everyone fair and smooth?"},
  {"character": "guru", "mood": "explaining", "say": "No. Remove spots, dust and distractions. Keep facial structure and skin tone real."},
  {"character": "priya", "mood": "surprised", "say": "How much is right?"},
  {"character": "guru", "mood": "happy", "say": "Enough that nobody can tell it was edited."}
 ]
}
```

## A – Analogy: a makeup artist
A good makeup artist doesn't change the face, just enhances it. Too much makeup looks fake. Retouching is the same.

## M – Chunk 1: Retouching tools
| Tool | Job |
|---|---|
| Spot Healing Brush | Small spots, dust (one click) |
| Healing Brush | Fix using a chosen source, keeping texture |
| Clone Stamp | Exact copies (patterns, edges) |
| Content-Aware Fill / Remove tool | Remove large distractions (wires, people) |
| Dodge/Burn (via curves layers) | Shape light and shadow |

**Workflow:** create an **empty new layer**, turn on "Sample All Layers", and heal on it. The original stays safe.

## M – Chunk 2: Compositing: an ad banner
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Set canvas size (e.g. a 1200 × 628 web banner)", "kind": "start"},
  {"id": "b", "label": "Background photo + product (cut out with a mask)"},
  {"id": "c", "label": "Match light/colour: Curves, Color Balance (clipped to the product)"},
  {"id": "d", "label": "Shadow: soft brush on a new layer, low opacity"},
  {"id": "e", "label": "Text + logo + CTA (with hierarchy)", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

**Clipping mask (Alt-click between layers):** the adjustment affects only the layer below, not the whole image. The key to a believable composite: matching light direction, colour and shadow.

## M – Chunk 3: Export
```mindmap
{
 "center": "Export",
 "branches": [
  {"label": "Web", "children": ["JPG photos (quality 70-85)", "PNG for transparency", "WebP for small files", "sRGB, 72 ppi is fine"]},
  {"label": "Print", "children": ["PDF/TIFF", "300 DPI", "CMYK (ask the printer)", "3 mm bleed"]},
  {"label": "Master", "children": ["PSD with layers", "Naming: client_project_v2"]}
 ]
}
```

File > Export > Export As (web), or Save a Copy (print PDF/TIFF).

```callout
{
 "kind": "warning",
 "title": "Ethics and copyright",
 "body": "Don't use someone else's photo in a composite without permission. Don't alter product photos so much that customers are misled (colour, size). Altering people's faces/bodies without their consent is wrong."
}
```

## H – Hands-on
**Worked example.** A headphones sale banner (1200 × 628): a city background (blurred), the headphones cut out, brightness matched with Curves, a soft shadow beneath, "Flat 30% Off" headline on the left, a "Shop now" CTA button, the logo in a corner. Export JPG at quality 80 + PSD.

**Your turn.**
1. Take a portrait photo (free stock) and heal 5 small spots/distractions on a new layer; keep a before/after.
2. Build a 1200 × 628 banner composite from a product + background: light match + shadow + text.
3. Export the banner for web (JPG/WebP) and an A5 flyer version for print (PDF, 300 DPI, bleed).

## J – Summary
- Retouching: spot healing, healing, clone, content-aware/remove; on a new layer.
- Keep it natural: don't erase texture and expression.
- Composite: cut-out + light/colour match (clipping mask) + shadow + text.
- Export: web JPG/PNG/WebP in sRGB; print PDF/TIFF at 300 DPI, CMYK, bleed; PSD master.
## O – What's next
Next module: **Illustrator**: vectors, the pen tool and making logos. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Retouch + export**

- Spot Healing · Healing · Clone · Remove/Content-Aware
- Naya khaali layer + Sample All Layers
- Composite: cut-out → light match (clipping mask) → shadow → text
- Web: JPG/PNG/WebP, sRGB
- Print: PDF/TIFF, 300 DPI, CMYK, bleed 3 mm
===cheat-en===
**Retouch + export**

- Spot Healing · Healing · Clone · Remove/Content-Aware
- New empty layer + Sample All Layers
- Composite: cut-out → light match (clipping mask) → shadow → text
- Web: JPG/PNG/WebP, sRGB
- Print: PDF/TIFF, 300 DPI, CMYK, 3 mm bleed
===questions===
Q: Photo se ek bijli ka taar hatana hai. Achha tool? || You need to remove a power line from a photo. A good tool?
* Remove tool / Content-Aware Fill || The Remove tool / Content-Aware Fill
- Text tool || The Text tool
- Magic Wand || The Magic Wand
> Content-aware aas-paas ke pixels se jagah bhar deta hai. || Content-aware fills the area from surrounding pixels.

Q: Adjustment sirf product layer pe lage, poori image pe nahi. Kya use karein? || To apply an adjustment only to the product layer, not the whole image?
- Flatten || Flatten
* Clipping mask || A clipping mask
- Export As || Export As
> Clipping mask adjustment ko neeche wali layer tak seemit karta hai. || A clipping mask limits the adjustment to the layer below.

Q: Print flyer ke liye sahi resolution? || The right resolution for a print flyer?
- 72 DPI || 72 DPI
* 300 DPI || 300 DPI
- 30 DPI || 30 DPI
> Print mein saaf result ke liye 300 DPI standard hai. || 300 DPI is standard for sharp print.

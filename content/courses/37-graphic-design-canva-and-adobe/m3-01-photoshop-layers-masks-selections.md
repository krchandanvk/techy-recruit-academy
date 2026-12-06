---
title: Photoshop basics: layers, masks, selections, adjustments
type: text
minutes: 16
free: false
---
===hi===
## S – Story: eraser se mitaya, wapas nahi aaya
Ek naye designer ne product photo ka background **Eraser tool** se mita diya. Client ne kaha "thoda sa jooti ka kinara wapas chahiye." Pixel mit chuke the, dobara photo se shuru karna pada. Senior ne dikhaya: **layer mask** se chhupao, mitao mat. Kaala = chhupa, safed = dikhta, aur kabhi bhi wapas. Yahi "non-destructive editing" Photoshop ka asli skill hai.

**Is lesson ke baad aap layers ke saath kaam kar paoge, selection tools aur layer masks se background hata paoge, aur adjustment layers se photo ka color/brightness theek kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Photoshop itna bada software hai! Kahan se shuru karun?"},
  {"character": "guru", "mood": "explaining", "say": "Teen cheezein: layers, selection aur mask. 80% kaam inhi se."},
  {"character": "chintu", "mood": "surprised", "say": "Aur filters?"},
  {"character": "guru", "mood": "happy", "say": "Baad mein. Pehle neev, phir sajawat."}
 ]
}
```

## A – Analogy: transparent sheets ka dher
Projector ke liye transparent sheets: ek pe background, ek pe photo, ek pe text. Kisi ek sheet ko hilao, baaki pe asar nahi. Mask = ek sheet pe kaali tape jo kuch hissa chhupa de, aur tape hatate hi sab wapas.

## M – Chunk 1: Layers
```mindmap
{
 "center": "Layers panel",
 "branches": [
  {"label": "Types", "children": ["Pixel (photo)", "Text", "Shape", "Adjustment layer"]},
  {"label": "Order", "children": ["Upar wali layer aage dikhti hai", "Drag se order badlo"]},
  {"label": "Controls", "children": ["Opacity, fill", "Blend modes", "Lock, hide (eye)"]},
  {"label": "Organize", "children": ["Naam do", "Groups (Ctrl+G)", "Smart Object"]}
 ]
}
```

**Smart Object:** layer ko resize karne pe quality nahi girti (original data surakshit). Logo/photo ko scale karne se pehle Smart Object banao.

## M – Chunk 2: Selection aur mask se background hatana
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Select Subject / Object Selection / Quick Selection", "kind": "start"},
  {"id": "b", "label": "Select and Mask: kinare refine (baal, fur)"},
  {"id": "c", "label": "Output: Layer Mask (eraser nahi!)"},
  {"id": "d", "label": "Mask pe brush: kaala = chhupao, safed = dikhao"},
  {"id": "e", "label": "Naya background layer neeche", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Tool | Kab |
|---|---|
| Select Subject / Remove Background | Saaf subject, jaldi |
| Object Selection | Photo mein ek cheez |
| Quick Selection | Brush se area paint |
| Pen tool | Product ke saaf, sharp kinare |
| Magic Wand | Ek rang ka background |

## M – Chunk 3: Adjustment layers
| Adjustment | Kya theek karta hai |
|---|---|
| Levels / Curves | Brightness aur contrast |
| Hue/Saturation | Rang badalna, kam-zyada |
| Color Balance | Rang ka jhukaav (pila/neela) |
| Black & White | Grayscale |
| Photo Filter | Garam/thanda tone |

Adjustment layer seedha photo nahi badalti, ek alag layer hoti hai. Uska bhi mask hota hai, toh sirf ek hisse pe laga sakte ho.

```callout
{
 "kind": "tip",
 "title": "Non-destructive niyam",
 "body": "Eraser ki jagah mask, seedhe adjustment ki jagah adjustment layer, resize se pehle Smart Object. Aur .PSD save karke rakho taaki client ke badlav aasaan hon."
}
```

## H – Hands-on
**Worked example.** Jooti ki product photo: Select Subject → Select and Mask (kinare smooth) → Layer Mask → neeche safed background layer → Curves se thoda bright → Hue/Saturation se jooti ka rang thoda gehra (sirf jooti pe mask) → PSD save + JPG export.

**Aapki baari.**
1. Ek free stock photo (Unsplash/Pexels) lo jismein insaan ya product ho.
2. Mask se background hatao aur naya background (rang ya doosri photo) lagao.
3. 2 adjustment layers lagao (Curves, Hue/Saturation), ek ko sirf ek hisse pe mask karo.
4. Layers ko naam do, PSD aur JPG dono save karo.

## J – Summary
- Layers: pixel, text, shape, adjustment; order, opacity, groups, Smart Objects.
- Selection tools + Select and Mask → layer mask (eraser nahi).
- Mask: kaala chhupaye, safed dikhaye.
- Adjustment layers: Levels/Curves, Hue/Saturation, Color Balance; PSD save karo.
## O – Aage kya
Agla lesson: **Photo retouching, compositing aur export**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: erased, never coming back
A new designer removed a product photo's background with the **Eraser tool**. The client said, "I need a bit of the shoe's edge back." Those pixels were gone; he had to start again from the original photo. A senior showed him: hide with a **layer mask**, don't erase. Black = hidden, white = visible, and reversible any time. This "non-destructive editing" is Photoshop's real skill.

**After this lesson you'll be able to work with layers, remove backgrounds using selection tools and layer masks, and fix a photo's colour/brightness with adjustment layers.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Photoshop is huge! Where do I start?"},
  {"character": "guru", "mood": "explaining", "say": "Three things: layers, selections and masks. 80% of the work uses just these."},
  {"character": "chintu", "mood": "surprised", "say": "And filters?"},
  {"character": "guru", "mood": "happy", "say": "Later. Foundation first, decoration after."}
 ]
}
```

## A – Analogy: a stack of transparent sheets
Transparent projector sheets: background on one, photo on another, text on a third. Move one sheet and the others are untouched. A mask = black tape on a sheet hiding part of it; peel the tape and everything is back.

## M – Chunk 1: Layers
```mindmap
{
 "center": "Layers panel",
 "branches": [
  {"label": "Types", "children": ["Pixel (photo)", "Text", "Shape", "Adjustment layer"]},
  {"label": "Order", "children": ["Upper layers show in front", "Drag to reorder"]},
  {"label": "Controls", "children": ["Opacity, fill", "Blend modes", "Lock, hide (eye)"]},
  {"label": "Organise", "children": ["Name them", "Groups (Ctrl+G)", "Smart Objects"]}
 ]
}
```

**Smart Object:** resizing doesn't lose quality (the original data is preserved). Convert logos/photos to Smart Objects before scaling.

## M – Chunk 2: Removing a background with a selection and mask
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Select Subject / Object Selection / Quick Selection", "kind": "start"},
  {"id": "b", "label": "Select and Mask: refine edges (hair, fur)"},
  {"id": "c", "label": "Output: Layer Mask (not the eraser!)"},
  {"id": "d", "label": "Brush on the mask: black = hide, white = show"},
  {"id": "e", "label": "New background layer underneath", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

| Tool | When |
|---|---|
| Select Subject / Remove Background | A clear subject, quickly |
| Object Selection | One object in a photo |
| Quick Selection | Paint the area with a brush |
| Pen tool | Clean, sharp product edges |
| Magic Wand | A single-colour background |

## M – Chunk 3: Adjustment layers
| Adjustment | What it fixes |
|---|---|
| Levels / Curves | Brightness and contrast |
| Hue/Saturation | Change colours, more/less intensity |
| Color Balance | Colour cast (yellow/blue) |
| Black & White | Grayscale |
| Photo Filter | Warm/cool tone |

An adjustment layer doesn't change the photo directly; it's a separate layer. It has its own mask too, so you can apply it to one area only.

```callout
{
 "kind": "tip",
 "title": "The non-destructive rule",
 "body": "Masks instead of the eraser, adjustment layers instead of direct adjustments, Smart Objects before resizing. And keep the .PSD so client changes are easy."
}
```

## H – Hands-on
**Worked example.** A shoe product photo: Select Subject → Select and Mask (smooth edges) → Layer Mask → white background layer underneath → Curves to brighten slightly → Hue/Saturation to deepen the shoe colour a little (masked to the shoe only) → save PSD + export JPG.

**Your turn.**
1. Take a free stock photo (Unsplash/Pexels) with a person or product.
2. Remove the background with a mask and add a new background (a colour or another photo).
3. Add 2 adjustment layers (Curves, Hue/Saturation), masking one to a single area.
4. Name your layers and save both PSD and JPG.

## J – Summary
- Layers: pixel, text, shape, adjustment; order, opacity, groups, Smart Objects.
- Selection tools + Select and Mask → layer mask (not the eraser).
- Masks: black hides, white shows.
- Adjustment layers: Levels/Curves, Hue/Saturation, Color Balance; keep the PSD.
## O – What's next
Next lesson: **Photo retouching, compositing and export**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Photoshop basics**

- Layers: pixel · text · shape · adjustment
- Smart Object = quality safe resize
- Select Subject → Select and Mask → Layer Mask
- Mask: kaala chhupaye · safed dikhaye
- Curves · Hue/Saturation · Color Balance (adjustment layers)
- PSD save
===cheat-en===
**Photoshop basics**

- Layers: pixel · text · shape · adjustment
- Smart Object = quality-safe resizing
- Select Subject → Select and Mask → Layer Mask
- Mask: black hides · white shows
- Curves · Hue/Saturation · Color Balance (adjustment layers)
- Save the PSD
===questions===
Q: Background hatane ka non-destructive tareeka? || The non-destructive way to remove a background?
- Eraser tool || The Eraser tool
* Selection + Layer Mask || Selection + Layer Mask
- Image delete karna || Deleting the image
> Mask se chhupaya hissa kabhi bhi wapas aa sakta hai. || Areas hidden by a mask can come back any time.

Q: Layer mask pe kaala rang kya karta hai? || What does black do on a layer mask?
* Us hisse ko chhupata hai || Hides that area
- Us hisse ko dikhata hai || Shows that area
- Rang kaala kar deta hai || Turns it black
> Kaala = chhupa, safed = dikhta. || Black = hidden, white = visible.

Q: Logo ko bada-chhota karte waqt quality na gire, iske liye? || To resize a logo without losing quality?
- Flatten image || Flatten the image
* Smart Object banao || Convert it to a Smart Object
- JPG mein save || Save as JPG
> Smart Object original data rakhta hai. || A Smart Object keeps the original data.

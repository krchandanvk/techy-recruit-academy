---
title: Illustrator: vectors, shapes, pen tool aur icons
type: text
minutes: 16
free: false
---
===hi===
## S – Story: billboard pe phata hua logo
Ek startup ka logo Photoshop mein 500 × 500 px ka bana tha. Jab use 20 feet ke billboard pe chhapna tha, logo dhundhla aur "pixelated" ho gaya. Designer ne logo Illustrator mein **vector** mein dobara banaya. Ab wahi file visiting card pe bhi saaf, billboard pe bhi. Logo hamesha vector mein.

**Is lesson ke baad aap raster aur vector ka farq samjhoge, Illustrator mein shapes, Pathfinder aur Pen tool se icons aur simple logos bana paoge, aur sahi format mein save kar paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Photoshop aur Illustrator mein farq kya hai? Dono mein design hota hai."},
  {"character": "guru", "mood": "explaining", "say": "Photoshop pixels (photos) ke liye. Illustrator vectors (logo, icons) ke liye, jo kitna bhi bada karo saaf rehte hain."},
  {"character": "chintu", "mood": "surprised", "say": "Kaise?"},
  {"character": "guru", "mood": "happy", "say": "Vector maths ki lines hai, pixel ke daane nahi."}
 ]
}
```

## A – Analogy: mosaic vs rangoli ka naksha
Raster = chhoti tiles se bani mosaic: paas se dekho toh daane dikhte hain. Vector = naap ke saath bana naksha: chahe aangan mein banao ya poster pe, lines utni hi saaf.

## M – Chunk 1: Raster vs vector
| | Raster (Photoshop) | Vector (Illustrator) |
|---|---|---|
| Bana hai | Pixels | Points aur paths (maths) |
| Bada karne pe | Dhundhla | Hamesha saaf |
| Best for | Photos, painting, retouch | Logo, icons, illustrations, print |
| Formats | JPG, PNG, PSD | AI, SVG, EPS, PDF |

## M – Chunk 2: Shapes aur Pathfinder
```mindmap
{
 "center": "Illustrator basics",
 "branches": [
  {"label": "Shapes", "children": ["Rectangle, ellipse, polygon, star", "Live corners (round)"]},
  {"label": "Pathfinder", "children": ["Unite: jodo", "Minus Front: kaato", "Intersect, Exclude"]},
  {"label": "Shape Builder", "children": ["Shift+M", "Drag se jodo, Alt se hatao"]},
  {"label": "Fill & stroke", "children": ["Fill = andar ka rang", "Stroke = border", "Swatches me brand colors"]}
 ]
}
```

Zyadatar icons aur logos simple shapes ko jod-kaat ke bante hain. Pen tool tabhi jab curve khaas chahiye.

## M – Chunk 3: Pen tool aur artboards
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Click = sidha point (seedhi line)", "kind": "start"},
  {"id": "b", "label": "Click + drag = curve (handles)"},
  {"id": "c", "label": "Kam points = smooth shape"},
  {"id": "d", "label": "Direct Selection (A) se points theek karo"},
  {"id": "e", "label": "Pehle point pe click = shape band", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **Artboards:** ek file mein kai pages (logo ke versions, icons set).
- **Text to outlines (Create Outlines):** final logo mein font ko shape bana do, taaki doosre computer pe font na ho tab bhi sahi dikhe (editable copy alag rakho).
- **Image Trace:** sketch/photo ko vector banana; saaf result ke liye baad mein points theek karne padte hain.

```callout
{
 "kind": "tip",
 "title": "Free vikalp",
 "body": "Illustrator paid hai (Adobe subscription). Practice ke liye Inkscape (free, open-source) ya Figma (free plan) mein bhi vectors, shapes aur pen tool wahi concept hai. Client agar .AI file maange toh Illustrator chahiye."
}
```

## H – Hands-on
**Worked example.** "Chai" cafe ka icon: circle (cup) + rounded rectangle (handle ke liye ring: do circles se Minus Front) + 3 wavy lines (pen tool se steam). Shape Builder se jodo, brand rang bharo, SVG + PDF export.

**Aapki baari.**
1. Inkscape/Illustrator/Figma mein 5 simple icons banao (ghar, phone, location, mail, star) sirf shapes + Pathfinder se.
2. Pen tool se ek patta (leaf) aur ek wave shape banao, 4-5 points se zyada nahi.
3. Icons ko ek artboard pe ek jaisi stroke width aur size mein rakhkar SVG export karo.

## J – Summary
- Raster = pixels (photos); vector = paths (logo, icons), kitna bhi bada karo saaf.
- Shapes + Pathfinder/Shape Builder se zyadatar icons.
- Pen tool: click = line, drag = curve; kam points = smooth.
- Artboards, create outlines, SVG/AI/PDF; free vikalp Inkscape/Figma.
## O – Aage kya
Agla module: **Branding**: logo design process aur brand guidelines. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: the logo that fell apart on a billboard
A startup's logo was made in Photoshop at 500 × 500 px. When it had to be printed on a 20-foot billboard, it came out blurry and "pixelated". The designer rebuilt it as a **vector** in Illustrator. Now the same file is sharp on a visiting card and on a billboard. Logos always go in vector.

**After this lesson you'll understand raster vs vector, build icons and simple logos in Illustrator with shapes, Pathfinder and the Pen tool, and save them in the right formats.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "What's the difference between Photoshop and Illustrator? Both do design."},
  {"character": "guru", "mood": "explaining", "say": "Photoshop is for pixels (photos). Illustrator is for vectors (logos, icons), which stay sharp at any size."},
  {"character": "chintu", "mood": "surprised", "say": "How?"},
  {"character": "guru", "mood": "happy", "say": "A vector is lines of maths, not grains of pixels."}
 ]
}
```

## A – Analogy: a mosaic vs a measured rangoli plan
Raster = a mosaic of tiny tiles: look closely and you see the grains. Vector = a measured drawing: draw it on a courtyard or a poster and the lines are just as clean.

## M – Chunk 1: Raster vs vector
| | Raster (Photoshop) | Vector (Illustrator) |
|---|---|---|
| Made of | Pixels | Points and paths (maths) |
| When enlarged | Blurry | Always sharp |
| Best for | Photos, painting, retouching | Logos, icons, illustrations, print |
| Formats | JPG, PNG, PSD | AI, SVG, EPS, PDF |

## M – Chunk 2: Shapes and Pathfinder
```mindmap
{
 "center": "Illustrator basics",
 "branches": [
  {"label": "Shapes", "children": ["Rectangle, ellipse, polygon, star", "Live corners (rounding)"]},
  {"label": "Pathfinder", "children": ["Unite: join", "Minus Front: cut", "Intersect, Exclude"]},
  {"label": "Shape Builder", "children": ["Shift+M", "Drag to join, Alt to remove"]},
  {"label": "Fill & stroke", "children": ["Fill = inside colour", "Stroke = border", "Brand colours in Swatches"]}
 ]
}
```

Most icons and logos are built by combining and cutting simple shapes. Use the Pen tool only when you need a specific curve.

## M – Chunk 3: The Pen tool and artboards
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Click = corner point (straight line)", "kind": "start"},
  {"id": "b", "label": "Click + drag = curve (handles)"},
  {"id": "c", "label": "Fewer points = smoother shape"},
  {"id": "d", "label": "Fix points with Direct Selection (A)"},
  {"id": "e", "label": "Click the first point = close the shape", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **Artboards:** many pages in one file (logo versions, an icon set).
- **Text to outlines (Create Outlines):** turn fonts into shapes in the final logo so it displays correctly on computers without the font (keep an editable copy).
- **Image Trace:** turns a sketch/photo into vectors; for clean results you'll still need to tidy points.

```callout
{
 "kind": "tip",
 "title": "Free alternatives",
 "body": "Illustrator is paid (Adobe subscription). For practice, Inkscape (free, open-source) or Figma (free plan) use the same concepts of vectors, shapes and the pen tool. If a client wants an .AI file, you need Illustrator."
}
```

## H – Hands-on
**Worked example.** A "Chai" cafe icon: a circle (cup) + a handle ring (two circles with Minus Front) + 3 wavy lines (steam, with the pen tool). Join with Shape Builder, fill with brand colour, export SVG + PDF.

**Your turn.**
1. In Inkscape/Illustrator/Figma, build 5 simple icons (home, phone, location, mail, star) using only shapes + Pathfinder.
2. With the Pen tool, draw a leaf and a wave shape using no more than 4-5 points.
3. Put the icons on one artboard with the same stroke width and size, and export SVG.

## J – Summary
- Raster = pixels (photos); vector = paths (logos, icons), sharp at any size.
- Shapes + Pathfinder/Shape Builder make most icons.
- Pen tool: click = line, drag = curve; fewer points = smoother.
- Artboards, Create Outlines, SVG/AI/PDF; free alternatives Inkscape/Figma.
## O – What's next
Next module: **Branding**: the logo design process and brand guidelines. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Illustrator**

- Raster = pixels · Vector = paths (logo hamesha vector)
- Shapes + Pathfinder (Unite, Minus Front) · Shape Builder
- Pen: click line · drag curve · kam points
- Create Outlines (editable copy alag)
- AI · SVG · EPS · PDF · free: Inkscape/Figma
===cheat-en===
**Illustrator**

- Raster = pixels · Vector = paths (logos always vector)
- Shapes + Pathfinder (Unite, Minus Front) · Shape Builder
- Pen: click line · drag curve · few points
- Create Outlines (keep an editable copy)
- AI · SVG · EPS · PDF · free: Inkscape/Figma
===questions===
Q: Logo billboard pe bhi saaf dikhe, iske liye kis format mein banana chahiye? || To keep a logo sharp even on a billboard, which format should it be made in?
- Chhota JPG || A small JPG
* Vector (AI/SVG/EPS/PDF) || Vector (AI/SVG/EPS/PDF)
- Screenshot || A screenshot
> Vector kisi bhi size pe quality nahi khota. || Vectors don't lose quality at any size.

Q: Do shapes ko jodke ek shape banane ka Pathfinder option? || Which Pathfinder option joins two shapes into one?
* Unite || Unite
- Minus Front || Minus Front
- Exclude || Exclude
> Unite shapes ko merge karta hai. || Unite merges the shapes.

Q: Final logo ka text doosre computer pe bhi sahi dikhe, iske liye? || To make a final logo's text display correctly on another computer?
- Font ka naam badlo || Rename the font
* Text ko Create Outlines se shape banao || Convert the text to shapes with Create Outlines
- JPG banao || Make a JPG
> Outlines ke baad font install ki zaroorat nahi. || After outlining, the font needn't be installed.

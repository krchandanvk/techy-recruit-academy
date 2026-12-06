---
title: Prototyping: screens ko clickable banana
type: text
minutes: 13
free: false
---
===hi===
## S – Story: screenshots se samajh nahi aaya
Designer Rohan ne client ko 8 screens ki PDF bheji. Client ne poochha: "Login ke baad kya hota hai? Back dabane pe kahan jaayenge?" 3 calls lagi. Agle project mein usne Figma prototype ka link bheja: client ne phone pe app jaisa click karke dekha aur 10 minute mein approve. Prototype design ko "chalta-firta" dikhata hai.

**Is lesson ke baad aap Figma prototype mode, connections aur triggers, transitions, smart animate, overlays, flows aur prototype ko phone pe test karna seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Screens ban gayi, ab developer ko de dun?"},
  {"character": "guru", "mood": "explaining", "say": "Pehle prototype banao aur users se test karao. Code mein galti mehngi hai."},
  {"character": "chintu", "mood": "surprised", "say": "Coding karni padegi?"},
  {"character": "guru", "mood": "happy", "say": "Nahi. Figma mein teer khinch ke screens jodo."}
 ]
}
```

## A – Analogy: flat ka sample model
Builder poore flat banane se pehle ek sample flat sajata hai: log ghoom ke dekhte hain, rasoi chhoti lage to pehle hi pata chal jaata hai. Prototype app ka sample flat hai.

## M – Chunk 1: Prototype basics
| Cheez | Matlab |
|---|---|
| Connection (noodle) | Ek element se doosri frame tak teer |
| Trigger | On click / tap, on drag, while hovering, after delay |
| Action | Navigate to, open overlay, back, scroll to |
| Animation | Instant, dissolve, move in / slide, smart animate |
| Flow starting point | Prototype kahan se shuru (jaise "Apply flow") |

## M – Chunk 2: Ek flow prototype karna
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Prototype tab kholo", "kind": "start"},
  {"id": "b", "label": "Home ka 'Search' → Results frame (on tap, slide left)"},
  {"id": "c", "label": "Job card → Job detail"},
  {"id": "d", "label": "Apply button → Success (smart animate)"},
  {"id": "e", "label": "Back icon → 'Back' action"},
  {"id": "f", "label": "Present (▶) aur phone pe Figma app se test", "kind": "end"}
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

## M – Chunk 3: Smart animate, overlays aur interactive components
- **Smart animate:** do frames mein same naam ki layers ho to Figma beech ki animation khud banata hai (card expand, tab switch).
- **Overlay:** bottom sheet, modal, dropdown: frame ke upar khulta hai ("Filter" sheet).
- **Interactive components:** variants ke beech interaction (toggle on / off, checkbox, bookmark): ek baar set, har jagah kaam.
- **Scroll:** lambi list frame mein vertical scrolling; header fixed.

```mindmap
{
 "center": "Achha prototype",
 "branches": [
  {"label": "Scope", "children": ["1-2 main flows", "Har button nahi"]},
  {"label": "Realistic", "children": ["Asli content", "Phone pe test"]},
  {"label": "Motion", "children": ["Chhoti, matlab wali", "200-300 ms"]},
  {"label": "Share", "children": ["Link + flow name", "Comments on"]}
 ]
}
```

## M – Chunk 4: Motion ke rules
- Motion ka kaam batana hai "kya hua": naya page aaya, card khula, item delete hua.
- Tez aur chhoti (lagbhag 200-300 ms, ease-out). Lambi fancy animations users ko dheema lagti hain.
- Har jagah alag animation nahi: consistent pattern (aage = slide left, peeche = slide right).

```callout
{
 "kind": "tip",
 "title": "Prototype ko test ke liye taiyaar karo",
 "body": "Test se pehle khud 3 baar poora flow chala ke dekho: koi dead end (jahan click se kuch na ho) na ho. Prototype link mein sirf zaroori flow rakho aur 'flow starting point' ko saaf naam do: 'Task 1: Apply for a job'."
}
```

## H – Hands-on
**Worked example.** Mini project ke 5 screens: Home → Results (slide) → Detail → Apply (overlay confirmation) → Success (smart animate tick) → Back to home. Filter bottom sheet overlay, bookmark interactive component.

**Aapki baari.**
1. Apne 5 screens mein main flow prototype karo.
2. Ek overlay (bottom sheet / modal) aur ek interactive component (toggle / bookmark) jodo.
3. Phone pe Figma app se chala ke 3 dead ends dhoondho aur theek karo.
4. Prototype link ek dost ko bhejo aur poochho: "Job apply karo"; dekho kahan atka.

## J – Summary
- Connections, triggers, actions, animations, flow starting points.
- Smart animate, overlays, interactive components, scroll.
- 1-2 main flows, asli content, phone pe test.
- Motion: matlab wali, tez (200-300 ms), consistent.
## O – Aage kya
Agla module: **Usability testing**.
===en===
## S – Story: the screenshots didn't explain it
Designer Rohan sent the client a PDF of 8 screens. The client asked: "What happens after login? Where does back go?" It took 3 calls. On the next project he sent a Figma prototype link: the client clicked through it on their phone like an app and approved it in 10 minutes. A prototype makes a design feel alive.

**After this lesson you'll know Figma's prototype mode, connections and triggers, transitions, smart animate, overlays, flows and testing prototypes on a phone.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The screens are done; shall I hand them to the developer?"},
  {"character": "guru", "mood": "explaining", "say": "First build a prototype and test it with users. Mistakes in code are expensive."},
  {"character": "chintu", "mood": "surprised", "say": "Do I need to code?"},
  {"character": "guru", "mood": "happy", "say": "No. In Figma you drag arrows to connect screens."}
 ]
}
```

## A – Analogy: a sample flat
Before building every flat, a builder furnishes a sample flat: people walk through it, and if the kitchen feels small, they find out early. A prototype is an app's sample flat.

## M – Chunk 1: Prototype basics
| Item | Meaning |
|---|---|
| Connection (noodle) | An arrow from an element to another frame |
| Trigger | On click / tap, on drag, while hovering, after delay |
| Action | Navigate to, open overlay, back, scroll to |
| Animation | Instant, dissolve, move in / slide, smart animate |
| Flow starting point | Where the prototype begins (such as "Apply flow") |

## M – Chunk 2: Prototyping a flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Open the Prototype tab", "kind": "start"},
  {"id": "b", "label": "Home 'Search' → Results frame (on tap, slide left)"},
  {"id": "c", "label": "Job card → Job detail"},
  {"id": "d", "label": "Apply button → Success (smart animate)"},
  {"id": "e", "label": "Back icon → the 'Back' action"},
  {"id": "f", "label": "Present (▶) and test on a phone with the Figma app", "kind": "end"}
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

## M – Chunk 3: Smart animate, overlays and interactive components
- **Smart animate:** if two frames have layers with the same names, Figma creates the in-between animation (a card expanding, a tab switching).
- **Overlay:** bottom sheets, modals, dropdowns: they open on top of a frame (a "Filter" sheet).
- **Interactive components:** interactions between variants (toggle on / off, checkbox, bookmark): set once, works everywhere.
- **Scroll:** vertical scrolling for a long list inside a frame; a fixed header.

```mindmap
{
 "center": "A good prototype",
 "branches": [
  {"label": "Scope", "children": ["1-2 main flows", "Not every button"]},
  {"label": "Realistic", "children": ["Real content", "Test on a phone"]},
  {"label": "Motion", "children": ["Small, meaningful", "200-300 ms"]},
  {"label": "Share", "children": ["Link + flow name", "Comments on"]}
 ]
}
```

## M – Chunk 4: Rules for motion
- Motion's job is to show "what happened": a new page arrived, a card opened, an item was deleted.
- Fast and small (around 200-300 ms, ease-out). Long fancy animations feel slow to users.
- Not a different animation everywhere: a consistent pattern (forward = slide left, back = slide right).

```callout
{
 "kind": "tip",
 "title": "Get the prototype test-ready",
 "body": "Before a test, run the whole flow yourself 3 times: there should be no dead ends (where tapping does nothing). Keep only the needed flow in the prototype link and give the flow starting point a clear name: 'Task 1: Apply for a job'."
}
```

## H – Hands-on
**Worked example.** The mini project's 5 screens: Home → Results (slide) → Detail → Apply (an overlay confirmation) → Success (a smart-animate tick) → back to Home. A filter bottom-sheet overlay, a bookmark interactive component.

**Your turn.**
1. Prototype the main flow across your 5 screens.
2. Add one overlay (bottom sheet / modal) and one interactive component (toggle / bookmark).
3. Run it on your phone with the Figma app, find 3 dead ends and fix them.
4. Send the prototype link to a friend, ask them to "apply for a job", and watch where they get stuck.

## J – Summary
- Connections, triggers, actions, animations, flow starting points.
- Smart animate, overlays, interactive components, scrolling.
- 1-2 main flows, real content, test on a phone.
- Motion: meaningful, fast (200-300 ms), consistent.
## O – What's next
Next module: **Usability testing**.
===cheat-hi===
**Prototyping**

- Connection → trigger (tap) → action (navigate / overlay / back)
- Smart animate = same layer names
- Overlay: sheet, modal · interactive components
- 1-2 flows · asli content · phone pe test
- Motion 200-300 ms · consistent · dead ends nahi
===cheat-en===
**Prototyping**

- Connection → trigger (tap) → action (navigate / overlay / back)
- Smart animate = same layer names
- Overlay: sheet, modal · interactive components
- 1-2 flows · real content · test on a phone
- Motion 200-300 ms · consistent · no dead ends
===questions===
Q: Bottom sheet / modal ke liye Figma action? || The Figma action for a bottom sheet / modal?
* Open overlay || Open overlay
- Navigate to || Navigate to
- Scroll to || Scroll to
> Overlay current frame ke upar khulta hai. || An overlay opens on top of the current frame.

Q: Smart animate kab kaam karta hai? || When does smart animate work?
- Kabhi bhi || Any time
* Jab do frames mein matching layer naam hon || When two frames have matching layer names
- Sirf desktop pe || Only on desktop
> Figma same naam ki layers ko pehchan ke beech ki animation banata hai. || Figma matches same-named layers and animates between them.

Q: UI motion ka sahi duration lagbhag? || A sensible UI motion duration, roughly?
- 2-3 second || 2-3 seconds
* 200-300 ms || 200-300 ms
- 10 second || 10 seconds
> Chhoti, tez animation responsive lagti hai. || Short, fast animation feels responsive.

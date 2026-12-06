---
title: Figma: frames, auto layout aur components
type: text
minutes: 16
free: false
---
===hi===
## S – Story: 40 screens, ek button badalna
Neha ne 40 screens mein har jagah button alag se banaya tha. Client ne kaha: "Button ka rang aur radius badlo." Use 2 ghante lage aur 3 jagah phir bhi bhool gayi. Agle project mein usne ek Button **component** banaya; badlav ek jagah, 40 screens mein apne aap. Auto layout se button ka text lamba hua to button khud bada. Yahi Figma ke superpowers hain.

**Is lesson ke baad aap Figma interface, frames aur grid, auto layout, components aur variants, styles (colour, text), aur basic design system banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Rectangle aur text se screen to ban jaati hai."},
  {"character": "guru", "mood": "explaining", "say": "Ek baar ke liye. Asli kaam mein auto layout aur components bina sab toot jaata hai."},
  {"character": "chintu", "mood": "surprised", "say": "Yeh mushkil hai?"},
  {"character": "guru", "mood": "happy", "say": "2-3 din practice. Phir aap 3x tez."}
 ]
}
```

## A – Analogy: rubber stamp aur photocopy
Ek baar sundar stamp (component) banao, phir jahan chaho thappa (instance). Stamp badla to har thappa badal jaata hai. Auto layout = khinchne wala dabba jo andar ka saamaan badhne pe khud bada ho.

## M – Chunk 1: Figma basics
| Cheez | Matlab |
|---|---|
| Frame (F) | Screen / container (iPhone, Android 360 × 800, Desktop 1440) |
| Layers panel | Saare elements ka tree; achhe naam do |
| Layout grid | 4 column (mobile) / 12 column (desktop), 8px spacing |
| Constraints | Frame resize pe element kahan chipke |
| Shortcuts | R rectangle, T text, F frame, Shift+A auto layout, Ctrl/Cmd+Alt+K component |

## M – Chunk 2: Auto layout
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Icon + text select", "kind": "start"},
  {"id": "b", "label": "Shift + A (auto layout)"},
  {"id": "c", "label": "Direction, gap (8), padding (12 / 16)"},
  {"id": "d", "label": "Hug contents / fill container", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
- **Hug:** content jitna size (button).
- **Fill:** parent ki poori jagah (full-width input).
- **Fixed:** tay size.
- Nested auto layout: card = vertical (image, title, meta row) aur meta row = horizontal.

## M – Chunk 3: Components aur variants
```mindmap
{
 "center": "Button component",
 "branches": [
  {"label": "Variants: type", "children": ["Primary", "Secondary", "Text"]},
  {"label": "Variants: state", "children": ["Default", "Hover / pressed", "Disabled"]},
  {"label": "Properties", "children": ["Label text", "Icon show / hide"]},
  {"label": "Instances", "children": ["Screens mein use", "Main badlo, sab badle"]}
 ]
}
```
Main component ek "Components" page pe rakho. Instance mein text badal sakte ho; structure main se aata hai.

## M – Chunk 4: Styles aur mini design system
| Style | Example |
|---|---|
| Colours | Primary #1E2148, Accent, Success, Error, Grey 100-900 |
| Text | H1 28/36 bold, H2 22/30, Body 16/24, Caption 12/16 |
| Effects | Card shadow, focus ring |
| Spacing | 4, 8, 12, 16, 24, 32 |

Styles / variables se poori file consistent rehti hai. Ek page pe "Design system": colours, type scale, buttons, inputs, cards, icons.

```callout
{
 "kind": "tip",
 "title": "Accessibility se shuru",
 "body": "Text aur background ka contrast kam se kam 4.5:1 (body text), tap target lagbhag 44-48px, aur sirf rang se error mat dikhao (icon + message bhi). Figma ke contrast checker plugins use karo. Body font 16px se chhota mat rakho mobile pe."
}
```

## H – Hands-on
**Worked example.** "Job card" component: auto layout vertical (gap 8, padding 16) → company logo + title row (horizontal) → city · salary text → tags row (chips, auto layout) → "Apply" button instance. Variant: Saved / Not saved (bookmark icon).

**Aapki baari.**
1. Figma free account banao; ek mobile frame (360 × 800) aur 4-column grid.
2. Colour aur text styles banao.
3. Button (3 types × 3 states), Input (default / focus / error) aur Job card components banao.
4. Inhi components se 3 screens banao: Home, Job list, Job detail.

## J – Summary
- Frames, grid (8px), layers ke naam, shortcuts.
- Auto layout: direction, gap, padding; hug / fill / fixed; nested.
- Components + variants + properties; main ek jagah, instances har jagah.
- Styles (colour, text, spacing) = mini design system; accessibility (contrast, tap size).
## O – Aage kya
Agla lesson: **Mini project**: 5 screens ka app UI.
===en===
## S – Story: 40 screens, one button to change
Neha had built the button separately on every one of 40 screens. The client said: "Change the button's colour and radius." It took her 2 hours, and she still missed 3. On the next project she made a Button **component**; one change, applied across all 40 screens automatically. With auto layout, when the button's text got longer, the button grew by itself. These are Figma's superpowers.

**After this lesson you'll know the Figma interface, frames and grids, auto layout, components and variants, styles (colour, text), and how to build a basic design system.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Rectangles and text are enough to make a screen."},
  {"character": "guru", "mood": "explaining", "say": "For a one-off. In real work, without auto layout and components everything breaks."},
  {"character": "chintu", "mood": "surprised", "say": "Is it hard?"},
  {"character": "guru", "mood": "happy", "say": "2-3 days of practice. Then you're 3x faster."}
 ]
}
```

## A – Analogy: a rubber stamp and photocopies
Make a beautiful stamp once (a component), then stamp it wherever you like (instances). Change the stamp and every impression changes. Auto layout = a stretchy box that grows when its contents grow.

## M – Chunk 1: Figma basics
| Item | Meaning |
|---|---|
| Frame (F) | A screen / container (iPhone, Android 360 × 800, Desktop 1440) |
| Layers panel | A tree of all elements; give them good names |
| Layout grid | 4 columns (mobile) / 12 columns (desktop), 8px spacing |
| Constraints | Where an element sticks when the frame resizes |
| Shortcuts | R rectangle, T text, F frame, Shift+A auto layout, Ctrl/Cmd+Alt+K component |

## M – Chunk 2: Auto layout
```flowchart
{
 "direction": "right",
 "nodes": [
  {"id": "a", "label": "Select icon + text", "kind": "start"},
  {"id": "b", "label": "Shift + A (auto layout)"},
  {"id": "c", "label": "Direction, gap (8), padding (12 / 16)"},
  {"id": "d", "label": "Hug contents / fill container", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```
- **Hug:** sized to the content (a button).
- **Fill:** takes all the parent's space (a full-width input).
- **Fixed:** a set size.
- Nested auto layout: a card = vertical (image, title, meta row), and the meta row = horizontal.

## M – Chunk 3: Components and variants
```mindmap
{
 "center": "Button component",
 "branches": [
  {"label": "Variants: type", "children": ["Primary", "Secondary", "Text"]},
  {"label": "Variants: state", "children": ["Default", "Hover / pressed", "Disabled"]},
  {"label": "Properties", "children": ["Label text", "Show / hide icon"]},
  {"label": "Instances", "children": ["Used on screens", "Change the main, all change"]}
 ]
}
```
Keep main components on a "Components" page. You can change text in an instance; the structure comes from the main component.

## M – Chunk 4: Styles and a mini design system
| Style | Example |
|---|---|
| Colours | Primary #1E2148, Accent, Success, Error, Grey 100-900 |
| Text | H1 28/36 bold, H2 22/30, Body 16/24, Caption 12/16 |
| Effects | Card shadow, focus ring |
| Spacing | 4, 8, 12, 16, 24, 32 |

Styles / variables keep the whole file consistent. Put a "Design system" on one page: colours, type scale, buttons, inputs, cards, icons.

```callout
{
 "kind": "tip",
 "title": "Start with accessibility",
 "body": "Text-to-background contrast of at least 4.5:1 (body text), tap targets around 44-48px, and don't show errors with colour alone (add an icon + message). Use Figma's contrast-checker plugins. Don't go below a 16px body font on mobile."
}
```

## H – Hands-on
**Worked example.** A "Job card" component: vertical auto layout (gap 8, padding 16) → company logo + title row (horizontal) → city · salary text → tags row (chips, auto layout) → an "Apply" button instance. Variant: Saved / Not saved (bookmark icon).

**Your turn.**
1. Create a free Figma account; a mobile frame (360 × 800) and a 4-column grid.
2. Create colour and text styles.
3. Build Button (3 types × 3 states), Input (default / focus / error) and Job card components.
4. Build 3 screens from these components: Home, Job list, Job detail.

## J – Summary
- Frames, grids (8px), layer names, shortcuts.
- Auto layout: direction, gap, padding; hug / fill / fixed; nesting.
- Components + variants + properties; the main in one place, instances everywhere.
- Styles (colour, text, spacing) = a mini design system; accessibility (contrast, tap size).
## O – What's next
Next lesson: **Mini project**: a 5-screen app UI.
===cheat-hi===
**Figma**

- Frame · grid (8px) · layer naming
- Shift+A auto layout · gap · padding · hug / fill / fixed
- Component (main) → instances · variants (type, state)
- Styles: colour · text · spacing
- Contrast 4.5:1 · tap 44-48px · body 16px
===cheat-en===
**Figma**

- Frame · grid (8px) · layer naming
- Shift+A auto layout · gap · padding · hug / fill / fixed
- Component (main) → instances · variants (type, state)
- Styles: colour · text · spacing
- Contrast 4.5:1 · tap 44-48px · body 16px
===questions===
Q: Button ka text lamba ho to button khud bada ho, iske liye? || To make a button grow when its text gets longer?
* Auto layout with "hug contents" || Auto layout with "hug contents"
- Fixed width || A fixed width
- Group (Ctrl+G) || A group (Ctrl+G)
> Auto layout content ke hisaab se size badalta hai. || Auto layout resizes with the content.

Q: 40 screens ke button ek saath badalne ke liye? || To change the button on 40 screens at once?
- Har screen pe alag badlo || Change each screen separately
* Main component badlo; instances apne aap badlenge || Change the main component; instances update automatically
- Naya file banao || Make a new file
> Components consistency aur speed dete hain. || Components give consistency and speed.

Q: Body text ke liye minimum contrast ratio (WCAG AA)? || The minimum contrast ratio for body text (WCAG AA)?
- 1.5:1 || 1.5:1
- 2:1 || 2:1
* 4.5:1 || 4.5:1
> 4.5:1 se kam pe padhna mushkil hota hai. || Below 4.5:1, text is hard to read.

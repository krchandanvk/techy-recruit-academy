---
title: User flows aur wireframes
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 3 din ka design, 10 minute mein reject
Designer Ankit ne 3 din laga ke checkout ki sundar, rangeen screens banayi. Review mein product manager ne kaha: "Guest checkout ka option kahan hai? Address step pehle kyun?" Poora flow badalna pada. Agar usne pehle 20 minute mein paper pe flow aur grey boxes wala wireframe dikhaya hota, to yeh 10 minute mein theek ho jaata.

**Is lesson ke baad aap information architecture, user flow banana, low vs high fidelity wireframes, common layout patterns, aur wireframe pe feedback lena seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Seedha final design bana deta hoon, rang ke saath!"},
  {"character": "guru", "mood": "explaining", "say": "Pehle dhaancha. Grey boxes mein galti sasti padti hai."},
  {"character": "chintu", "mood": "thinking", "say": "Wireframe boring nahi lagega?"},
  {"character": "guru", "mood": "happy", "say": "Boring hi achha: log layout pe bolte hain, rang pe nahi."}
 ]
}
```

## A – Analogy: ghar ka naksha
Ghar banane se pehle naksha: kaunsa kamra kahan, darwaza kidhar. Tiles aur paint baad mein. Wireframe screen ka naksha hai.

## M – Chunk 1: Information architecture (IA)
IA = content aur features ko aise organise karna ki user ko cheez aasaani se mile.
- **Sitemap:** app ke saare pages ka tree (Home → Jobs → Job detail → Apply).
- **Card sorting:** users se topics ke cards group karwao; unki soch ke hisaab se menu.
- Naam user ki bhasha mein: "My applications", "Applied jobs tracker" jaisa technical nahi.

## M – Chunk 2: User flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Home: job search", "kind": "start"},
  {"id": "b", "label": "Results list"},
  {"id": "c", "label": "Job detail"},
  {"id": "d", "label": "Logged in hai?", "kind": "decision"},
  {"id": "e", "label": "Login / signup (OTP)"},
  {"id": "f", "label": "1-click apply → success screen", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "Nahi"},
  {"from": "d", "to": "f", "label": "Haan"},
  {"from": "e", "to": "f"}
 ]
}
```
Flow mein entry point, har decision, error state (OTP galat) aur end state dikhao. Kam steps = kam drop-off.

## M – Chunk 3: Low vs high fidelity
| Low-fi | Mid-fi | High-fi |
|---|---|---|
| Paper / whiteboard sketch | Figma mein grey boxes, asli spacing | Asli rang, font, images, content |
| 5-10 minute | 1-2 ghante | Din |
| Ideas aur flow test | Layout aur hierarchy | Final look, developer handoff |

## M – Chunk 4: Common patterns
```mindmap
{
 "center": "Mobile UI patterns",
 "branches": [
  {"label": "Navigation", "children": ["Bottom tab bar (3-5)", "Top app bar + back"]},
  {"label": "Lists", "children": ["Cards", "Filters / sort chips"]},
  {"label": "Input", "children": ["Forms: ek column", "Labels upar"]},
  {"label": "Feedback", "children": ["Empty state", "Loading skeleton", "Error message"]}
 ]
}
```
- Har screen ka ek main kaam: ek primary button.
- Thumb zone: zaroori buttons neeche, aasaan pahunch mein.
- Empty, loading aur error states ka bhi wireframe banao: "Abhi koi saved job nahi. Jobs dekho."

```callout
{
 "kind": "tip",
 "title": "Feedback kaise lein",
 "body": "Wireframe dikhate waqt poochho: 'Is screen pe aap pehle kya karoge?' aur 'Kahan atke?'. Rang aur font pe discussion ho to wapas layout pe lao. Real content use karo (asli job title, salary) taaki lambe text ki problem pehle dikhe."
}
```

## H – Hands-on
**Worked example.** Job portal: sitemap (Home, Search results, Job detail, Apply, My applications, Profile) → apply ka user flow → paper pe 6 screens ka low-fi → Figma mein mid-fi (grey boxes, 360 × 800 mobile frame, 8px grid).

**Aapki baari.**
1. Apni research wali problem ke app ka sitemap banao.
2. Main task ka user flow (decisions aur error state ke saath).
3. Paper pe 5-6 screens ka low-fi sketch.
4. 2 logon ko dikha ke feedback lo aur ek badlav karo.

## J – Summary
- IA: sitemap, card sorting, user ki bhasha.
- User flow: entry, decisions, errors, end; kam steps.
- Low-fi → mid-fi → high-fi; galti pehle aur saste mein.
- Patterns: bottom nav, cards, ek-column forms, empty / loading / error states.
## O – Aage kya
Agla module: **Figma**: auto layout aur components.
===en===
## S – Story: 3 days of design, rejected in 10 minutes
Designer Ankit spent 3 days making beautiful, colourful checkout screens. In the review, the product manager said: "Where's the guest checkout option? Why is the address step first?" The whole flow had to change. If he'd shown a paper flow and a grey-box wireframe in the first 20 minutes, it would have been fixed in 10.

**After this lesson you'll know information architecture, building user flows, low vs high fidelity wireframes, common layout patterns, and how to get feedback on wireframes.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "I'll jump straight to the final design, with colours!"},
  {"character": "guru", "mood": "explaining", "say": "Structure first. Mistakes in grey boxes are cheap."},
  {"character": "chintu", "mood": "thinking", "say": "Won't wireframes look boring?"},
  {"character": "guru", "mood": "happy", "say": "Boring is good: people comment on the layout, not the colours."}
 ]
}
```

## A – Analogy: a house plan
Before building a house, you draw a plan: which room goes where, where the doors are. Tiles and paint come later. A wireframe is a screen's floor plan.

## M – Chunk 1: Information architecture (IA)
IA = organising content and features so users find things easily.
- **Sitemap:** a tree of all the app's pages (Home → Jobs → Job detail → Apply).
- **Card sorting:** have users group topic cards; build the menu around how they think.
- Names in the user's language: "My applications", not something technical like "Applied jobs tracker".

## M – Chunk 2: User flows
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Home: job search", "kind": "start"},
  {"id": "b", "label": "Results list"},
  {"id": "c", "label": "Job detail"},
  {"id": "d", "label": "Logged in?", "kind": "decision"},
  {"id": "e", "label": "Login / signup (OTP)"},
  {"id": "f", "label": "1-click apply → success screen", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e", "label": "No"},
  {"from": "d", "to": "f", "label": "Yes"},
  {"from": "e", "to": "f"}
 ]
}
```
Show the entry point, every decision, error states (wrong OTP) and the end state in a flow. Fewer steps = fewer drop-offs.

## M – Chunk 3: Low vs high fidelity
| Low-fi | Mid-fi | High-fi |
|---|---|---|
| A paper / whiteboard sketch | Grey boxes in Figma, real spacing | Real colours, fonts, images, content |
| 5-10 minutes | 1-2 hours | Days |
| Testing ideas and flow | Layout and hierarchy | The final look, developer handoff |

## M – Chunk 4: Common patterns
```mindmap
{
 "center": "Mobile UI patterns",
 "branches": [
  {"label": "Navigation", "children": ["Bottom tab bar (3-5)", "Top app bar + back"]},
  {"label": "Lists", "children": ["Cards", "Filter / sort chips"]},
  {"label": "Input", "children": ["Forms: one column", "Labels above"]},
  {"label": "Feedback", "children": ["Empty state", "Loading skeleton", "Error message"]}
 ]
}
```
- One main job per screen: one primary button.
- Thumb zone: key buttons at the bottom, within easy reach.
- Wireframe the empty, loading and error states too: "No saved jobs yet. Browse jobs."

```callout
{
 "kind": "tip",
 "title": "How to get feedback",
 "body": "When showing a wireframe, ask: 'What would you do first on this screen?' and 'Where did you get stuck?'. If the discussion drifts to colours and fonts, bring it back to the layout. Use real content (actual job titles, salaries) so problems with long text show up early."
}
```

## H – Hands-on
**Worked example.** Job portal: a sitemap (Home, Search results, Job detail, Apply, My applications, Profile) → the apply user flow → a 6-screen low-fi on paper → a mid-fi in Figma (grey boxes, a 360 × 800 mobile frame, an 8px grid).

**Your turn.**
1. Build a sitemap for the app for your research problem.
2. A user flow for the main task (with decisions and an error state).
3. A low-fi sketch of 5-6 screens on paper.
4. Show it to 2 people, get feedback and make one change.

## J – Summary
- IA: sitemaps, card sorting, the user's language.
- User flows: entry, decisions, errors, end; fewer steps.
- Low-fi → mid-fi → high-fi; mistakes early and cheaply.
- Patterns: bottom nav, cards, one-column forms, empty / loading / error states.
## O – What's next
Next module: **Figma**: auto layout and components.
===cheat-hi===
**Flows + wireframes**

- IA: sitemap · card sorting · user ki bhasha
- Flow: entry → decisions → errors → end
- Low-fi (paper) → Mid-fi (grey) → High-fi (final)
- Ek screen = ek primary action · thumb zone
- Empty / loading / error states bhi
===cheat-en===
**Flows + wireframes**

- IA: sitemap · card sorting · the user's language
- Flow: entry → decisions → errors → end
- Low-fi (paper) → Mid-fi (grey) → High-fi (final)
- One screen = one primary action · thumb zone
- Empty / loading / error states too
===questions===
Q: Wireframe pehle grey boxes mein kyun? || Why wireframe in grey boxes first?
* Layout aur flow pe focus, galti sasti || Focus on layout and flow; mistakes are cheap
- Figma mein rang nahi hote || Figma has no colours
- Client ko rang pasand nahi || Clients dislike colour
> Rang pe bahas baad mein; pehle structure sahi ho. || Debate colours later; get the structure right first.

Q: Users se menu ke groups banwane ka method? || The method where users group menu items?
- A/B test || A/B test
* Card sorting || Card sorting
- Heatmap || Heatmap
> Card sorting se IA user ki soch ke hisaab se banta hai. || Card sorting builds the IA around how users think.

Q: "Abhi koi saved job nahi. Jobs dekho." kya hai? || "No saved jobs yet. Browse jobs." is what?
- Error state || An error state
* Empty state || An empty state
- Loading state || A loading state
> Empty state user ko agla kadam batata hai. || An empty state tells the user the next step.

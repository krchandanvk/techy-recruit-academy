---
title: Apni prompt library banana: templates aur variables
type: text
minutes: 12
free: false
---
===hi===
## S – Story: har baar zero se shuru
Pooja ek recruitment agency mein kaam karti hai. Roz same type ke kaam: JD likhna, candidate ko email, interview questions. Har baar woh naya prompt sochti, aur quality kabhi upar kabhi neeche. Phir usne apne best prompts ek Google Doc mein **template** bana ke rakh liye, jahan sirf `[ROLE]`, `[EXPERIENCE]` jaise khaane badalne hote. Ab har kaam 2 minute ka hai, aur quality hamesha ek jaisi.

**Is lesson ke baad aap apne best prompts ko dobara use hone wale templates mein badal paoge, aur unhe aisi library mein rakh paoge jo aapki team bhi use kar sake.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Kal jo prompt achha chala tha, aaj yaad hi nahi!"},
  {"character": "guru", "mood": "explaining", "say": "Isliye **prompt library** banao. Achhe prompt ko template mein badlo aur save karo."},
  {"character": "chintu", "mood": "surprised", "say": "Template matlab khaali jagah wala form?"},
  {"character": "guru", "mood": "happy", "say": "Haan! Bas khaane bharo aur prompt tayaar."}
 ]
}
```

## A – Analogy: ghar ki recipe diary
Ghar mein jo dish sabse achhi banti hai, uski recipe diary mein likhi hoti hai, naap ke saath. Har baar andaaze se nahi banate. Prompt library aapki AI ki recipe diary hai.

## M – Chunk 1: Prompt ko template banana
Achhe prompt mein jo cheezein har baar badalti hain, unhe `[VARIABLE]` bana do.

Before (ek baar ka prompt):
"Tum ek HR recruiter ho. 3 saal experience wale Java Developer ke liye Bangalore ki job ka JD likho, 6 responsibilities aur 6 skills."

After (template):
"Tum ek HR recruiter ho. `[EXPERIENCE]` saal experience wale `[ROLE]` ke liye `[CITY]` ki job ka JD likho, `[N]` responsibilities aur `[N]` skills. Tone: `[TONE]`. Jo info nahi di, '[confirm karo]' likho."

## M – Chunk 2: Library ka dhaancha
```mindmap
{
 "center": "Prompt library",
 "branches": [
  {"label": "Category", "children": ["Email", "Report", "Social", "Interview"]},
  {"label": "Har prompt mein", "children": ["Naam", "Kab use karein", "Template"]},
  {"label": "Variables", "children": ["[ROLE]", "[CITY]", "[TONE]"]},
  {"label": "Proof", "children": ["Ek achha output", "Score 1-10"]},
  {"label": "Update", "children": ["Version / date", "Kya sudhara"]}
 ]
}
```

Har entry ka format:
| Field | Example |
|---|---|
| Naam | Candidate interview invite email |
| Kab use karein | Shortlist ke baad, interview time fix hone pe |
| Template | (RCTF prompt variables ke saath) |
| Example output | Ek asli achha jawab (naam hata ke) |
| Score / note | 9/10 · tone friendly rakhna |

## M – Chunk 3: Library kahan rakhein aur kaise badhayein
- **Kahan:** Google Doc ya Sheet (category-wise), Notion, ya tool ka "custom instructions / saved prompts" feature.
- **Kaise badhayein:** jab bhi koi prompt 8/10 se upar jaaye, turant template bana ke daal do.
- **Team ke liye:** variables saaf naam ke rakho, aur ek "kaise use karein" line likho.
- **Saaf-safai:** har mahine kamzor prompts hata do ya sudharo.

```callout
{
 "kind": "tip",
 "title": "Ek master template",
 "body": "Library ke upar ek 'master RCTF template' rakho: Tum `[ROLE]` ho. Context: `[CONTEXT]`. Kaam: `[TASK]`. Format: `[FORMAT]`. Constraints: jo nahi pata, '[check]' likho. Naya prompt isi se shuru karo."
}
```

## H – Haath se karo
**Worked example.** Template: "Tum ek `[SUBJECT]` teacher ho. `[CLASS]` ke student ko `[TOPIC]` samjhao: pehle ek desi example, phir 3 steps, phir 3 MCQ answer ke saath. Simple Hinglish, 200 shabd se kam." Ab sirf `[SUBJECT]=Accounts, [CLASS]=12th, [TOPIC]=Depreciation` bharo.

**Aapki baari.**
1. Module 2 project ke apne 5 prompts lo.
2. Har ek ko template banao: badalne wali cheezein `[VARIABLE]` mein.
3. Ek Google Doc/Sheet mein upar wale format se save karo, aur ek template ko naye variables ke saath chala ke dekho.

## J – Summary
- Achhe prompt ko template banao: badalne wali cheezein `[VARIABLE]` mein.
- Har entry: naam, kab use karein, template, example output, score.
- 8/10+ wale prompt turant library mein; har mahine saaf-safai.
## O – Aage kya
Agla: **Capstone: apne field ki 50-prompt library + before / after**. Kal revision cards mein is lesson ke sawaal dobara aayenge, unhe zaroor karna, taaki baat lambe samay tak yaad rahe.
===en===
## S – Story: starting from zero every time
Pooja works at a recruitment agency. Every day brings the same kinds of tasks: writing JDs, emailing candidates, interview questions. Each time she'd think up a new prompt, and quality went up and down. Then she saved her best prompts in a Google Doc as **templates**, where only boxes like `[ROLE]` and `[EXPERIENCE]` change. Now each task takes 2 minutes, with consistent quality.

**After this lesson you'll be able to turn your best prompts into reusable templates and keep them in a library your team can use too.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The prompt that worked so well yesterday, I can't remember it today!"},
  {"character": "guru", "mood": "explaining", "say": "That's why you build a **prompt library**. Turn good prompts into templates and save them."},
  {"character": "chintu", "mood": "surprised", "say": "A template, like a form with blanks?"},
  {"character": "guru", "mood": "happy", "say": "Yes! Fill in the blanks and the prompt is ready."}
 ]
}
```

## A – Analogy: the family recipe diary
The dish your family makes best has its recipe written in a diary, with measurements. Nobody guesses each time. A prompt library is your AI recipe diary.

## M – Chunk 1: Turning a prompt into a template
In a good prompt, make the parts that change every time into `[VARIABLES]`.

Before (a one-off prompt):
"You are an HR recruiter. Write a JD for a Java Developer job in Bangalore with 3 years' experience, 6 responsibilities and 6 skills."

After (template):
"You are an HR recruiter. Write a JD for a `[ROLE]` job in `[CITY]` with `[EXPERIENCE]` years' experience, `[N]` responsibilities and `[N]` skills. Tone: `[TONE]`. Where information isn't given, write '[confirm]'."

## M – Chunk 2: How a library is organised
```mindmap
{
 "center": "Prompt library",
 "branches": [
  {"label": "Category", "children": ["Email", "Report", "Social", "Interview"]},
  {"label": "In every prompt", "children": ["Name", "When to use", "Template"]},
  {"label": "Variables", "children": ["[ROLE]", "[CITY]", "[TONE]"]},
  {"label": "Proof", "children": ["One good output", "Score 1-10"]},
  {"label": "Updates", "children": ["Version / date", "What improved"]}
 ]
}
```

Format for each entry:
| Field | Example |
|---|---|
| Name | Candidate interview invite email |
| When to use | After shortlisting, once the interview time is fixed |
| Template | (RCTF prompt with variables) |
| Example output | One real good answer (names removed) |
| Score / note | 9/10 · keep the tone friendly |

## M – Chunk 3: Where to keep the library and how to grow it
- **Where:** a Google Doc or Sheet (by category), Notion, or the tool's "custom instructions / saved prompts" feature.
- **How to grow it:** whenever a prompt scores above 8/10, turn it into a template and add it right away.
- **For a team:** give variables clear names and add a "how to use" line.
- **Clean-up:** each month, remove or improve weak prompts.

```callout
{
 "kind": "tip",
 "title": "One master template",
 "body": "Keep a 'master RCTF template' at the top of the library: You are `[ROLE]`. Context: `[CONTEXT]`. Task: `[TASK]`. Format: `[FORMAT]`. Constraints: where you don't know, write '[check]'. Start every new prompt from it."
}
```

## H – Hands-on
**Worked example.** Template: "You are a `[SUBJECT]` teacher. Explain `[TOPIC]` to a `[CLASS]` student: first a familiar everyday example, then 3 steps, then 3 MCQs with answers. Simple language, under 200 words." Now just fill in `[SUBJECT]=Accounts, [CLASS]=12th, [TOPIC]=Depreciation`.

**Your turn.**
1. Take your 5 prompts from the Module 2 project.
2. Turn each into a template: the changing parts in `[VARIABLES]`.
3. Save them in a Google Doc/Sheet in the format above, and run one template with new variables.

## J – Summary
- Turn good prompts into templates: changing parts in `[VARIABLES]`.
- Each entry: name, when to use, template, example output, score.
- Add 8/10+ prompts right away; clean up every month.
## O – What's next
Next: **Capstone: a 50-prompt library for your field**. Tomorrow this lesson's questions will come back in your revision cards; do them so it sticks for the long term.
===cheat-hi===
**Template = prompt + `[VARIABLES]`** (jo har baar badle)

**Har entry:** naam · kab use karein · template · example output · score/note

- Master template: Tum `[ROLE]` ho · Context `[CONTEXT]` · Kaam `[TASK]` · Format `[FORMAT]` · jo nahi pata '[check]'
- 8/10+ prompt → turant library mein
- Har mahine saaf-safai; team ke liye "kaise use karein" line
===cheat-en===
**Template = prompt + `[VARIABLES]`** (what changes each time)

**Each entry:** name · when to use · template · example output · score/note

- Master template: You are `[ROLE]` · Context `[CONTEXT]` · Task `[TASK]` · Format `[FORMAT]` · where unsure write '[check]'
- 8/10+ prompt → into the library right away
- Clean up monthly; add a "how to use" line for the team
===questions===
Q: Prompt ko template banane ka matlab kya hai? || What does turning a prompt into a template mean?
- Prompt ko chhota karna || Making the prompt shorter
* Har baar badalne wali cheezon ko [VARIABLE] banana || Making the parts that change each time into [VARIABLES]
- Prompt ko English mein likhna || Writing the prompt in English
> Variables bharke same prompt baar-baar use hota hai. || Filling in variables lets the same prompt be reused.

Q: Library mein naya prompt kab jodna chahiye? || When should you add a new prompt to the library?
- Har prompt turant || Every prompt, immediately
* Jab prompt baar-baar achha (8/10+) result de || When a prompt keeps giving good (8/10+) results
- Kabhi nahi || Never
> Sirf tested aur achhe prompts library ki quality banaye rakhte hain. || Only tested, good prompts keep the library's quality high.

Q: Library entry mein "example output" kyun rakhte hain? || Why keep an "example output" in a library entry?
* Taaki pata rahe achha jawab kaisa dikhta hai || So you know what a good answer looks like
- Taaki file badi lage || So the file looks bigger
- AI ko yaad dilane ke liye || To remind the AI
> Example se aap aur aapki team naye output ko compare kar sakte ho. || The example lets you and your team compare new outputs.

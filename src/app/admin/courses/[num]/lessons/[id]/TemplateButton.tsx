"use client";

// Fills an empty lesson textarea with the standard SAMJHO lesson template
// (Teaching Method Playbook), so every writer starts from the same structure.
const TEMPLATE = {
  hi: `## O – Pichhle lesson se 2 sawaal
1. ...
2. ...

## S – Story: ye kyun zaroori hai
Ek real problem ya chhoti story (2-3 line). Pehle 30 second mein pata chale ki ye kaam kyun aayega.

**Is lesson ke baad aap ___ kar paoge.**

## A – Analogy
Naya concept kisi roz ki cheez se jodo. Analogy pehle, definition baad mein.

## M – Chunk 1: ...
Ek chunk = ek idea. Chhote sentences. Table ya steps ka use karo.

| Kya | Kab |
|---|---|
| ... | ... |

## M – Chunk 2: ...
...

## H – Haath se karo
1. **Worked example:** step by step karke dikhao
2. **Aapki baari:** learner khud kare (hint ke saath)

## J – Summary
- Point 1
- Point 2
- Point 3
`,
  en: `## O – 2 questions from the last lesson
1. ...
2. ...

## S – Story: why this matters
A real problem or short story (2-3 lines).

**After this lesson you will be able to ___.**

## A – Analogy
Link the new idea to something everyday. Analogy first, definition later.

## M – Chunk 1: ...
One chunk = one idea. Short sentences.

## M – Chunk 2: ...
...

## H – Hands-on
1. **Worked example:** show it step by step
2. **Your turn:** the learner tries it (with a hint)

## J – Summary
- Point 1
- Point 2
- Point 3
`,
};

export function TemplateButton({ target, lang }: { target: string; lang: "hi" | "en" }) {
  return (
    <button
      type="button"
      className="min-h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-navy"
      onClick={() => {
        const el = document.getElementById(target) as HTMLTextAreaElement | null;
        if (!el) return;
        if (el.value.trim() && !window.confirm("Textbox khaali nahi hai. Template neeche jod dein?")) return;
        el.value = el.value.trim() ? `${el.value.trimEnd()}\n\n${TEMPLATE[lang]}` : TEMPLATE[lang];
        el.focus();
      }}
    >
      SAMJHO template daalo
    </button>
  );
}

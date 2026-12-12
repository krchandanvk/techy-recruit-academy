---
title: ICD-10-CM: structure, conventions aur guidelines
type: text
minutes: 16
free: false
---
===hi===
## S – Story: index se seedha code
Ek coder ne Alphabetic Index mein "diabetes" dekha aur pehla code utha liya. Tabular List mein check nahi kiya, jahan likha tha ki complications (jaise kidney disease) ke saath alag, zyada specific code aur "use additional code" ki zaroorat hai. Audit accuracy 88%: target 95%. Niyam simple tha: index se dhoondho, tabular se pakka karo.

**Is lesson ke baad aap ICD-10-CM code ka structure, Alphabetic Index aur Tabular List, conventions (Excludes1/2, code first, use additional), 7th character, aur outpatient vs inpatient guidelines samjhoge.**

## A – Analogy: dictionary aur encyclopedia
Index ek dictionary jaisa hai: shabd dhoondhne ke liye. Tabular encyclopedia hai: poori jaankari, niyam, chhoot. Dictionary se seedha essay nahi likhte.

## M – Chunk 1: Code ka structure
- 3 se 7 characters; pehla hamesha letter (A-Z, U special use).
- Pehle 3 = **category**; decimal ke baad = etiology, site, severity, laterality.
- Examples: **I10** (essential hypertension), **E11.9** (Type 2 diabetes without complications), **J45.909** (unspecified asthma, uncomplicated).
- **Placeholder "X"** jab 7th character chahiye par beech ke characters na hon.
- **7th character** (injuries mein aam): A = initial encounter, D = subsequent, S = sequela.
- Sabse specific (billable) code tak jao; category akele bill nahi hoti agar sub-codes hon.

## M – Chunk 2: Code dhoondhne ka process
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Chart se main term (condition) nikalo", "kind": "start"},
  {"id": "b", "label": "Alphabetic Index: main term → subterms"},
  {"id": "c", "label": "Tabular List mein code verify"},
  {"id": "d", "label": "Conventions padho: Excludes, code first, use additional"},
  {"id": "e", "label": "Guidelines apply: sequencing, laterality, 7th char"},
  {"id": "f", "label": "Final code (sabse specific)", "kind": "end"}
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

## M – Chunk 3: Conventions
| Convention | Matlab |
|---|---|
| Excludes1 | "Kabhi saath nahi": dono codes ek saath report mat karo |
| Excludes2 | "Yeh condition iska hissa nahi": dono ho to dono code kar sakte ho |
| Code first | Pehle underlying condition ka code |
| Use additional code | Ek aur code jodna zaroori |
| NEC / NOS | Not elsewhere classified / not otherwise specified |
| "With" | Do conditions ka link maana jaata hai (kuch cases, jaise diabetes "with") |

## M – Chunk 4: Main guidelines
- **Outpatient:** "probable, suspected, rule out" diagnoses code **nahi** karte: symptoms / signs code karo.
- **Inpatient (discharge):** uncertain diagnosis ko confirmed ki tarah code kar sakte hain (guideline ke hisaab se).
- **First-listed / principal diagnosis:** visit / admission ka main reason pehle.
- Chronic conditions jo treatment ko affect karein, saath mein code.
- Signs / symptoms jo confirmed diagnosis ka routine hissa hain, alag code nahi.
- ICD-10-CM har saal **1 October** ko update hota hai: saal ka sahi code set use karo.

```callout
{"kind": "remember", "title": "Official Guidelines padho", "body": "CMS / CDC ki 'ICD-10-CM Official Guidelines for Coding and Reporting' free milti hai aur HIPAA ke tahat follow karna zaroori hai. Exam aur job dono mein guidelines hi aakhri niyam hain."}
```

## H – Haath se karo
1. CMS / CDC se current saal ka ICD-10-CM (free) download karo ya kisi free online lookup ka use karo.
2. 15 diagnoses ke codes Index → Tabular process se dhoondho (hypertension, asthma, UTI, GERD, fracture...).
3. 3 Excludes1 aur 2 Excludes2 notes ke examples apni notebook mein likho.
4. 5 injury codes mein 7th character (A / D / S) lagao scenario ke hisaab se.
5. 5 outpatient scenarios: "suspected pneumonia" jaise cases mein kya code hoga, likho.

## J – Summary
- 3-7 characters; category + specificity; placeholder X; 7th character A / D / S.
- Index se dhoondho, Tabular se verify.
- Excludes1 / 2, code first, use additional, NEC / NOS.
- Outpatient: uncertain diagnosis nahi, symptoms code; har saal 1 Oct update.

## O – Aage kya
Ab mini project: 25 practice charts pe ICD-10-CM coding aur accuracy.
===en===
## S – Story: straight from the index
A coder looked up "diabetes" in the Alphabetic Index and took the first code. She didn't check the Tabular List, which said complications (like kidney disease) need a different, more specific code and a "use additional code". Audit accuracy: 88%, against a 95% target. The rule was simple: find it in the index, confirm it in the tabular.

**After this lesson you'll understand ICD-10-CM code structure, the Alphabetic Index and Tabular List, conventions (Excludes1/2, code first, use additional), the 7th character, and outpatient vs inpatient guidelines.**

## A – Analogy: a dictionary and an encyclopedia
The index is like a dictionary: for finding words. The tabular is the encyclopedia: the full information, rules and exceptions. You don't write an essay from the dictionary alone.

## M – Chunk 1: Code structure
- 3 to 7 characters; the first is always a letter (A-Z; U for special use).
- The first 3 = the **category**; after the decimal = etiology, site, severity, laterality.
- Examples: **I10** (essential hypertension), **E11.9** (Type 2 diabetes without complications), **J45.909** (unspecified asthma, uncomplicated).
- **Placeholder "X"** when a 7th character is needed but middle characters are missing.
- **7th character** (common in injuries): A = initial encounter, D = subsequent, S = sequela.
- Go to the most specific (billable) code; a category alone can't be billed if it has sub-codes.

## M – Chunk 2: The process of finding a code
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Pull the main term (condition) from the chart", "kind": "start"},
  {"id": "b", "label": "Alphabetic Index: main term → subterms"},
  {"id": "c", "label": "Verify the code in the Tabular List"},
  {"id": "d", "label": "Read the conventions: Excludes, code first, use additional"},
  {"id": "e", "label": "Apply guidelines: sequencing, laterality, 7th char"},
  {"id": "f", "label": "The final code (most specific)", "kind": "end"}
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

## M – Chunk 3: Conventions
| Convention | Meaning |
|---|---|
| Excludes1 | "Never together": don't report both codes together |
| Excludes2 | "Not part of this condition": if both exist, you can code both |
| Code first | Code the underlying condition first |
| Use additional code | Another code must be added |
| NEC / NOS | Not elsewhere classified / not otherwise specified |
| "With" | A link between two conditions is assumed (in some cases, like diabetes "with") |

## M – Chunk 4: Key guidelines
- **Outpatient:** "probable, suspected, rule out" diagnoses are **not** coded: code the symptoms / signs.
- **Inpatient (at discharge):** an uncertain diagnosis may be coded as if confirmed (per the guideline).
- **First-listed / principal diagnosis:** the main reason for the visit / admission goes first.
- Chronic conditions that affect treatment are coded too.
- Signs / symptoms that are a routine part of a confirmed diagnosis aren't coded separately.
- ICD-10-CM updates every year on **1 October**: use the right year's code set.

```callout
{"kind": "remember", "title": "Read the Official Guidelines", "body": "The CMS / CDC 'ICD-10-CM Official Guidelines for Coding and Reporting' are free and must be followed under HIPAA. In both the exam and the job, the guidelines are the final rule."}
```

## H – Hands-on
1. Download the current year's ICD-10-CM from CMS / CDC (free) or use a free online lookup.
2. Find codes for 15 diagnoses using Index → Tabular (hypertension, asthma, UTI, GERD, a fracture...).
3. Note 3 Excludes1 and 2 Excludes2 examples in your notebook.
4. Add the 7th character (A / D / S) to 5 injury codes based on the scenario.
5. 5 outpatient scenarios: write what you'd code in cases like "suspected pneumonia".

## J – Summary
- 3-7 characters; category + specificity; placeholder X; 7th character A / D / S.
- Find in the index, verify in the tabular.
- Excludes1 / 2, code first, use additional, NEC / NOS.
- Outpatient: no uncertain diagnoses, code symptoms; updated every 1 Oct.

## O – What's next
Now a mini project: ICD-10-CM coding and accuracy on 25 practice charts.
===cheat-hi===
**ICD-10-CM**

- 3-7 characters · pehla letter · category + specificity
- I10 · E11.9 · J45.909 (examples)
- Placeholder X · 7th char: A initial · D subsequent · S sequela
- Index → Tabular verify (hamesha)
- Excludes1 saath nahi · Excludes2 dono ho sakte · code first · use additional
- Outpatient: suspected / rule out nahi → symptoms · update har 1 Oct
===cheat-en===
**ICD-10-CM**

- 3-7 characters · first is a letter · category + specificity
- I10 · E11.9 · J45.909 (examples)
- Placeholder X · 7th char: A initial · D subsequent · S sequela
- Index → verify in the Tabular (always)
- Excludes1 never together · Excludes2 both allowed · code first · use additional
- Outpatient: no suspected / rule-out → symptoms · updated every 1 Oct
===questions===
Q: Index mein code mil gaya. Agla kadam? || You found the code in the Index. Next step?
- Seedha claim pe daal do || Put it straight on the claim
* Tabular List mein verify karo || Verify it in the Tabular List
- Doctor ko call || Call the doctor
> Tabular mein conventions aur zyada specific codes hote hain. || The Tabular has the conventions and more specific codes.

Q: Outpatient chart: "suspected pneumonia, cough aur fever". Kya code karein? || Outpatient chart: "suspected pneumonia, cough and fever". What do you code?
- Pneumonia || Pneumonia
* Cough aur fever (symptoms) || Cough and fever (the symptoms)
- Kuch nahi || Nothing
> Outpatient mein uncertain diagnosis code nahi hota. || Uncertain diagnoses aren't coded in outpatient settings.

Q: Injury code mein 7th character "D" ka matlab? || What does the 7th character "D" mean in an injury code?
- Initial encounter || Initial encounter
* Subsequent encounter || Subsequent encounter
- Sequela || Sequela
> A initial, D subsequent, S sequela. || A initial, D subsequent, S sequela.

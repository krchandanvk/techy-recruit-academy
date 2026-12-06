---
title: Boolean search: AND, OR, NOT se sahi candidates
type: text
minutes: 13
free: false
---
===hi===
## S – Story: 50,000 results se 60 tak
Rahul ne Naukri pe "java" search kiya: 50,000+ profiles. Din bhar scroll, kuch nahi mila. Senior ne ek line likhi: `("java developer" OR "java engineer") AND spring AND microservices NOT tester`. Results 60 rahe, aur zyada tar relevant. Boolean recruiter ka sabse taakatwar hathiyaar hai.

**Is lesson ke baad aap AND, OR, NOT, quotes aur brackets se search string banana, aur Google X-ray search seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Boolean? Yeh toh maths jaisa lagta hai."},
  {"character": "guru", "mood": "explaining", "say": "Bas teen shabd: AND matlab dono, OR matlab koi bhi, NOT matlab yeh nahi."},
  {"character": "chintu", "mood": "surprised", "say": "Bas itna?"},
  {"character": "guru", "mood": "happy", "say": "Plus quotes aur brackets. Inse 1000 ka kachra 50 sahi profiles ban jaata hai."}
 ]
}
```

## A – Analogy: online shopping filters
Phone dhoondhte waqt: brand (Samsung OR Xiaomi) AND 8GB RAM NOT refurbished. Boolean wahi filter hai, bas shabdon mein.

## M – Chunk 1: Operators
| Operator | Matlab | Example | Effect |
|---|---|---|---|
| AND | Dono hone chahiye | java AND spring | Kam, focused results |
| OR | Koi ek bhi | java OR j2ee | Zyada results (synonyms) |
| NOT | Yeh nahi | java NOT tester | Kachra hatao |
| " " | Exact phrase | "data analyst" | Shabd saath mein |
| ( ) | Group | (java OR j2ee) AND spring | Sahi order |

## M – Chunk 2: String banane ka tareeka
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Search brief se must-have skills lo", "kind": "start"},
  {"id": "b", "label": "Har skill ke synonyms socho (OR mein)"},
  {"id": "c", "label": "Groups ko brackets mein, beech mein AND"},
  {"id": "d", "label": "Galat profiles ke shabd NOT mein"},
  {"id": "e", "label": "Test karo, results dekho, string sudhaaro", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Ready strings",
 "body": "Data Analyst: (\"data analyst\" OR \"business analyst\" OR \"MIS analyst\") AND SQL AND (\"power bi\" OR tableau). Sales: (\"inside sales\" OR \"business development\") AND (B2B OR SaaS) NOT intern."
}
```

## M – Chunk 3: Google X-ray search
```mindmap
{
 "center": "X-ray search",
 "branches": [
  {"label": "Kya", "children": ["Google se kisi site ke andar search", "Free, bina premium account"]},
  {"label": "LinkedIn", "children": ["site:linkedin.com/in", "Jaise: \"java developer\" Pune"]},
  {"label": "GitHub", "children": ["site:github.com", "Developers ke projects"]},
  {"label": "Dhyaan", "children": ["Sirf public profiles", "Contact karte waqt respect"]}
 ]
}
```

Example: `site:linkedin.com/in ("react developer" OR "frontend developer") Bengaluru -jobs`. Google mein NOT ke liye minus (-) lagta hai.

## H – Haath se karo
**Worked example.** Brief: Java backend, Spring Boot, Microservices, no testers. String: `("java developer" OR "backend developer") AND ("spring boot" OR spring) AND microservices NOT (tester OR QA)`.

**Aapki baari.**
1. "Digital Marketing Executive, SEO + Google Ads" ke liye string likho.
2. Wahi role Google X-ray se LinkedIn pe Mumbai ke liye likho.
3. Ek string jaanboojh kar bina brackets ke likho aur socho result kaise galat aa sakta hai.

## J – Summary
- AND = dono, OR = koi bhi (synonyms), NOT = hatao.
- Quotes = exact phrase; brackets = group.
- Brief → synonyms → groups → NOT → test aur sudhaar.
- X-ray: site:linkedin.com/in, Google mein minus (-) for NOT.
## O – Aage kya
Agla module: **Naukri sourcing**: Resdex pe search, filters aur shortlisting.
===en===
## S – Story: from 50,000 results to 60
Rahul searched "java" on Naukri: 50,000+ profiles. A full day of scrolling found nothing. His senior wrote one line: `("java developer" OR "java engineer") AND spring AND microservices NOT tester`. 60 results remained, mostly relevant. Boolean is a recruiter's most powerful tool.

**After this lesson you'll build search strings with AND, OR, NOT, quotes and brackets, and use Google X-ray search.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Boolean? Sounds like maths."},
  {"character": "guru", "mood": "explaining", "say": "Just three words: AND means both, OR means any, NOT means exclude."},
  {"character": "chintu", "mood": "surprised", "say": "That's it?"},
  {"character": "guru", "mood": "happy", "say": "Plus quotes and brackets. They turn 1,000 junk results into 50 right profiles."}
 ]
}
```

## A – Analogy: online shopping filters
Shopping for a phone: brand (Samsung OR Xiaomi) AND 8GB RAM NOT refurbished. Boolean is that filter, in words.

## M – Chunk 1: Operators
| Operator | Meaning | Example | Effect |
|---|---|---|---|
| AND | Both must appear | java AND spring | Fewer, focused results |
| OR | Any one | java OR j2ee | More results (synonyms) |
| NOT | Exclude | java NOT tester | Remove junk |
| " " | Exact phrase | "data analyst" | Words together |
| ( ) | Group | (java OR j2ee) AND spring | Correct order |

## M – Chunk 2: How to build a string
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Take must-have skills from the brief", "kind": "start"},
  {"id": "b", "label": "Think of synonyms for each (in OR)"},
  {"id": "c", "label": "Groups in brackets, AND between them"},
  {"id": "d", "label": "Words from wrong profiles in NOT"},
  {"id": "e", "label": "Test, check results, refine", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

```callout
{
 "kind": "example",
 "title": "Ready strings",
 "body": "Data Analyst: (\"data analyst\" OR \"business analyst\" OR \"MIS analyst\") AND SQL AND (\"power bi\" OR tableau). Sales: (\"inside sales\" OR \"business development\") AND (B2B OR SaaS) NOT intern."
}
```

## M – Chunk 3: Google X-ray search
```mindmap
{
 "center": "X-ray search",
 "branches": [
  {"label": "What", "children": ["Search inside a site via Google", "Free, no premium account"]},
  {"label": "LinkedIn", "children": ["site:linkedin.com/in", "e.g. \"java developer\" Pune"]},
  {"label": "GitHub", "children": ["site:github.com", "Developers' projects"]},
  {"label": "Care", "children": ["Public profiles only", "Be respectful when contacting"]}
 ]
}
```

Example: `site:linkedin.com/in ("react developer" OR "frontend developer") Bengaluru -jobs`. In Google, use a minus (-) for NOT.

## H – Hands-on
**Worked example.** Brief: Java backend, Spring Boot, microservices, no testers. String: `("java developer" OR "backend developer") AND ("spring boot" OR spring) AND microservices NOT (tester OR QA)`.

**Your turn.**
1. Write a string for "Digital Marketing Executive, SEO + Google Ads".
2. Write the same role as a Google X-ray on LinkedIn for Mumbai.
3. Write a string without brackets on purpose and think how results could go wrong.

## J – Summary
- AND = both, OR = any (synonyms), NOT = exclude.
- Quotes = exact phrase; brackets = groups.
- Brief → synonyms → groups → NOT → test and refine.
- X-ray: site:linkedin.com/in; in Google use minus (-) for NOT.
## O – What's next
Next module: **Naukri sourcing**: searching Resdex, filters and shortlisting.
===cheat-hi===
**Boolean**

- AND: dono · OR: koi bhi · NOT: hatao
- "exact phrase" · (group)
- (syn1 OR syn2) AND skill NOT junk
- X-ray: site:linkedin.com/in "role" city
- Google mein NOT = -
===cheat-en===
**Boolean**

- AND: both · OR: any · NOT: exclude
- "exact phrase" · (group)
- (syn1 OR syn2) AND skill NOT junk
- X-ray: site:linkedin.com/in "role" city
- In Google NOT = -
===questions===
Q: Synonyms jodne ke liye kaunsa operator? || Which operator adds synonyms?
- AND || AND
* OR || OR
- NOT || NOT
> OR se koi bhi ek shabd match hota hai. || OR matches any one of the words.

Q: "data analyst" quotes mein kyun? || Why put "data analyst" in quotes?
* Exact phrase match ke liye || For an exact phrase match
- Results badhane ke liye || To increase results
- Kuch farak nahi || No difference
> Quotes se dono shabd saath aur isi order mein. || Quotes keep both words together in this order.

Q: LinkedIn profiles Google pe dhoondhne ka operator? || Operator to find LinkedIn profiles on Google?
- linkedin:profile || linkedin:profile
- find:linkedin || find:linkedin
* site:linkedin.com/in || site:linkedin.com/in
> X-ray search site: operator se hota hai. || X-ray search uses the site: operator.

---
title: Usability testing: users ko kaam karte dekho
type: text
minutes: 13
free: false
---
===hi===
## S – Story: "Apply" button kisi ko dikha hi nahi
Team ko lagta tha design perfect hai. Usability test mein 5 mein se 4 users "Apply" button dhoondhte rahe: woh page ke neeche tha aur card jaisa dikh raha tha. 20 minute ke test ne woh dikha diya jo 3 hafte ki meetings mein nahi dikha. Button upar sticky kiya, apply rate 2 guna.

**Is lesson ke baad aap usability test plan karna, tasks likhna, think-aloud moderation, metrics (success, time, errors, SUS), findings ko prioritise karna aur report banana seekhoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Mera design sabko pasand aayega, test ki kya zarurat?"},
  {"character": "guru", "mood": "explaining", "say": "Pasand aana alag, kaam kar paana alag. 5 users ko kaam karte dekho."},
  {"character": "chintu", "mood": "thinking", "say": "Agar woh atke to madad karun?"},
  {"character": "guru", "mood": "happy", "say": "Nahi! Chup reh ke dekho. Wahi to seekhna hai."}
 ]
}
```

## A – Analogy: driving test
Driving test mein instructor gaadi khud nahi chalata; aapko chalate dekhta hai aur galtiyan note karta hai. Usability test mein aap instructor ho: user design "chalata" hai, aap note karte ho.

## M – Chunk 1: Test plan
| Hissa | Example |
|---|---|
| Goal | Kya log 2 minute mein job apply kar paate hain? |
| Participants | 5 freshers (target users), designer ke dost nahi |
| Method | Moderated (Zoom / saamne) ya unmoderated (Maze, Lyssna) |
| Tasks | 3-5 realistic scenarios |
| Metrics | Success, time, errors, satisfaction |

5 users se aksar zyada-tar badi problems dikh jaati hain; test chhote aur baar-baar karo.

## M – Chunk 2: Achhe tasks aur moderation
| Bura task | Achha task (scenario) |
|---|---|
| "Apply button dabao" | "Aap Pune mein frontend internship dhoondh rahe ho. Ek pasand ki job pe apply karo." |
| "Filter use karo" | "Aapko sirf ₹20,000+ stipend wali remote internships dekhni hain." |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Welcome: 'Hum design test kar rahe hain, aapko nahi'", "kind": "start"},
  {"id": "b", "label": "Permission: screen / voice record"},
  {"id": "c", "label": "Task do, 'bolte hue socho' kaho"},
  {"id": "d", "label": "Chup reh ke dekho, notes lo"},
  {"id": "e", "label": "Task ke baad: 'kaisa laga, kya mushkil tha?'"},
  {"id": "f", "label": "End: SUS form, thank you", "kind": "end"}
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
Leading mat karo ("kya aapko yeh button dikha?"); user atke to poochho "aap kya dhoondh rahe ho?".

## M – Chunk 3: Metrics
- **Task success rate:** kitne users ne task bina madad pura kiya (4/5 = 80%).
- **Time on task:** kitna samay.
- **Errors:** galat clicks, dead ends.
- **SUS (System Usability Scale):** 10 sawaal ka standard form, 0-100 score; 68 ke aas-paas average maana jaata hai.
- **Quotes:** "Mujhe laga yeh sirf photo hai" jaise vaakya, report mein bahut asardaar.

## M – Chunk 4: Findings ko prioritise karna
```mindmap
{
 "center": "Finding ko rate karo",
 "branches": [
  {"label": "Critical", "children": ["Task pura hi nahi hua", "Pehle theek karo"]},
  {"label": "Major", "children": ["Bahut der / kai galtiyan"]},
  {"label": "Minor", "children": ["Thodi uljhan, kaam ho gaya"]},
  {"label": "Kitne users", "children": ["5 mein se kitno ko hua"]}
 ]
}
```
| Finding | Users | Severity | Recommendation |
|---|---|---|---|
| Apply button nahi dikha | 4/5 | Critical | Sticky primary button neeche |
| Filter chips samajh nahi aaye | 3/5 | Major | Label + count dikhao |
| "Stipend" shabd confusing | 1/5 | Minor | "Monthly pay" likho |

```callout
{
 "kind": "remember",
 "title": "Users ko dosh nahi, design ko theek karo",
 "body": "Agar user atka to galti design ki hai, user ki nahi. Report mein users ke naam mat likho (P1, P2), recordings sirf team ke andar aur permission ke hisaab se rakho. Theek karne ke baad dobara test karo: kya problem sach mein hati?"
}
```

## H – Hands-on
**Worked example.** Job portal prototype, 5 freshers, 3 tasks (search + filter, apply, check application status). Results: Task 2 success 1/5 → button fix → re-test 5/5, average time 2:40 se 0:55.

**Aapki baari.**
1. Apne prototype ke liye test plan likho: goal, 5 participants, 3 scenario tasks.
2. 5 logon ke saath moderated test karo (think-aloud, permission ke saath).
3. Success, time, errors aur SUS note karo.
4. Findings table (severity ke saath) banao, top 3 fix karo aur 2 logon se re-test.

## J – Summary
- Plan: goal, sahi participants (5), method, tasks, metrics.
- Scenario tasks, think-aloud, chup reh ke dekhna, leading nahi.
- Metrics: success rate, time, errors, SUS, quotes.
- Findings: severity × kitne users → fix → re-test; design ki galti, user ki nahi.
## O – Aage kya
Agla module: **Case studies aur portfolio**.
===en===
## S – Story: nobody saw the "Apply" button
The team thought the design was perfect. In the usability test, 4 out of 5 users kept looking for the "Apply" button: it was at the bottom of the page and looked like a card. A 20-minute test revealed what 3 weeks of meetings hadn't. They made the button sticky, and the apply rate doubled.

**After this lesson you'll be able to plan a usability test, write tasks, moderate with think-aloud, use metrics (success, time, errors, SUS), prioritise findings and write a report.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "happy", "say": "Everyone will love my design; why test?"},
  {"character": "guru", "mood": "explaining", "say": "Liking it and being able to use it are different. Watch 5 users try."},
  {"character": "chintu", "mood": "thinking", "say": "If they get stuck, should I help?"},
  {"character": "guru", "mood": "happy", "say": "No! Stay quiet and watch. That's what you're there to learn."}
 ]
}
```

## A – Analogy: a driving test
In a driving test, the instructor doesn't drive; they watch you drive and note mistakes. In a usability test you're the instructor: the user "drives" the design, and you take notes.

## M – Chunk 1: The test plan
| Part | Example |
|---|---|
| Goal | Can people apply for a job within 2 minutes? |
| Participants | 5 freshers (target users), not the designer's friends |
| Method | Moderated (Zoom / in person) or unmoderated (Maze, Lyssna) |
| Tasks | 3-5 realistic scenarios |
| Metrics | Success, time, errors, satisfaction |

5 users usually reveal most of the big problems; test small and often.

## M – Chunk 2: Good tasks and moderation
| Bad task | Good task (scenario) |
|---|---|
| "Tap the Apply button" | "You're looking for a frontend internship in Pune. Apply for one you like." |
| "Use the filter" | "You only want to see remote internships paying ₹20,000+." |

```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Welcome: 'We're testing the design, not you'", "kind": "start"},
  {"id": "b", "label": "Permission: record screen / voice"},
  {"id": "c", "label": "Give the task, ask them to 'think aloud'"},
  {"id": "d", "label": "Stay quiet, watch, take notes"},
  {"id": "e", "label": "After the task: 'How was it, what was hard?'"},
  {"id": "f", "label": "End: SUS form, thank you", "kind": "end"}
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
Don't lead ("did you see this button?"); if the user is stuck, ask "what are you looking for?".

## M – Chunk 3: Metrics
- **Task success rate:** how many users completed the task without help (4/5 = 80%).
- **Time on task:** how long it took.
- **Errors:** wrong clicks, dead ends.
- **SUS (System Usability Scale):** a standard 10-question form, scored 0-100; around 68 is considered average.
- **Quotes:** lines like "I thought this was just a photo" are very powerful in a report.

## M – Chunk 4: Prioritising findings
```mindmap
{
 "center": "Rate each finding",
 "branches": [
  {"label": "Critical", "children": ["Task not completed", "Fix first"]},
  {"label": "Major", "children": ["Very slow / many errors"]},
  {"label": "Minor", "children": ["A little confusion, task done"]},
  {"label": "How many users", "children": ["How many of the 5 hit it"]}
 ]
}
```
| Finding | Users | Severity | Recommendation |
|---|---|---|---|
| Didn't see the Apply button | 4/5 | Critical | A sticky primary button at the bottom |
| Filter chips not understood | 3/5 | Major | Show labels + counts |
| The word "stipend" confusing | 1/5 | Minor | Write "monthly pay" |

```callout
{
 "kind": "remember",
 "title": "Don't blame users, fix the design",
 "body": "If a user got stuck, the fault is the design's, not the user's. Don't write users' names in reports (P1, P2); keep recordings within the team and per the permission given. After fixing, test again: did the problem really go away?"
}
```

## H – Hands-on
**Worked example.** A job-portal prototype, 5 freshers, 3 tasks (search + filter, apply, check application status). Results: Task 2 success 1/5 → button fix → re-test 5/5, average time from 2:40 to 0:55.

**Your turn.**
1. Write a test plan for your prototype: goal, 5 participants, 3 scenario tasks.
2. Run a moderated test with 5 people (think-aloud, with permission).
3. Note success, time, errors and SUS.
4. Build a findings table (with severity), fix the top 3 and re-test with 2 people.

## J – Summary
- Plan: goal, the right participants (5), method, tasks, metrics.
- Scenario tasks, think-aloud, watching quietly, no leading.
- Metrics: success rate, time, errors, SUS, quotes.
- Findings: severity × how many users → fix → re-test; the design's fault, not the user's.
## O – What's next
Next module: **Case studies and portfolio**.
===cheat-hi===
**Usability testing**

- Goal · 5 target users · moderated / unmoderated
- Scenario tasks · think-aloud · chup raho · leading nahi
- Success % · time · errors · SUS (~68 avg)
- Severity × users → fix → re-test
- Design ki galti, user ki nahi · P1, P2
===cheat-en===
**Usability testing**

- Goal · 5 target users · moderated / unmoderated
- Scenario tasks · think-aloud · stay quiet · no leading
- Success % · time · errors · SUS (~68 avg)
- Severity × users → fix → re-test
- The design's fault, not the user's · P1, P2
===questions===
Q: Test mein user atak gaya. Moderator kya kare? || A user gets stuck in a test. What should the moderator do?
- Turant sahi button bata de || Point to the right button immediately
* Chup reh ke dekhe, ya poochhe "aap kya dhoondh rahe ho?" || Watch quietly, or ask "what are you looking for?"
- Test band kar de || Stop the test
> Atakna hi data hai; madad se finding chhup jaati hai. || Getting stuck is the data; helping hides the finding.

Q: Achha usability task kaisa hota hai? || What does a good usability task look like?
* Realistic scenario, bina button ka naam bataye || A realistic scenario that doesn't name the button
- "Blue button dabao" || "Tap the blue button"
- "Kya design sundar hai?" || "Is the design pretty?"
> Scenario se pata chalta hai user khud raasta dhoondh pata hai ya nahi. || A scenario shows whether users find the way themselves.

Q: 4/5 users task pura nahi kar paaye. Severity? || 4/5 users couldn't complete the task. Severity?
- Minor || Minor
* Critical || Critical
- Koi problem nahi || No problem
> Task fail = sabse pehle theek karo. || Task failure = fix it first.

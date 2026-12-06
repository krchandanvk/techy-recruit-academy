---
title: Testing ke types aur levels
type: text
minutes: 14
free: false
---
===hi===
## S – Story: ek chhota fix, teen naye bug
Developer ne cart page pe ek chhota bug theek kiya: "quantity 0 na ho." Release ke baad pata chala ki isi badlav se checkout ka total galat aa raha hai aur wishlist button kaam nahi kar raha. Kisi ne poore app ka **regression test** nahi chalaya tha, sirf naye fix ko dekha tha. Interview mein yeh sawaal pakka aata hai: smoke, sanity aur regression mein farq kya hai?

**Is lesson ke baad aap testing ke levels (unit se UAT tak), functional aur non-functional testing, aur smoke, sanity, regression ka farq bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Itne saare naam! Smoke, sanity, regression... sab ek jaise lagte hain."},
  {"character": "guru", "mood": "explaining", "say": "Sawaal alag hai. Smoke: build chalne layak hai? Sanity: yeh fix chala? Regression: kuch purana toota toh nahi?"},
  {"character": "priya", "mood": "surprised", "say": "Toh teeno zaroori hain?"},
  {"character": "guru", "mood": "happy", "say": "Haan, alag-alag waqt pe."}
 ]
}
```

## A – Analogy: ghar ki wiring
Electrician pehle har switch alag check karta hai (unit), phir ek kamre ke saare switch saath (integration), phir poora ghar (system), aur aakhir mein maalik khud dekh ke maanta hai (UAT). Naya pankha lagaya toh baaki lights bhi check (regression).

## M – Chunk 1: Testing levels
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Unit: ek function/component (aksar developer)", "kind": "start"},
  {"id": "b", "label": "Integration: do-teen hisse saath (cart + payment)"},
  {"id": "c", "label": "System: poora app, end to end (tester)"},
  {"id": "d", "label": "UAT: client/user maanta hai ki requirement poori", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Functional vs non-functional
```mindmap
{
 "center": "Testing types",
 "branches": [
  {"label": "Functional", "children": ["Feature sahi kaam kare?", "Login, search, checkout"]},
  {"label": "Non-functional", "children": ["Performance (speed, load)", "Security", "Usability", "Compatibility (browser, phone)"]},
  {"label": "Approach", "children": ["Black box: andar ka code nahi dekhte", "White box: code dekh ke", "Grey box: thoda dono"]},
  {"label": "Style", "children": ["Scripted (test cases se)", "Exploratory (khoj ke)", "Ad-hoc"]}
 ]
}
```

Manual tester zyadatar **black box functional** testing karta hai.

## M – Chunk 3: Smoke, sanity, regression, retesting
| Type | Sawaal | Kab | Kitna |
|---|---|---|---|
| Smoke | Naya build chalne layak hai? (app khule, login ho) | Har naye build pe sabse pehle | Chhota, wide |
| Sanity | Yeh khaas fix/feature theek hua? | Chhote badlav ke baad | Chhota, gehra |
| Retesting | Jo bug report kiya, woh fix hua? | Bug fix ke baad | Sirf woh bug |
| Regression | Badlav se purana kuch toota? | Har release se pehle | Bada; automation ke liye best |

```callout
{
 "kind": "tip",
 "title": "Interview line",
 "body": "'Retesting failed test ko dobara chalata hai taaki fix confirm ho; regression testing pass hue purane tests chalata hai taaki koi side-effect na ho.' Yeh ek line se interviewer samajh jaata hai ki aapko concept clear hai."
}
```

## H – Haath se karo
**Worked example.** Food app mein "coupon apply" ka bug fix hua:
- Smoke: app khula, login, restaurant list, cart khula
- Retesting: wahi coupon phir lagao, total sahi?
- Sanity: doosre coupons aur bina coupon ke total
- Regression: payment, order history, refund, notifications

**Aapki baari.**
1. Kisi banking app ke liye unit, integration, system aur UAT ka ek-ek example likho.
2. "Password reset" feature mein fix aaya: smoke, retest, sanity aur regression ki list banao (3-3 points).
3. 4 non-functional tests likho (speed, security, phone/browser, usability).

## J – Summary
- Levels: unit → integration → system → UAT.
- Functional (kya karta hai) vs non-functional (kaise: speed, security, usability).
- Black, white, grey box; scripted vs exploratory.
- Smoke (build theek?), sanity (fix theek?), retesting (wahi bug), regression (kuch toota?).
## O – Aage kya
Agla module: **Test cases aur bug reports**: test likhne ki techniques. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: one small fix, three new bugs
A developer fixed a small bug on the cart page: "quantity must not be 0." After release, it turned out the same change broke the checkout total and the wishlist button. Nobody ran a **regression test** of the whole app; they only looked at the new fix. This interview question always comes up: what's the difference between smoke, sanity and regression?

**After this lesson you'll be able to explain testing levels (unit to UAT), functional vs non-functional testing, and the difference between smoke, sanity and regression.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "So many names! Smoke, sanity, regression... they all sound the same."},
  {"character": "guru", "mood": "explaining", "say": "The question differs. Smoke: is the build usable? Sanity: did this fix work? Regression: did anything old break?"},
  {"character": "priya", "mood": "surprised", "say": "So all three matter?"},
  {"character": "guru", "mood": "happy", "say": "Yes, at different times."}
 ]
}
```

## A – Analogy: house wiring
An electrician first checks each switch alone (unit), then all switches in a room together (integration), then the whole house (system), and finally the owner inspects and accepts it (UAT). Add a new fan, and the other lights get checked too (regression).

## M – Chunk 1: Testing levels
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Unit: one function/component (often developers)", "kind": "start"},
  {"id": "b", "label": "Integration: two or three parts together (cart + payment)"},
  {"id": "c", "label": "System: the whole app, end to end (testers)"},
  {"id": "d", "label": "UAT: the client/user accepts the requirement is met", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

## M – Chunk 2: Functional vs non-functional
```mindmap
{
 "center": "Testing types",
 "branches": [
  {"label": "Functional", "children": ["Does the feature work?", "Login, search, checkout"]},
  {"label": "Non-functional", "children": ["Performance (speed, load)", "Security", "Usability", "Compatibility (browsers, phones)"]},
  {"label": "Approach", "children": ["Black box: code not seen", "White box: based on code", "Grey box: a bit of both"]},
  {"label": "Style", "children": ["Scripted (from test cases)", "Exploratory (investigative)", "Ad-hoc"]}
 ]
}
```

Manual testers mostly do **black-box functional** testing.

## M – Chunk 3: Smoke, sanity, regression, retesting
| Type | Question | When | Size |
|---|---|---|---|
| Smoke | Is the new build usable? (app opens, login works) | First thing on every new build | Small, wide |
| Sanity | Did this specific fix/feature work? | After a small change | Small, deep |
| Retesting | Is the reported bug fixed? | After a bug fix | That bug only |
| Regression | Did the change break anything old? | Before every release | Large; best automated |

```callout
{
 "kind": "tip",
 "title": "Interview line",
 "body": "'Retesting reruns the failed test to confirm the fix; regression testing reruns old passing tests to catch side effects.' That one line tells the interviewer your concepts are clear."
}
```

## H – Hands-on
**Worked example.** A "coupon apply" bug was fixed in a food app:
- Smoke: app opens, login, restaurant list, cart opens
- Retesting: apply the same coupon again; is the total right?
- Sanity: other coupons and totals without a coupon
- Regression: payment, order history, refunds, notifications

**Your turn.**
1. Write one example each of unit, integration, system and UAT testing for a banking app.
2. A "password reset" fix arrives: list smoke, retest, sanity and regression checks (3 points each).
3. Write 4 non-functional tests (speed, security, phone/browser, usability).

## J – Summary
- Levels: unit → integration → system → UAT.
- Functional (what it does) vs non-functional (how: speed, security, usability).
- Black, white, grey box; scripted vs exploratory.
- Smoke (build OK?), sanity (fix OK?), retesting (that bug), regression (anything broken?).
## O – What's next
Next module: **Test cases and bug reports**: techniques for writing tests. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Types + levels**

- Unit → Integration → System → UAT
- Functional · Non-functional (performance, security, usability, compatibility)
- Black · White · Grey box
- Smoke = build theek? · Sanity = fix theek?
- Retest = wahi bug · Regression = kuch purana toota?
===cheat-en===
**Types + levels**

- Unit → Integration → System → UAT
- Functional · Non-functional (performance, security, usability, compatibility)
- Black · White · Grey box
- Smoke = build OK? · Sanity = fix OK?
- Retest = that bug · Regression = anything old broken?
===questions===
Q: Bug fix ke baad pura app check karna ki kuch aur toota toh nahi, kya kehlata hai? || Checking the whole app after a bug fix to ensure nothing else broke is called?
- Smoke testing || Smoke testing
* Regression testing || Regression testing
- UAT || UAT
> Regression purane features pe side-effect pakadta hai. || Regression catches side effects on existing features.

Q: Client/user khud test karke maanta hai ki requirement poori hui. Kaunsa level? || The client/user tests and accepts that requirements are met. Which level?
* UAT || UAT
- Unit || Unit
- Integration || Integration
> User Acceptance Testing aakhri level hai. || User Acceptance Testing is the final level.

Q: Naye build pe sabse pehle chhota check ki app chalne layak hai ya nahi? || The first quick check on a new build that the app is usable at all?
- Regression || Regression
- Retesting || Retesting
* Smoke testing || Smoke testing
> Smoke fail toh aage testing ka fayda nahi, build wapas. || If smoke fails, there's no point testing further; the build goes back.

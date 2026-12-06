---
title: Automation basics: Playwright se pehla test (aur Selenium ka farq)
type: text
minutes: 18
free: false
---
===hi===
## S – Story: har release pe 3 din ka regression
Ek company mein har 2 hafte release hoti thi, aur 3 testers 3 din tak wahi 150 regression tests haath se chalate the. Thak ke kuch steps skip ho jaate, aur bugs live chale jaate. Ek tester ne shaam ko Playwright seekha aur sabse zaroori 40 tests automate kiye. Ab woh 6 minute mein chalte hain, har raat apne aap. Testers ab naye features ki exploratory testing pe dhyan dete hain. Automation tester ki salary manual se aam taur pe zyada hoti hai, isi wajah se.

**Is lesson ke baad aap automation kab karna hai samjhoge, Playwright install karke pehla test likh paoge (locators, actions, assertions), aur Selenium se farq bata paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Automation ke liye toh developer jaisi coding chahiye?"},
  {"character": "guru", "mood": "explaining", "say": "Basic JavaScript kaafi hai shuru ke liye: page kholo, bharo, click karo, check karo."},
  {"character": "priya", "mood": "surprised", "say": "Sab kuch automate kar dein?"},
  {"character": "guru", "mood": "happy", "say": "Nahi. Jo baar-baar chalta hai aur stable hai, wahi. Naya feature pehle haath se."}
 ]
}
```

## A – Analogy: washing machine
Roz ke kapde machine dhoti hai (regression, baar-baar wala kaam). Shaadi ka mehnga lehenga aap haath se dhote ho, dhyan se (naya feature, exploratory). Automation machine hai, tester ki aankh nahi.

## M – Chunk 1: Kya automate karein
```mindmap
{
 "center": "Automate karo?",
 "branches": [
  {"label": "Haan", "children": ["Regression, smoke", "Baar-baar chalne wale", "Stable features", "Bahut saare data sets"]},
  {"label": "Nahi (abhi)", "children": ["Roz badalta UI", "Ek baar ka test", "Look & feel, usability", "CAPTCHA, OTP jaise flows"]},
  {"label": "Tools", "children": ["Playwright (JS/TS, Python, Java, .NET)", "Selenium (purana, bahut common)", "Cypress"]}
 ]
}
```

| | Playwright | Selenium |
|---|---|---|
| Setup | Ek command, browsers saath | Driver/Grid setup alag |
| Waiting | Auto-wait (kam flaky) | Explicit waits khud likhne padte |
| Browsers | Chromium, Firefox, WebKit | Saare major browsers |
| Extra | Codegen, trace viewer, API testing | Bada ecosystem, purane projects mein bahut |

Job market mein dono dikhte hain; concept same hai: locate → act → assert.

## M – Chunk 2: Setup aur pehla test
Node.js install karo, phir:
```
npm init playwright@latest
```
`tests/login.spec.ts`:
```
import { test, expect } from "@playwright/test";

test("standard user login kar sakta hai", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText("Products")).toBeVisible();
});

test("galat password pe error", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("[data-test='error']")).toBeVisible();
});
```
(Yeh practice site ke login page pe hi test username aur password diye hote hain.)

```
npx playwright test          # saare tests
npx playwright test --ui     # visual mode
npx playwright show-report   # HTML report
npx playwright codegen https://www.saucedemo.com/   # click karo, code ban jaata hai
```

## M – Chunk 3: Locators aur achhi aadatein
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "getByRole (button, link, heading) — sabse pehle", "kind": "start"},
  {"id": "b", "label": "getByLabel / getByPlaceholder (forms)"},
  {"id": "c", "label": "getByText"},
  {"id": "d", "label": "getByTestId / data-test attribute"},
  {"id": "e", "label": "CSS/XPath sirf aakhri raasta", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **Assertions:** `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveCount`. Har test ke aakhir mein kuch check zaroor karo.
- **sleep/waitForTimeout avoid:** Playwright khud wait karta hai; fixed wait se tests slow aur flaky.
- **Har test independent:** ek test doosre ke data pe depend na kare.

```callout
{
 "kind": "warning",
 "title": "Kahan automation chalayein",
 "body": "Sirf practice sites ya apni company ke test environment pe. Kisi aur ki website pe automated scripts chalana unki terms ke khilaaf ho sakta hai aur server pe load daalta hai. Asli passwords code mein kabhi mat likho (environment variables use karo)."
}
```

## H – Hands-on
**Worked example.** Upar ke 2 tests + teesra: "product cart mein add karne pe badge 1 dikhe": login → `page.getByRole("button", { name: "Add to cart" }).first().click()` → `expect(page.locator(".shopping_cart_badge")).toHaveText("1")`.

**Aapki baari.**
1. Playwright install karke upar ke 2 tests chalao; HTML report ka screenshot lo.
2. Codegen se cart wala test record karo, phir code ko saaf karo (achhe locators, assertion).
3. 2 aur tests likho: product sort (price low to high) aur logout.

## J – Summary
- Automate: regression, smoke, stable aur repeat tests; naya/badalta UI pehle manual.
- Playwright: `npm init playwright@latest`, `test`, `expect`, `npx playwright test`, codegen.
- Locators: getByRole → label/placeholder → text → test id → CSS/XPath.
- Fixed waits nahi; har test independent; sirf allowed sites pe.
## O – Aage kya
Agla lesson: **Automation framework**: Page Object Model, GitHub aur CI. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: 3 days of regression every release
A company released every 2 weeks, and 3 testers spent 3 days running the same 150 regression tests by hand. Tired, they skipped steps, and bugs went live. One tester learned Playwright in the evenings and automated the 40 most important tests. Now they run in 6 minutes, automatically every night. The testers now focus on exploratory testing of new features. That's also why automation testers usually earn more than manual testers.

**After this lesson you'll understand when to automate, install Playwright and write your first test (locators, actions, assertions), and explain how it differs from Selenium.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Doesn't automation need developer-level coding?"},
  {"character": "guru", "mood": "explaining", "say": "Basic JavaScript is enough to start: open the page, fill, click, check."},
  {"character": "priya", "mood": "surprised", "say": "Should we automate everything?"},
  {"character": "guru", "mood": "happy", "say": "No. Only what runs repeatedly and is stable. New features go manual first."}
 ]
}
```

## A – Analogy: a washing machine
Everyday clothes go in the machine (regression, repetitive work). An expensive wedding lehenga you wash by hand, carefully (new features, exploratory). Automation is the machine, not the tester's eye.

## M – Chunk 1: What to automate
```mindmap
{
 "center": "Automate it?",
 "branches": [
  {"label": "Yes", "children": ["Regression, smoke", "Tests run repeatedly", "Stable features", "Many data sets"]},
  {"label": "Not yet", "children": ["A UI that changes daily", "One-off tests", "Look & feel, usability", "CAPTCHA, OTP flows"]},
  {"label": "Tools", "children": ["Playwright (JS/TS, Python, Java, .NET)", "Selenium (older, very common)", "Cypress"]}
 ]
}
```

| | Playwright | Selenium |
|---|---|---|
| Setup | One command, browsers included | Separate driver/Grid setup |
| Waiting | Auto-wait (less flaky) | You write explicit waits |
| Browsers | Chromium, Firefox, WebKit | All major browsers |
| Extras | Codegen, trace viewer, API testing | Huge ecosystem, common in older projects |

Both appear in the job market; the concept is the same: locate → act → assert.

## M – Chunk 2: Setup and first test
Install Node.js, then:
```
npm init playwright@latest
```
`tests/login.spec.ts`:
```
import { test, expect } from "@playwright/test";

test("standard user can log in", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText("Products")).toBeVisible();
});

test("error on wrong password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("[data-test='error']")).toBeVisible();
});
```
(The practice site lists these test usernames and the password on its own login page.)

```
npx playwright test          # all tests
npx playwright test --ui     # visual mode
npx playwright show-report   # HTML report
npx playwright codegen https://www.saucedemo.com/   # click around and code is generated
```

## M – Chunk 3: Locators and good habits
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "getByRole (button, link, heading) — first choice", "kind": "start"},
  {"id": "b", "label": "getByLabel / getByPlaceholder (forms)"},
  {"id": "c", "label": "getByText"},
  {"id": "d", "label": "getByTestId / data-test attribute"},
  {"id": "e", "label": "CSS/XPath only as a last resort", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

- **Assertions:** `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveCount`. Always check something at the end of each test.
- **Avoid sleep/waitForTimeout:** Playwright waits by itself; fixed waits make tests slow and flaky.
- **Independent tests:** no test should depend on another's data.

```callout
{
 "kind": "warning",
 "title": "Where to run automation",
 "body": "Only on practice sites or your company's test environment. Running automated scripts against someone else's website may break their terms and loads their servers. Never write real passwords in code (use environment variables)."
}
```

## H – Hands-on
**Worked example.** The 2 tests above + a third: "adding a product shows cart badge 1": log in → `page.getByRole("button", { name: "Add to cart" }).first().click()` → `expect(page.locator(".shopping_cart_badge")).toHaveText("1")`.

**Your turn.**
1. Install Playwright and run the 2 tests above; screenshot the HTML report.
2. Record the cart test with codegen, then clean up the code (good locators, an assertion).
3. Write 2 more tests: product sorting (price low to high) and logout.

## J – Summary
- Automate: regression, smoke, stable and repeated tests; new/changing UI goes manual first.
- Playwright: `npm init playwright@latest`, `test`, `expect`, `npx playwright test`, codegen.
- Locators: getByRole → label/placeholder → text → test id → CSS/XPath.
- No fixed waits; independent tests; only permitted sites.
## O – What's next
Next lesson: **Automation frameworks**: Page Object Model, GitHub and CI. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Playwright**

- Automate: regression · smoke · stable · repeat
- npm init playwright@latest · npx playwright test · --ui · codegen
- Locate → Act → Assert
- getByRole > getByLabel/Placeholder > getByText > testId > CSS/XPath
- expect: toBeVisible · toHaveText · toHaveURL
- Fixed sleep nahi · tests independent
===cheat-en===
**Playwright**

- Automate: regression · smoke · stable · repeated
- npm init playwright@latest · npx playwright test · --ui · codegen
- Locate → Act → Assert
- getByRole > getByLabel/Placeholder > getByText > testId > CSS/XPath
- expect: toBeVisible · toHaveText · toHaveURL
- No fixed sleeps · independent tests
===questions===
Q: Automation ke liye sabse achha candidate kaunsa test hai? || Which test is the best candidate for automation?
* Har release pe chalne wala stable regression test || A stable regression test run every release
- Roz badalne wale naye UI ka test || A test of a new UI that changes daily
- Ek baar ka exploratory test || A one-off exploratory test
> Baar-baar aur stable = automation ka sabse zyada fayda. || Repeated and stable = the most value from automation.

Q: Playwright mein button dhoondhne ka recommended locator? || The recommended Playwright locator for a button?
- XPath //div[3]/button || XPath //div[3]/button
* getByRole("button", { name: "Login" }) || getByRole("button", { name: "Login" })
- waitForTimeout(5000) || waitForTimeout(5000)
> Role-based locators user jaise dekhte hain aur kam toot-te hain. || Role-based locators match how users see the page and break less.

Q: Tests mein fixed sleep (5 second wait) kyun avoid karna chahiye? || Why avoid fixed sleeps (a 5-second wait) in tests?
- Playwright sleep support nahi karta || Playwright doesn't support sleep
* Tests slow aur flaky hote hain; Playwright khud auto-wait karta hai || Tests become slow and flaky; Playwright auto-waits
- Isse report nahi banti || No report is produced
> Auto-wait element taiyaar hote hi aage badhta hai. || Auto-wait proceeds as soon as the element is ready.

---
title: Automation framework: Page Object Model, GitHub aur CI
type: text
minutes: 16
free: false
---
===hi===
## S – Story: ek button ka naam badla, 60 tests toote
Ek team ke 60 tests mein login button ka locator `page.locator("#login-btn")` 60 jagah copy-paste tha. Developer ne id badal di, aur raat ko 60 tests fail. Theek karne mein poora din gaya. Doosri team ne **Page Object Model** use kiya tha: login page ka saara code ek file mein. Wahi badlav ek line mein theek. Framework ka matlab hai **tests ko maintain karna aasaan banana**.

**Is lesson ke baad aap Page Object Model se tests organise kar paoge, code GitHub pe daal paoge, aur GitHub Actions se har push pe tests apne aap chala paoge.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Test chal raha hai, kaafi hai na?"},
  {"character": "guru", "mood": "explaining", "say": "Aaj chal raha hai. 100 tests aur 6 mahine baad bhi aasaani se chale, uske liye dhaancha chahiye."},
  {"character": "chintu", "mood": "surprised", "say": "Dhaancha matlab?"},
  {"character": "guru", "mood": "happy", "say": "Page objects, saaf folders, test data alag, aur CI jo khud chalaye."}
 ]
}
```

## A – Analogy: TV ka remote
Aap remote pe "Volume +" dabate ho; andar circuit kaise kaam karta hai, nahi sochte. Page object page ka remote hai: test bolta hai `loginPage.login(user, pass)`, andar ke locators page object sambhalta hai.

## M – Chunk 1: Page Object Model
`pages/LoginPage.ts`:
```
import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}
  async open() { await this.page.goto("https://www.saucedemo.com/"); }
  async login(user: string, pass: string) {
    await this.page.getByPlaceholder("Username").fill(user);
    await this.page.getByPlaceholder("Password").fill(pass);
    await this.page.getByRole("button", { name: "Login" }).click();
  }
  async expectError() { await expect(this.page.locator("[data-test='error']")).toBeVisible(); }
}
```
`tests/login.spec.ts`:
```
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("galat password pe error", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("standard_user", "wrong");
  await login.expectError();
});
```

## M – Chunk 2: Framework ka dhaancha
```mindmap
{
 "center": "Framework",
 "branches": [
  {"label": "pages/", "children": ["Har page ka class", "Locators + actions"]},
  {"label": "tests/", "children": ["Sirf test logic", "Saaf naam"]},
  {"label": "test-data/", "children": ["JSON/CSV", "Data-driven tests"]},
  {"label": "Config", "children": ["playwright.config.ts", "baseURL, browsers, retries", "Secrets env variables mein"]}
 ]
}
```

**Data-driven:** ek test, kai data:
```
for (const user of ["locked_out_user", "problem_user"]) {
  test(`login check: ${user}`, async ({ page }) => { /* ... */ });
}
```

## M – Chunk 3: GitHub aur CI
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "git init → commit → GitHub repo pe push", "kind": "start"},
  {"id": "b", "label": ".github/workflows/playwright.yml"},
  {"id": "c", "label": "Har push/PR pe GitHub Actions tests chalata hai"},
  {"id": "d", "label": "Fail ho toh merge rokna; HTML report artifact", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

`npm init playwright@latest` aksar GitHub Actions workflow file khud bana deta hai (setup ke waqt option aata hai). Basic workflow: checkout code → Node install → `npm ci` → `npx playwright install --with-deps` → `npx playwright test` → report upload.

```callout
{
 "kind": "warning",
 "title": "GitHub pe secrets nahi",
 "body": "Passwords, API tokens, .env file kabhi commit mat karo. GitHub repo Settings → Secrets mein rakho aur workflow mein env variable ki tarah lo. Public repo mein galti se secret gaya toh turant badlo."
}
```

**README** zaroor likho: project kya test karta hai, kaise chalayein, report kaise dekhein. Interviewer pehle README padhta hai.

## H – Hands-on
**Worked example.** Repo `saucedemo-playwright`: `pages/LoginPage.ts`, `pages/InventoryPage.ts`, `pages/CartPage.ts`; `tests/login.spec.ts` (4 tests), `tests/cart.spec.ts` (3 tests); `test-data/users.json`; GitHub Actions har push pe green tick.

**Aapki baari.**
1. Pichhle lesson ke tests ko LoginPage aur InventoryPage page objects mein badlo.
2. Ek data-driven test likho (3 users ke liye).
3. GitHub pe public repo banao, push karo, aur GitHub Actions workflow se tests chalwao; green run ka screenshot lo.
4. README likho (kya, kaise chalayein, screenshot).

## J – Summary
- POM: har page ka class (locators + actions); tests mein sirf logic.
- Folders: pages, tests, test-data, config; data-driven tests.
- GitHub + Actions: har push pe tests, fail pe report.
- Secrets kabhi commit nahi; README zaroor.
## O – Aage kya
Agla module: **AI testing tools aur QA career**. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: one button renamed, 60 tests broken
A team's 60 tests had the login button locator `page.locator("#login-btn")` copy-pasted in 60 places. A developer changed the id, and 60 tests failed overnight. Fixing them took a whole day. Another team used the **Page Object Model**: all login page code in one file. The same change was fixed in one line. A framework means **making tests easy to maintain**.

**After this lesson you'll be able to organise tests with the Page Object Model, put the code on GitHub, and run tests automatically on every push with GitHub Actions.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The test runs. Isn't that enough?"},
  {"character": "guru", "mood": "explaining", "say": "It runs today. For 100 tests to still run easily 6 months from now, you need structure."},
  {"character": "chintu", "mood": "surprised", "say": "What structure?"},
  {"character": "guru", "mood": "happy", "say": "Page objects, clean folders, separate test data, and CI that runs them for you."}
 ]
}
```

## A – Analogy: a TV remote
You press "Volume +" on the remote without thinking about the circuits inside. A page object is the page's remote: the test says `loginPage.login(user, pass)`, and the page object handles the locators inside.

## M – Chunk 1: The Page Object Model
`pages/LoginPage.ts`:
```
import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}
  async open() { await this.page.goto("https://www.saucedemo.com/"); }
  async login(user: string, pass: string) {
    await this.page.getByPlaceholder("Username").fill(user);
    await this.page.getByPlaceholder("Password").fill(pass);
    await this.page.getByRole("button", { name: "Login" }).click();
  }
  async expectError() { await expect(this.page.locator("[data-test='error']")).toBeVisible(); }
}
```
`tests/login.spec.ts`:
```
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("error on wrong password", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("standard_user", "wrong");
  await login.expectError();
});
```

## M – Chunk 2: Framework structure
```mindmap
{
 "center": "Framework",
 "branches": [
  {"label": "pages/", "children": ["A class per page", "Locators + actions"]},
  {"label": "tests/", "children": ["Test logic only", "Clear names"]},
  {"label": "test-data/", "children": ["JSON/CSV", "Data-driven tests"]},
  {"label": "Config", "children": ["playwright.config.ts", "baseURL, browsers, retries", "Secrets in env variables"]}
 ]
}
```

**Data-driven:** one test, many data sets:
```
for (const user of ["locked_out_user", "problem_user"]) {
  test(`login check: ${user}`, async ({ page }) => { /* ... */ });
}
```

## M – Chunk 3: GitHub and CI
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "git init → commit → push to a GitHub repo", "kind": "start"},
  {"id": "b", "label": ".github/workflows/playwright.yml"},
  {"id": "c", "label": "GitHub Actions runs tests on every push/PR"},
  {"id": "d", "label": "Block merges on failure; HTML report as an artifact", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"}
 ]
}
```

`npm init playwright@latest` usually offers to create a GitHub Actions workflow file during setup. A basic workflow: check out code → install Node → `npm ci` → `npx playwright install --with-deps` → `npx playwright test` → upload the report.

```callout
{
 "kind": "warning",
 "title": "No secrets on GitHub",
 "body": "Never commit passwords, API tokens or .env files. Store them in the repo's Settings → Secrets and read them as env variables in the workflow. If a secret slips into a public repo, change it immediately."
}
```

Always write a **README**: what the project tests, how to run it, how to view the report. Interviewers read the README first.

## H – Hands-on
**Worked example.** Repo `saucedemo-playwright`: `pages/LoginPage.ts`, `pages/InventoryPage.ts`, `pages/CartPage.ts`; `tests/login.spec.ts` (4 tests), `tests/cart.spec.ts` (3 tests); `test-data/users.json`; a green tick from GitHub Actions on every push.

**Your turn.**
1. Refactor the previous lesson's tests into LoginPage and InventoryPage page objects.
2. Write one data-driven test (for 3 users).
3. Create a public GitHub repo, push, and run the tests with a GitHub Actions workflow; screenshot a green run.
4. Write a README (what, how to run, a screenshot).

## J – Summary
- POM: a class per page (locators + actions); tests hold only logic.
- Folders: pages, tests, test-data, config; data-driven tests.
- GitHub + Actions: tests on every push, reports on failure.
- Never commit secrets; always write a README.
## O – What's next
Next module: **AI testing tools and the QA career**. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**Framework**

- POM: pages/ (locators + actions) · tests/ (logic)
- test-data/ · data-driven loops
- playwright.config.ts: baseURL, browsers, retries
- GitHub Actions: push pe tests, report artifact
- Secrets: repo Secrets / env, commit kabhi nahi
- README zaroor
===cheat-en===
**Framework**

- POM: pages/ (locators + actions) · tests/ (logic)
- test-data/ · data-driven loops
- playwright.config.ts: baseURL, browsers, retries
- GitHub Actions: tests on push, report artifact
- Secrets: repo Secrets / env, never committed
- Always a README
===questions===
Q: Page Object Model ka main fayda? || The main benefit of the Page Object Model?
* Locator badle toh ek hi jagah theek karna padta hai || When a locator changes, you fix it in one place
- Tests tez chalte hain || Tests run faster
- Report rangeen hoti hai || Reports are colourful
> Page ka code ek class mein; tests saaf aur maintainable. || Page code lives in one class; tests stay clean and maintainable.

Q: Har push pe tests apne aap chalane ke liye kya use karte hain? || What runs tests automatically on every push?
- Excel macro || An Excel macro
* CI, jaise GitHub Actions || CI, such as GitHub Actions
- Manual testing || Manual testing
> CI pipeline har badlav pe tests chalati hai. || A CI pipeline runs tests on every change.

Q: Test account ka password kahan rakhna chahiye? || Where should a test account's password be kept?
- Code mein seedha || Directly in the code
- README mein || In the README
* Environment variable / GitHub Secrets mein || In an environment variable / GitHub Secrets
> Secrets code mein commit nahi hote. || Secrets are never committed to code.

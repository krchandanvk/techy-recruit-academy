---
title: Capstone: e-commerce site ka test suite (50 test cases + automation on GitHub)
type: task
minutes: 300
free: false
---
===hi===
## S – Project ka goal
Yeh course ka final project hai aur QA interview ka sabse mazboot saboot. Aap ek **practice e-commerce site** ka poora test suite banaoge: test plan, 50 manual test cases, bug reports, API tests, SQL practice, aur Playwright automation GitHub pe CI ke saath.

## H – Kya karna hai
1. **Site:** saucedemo.com (UI) aur API ke liye jsonplaceholder.typicode.com ya automationexercise.com ki API list. Sirf practice sites.
2. **Test plan (1-2 page):** scope (login, products, sort, cart, checkout, logout), out of scope, approach (manual + API + automation), environment, entry/exit criteria, risks.
3. **50 test cases (Google Sheet):** positive, negative, boundary; har ek ka ID, title, steps, data, expected, actual, status, priority; requirement/feature column (traceability).
4. **Execution + bugs:** saare tests chalao; practice site ke "problem" users se kam se kam 5 bug reports (severity, priority, screenshot).
5. **JIRA/Trello board:** stories aur bugs ka board, ek screenshot.
6. **API tests (Postman):** 8 requests ki collection, har ek mein 2+ assertions; collection export (JSON) aur runner screenshot.
7. **SQL:** ek chhota `users`/`orders` practice database bana ke 5 verification queries (count, group, duplicate, JOIN, LEFT JOIN missing).
8. **Automation (GitHub):** Playwright + Page Object Model, kam se kam 10 tests (login, sort, add/remove cart, checkout form validation, logout), ek data-driven test, GitHub Actions green run, README.
9. **Test summary report:** kitne tests, pass/fail, bugs by severity, risks, recommendation (release ready?).

## J – Submit karne se pehle check
- Kya 50 test cases mein negative aur boundary dono hain, aur har ek feature se linked hai?
- Kya bug reports reproduce karne layak hain (steps, environment, screenshot)?
- Kya GitHub repo mein POM, README aur green CI run hai, aur koi password/secret commit nahi hua?
- Kya saara kaam sirf practice sites pe hua?

Ek Google Doc mein saare links (sheet, board, Postman export, SQL, GitHub repo, summary) daalke link neeche submit karo. Resume line: "Built a 50-case manual test suite, Postman API collection and Playwright (POM + GitHub Actions) automation for a demo e-commerce site."
===en===
## S – Project goal
This is the course's final project and your strongest proof in QA interviews. You'll build a complete test suite for a **practice e-commerce site**: a test plan, 50 manual test cases, bug reports, API tests, SQL practice, and Playwright automation on GitHub with CI.

## H – What to do
1. **Site:** saucedemo.com (UI), and for APIs jsonplaceholder.typicode.com or automationexercise.com's API list. Practice sites only.
2. **Test plan (1-2 pages):** scope (login, products, sorting, cart, checkout, logout), out of scope, approach (manual + API + automation), environment, entry/exit criteria, risks.
3. **50 test cases (Google Sheet):** positive, negative, boundary; each with ID, title, steps, data, expected, actual, status, priority; a requirement/feature column (traceability).
4. **Execution + bugs:** run every test; at least 5 bug reports from the practice site's "problem" users (severity, priority, screenshot).
5. **JIRA/Trello board:** a board of stories and bugs, with one screenshot.
6. **API tests (Postman):** a collection of 8 requests, each with 2+ assertions; export the collection (JSON) and screenshot the runner.
7. **SQL:** build a small `users`/`orders` practice database and write 5 verification queries (count, group, duplicates, JOIN, LEFT JOIN for missing data).
8. **Automation (GitHub):** Playwright + Page Object Model, at least 10 tests (login, sorting, add/remove from cart, checkout form validation, logout), one data-driven test, a green GitHub Actions run, a README.
9. **Test summary report:** how many tests, pass/fail, bugs by severity, risks, recommendation (ready to release?).

## J – Check before you submit
- Do the 50 test cases include both negative and boundary tests, each linked to a feature?
- Are the bug reports reproducible (steps, environment, screenshot)?
- Does the GitHub repo have POM, a README and a green CI run, with no password/secret committed?
- Was all the work done on practice sites only?

Put all the links (sheet, board, Postman export, SQL, GitHub repo, summary) in one Google Doc and submit its link below. Resume line: "Built a 50-case manual test suite, Postman API collection and Playwright (POM + GitHub Actions) automation for a demo e-commerce site."

---
title: Mini project: demo e-commerce site ka login aur cart test karo
type: task
minutes: 90
free: false
---
===hi===
## S – Project ka goal
Ab asli tester ki tarah kaam karoge. Ek **public practice website** (jo khaas testing seekhne ke liye bani hai) ke login aur cart feature ke test cases likhoge, unhe chalaoge, aur jo bugs ya ajeeb behaviour mile unke professional bug reports banaoge.

## H – Kya karna hai
1. Practice site chuno (dono testing practice ke liye banayi gayi hain):
   - saucedemo.com (login page pe test usernames diye hote hain, jaise standard_user aur problem_user)
   - automationexercise.com
   Sirf yahi practice sites use karo, kisi asli company ki website pe "testing" mat karo.
2. **Test plan (half page):** kya test karoge (login, product list, cart), kya nahi, browser/device, timeline.
3. **Test cases (Google Sheet, kam se kam 20):**
   - Login: valid, invalid password, khaali fields, locked user, logout
   - Cart: add, remove, quantity, cart badge count, cart refresh ke baad, checkout form validation
   - Boundary aur negative tests zaroor (lamba naam, khaali pincode/zip, special characters)
   - Format: ID, title, precondition, steps, data, expected, actual, status, priority
4. **Execution:** saare tests chalao, actual result aur Pass/Fail bharo.
5. **Bug reports (kam se kam 3):** practice site ke "problem" users se jaan-boojh ke bugs milte hain. Har bug ke liye: title, environment, steps, expected, actual, severity, priority, screenshot.
6. **Summary (5 line):** kitne tests, kitne pass/fail, top 3 risk.

## J – Submit karne se pehle check
- Kya har test case ek hi cheez check karta hai aur steps koi bhi chala sakta hai?
- Kya negative aur boundary tests shaamil hain?
- Kya har bug report ka title saaf hai aur screenshot laga hai?
- Kya kahin asli password ya personal data nahi likha (sirf site ke diye test users)?

Sheet aur doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo.
===en===
## S – Project goal
Now you'll work like a real tester. You'll write test cases for the login and cart features of a **public practice website** (built specifically for learning testing), run them, and write professional bug reports for any bugs or odd behaviour you find.

## H – What to do
1. Pick a practice site (both are built for testing practice):
   - saucedemo.com (the login page lists test usernames such as standard_user and problem_user)
   - automationexercise.com
   Use only these practice sites; never "test" a real company's website.
2. **Test plan (half a page):** what you'll test (login, product list, cart), what you won't, browser/device, timeline.
3. **Test cases (Google Sheet, at least 20):**
   - Login: valid, wrong password, empty fields, locked user, logout
   - Cart: add, remove, quantity, cart badge count, cart after refresh, checkout form validation
   - Include boundary and negative tests (long names, empty postcode/zip, special characters)
   - Format: ID, title, precondition, steps, data, expected, actual, status, priority
4. **Execution:** run every test and fill in the actual result and Pass/Fail.
5. **Bug reports (at least 3):** the practice site's "problem" users deliberately show bugs. For each bug: title, environment, steps, expected, actual, severity, priority, screenshot.
6. **Summary (5 lines):** how many tests, how many passed/failed, top 3 risks.

## J – Check before you submit
- Does each test case check one thing, with steps anyone can run?
- Are negative and boundary tests included?
- Does every bug report have a clear title and a screenshot?
- Is no real password or personal data written anywhere (only the site's test users)?

Set the sheet and doc sharing to "Anyone with the link" and submit the link below.

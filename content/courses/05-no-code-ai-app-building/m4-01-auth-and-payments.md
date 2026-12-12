---
title: Auth aur payments: login aur paisa
type: text
minutes: 14
free: false
---
===hi===
## S – Story: "payment successful" par paisa nahi aaya
Ek course app mein "Pay" button ke baad success page pe hi course unlock ho jaata tha. Kuch users ne payment beech mein cancel kiya, phir seedha success page ka URL khola: course free mein. Fix: unlock tabhi jab Razorpay webhook / server verification bataye ki payment sach mein capture hua. Payment ka sach server se aata hai, browser se nahi.

**Is lesson ke baad aap sign up / login, roles, password aur social login, Razorpay / Stripe payments, webhooks, subscriptions aur legal pages samjhoge.**

## A – Analogy: cinema hall ka gate
Ticket counter (payment) pe paisa diya, gate pe (server) ticket scan hua, tab andar. Agar gate wala sirf "maine paise diye" sunke andar jaane de, to sab free mein dekhenge.

## M – Chunk 1: Authentication aur roles
| Cheez | Kya |
|---|---|
| Sign up / login | Email + password, OTP, Google login |
| Email verification | Fake accounts kam |
| Roles | student / teacher / admin: kaun kya dekhe |
| Password reset | Built-in flow use karo |
| Privacy rules | Role + user ke hisaab se data |
Har platform ka built-in auth use karo (Bubble user system, Supabase Auth, Firebase Auth): khud ka password system mat banao.

## M – Chunk 2: Payment flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "User 'Buy' dabata hai", "kind": "start"},
  {"id": "b", "label": "Server pe order banta hai (amount DB se)"},
  {"id": "c", "label": "Razorpay / Stripe checkout"},
  {"id": "d", "label": "Webhook / signature verify (server)"},
  {"id": "e", "label": "DB mein paid + access unlock", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- Amount hamesha server / database se, browser se nahi.
- **Webhook:** payment gateway aapke server ko batata hai ki paisa aaya; signature verify karo.
- India: **Razorpay**, Cashfree, PhonePe PG (UPI, cards); international: Stripe. Bubble / FlutterFlow ke plugins ya Make / n8n se webhook.

```callout
{"kind": "warning", "title": "Test mode pehle", "body": "Har gateway ka test mode aur test cards / UPI hote hain. Poora flow (success, fail, cancel, refund) test mode mein chalao. Live mode ke liye KYC, website pe policies aur GST details chahiye."}
```

## M – Chunk 3: Subscriptions aur pricing
- One-time vs monthly / yearly subscription.
- Free trial / freemium: kitna free, kab paid.
- Subscription status DB mein (active, cancelled, expired) aur webhook se update.
- Invoice / receipt email; GST registered ho to GST invoice.

## M – Chunk 4: Legal aur trust
```mindmap
{
 "center": "Launch se pehle pages",
 "branches": [
  {"label": "Privacy Policy", "children": ["Kya data, kyun, kab tak"]},
  {"label": "Terms", "children": ["Use ke niyam"]},
  {"label": "Refund / cancellation", "children": ["Gateway KYC ke liye zaroori"]},
  {"label": "Contact", "children": ["Email, phone, address"]}
 ]
}
```
India ka DPDP Act: consent aur data delete karne ka option. Payment gateways bhi ye pages maangte hain.

## H – Hands-on
1. Apne app mein sign up / login / logout aur password reset lagao.
2. 2 roles (user, admin) aur unke privacy rules banao.
3. Razorpay / Stripe test mode account banao aur ek "Buy" flow jodo.
4. Webhook / verification se hi access unlock karo; success page URL seedha khol ke test karo ki unlock nahi hota.
5. Privacy, Terms, Refund, Contact pages ka draft banao.

## J – Summary
- Built-in auth, email verification, roles, privacy rules.
- Payment: server pe amount, checkout, webhook / signature verify, phir unlock.
- Test mode pehle; subscriptions aur status DB mein.
- Legal pages: privacy, terms, refund, contact; DPDP consent.

## O – Aage kya
App ready hai. Ab launch: domain, testing, users tak pahunchna.
===en===
## S – Story: "payment successful" but no money arrived
In a course app, the course unlocked on the success page right after the "Pay" button. Some users cancelled the payment midway, then opened the success page URL directly: a free course. The fix: unlock only when the Razorpay webhook / server verification confirms the payment was actually captured. The truth about a payment comes from the server, not the browser.

**After this lesson you'll understand sign-up / login, roles, passwords and social login, Razorpay / Stripe payments, webhooks, subscriptions and legal pages.**

## A – Analogy: the cinema gate
You pay at the ticket counter (payment), the ticket is scanned at the gate (the server), then you go in. If the gatekeeper let people in just for saying "I paid", everyone would watch for free.

## M – Chunk 1: Authentication and roles
| Thing | What |
|---|---|
| Sign up / login | Email + password, OTP, Google login |
| Email verification | Fewer fake accounts |
| Roles | student / teacher / admin: who sees what |
| Password reset | Use the built-in flow |
| Privacy rules | Data by role + user |
Use each platform's built-in auth (Bubble's user system, Supabase Auth, Firebase Auth): don't build your own password system.

## M – Chunk 2: The payment flow
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "The user clicks 'Buy'", "kind": "start"},
  {"id": "b", "label": "An order is created on the server (amount from the DB)"},
  {"id": "c", "label": "Razorpay / Stripe checkout"},
  {"id": "d", "label": "Webhook / signature verification (server)"},
  {"id": "e", "label": "Marked paid in the DB + access unlocked", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```
- The amount always comes from the server / database, never the browser.
- **Webhook:** the payment gateway tells your server the money arrived; verify the signature.
- India: **Razorpay**, Cashfree, PhonePe PG (UPI, cards); international: Stripe. Via Bubble / FlutterFlow plugins or webhooks through Make / n8n.

```callout
{"kind": "warning", "title": "Test mode first", "body": "Every gateway has a test mode with test cards / UPI. Run the whole flow (success, failure, cancel, refund) in test mode. Going live needs KYC, policies on the website and GST details."}
```

## M – Chunk 3: Subscriptions and pricing
- One-time vs a monthly / yearly subscription.
- Free trial / freemium: how much is free, when it becomes paid.
- Subscription status in the DB (active, cancelled, expired), updated by webhooks.
- An invoice / receipt email; a GST invoice if you're GST-registered.

## M – Chunk 4: Legal and trust
```mindmap
{
 "center": "Pages before launch",
 "branches": [
  {"label": "Privacy Policy", "children": ["What data, why, how long"]},
  {"label": "Terms", "children": ["Rules of use"]},
  {"label": "Refund / cancellation", "children": ["Needed for gateway KYC"]},
  {"label": "Contact", "children": ["Email, phone, address"]}
 ]
}
```
India's DPDP Act: consent and an option to delete data. Payment gateways also require these pages.

## H – Hands-on
1. Add sign up / login / logout and password reset to your app.
2. Create 2 roles (user, admin) and their privacy rules.
3. Create a Razorpay / Stripe test-mode account and add a "Buy" flow.
4. Unlock access only through the webhook / verification; open the success page URL directly to check it doesn't unlock.
5. Draft Privacy, Terms, Refund and Contact pages.

## J – Summary
- Built-in auth, email verification, roles, privacy rules.
- Payments: the amount on the server, checkout, webhook / signature verification, then unlock.
- Test mode first; subscriptions and status in the DB.
- Legal pages: privacy, terms, refund, contact; DPDP consent.

## O – What's next
The app is ready. Now the launch: domain, testing, reaching users.
===cheat-hi===
**Auth aur payments**

- Built-in auth (Bubble, Supabase Auth, Firebase) · roles · privacy rules
- Amount server / DB se, browser se nahi
- Checkout → webhook / signature verify → unlock
- Razorpay / Cashfree (India) · Stripe (international) · test mode pehle
- Subscription status DB mein · GST invoice
- Privacy · Terms · Refund · Contact · DPDP consent
===cheat-en===
**Auth and payments**

- Built-in auth (Bubble, Supabase Auth, Firebase) · roles · privacy rules
- Amount from the server / DB, never the browser
- Checkout → webhook / signature verification → unlock
- Razorpay / Cashfree (India) · Stripe (international) · test mode first
- Subscription status in the DB · GST invoices
- Privacy · Terms · Refund · Contact · DPDP consent
===questions===
Q: Course kab unlock karna chahiye? || When should a course be unlocked?
- Success page khulte hi || As soon as the success page opens
* Server pe payment verify (webhook / signature) hone ke baad || After the payment is verified on the server (webhook / signature)
- User ke kehne pe || When the user says so
> Browser pe bharosa nahi; server verification hi sach. || Don't trust the browser; server verification is the truth.

Q: Payment ka amount kahan se aana chahiye? || Where should the payment amount come from?
* Server / database se || From the server / database
- Browser ke form se || From the browser form
- URL se || From the URL
> Browser ka amount koi bhi badal sakta hai. || Anyone can change an amount in the browser.

Q: Live payments se pehle kya karein? || What should you do before live payments?
- Seedha live || Go straight live
* Test mode mein success, fail, cancel, refund sab test || Test success, failure, cancel and refund in test mode
- Sirf design check || Only check the design
> Test mode mein galti ka paisa nahi lagta. || Mistakes cost nothing in test mode.

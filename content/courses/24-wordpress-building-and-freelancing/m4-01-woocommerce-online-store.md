---
title: WooCommerce: online store banana
type: text
minutes: 16
free: false
---
===hi===
## S – Story: Instagram DM se online store tak
Meera handmade earrings Instagram DM pe bechti thi. Har order pe 15 message: price, size, address, UPI screenshot. Ek din usne WooCommerce store banaya: products, photos, price, cart, UPI/card payment gateway, aur order confirmation email. Ab customer khud order karta, payment hota, aur Meera ko sirf pack karna hota. Mahine ke orders 40 se 150.

**Is lesson ke baad aap WooCommerce set up kar paoge, products (simple/variable) jod paoge, payment, shipping aur GST settings samjhoge, aur order flow chala paoge.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Online store banana bahut mushkil hoga na?"},
  {"character": "guru", "mood": "explaining", "say": "WooCommerce plugin WordPress ko store bana deta hai: products, cart, checkout, orders."},
  {"character": "priya", "mood": "surprised", "say": "Payment kaise aayega?"},
  {"character": "guru", "mood": "happy", "say": "Razorpay, PhonePe, Cashfree jaise gateways ke plugins. UPI, card sab."}
 ]
}
```

## A – Analogy: kirana dukaan ka digital roop
Shelf pe saaman (products), tokri (cart), counter pe billing (checkout), paise (payment gateway), aur register (orders). WooCommerce yahi sab website pe karta hai.

## M – Chunk 1: Setup aur products
- Plugins → Add New → **WooCommerce** → setup wizard: store address, currency (INR), industry.
- Pages apne aap: Shop, Cart, Checkout, My Account.

| Product type | Kab | Example |
|---|---|---|
| Simple | Ek hi version | Ek book |
| Variable | Size/color options | T-shirt S/M/L, Red/Blue |
| Digital/downloadable | File bechna | E-book PDF |
| Grouped / External | Set ya doosri site pe | Gift combo, affiliate |

Har product: naam, achhi description (fayde), price, sale price, SKU, stock, 3-5 photos, category.

## M – Chunk 2: Payment, shipping, tax
```mindmap
{
 "center": "Checkout setup",
 "branches": [
  {"label": "Payment", "children": ["Razorpay / Cashfree / PhonePe plugins", "UPI, cards, netbanking", "COD (option)"]},
  {"label": "Shipping", "children": ["Zones: city, state, India", "Flat rate / free above ₹X", "Shiprocket jaise integrations"]},
  {"label": "Tax", "children": ["GST rates (CA se confirm)", "Prices incl./excl. tax", "Invoice plugin"]},
  {"label": "Emails", "children": ["Order confirmation", "Shipped, delivered", "Admin ko naya order"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Payment aur legal",
 "body": "Payment gateway account client ke business naam/KYC pe banta hai, aapke naam pe nahi. GST rate aur invoice ke niyam client ke CA se confirm karwao. Refund, shipping aur terms pages store pe zaroori hain."
}
```

## M – Chunk 3: Order flow aur testing
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Customer: product → cart → checkout", "kind": "start"},
  {"id": "b", "label": "Payment gateway: payment success"},
  {"id": "c", "label": "Order status: Processing (email dono ko)"},
  {"id": "d", "label": "Pack + ship → Completed (tracking email)"},
  {"id": "e", "label": "Refund/cancel ho toh status update", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Live se pehle gateway ke **test mode** mein test order karo, emails check karo, mobile checkout check karo. Store ke liye hosting thoda achha chahiye (WooCommerce bhaari hota hai).

## H – Hands-on
**Worked example.** T-shirt store: variable product "Logo Tee" (sizes S-XL, colors Black/White), ₹699, sale ₹549, stock per variation; shipping: Pune free, baaki India ₹60, ₹999 se upar free; payment: Razorpay (test mode) + COD; GST: client ke CA ke hisaab se.

**Aapki baari.**
1. Practice site pe WooCommerce install karo, 3 simple + 1 variable product banao.
2. 2 shipping zones aur ek "free shipping above ₹X" rule banao.
3. "Cash on delivery" on karke ek test order poora karo aur order emails dekho.

## J – Summary
- WooCommerce = products + cart + checkout + orders; setup wizard, INR.
- Product types: simple, variable, digital, grouped/external.
- Payment gateways client ke naam pe; shipping zones; GST CA se confirm; legal pages.
- Test mode mein order flow test, phir live.
## O – Aage kya
Agla module: **WordPress SEO**: Google pe dikhna. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: from Instagram DMs to an online store
Meera sold handmade earrings through Instagram DMs. Every order meant 15 messages: price, size, address, UPI screenshot. One day she built a WooCommerce store: products, photos, prices, a cart, a UPI/card payment gateway and order confirmation emails. Now customers order themselves, payment happens, and Meera only packs. Monthly orders went from 40 to 150.

**After this lesson you'll be able to set up WooCommerce, add products (simple/variable), understand payment, shipping and GST settings, and run the order flow.**

```comic
{
 "panels": [
  {"character": "priya", "mood": "thinking", "say": "Building an online store must be really hard?"},
  {"character": "guru", "mood": "explaining", "say": "The WooCommerce plugin turns WordPress into a store: products, cart, checkout, orders."},
  {"character": "priya", "mood": "surprised", "say": "How does payment come in?"},
  {"character": "guru", "mood": "happy", "say": "Gateway plugins like Razorpay, PhonePe, Cashfree. UPI, cards, everything."}
 ]
}
```

## A – Analogy: a kirana shop gone digital
Goods on shelves (products), a basket (cart), billing at the counter (checkout), money (payment gateway) and the register (orders). WooCommerce does all of this on a website.

## M – Chunk 1: Setup and products
- Plugins → Add New → **WooCommerce** → setup wizard: store address, currency (INR), industry.
- Pages are created automatically: Shop, Cart, Checkout, My Account.

| Product type | When | Example |
|---|---|---|
| Simple | One version | A book |
| Variable | Size/colour options | T-shirt S/M/L, Red/Blue |
| Digital/downloadable | Selling a file | An e-book PDF |
| Grouped / External | A set, or sold elsewhere | Gift combo, affiliate |

Each product: name, a good description (benefits), price, sale price, SKU, stock, 3-5 photos, category.

## M – Chunk 2: Payment, shipping, tax
```mindmap
{
 "center": "Checkout setup",
 "branches": [
  {"label": "Payment", "children": ["Razorpay / Cashfree / PhonePe plugins", "UPI, cards, netbanking", "COD (optional)"]},
  {"label": "Shipping", "children": ["Zones: city, state, India", "Flat rate / free above ₹X", "Integrations like Shiprocket"]},
  {"label": "Tax", "children": ["GST rates (confirm with a CA)", "Prices incl./excl. tax", "Invoice plugin"]},
  {"label": "Emails", "children": ["Order confirmation", "Shipped, delivered", "New order to admin"]}
 ]
}
```

```callout
{
 "kind": "warning",
 "title": "Payments and legal",
 "body": "The payment gateway account is opened in the client's business name/KYC, not yours. Have the client's CA confirm GST rates and invoice rules. Refund, shipping and terms pages are required on a store."
}
```

## M – Chunk 3: Order flow and testing
```flowchart
{
 "direction": "down",
 "nodes": [
  {"id": "a", "label": "Customer: product → cart → checkout", "kind": "start"},
  {"id": "b", "label": "Payment gateway: payment succeeds"},
  {"id": "c", "label": "Order status: Processing (emails to both)"},
  {"id": "d", "label": "Pack + ship → Completed (tracking email)"},
  {"id": "e", "label": "Refund/cancel → update status", "kind": "end"}
 ],
 "edges": [
  {"from": "a", "to": "b"},
  {"from": "b", "to": "c"},
  {"from": "c", "to": "d"},
  {"from": "d", "to": "e"}
 ]
}
```

Before going live, place test orders in the gateway's **test mode**, check the emails, and check checkout on mobile. Stores need somewhat better hosting (WooCommerce is heavier).

## H – Hands-on
**Worked example.** A T-shirt store: variable product "Logo Tee" (sizes S-XL, colours Black/White), ₹699, sale ₹549, stock per variation; shipping: free in Pune, ₹60 elsewhere in India, free above ₹999; payment: Razorpay (test mode) + COD; GST as the client's CA advises.

**Your turn.**
1. Install WooCommerce on your practice site and create 3 simple + 1 variable product.
2. Set up 2 shipping zones and a "free shipping above ₹X" rule.
3. Turn on "Cash on delivery", complete a test order, and look at the order emails.

## J – Summary
- WooCommerce = products + cart + checkout + orders; setup wizard, INR.
- Product types: simple, variable, digital, grouped/external.
- Payment gateways in the client's name; shipping zones; GST confirmed by a CA; legal pages.
- Test the order flow in test mode, then go live.
## O – What's next
Next module: **WordPress SEO**: showing up on Google. This lesson's questions will show up in your revision cards tomorrow.
===cheat-hi===
**WooCommerce**

- Shop · Cart · Checkout · My Account
- Simple · Variable · Digital · Grouped/External
- Gateway (Razorpay/Cashfree/PhonePe) client ke naam pe
- Shipping zones · free above ₹X
- GST CA se · refund/terms pages
- Test mode → live
===cheat-en===
**WooCommerce**

- Shop · Cart · Checkout · My Account
- Simple · Variable · Digital · Grouped/External
- Gateway (Razorpay/Cashfree/PhonePe) in the client's name
- Shipping zones · free above ₹X
- GST via a CA · refund/terms pages
- Test mode → live
===questions===
Q: T-shirt jismein size aur color options hain, kaunsa product type? || A T-shirt with size and colour options is which product type?
- Simple || Simple
* Variable || Variable
- External || External
> Options wale products variable hote hain. || Products with options are variable.

Q: Client ke store ka payment gateway account kiske naam pe banna chahiye? || Whose name should the client store's payment gateway account be in?
* Client ke business ke naam/KYC pe || The client's business name/KYC
- Freelancer ke || The freelancer's
- Hosting company ke || The hosting company's
> Paise aur KYC client ke business ke hain. || The money and KYC belong to the client's business.

Q: Store live karne se pehle orders kaise test karein? || How do you test orders before a store goes live?
- Asli customers se || With real customers
* Payment gateway ke test mode mein test order || A test order in the gateway's test mode
- Test ki zaroorat nahi || No testing needed
> Test mode mein asli paise nahi katte, flow check ho jaata hai. || Test mode checks the flow without real money.

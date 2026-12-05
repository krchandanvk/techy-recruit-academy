---
title: Paisa India kaise aata hai, aur tax ka basic
type: text
minutes: 15
free: false
---
===hi===
## S – Story: "$1,000 kamaye, par haath mein kitne?"
Ankit ne 6 mahine mein Upwork se $1,000 kamaye. Usne socha ₹85,000 milenge. Asal mein platform fee, withdrawal charge aur exchange rate ke baad lagbhag ₹76,000 aaye. Saal ke end mein usse yeh bhi pata chala ki yeh income ITR mein dikhani padti hai. Ek CA dost ne 30 minute mein samjhaya, aur ab Ankit har payment ka record ek sheet mein rakhta hai.

**Is lesson ke baad aap samjhoge ki platform se paisa bank tak kaise aata hai, kaun se record rakhne hain, aur freelancing income pe tax ka basic dhaancha kya hai.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "Bahar se paisa aaya hai, toh India mein tax nahi lagega na?"},
  {"character": "guru", "mood": "explaining", "say": "India mein rehke kamaya toh woh aapki income hai, ITR mein dikhegi."},
  {"character": "chintu", "mood": "surprised", "say": "Aur GST?"},
  {"character": "guru", "mood": "happy", "say": "Uska bhi niyam hai. Aaj basic samajh lo, details CA se confirm karna."}
 ]
}
```

## A – Analogy: dukaan ka galla aur bahi-khaata
Dukaandaar galle mein paisa daalta hai, par saath mein bahi-khaata bhi likhta hai: kab, kisse, kitna. Saal ke end mein wahi khaata tax bharne mein kaam aata hai. Freelancer ka bahi-khaata ek simple sheet aur bank ke records hain.

## M – Chunk 1: Platform se bank tak
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "c", "label": "Client payment (USD)", "kind": "start"},
  {"id": "f", "label": "Platform fee kaati"},
  {"id": "h", "label": "Clearance / security period"},
  {"id": "w", "label": "Withdraw: bank, Payoneer ya PayPal"},
  {"id": "b", "label": "INR aapke bank mein", "kind": "end"}
 ],
 "edges": [
  {"from": "c", "to": "f"},
  {"from": "f", "to": "h"},
  {"from": "h", "to": "w"},
  {"from": "w", "to": "b"}
 ]
}
```

- **Withdrawal ke tareeke:** platform ke hisaab se seedha Indian bank, Payoneer ya PayPal. Har ek ka charge, minimum aur samay alag hai; platform ke "Get paid" page pe dekho.
- **Exchange rate:** har tareeke ka rate alag hota hai. Ek-do baar chhoti withdrawal karke compare karo ki kisme zyada INR aata hai.
- **Purpose code / remittance details:** bank kabhi poochta hai ki paisa kis cheez ka hai. Freelance services ka sahi purpose chuno.
- **Record:** har inward payment ka bank advice ya FIRC/FIRA (foreign remittance certificate) sambhal ke rakho. Tax aur GST mein yahi saboot hai.

```callout
{
 "kind": "warning",
 "title": "Account aur KYC aapke naam pe",
 "body": "Payout account hamesha apne naam aur PAN se jude bank/Payoneer/PayPal ka rakho. Kisi aur ka account use karna platform rules aur KYC dono ke khilaaf hai."
}
```

## M – Chunk 2: Income tax ka basic
- India mein rehke freelancing se kamaya paisa aapki **business/profession income** hai, chahe client videsh mein ho. ITR mein dikhana hota hai.
- **Presumptive scheme:** kuch "specified professions" (jaise technical consultancy, design jaise kuch kaam) ke liye ek scheme hai jismein gross receipts ka 50% income maana jaata hai, ek limit tak. Yeh pehle Income-tax Act 1961 ka **section 44ADA** tha; 1 April 2026 se naye **Income-tax Act, 2025** mein yeh **section 58** mein hai. Aapka kaam is list mein aata hai ya nahi, yeh CA se confirm karo.
- Saal mein tax zyada banta ho toh **advance tax** kisht mein bharna padta hai.
- Kharche (laptop, internet, software) ka record rakho; scheme ke hisaab se yeh kaam aa sakta hai.

## M – Chunk 3: GST ka basic
| Situation | Aam niyam |
|---|---|
| Saari billing (India + videsh) saal mein ₹20 lakh se kam (kuch special category states mein ₹10 lakh) | GST registration aam taur pe zaroori nahi |
| Billing limit se upar | Registration zaroori, chahe saare client videsh mein hon |
| Registered ho aur client videsh mein | Service export "zero-rated" hai; har saal **LUT** file karke bina GST ke invoice |

Limit gin'ne mein **India aur videsh dono** ki billing judti hai. Niyam badalte rehte hain, isliye registration ka faisla CA ke saath karo.

## H – Haath se karo
**Worked example (payment tracker):**

| Date | Platform | Client | Gross (USD) | Fee (USD) | Received (INR) | Bank ref / FIRA |
|---|---|---|---|---|---|---|
| 12 Mar | Upwork | Client A | 200 | 20 | 15,380 | ref no. |

Saal ke end mein yeh sheet CA ko do: total receipts, kharche aur records ek jagah.

**Aapki baari.**
1. Apne platform ka "Get paid" page kholo aur withdrawal ke tareeke, charge aur minimum note karo.
2. Upar jaisi payment tracker sheet banao.
3. Apne kaam ke liye 3 sawaal likho jo aap CA se poochoge (scheme, GST, advance tax).

## J – Summary
- Fee + withdrawal charge + exchange rate ke baad hi asli kamai pata chalti hai.
- Har payment ka record aur FIRC/FIRA sambhalo.
- India mein rehke kamaya = ITR mein income. Presumptive scheme (ab section 58) apne kaam ke liye CA se confirm karo.
- GST: saari billing ₹20 lakh se upar toh registration; export pe LUT se zero-rated.
- Yeh general jaankari hai, tax advice nahi.
## O – Aage kya
Agla: **Capstone project**, aapka "first client plan": live profile, 10 proposals ka review, pricing aur 30 din ka plan ek jagah. Revision cards mein is lesson ke sawaal kal aayenge.
===en===
## S – Story: "I earned $1,000, but how much did I get?"
Ankit earned $1,000 on Upwork in 6 months. He expected ₹85,000. After the platform fee, withdrawal charges and the exchange rate, about ₹76,000 actually arrived. At year end he also learned this income has to be shown in his ITR. A CA friend explained it in 30 minutes, and now Ankit keeps a record of every payment in a sheet.

**After this lesson you'll understand how money moves from the platform to your bank, which records to keep, and the basic structure of tax on freelance income.**

```comic
{
 "panels": [
  {"character": "chintu", "mood": "thinking", "say": "The money came from abroad, so there's no tax in India, right?"},
  {"character": "guru", "mood": "explaining", "say": "If you earned it while living in India, it's your income and goes in your ITR."},
  {"character": "chintu", "mood": "surprised", "say": "And GST?"},
  {"character": "guru", "mood": "happy", "say": "There are rules for that too. Learn the basics today, confirm the details with a CA."}
 ]
}
```

## A – Analogy: the shop till and the ledger
A shopkeeper puts money in the till but also writes a ledger: when, from whom, how much. At year end that ledger is what's used to pay tax. A freelancer's ledger is a simple sheet plus bank records.

## M – Chunk 1: From platform to bank
```flowchart
{
 "direction": "right",
 "animate": true,
 "nodes": [
  {"id": "c", "label": "Client payment (USD)", "kind": "start"},
  {"id": "f", "label": "Platform fee deducted"},
  {"id": "h", "label": "Clearance / security period"},
  {"id": "w", "label": "Withdraw: bank, Payoneer or PayPal"},
  {"id": "b", "label": "INR in your bank", "kind": "end"}
 ],
 "edges": [
  {"from": "c", "to": "f"},
  {"from": "f", "to": "h"},
  {"from": "h", "to": "w"},
  {"from": "w", "to": "b"}
 ]
}
```

- **Withdrawal methods:** depending on the platform, direct to an Indian bank, Payoneer or PayPal. Each has its own charge, minimum and timing; check the platform's "Get paid" page.
- **Exchange rate:** each method's rate differs. Try one or two small withdrawals and compare which gives more INR.
- **Purpose code / remittance details:** your bank may ask what the money is for. Choose the correct purpose for freelance services.
- **Records:** keep the bank advice or FIRC/FIRA (foreign remittance certificate) for every inward payment. That's your proof for tax and GST.

```callout
{
 "kind": "warning",
 "title": "Account and KYC in your own name",
 "body": "Always use a payout bank/Payoneer/PayPal account in your own name, linked to your PAN. Using someone else's account breaks platform rules and KYC."
}
```

## M – Chunk 2: Income tax basics
- Money earned from freelancing while living in India is your **business/profession income**, even if the client is abroad. It goes in your ITR.
- **Presumptive scheme:** for certain "specified professions" (such as technical consultancy and some design work) there's a scheme where 50% of gross receipts is treated as income, up to a limit. This was **section 44ADA** of the Income-tax Act 1961; from 1 April 2026 it sits in **section 58** of the new **Income-tax Act, 2025**. Confirm with a CA whether your work is on that list.
- If your tax for the year is higher, you pay **advance tax** in instalments.
- Keep records of expenses (laptop, internet, software); depending on the scheme they may count.

## M – Chunk 3: GST basics
| Situation | General rule |
|---|---|
| Total billing (India + abroad) under ₹20 lakh a year (₹10 lakh in some special category states) | GST registration usually not required |
| Billing above the limit | Registration required, even if all clients are abroad |
| Registered, with clients abroad | Service exports are "zero-rated"; file an **LUT** each year and invoice without GST |

When counting the limit, billing from **India and abroad** is added together. Rules change, so decide on registration with a CA.

## H – Hands-on
**Worked example (payment tracker):**

| Date | Platform | Client | Gross (USD) | Fee (USD) | Received (INR) | Bank ref / FIRA |
|---|---|---|---|---|---|---|
| 12 Mar | Upwork | Client A | 200 | 20 | 15,380 | ref no. |

At year end give this sheet to your CA: total receipts, expenses and records in one place.

**Your turn.**
1. Open your platform's "Get paid" page and note the withdrawal methods, charges and minimums.
2. Make a payment tracker sheet like the one above.
3. Write 3 questions about your work to ask a CA (scheme, GST, advance tax).

## J – Summary
- Real earnings show only after fees, withdrawal charges and the exchange rate.
- Keep a record and FIRC/FIRA for every payment.
- Earned while living in India = income in your ITR. Confirm the presumptive scheme (now section 58) for your work with a CA.
- GST: register if total billing is above ₹20 lakh; exports are zero-rated with an LUT.
- This is general information, not tax advice.
## O – What's next
Next: **Capstone project**, your "first client plan": live profile, a review of 10 proposals, pricing and a 30-day plan in one place. This lesson's questions come back in tomorrow's revision cards.
===cheat-hi===
**Paisa + tax basics**

- Asli kamai = gross − platform fee − withdrawal charge (exchange rate dekho)
- Har payment: bank advice / FIRC-FIRA sambhalo
- Payout account apne naam + PAN se
- Income tax: ITR mein dikhao; presumptive (pehle 44ADA, ab section 58) CA se confirm
- GST: India + videsh billing ₹20 lakh se upar → registration; export pe LUT
- General jaankari, tax advice nahi
===cheat-en===
**Money + tax basics**

- Real earnings = gross − platform fee − withdrawal charge (watch the exchange rate)
- Every payment: keep the bank advice / FIRC-FIRA
- Payout account in your own name + PAN
- Income tax: show it in your ITR; presumptive scheme (was 44ADA, now section 58) confirm with a CA
- GST: India + abroad billing above ₹20 lakh → register; exports via LUT
- General information, not tax advice
===questions===
Q: India mein rehke videshi client se kamaya paisa tax ke liye kya hai? || For tax, what is money earned from a foreign client while living in India?
- Tax-free, kyunki paisa bahar se aaya || Tax-free, because it came from abroad
* Aapki income, jo ITR mein dikhani hai || Your income, to be shown in your ITR
- Sirf client ka tax || Only the client's tax
> India mein rehke freelancing income aapki business/profession income hai. || Freelance income earned while living in India is your business/profession income.

Q: GST registration ki limit gin'te waqt kaunsi billing judti hai? || Which billing counts towards the GST registration limit?
- Sirf Indian clients ki || Only Indian clients
- Sirf videshi clients ki || Only foreign clients
* India aur videsh dono ki total billing || Total billing from India and abroad
> Limit aggregate turnover pe hai, jismein export bhi shamil hai. || The limit is on aggregate turnover, which includes exports.

Q: Har payment ka kaunsa record sambhalna sabse zaroori hai? || Which record of each payment matters most?
* Bank advice ya FIRC/FIRA aur ek payment tracker sheet || The bank advice or FIRC/FIRA and a payment tracker sheet
- Sirf client ka chat || Only the client chat
- Kuch nahi, platform rakh lega || Nothing, the platform keeps it
> Tax aur GST mein inward remittance ka saboot yahi records hain. || These records are your proof of inward remittance for tax and GST.

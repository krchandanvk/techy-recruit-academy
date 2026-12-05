---
title: Chart chunna aur insight likhna, AI ke saath
type: text
minutes: 10
free: false
---
===hi===
## O – Pichhle lesson se
1. AI chat mein kaun sa data kabhi paste nahi karna?
2. Analysis ke final number kahan se aate hain?

## S – Story: 12 tabs ki report, koi nahi padhta
Ankit har hafte 12 tabs ki Excel report bhejta tha. Manager ka reply hamesha same: "Short mein batao, kya important hai?" Ankit ne seekha ki ek sahi chart aur 3 line ka insight, 12 tabs se zyada kaam karta hai.

**Is lesson ke baad aap data ke liye sahi chart chun paoge aur AI se 3 line ka saaf insight likhwa paoge.**

## A – Analogy: chart ek photo hai, insight uska caption
Photo dekhte hi samajh aata hai kya ho raha hai. Caption batata hai **kyun zaroori hai**. Bina caption ki photo pe log andaaza lagate hain; bina photo ka caption bhaari lagta hai. Dono saath chahiye.

## M – Chunk 1: Kaunsa chart kab
| Aap kya dikhana chahte ho | Chart |
|---|---|
| Time ke saath badlav (mahine ke sales) | Line chart |
| Cheezon ki tulna (region-wise sales) | Bar / column chart |
| Hissa (kis product ka kitna share), 5 se kam parts | Pie chart |
| Do cheezon ka rishta (ad kharch vs leads) | Scatter chart |

Shak ho toh AI se poochho: "Mere paas region aur mahine-wise sales hai. Manager ko trend dikhana hai. Kaunsa chart sahi rahega aur kyun?"

## M – Chunk 2: Insight = kya hua + kyun matter karta hai + ab kya
Achha insight 3 hisson ka hota hai:
1. **Kya hua:** "North ki sales 3 mahine se gir rahi hai (₹12L → ₹8L)."
2. **Kyun matter karta hai:** "Ye total sales ka 30% hai."
3. **Ab kya:** "North team ke saath is hafte review rakhein."

AI se likhwane ke liye **apne pivot ke numbers** do:

> Ye mere pivot ke numbers hain: North Oct 12L, Nov 10L, Dec 8L; South Oct 9L, Nov 10L, Dec 11L. Manager ke liye 3 line ka insight likho: kya hua, kyun matter karta hai, kya karna chahiye. Sirf in numbers ka use karo.

"Sirf in numbers ka use karo" likhna zaroori hai, warna AI apni taraf se number jod sakta hai.

## H – Haath se karo
**Worked example.** Upar wale North/South numbers ek sheet mein daalo, line chart banao, aur upar wala prompt chalao. AI ka insight padh ke check karo: kya har number sheet se match karta hai?

**Aapki baari.** Apne kaam ka koi chhota data lo (ya pichhle lesson ki nakli sheet), sahi chart chuno, aur 3-part insight AI se likhwao. Phir khud ek line badlo jo aapko zyada sahi lage.

## J – Summary
- Line = time, Bar = tulna, Pie = hissa (kam parts), Scatter = rishta.
- Insight = kya hua + kyun matter karta hai + ab kya.
- AI ko apne number do aur bolo "sirf in numbers ka use karo"; phir match karo.
===en===
## O – From the last lesson
1. What data should you never paste into an AI chat?
2. Where do the final analysis numbers come from?

## S – Story: a 12-tab report nobody reads
Every week Ankit sent a 12-tab Excel report. His manager always replied: "Just tell me what matters." Ankit learned that one right chart and a 3-line insight do more than 12 tabs.

**After this lesson you will be able to pick the right chart for your data and get a clear 3-line insight written with AI.**

## A – Analogy: a chart is a photo, the insight is its caption
A photo shows what's happening at a glance. The caption says **why it matters**. Without a caption people guess; without a photo the caption feels heavy. You need both.

## M – Chunk 1: Which chart when
| What you want to show | Chart |
|---|---|
| Change over time (monthly sales) | Line chart |
| Comparing things (sales by region) | Bar / column chart |
| Share of a whole, under 5 parts | Pie chart |
| Relationship between two things (ad spend vs leads) | Scatter chart |

In doubt, ask the AI: "I have sales by region and month. I want to show my manager the trend. Which chart fits and why?"

## M – Chunk 2: Insight = what happened + why it matters + what next
A good insight has 3 parts:
1. **What happened:** "North sales have fallen for 3 months (₹12L → ₹8L)."
2. **Why it matters:** "North is 30% of total sales."
3. **What next:** "Hold a review with the North team this week."

To have AI write it, give it **your pivot's numbers**:

> These are my pivot numbers: North Oct 12L, Nov 10L, Dec 8L; South Oct 9L, Nov 10L, Dec 11L. Write a 3-line insight for my manager: what happened, why it matters, what to do. Use only these numbers.

"Use only these numbers" matters; otherwise the AI may add numbers of its own.

## H – Hands-on
**Worked example.** Put the North/South numbers above in a sheet, make a line chart and run the prompt. Check the insight: does every number match the sheet?

**Your turn.** Take a small dataset from your work (or the fake sheet from the last lesson), choose the right chart and have the AI write a 3-part insight. Then rewrite one line yourself so it sounds right to you.

## J – Summary
- Line = time, Bar = comparison, Pie = share (few parts), Scatter = relationship.
- Insight = what happened + why it matters + what next.
- Give the AI your numbers and say "use only these numbers"; then check they match.
===cheat-hi===
**Chart:** Line = time · Bar = tulna · Pie = hissa (5 se kam parts) · Scatter = rishta

**Insight (3 line):** Kya hua → Kyun matter karta hai → Ab kya

Prompt: "[apne pivot ke numbers] … 3 line ka insight likho … **sirf in numbers ka use karo**" → har number sheet se milao
===cheat-en===
**Chart:** Line = time · Bar = comparison · Pie = share (under 5 parts) · Scatter = relationship

**Insight (3 lines):** What happened → Why it matters → What next

Prompt: "[your pivot numbers] … write a 3-line insight … **use only these numbers**" → match every number to the sheet
===questions===
Q: 12 mahine ki sales ka trend dikhana hai. Kaunsa chart sahi hai? || You want to show a 12-month sales trend. Which chart?
* Line chart || Line chart
- Pie chart || Pie chart
- Scatter chart || Scatter chart
> Time ke saath badlav line chart mein sabse saaf dikhta hai. || Change over time is clearest in a line chart.

Q: Achhe insight ke 3 hisse kaun se hain? || What are the 3 parts of a good insight?
- Title, chart, table || Title, chart, table
* Kya hua, kyun matter karta hai, ab kya || What happened, why it matters, what next
- Date, naam, signature || Date, name, signature
> Teeno hisse manager ko seedha decision tak le jaate hain. || The three parts take the manager straight to a decision.

Q: AI se insight likhwate waqt "sirf in numbers ka use karo" kyun likhte hain? || Why add "use only these numbers" when asking AI for an insight?
- Taaki jawab lamba ho || To make the answer longer
* Taaki AI apni taraf se number na jode || So the AI doesn't add numbers of its own
- Taaki chart ban jaaye || So it makes a chart
> AI kabhi-kabhi number bana leta hai; ye line use aapke data tak seemit rakhti hai. || AI sometimes invents numbers; this line keeps it to your data.

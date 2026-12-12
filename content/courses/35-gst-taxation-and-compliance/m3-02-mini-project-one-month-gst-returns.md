---
title: Mini project: ek mahine ke GST returns (practice data)
type: task
minutes: 180
free: false
---
===hi===
## S – Project ka goal
Ek sample trading business ke ek mahine ke data se GSTR-1 aur GSTR-3B ki poori working banao, jaise ek GST Executive apne manager ko filing se pehle deta hai. Asli portal pe file nahi karna: sirf practice working.

## H – Kya karna hai
1. **Data banao (Sheet):** 25 sales invoices (B2B intra, B2B inter-state, B2C, 1 export, 1 credit note) aur 20 purchase invoices; GST 2.0 rates (5% / 18%) use karo.
2. **GSTR-1 working:** B2B (invoice-wise), B2C summary, exports, credit notes, HSN summary, documents issued.
3. **GSTR-2B (sample):** purchase ka version jismein 2 invoices missing, 1 amount alag.
4. **Reconciliation:** XLOOKUP se match, mismatch report, blocked credits alag.
5. **GSTR-3B working:** Table 3.1 (outward), Table 4 (eligible ITC, reversals), set-off (IGST pehle), cash payable.
6. **Summary note (1 page):** liability, ITC, cash, pending supplier follow-ups.

## J – Submit karne se pehle check
- Ek workbook: Sales, Purchases, GSTR-1, 2B, Recon, GSTR-3B tabs.
- Formulas se calculation (hard-coded totals nahi).
- Sirf practice data; koi asli GSTIN / customer data nahi (sample GSTIN format use karo).
- Rates aur rules jis tareekh ke hisaab se liye, wo note mein likho.
===en===
## S – Project goal
Build the full GSTR-1 and GSTR-3B working from one month of a sample trading business's data, the way a GST Executive hands it to their manager before filing. Don't file on the real portal: this is practice working only.

## H – What to do
1. **Build the data (Sheet):** 25 sales invoices (B2B intra-state, B2B inter-state, B2C, 1 export, 1 credit note) and 20 purchase invoices; use GST 2.0 rates (5% / 18%).
2. **GSTR-1 working:** B2B (invoice-wise), B2C summary, exports, credit notes, HSN summary, documents issued.
3. **GSTR-2B (sample):** a version of purchases with 2 invoices missing and 1 amount different.
4. **Reconciliation:** match with XLOOKUP, a mismatch report, blocked credits separated.
5. **GSTR-3B working:** Table 3.1 (outward), Table 4 (eligible ITC, reversals), set-off (IGST first), cash payable.
6. **Summary note (1 page):** liability, ITC, cash, pending supplier follow-ups.

## J – Check before you submit
- One workbook: Sales, Purchases, GSTR-1, 2B, Recon, GSTR-3B tabs.
- Calculated with formulas (no hard-coded totals).
- Practice data only; no real GSTINs / customer data (use the sample GSTIN format).
- Note the date your rates and rules are based on.

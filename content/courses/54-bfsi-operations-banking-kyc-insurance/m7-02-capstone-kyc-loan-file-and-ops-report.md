---
title: Capstone: KYC + loan file processing case aur ops report
type: task
minutes: 240
free: false
---
===hi===
## S – Project ka goal
Yeh course ka final project aur BFSI ops interview ka sabse mazboot saboot hai. Aap ek **practice bank ops desk** chalaoge: 10 customer files ka KYC, 5 loan files ka appraisal, ek payments reconciliation, aur din ke end mein MIS report. Saara data kaalpanik banao; koi asli naam, Aadhaar, PAN ya account number nahi.

## H – Kya karna hai
1. **Data banao (Sheet 1: Customers):** 10 dummy customers: naam, DOB, documents list, occupation, monthly income, risk category. 3 files mein jaanboojh kar galti daalo (expired document, DOB mismatch, PEP).
2. **KYC review (Sheet 2: KYC Log):** har file pe approve / hold / reject, reason, re-KYC due year, checker remark. PEP pe EDD note.
3. **Loan appraisal (Sheet 3: Loans):** 5 approved customers ke liye loan request (personal ya home). Columns: loan amount, tenure, rate, EMI (PMT), existing EMI, FOIR, asset value, LTV, decision (policy maan ke: FOIR 50% max, LTV 80% max), reason.
4. **DPD tracker (Sheet 4: Collections):** 5 loans ke due date aur aaj ki date se DPD, bucket (SMA-0/1/2/NPA) formula se.
5. **Reconciliation (Sheet 5: Recon):** 8 UPI txns bank side, 7 NPCI side. Mismatch dhoondho (XLOOKUP / COUNTIF), aur us txn ka action likho (reversal T+1 rule).
6. **MIS (Sheet 6: Dashboard):** pivot: process-wise received / done / hold, SLA met %, top 3 hold reasons, ek chart.
7. **Ops report (1 page, Word / PDF):** 5-6 lines: kya process hua, kya issues mile, kya improvement suggest karte ho, aur compliance note (data masked, no OTP / PIN).

## J – Submit karne se pehle check
- 6 sheets, sab formula se (hard-coded numbers nahi).
- Har hold / reject / decline ka clear reason.
- EMI PMT se, FOIR aur LTV policy limit ke saath check.
- DPD buckets sahi, reconciliation mismatch mila aur action likha.
- MIS mein chart aur SLA %.
- Koi asli personal data nahi; file ka naam: BFSI-Ops-Capstone-AapkaNaam.
- Resume pe line: "Built a BFSI ops case: KYC review of 10 files, loan appraisal (FOIR/LTV), DPD tracking, UPI reconciliation and daily MIS in Excel."
===en===
## S – Project goal
This is the course's final project and your strongest proof for a BFSI ops interview. You'll run a **practice bank ops desk**: KYC on 10 customer files, appraisal of 5 loan files, a payments reconciliation and an end-of-day MIS report. Make all data fictional; no real names, Aadhaar, PAN or account numbers.

## H – What to do
1. **Create data (Sheet 1: Customers):** 10 dummy customers: name, DOB, document list, occupation, monthly income, risk category. Plant deliberate errors in 3 files (expired document, DOB mismatch, PEP).
2. **KYC review (Sheet 2: KYC Log):** approve / hold / reject for each file, reason, re-KYC due year, checker remark. An EDD note for the PEP.
3. **Loan appraisal (Sheet 3: Loans):** a loan request (personal or home) for 5 approved customers. Columns: loan amount, tenure, rate, EMI (PMT), existing EMI, FOIR, asset value, LTV, decision (assume policy: FOIR max 50%, LTV max 80%), reason.
4. **DPD tracker (Sheet 4: Collections):** DPD from due date and today's date for 5 loans, and the bucket (SMA-0/1/2/NPA) by formula.
5. **Reconciliation (Sheet 5: Recon):** 8 UPI txns on the bank side, 7 on the NPCI side. Find the mismatch (XLOOKUP / COUNTIF) and write the action for that txn (T+1 reversal rule).
6. **MIS (Sheet 6: Dashboard):** a pivot of process-wise received / done / hold, SLA met %, top 3 hold reasons, one chart.
7. **Ops report (1 page, Word / PDF):** 5-6 lines: what was processed, issues found, improvements you suggest, and a compliance note (data masked, no OTP / PIN).

## J – Check before you submit
- 6 sheets, all driven by formulas (no hard-coded numbers).
- A clear reason for every hold, reject or decline.
- EMI with PMT; FOIR and LTV checked against policy limits.
- Correct DPD buckets; reconciliation mismatch found with an action.
- A chart and SLA % in the MIS.
- No real personal data; file name: BFSI-Ops-Capstone-YourName.
- Resume line: "Built a BFSI ops case: KYC review of 10 files, loan appraisal (FOIR/LTV), DPD tracking, UPI reconciliation and daily MIS in Excel."

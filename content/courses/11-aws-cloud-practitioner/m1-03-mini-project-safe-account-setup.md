---
title: Mini project: AWS account safe tareeke se set up karo
type: task
minutes: 45
free: false
---
===hi===
## S – Project ka goal
AWS seekhne ka sabse bada dar hai "galti se bada bill aa gaya" ya "account hack ho gaya". Is project mein aap account ko pehle din se safe banaoge: root account pe MFA, roz ke kaam ke liye alag admin user, aur budget alert. Yeh har cloud job mein pehla kaam hota hai.

## H – Kya karna hai
1. **Account banao** (agar nahi hai): aws.amazon.com pe sign up. Card details aap khud daaloge; naye account ke free tier / credits ki current offer AWS website pe padh lo.
2. **Root user pe MFA:** Console → account naam → Security credentials → MFA assign karo (authenticator app). Root password strong aur sirf aapke paas.
3. **Roz ke kaam ke liye alag identity:** IAM Identity Center (ya IAM) mein ek admin user banao, uspe bhi MFA. Iske baad root se login sirf zaroori kaam ke liye.
4. **Budget alert:** Billing and Cost Management → Budgets → ek monthly cost budget (jaise $5 ya ₹500 ke barabar) banao, 80% pe email alert.
5. **Region:** Console mein Mumbai (ap-south-1) ya Hyderabad (ap-south-2) select karo.
6. **Proof doc:** Google Doc mein screenshots daalo (koi password, access key, card number ya account ID mat dikhao; zaroorat ho toh blur karo):
   - Root pe MFA "assigned" dikhta hua
   - Admin user ki list (naam blur kar sakte ho)
   - Budget aur uska alert
   - 3 line: aapne kya seekha

## J – Submit karne se pehle check
- Kya root user pe MFA laga hai?
- Kya roz ke kaam ke liye alag user hai?
- Kya budget alert email pe set hai?
- Kya kisi screenshot mein password, access key, card ya poora account ID dikh raha hai? (Nahi dikhna chahiye.)

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo.
===en===
## S – Project goal
The biggest fears when learning AWS are "a huge bill by mistake" and "my account got hacked". In this project you'll make your account safe from day one: MFA on the root account, a separate admin user for daily work, and a budget alert. This is the first task in every cloud job.

## H – What to do
1. **Create an account** (if you don't have one): sign up at aws.amazon.com. You'll enter your card details yourself; read the current free tier or credits offer for new accounts on the AWS website.
2. **MFA on the root user:** Console → account name → Security credentials → assign MFA (authenticator app). Keep the root password strong and private.
3. **A separate identity for daily work:** create an admin user in IAM Identity Center (or IAM), also with MFA. After this, use root only when truly needed.
4. **Budget alert:** Billing and Cost Management → Budgets → create a monthly cost budget (e.g. $5 or about ₹500) with an email alert at 80%.
5. **Region:** select Mumbai (ap-south-1) or Hyderabad (ap-south-2) in the Console.
6. **Proof doc:** put screenshots in a Google Doc (show no password, access key, card number or account ID; blur if needed):
   - MFA shown as "assigned" on root
   - The admin user list (you can blur names)
   - The budget and its alert
   - 3 lines on what you learned

## J – Check before you submit
- Is MFA on the root user?
- Is there a separate user for daily work?
- Is a budget alert set up by email?
- Does any screenshot show a password, access key, card or full account ID? (It shouldn't.)

Set the doc's sharing to "Anyone with the link" and submit the link below.

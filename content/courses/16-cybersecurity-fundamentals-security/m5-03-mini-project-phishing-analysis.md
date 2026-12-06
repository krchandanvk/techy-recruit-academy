---
title: Mini project: phishing email ki jaanch aur report
type: task
minutes: 60
free: false
---
===hi===
## S – Project ka goal
SOC L1 ka sabse common kaam: user ek shaky email report karta hai, aur analyst jaanch karke tay karta hai ki yeh phishing hai ya nahi, aur kya karna hai. Is project mein aap ek **asli spam/phishing email** (apne inbox ke spam folder se) ki safe jaanch karke professional report likhoge.

## H – Kya karna hai
1. **Safe rehna:** kisi bhi link pe click mat karo, attachment mat kholo. Sirf dekho aur copy karo.
2. Spam folder se ek phishing/spam email chuno (koi na mile toh phishing ki ek public sample image online dhoondho).
3. **Header jaanch:** email ka "Show original" / "View source" kholo. Likho:
   - From (display naam vs asli address)
   - Reply-To (alag hai?)
   - SPF, DKIM, DMARC result (pass/fail)
   - Bhejne wale server ka domain/IP
4. **Content jaanch:** red flags likho (urgency, darr, grammar, generic greeting, logo copy, maangi gayi cheez).
5. **Link/attachment jaanch (bina khole):** link pe hover/copy karke asli domain likho. Domain ya file hash ko VirusTotal pe **search** karo (URL kholo mat), result likho.
6. **Report (Google Doc), SOC ticket jaisa:**
   - Summary (2 line): kya hai, verdict (phishing / spam / safe)
   - Indicators (IoCs): sender, domains, IPs, hashes (defang karo: `example[.]com`)
   - Analysis: header + content + link findings
   - Recommended actions: block domain/sender, users ko alert, jisne click kiya uska password reset + MFA check
   - Ek line: users ke liye awareness tip

## J – Submit karne se pehle check
- Kya aapne koi link ya attachment nahi khola?
- Kya IoCs defanged hain (`[.]`), taaki koi galti se click na kare?
- Kya verdict ke saath saboot (header/link findings) hain?
- Kya report mein aapka personal email/password ya kisi aur ki private jaankari nahi hai?

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo.
===en===
## S – Project goal
The most common SOC L1 task: a user reports a suspicious email, and the analyst investigates to decide whether it's phishing and what to do. In this project you'll safely investigate a **real spam/phishing email** (from your inbox's spam folder) and write a professional report.

## H – What to do
1. **Stay safe:** click no links and open no attachments. Only look and copy.
2. Pick a phishing/spam email from your spam folder (if there's none, find a public phishing sample image online).
3. **Header analysis:** open "Show original" / "View source". Note:
   - From (display name vs real address)
   - Reply-To (is it different?)
   - SPF, DKIM, DMARC results (pass/fail)
   - The sending server's domain/IP
4. **Content analysis:** list the red flags (urgency, fear, grammar, generic greeting, copied logo, what it asks for).
5. **Link/attachment analysis (without opening):** hover or copy the link and note the real domain. **Search** the domain or file hash on VirusTotal (don't open the URL) and note the result.
6. **Report (Google Doc), like a SOC ticket:**
   - Summary (2 lines): what it is, verdict (phishing / spam / safe)
   - Indicators (IoCs): sender, domains, IPs, hashes (defanged: `example[.]com`)
   - Analysis: header + content + link findings
   - Recommended actions: block the domain/sender, alert users, reset the password and check MFA for anyone who clicked
   - One line: an awareness tip for users

## J – Check before you submit
- Did you avoid opening any link or attachment?
- Are the IoCs defanged (`[.]`) so nobody clicks them by mistake?
- Is the verdict backed by evidence (header/link findings)?
- Is the report free of your personal email/password or anyone else's private details?

Set the doc's sharing to "Anyone with the link" and submit the link below.

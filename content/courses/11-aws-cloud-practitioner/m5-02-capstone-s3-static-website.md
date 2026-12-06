---
title: Capstone: S3 pe static website + architecture diagram
type: task
minutes: 120
free: false
---
===hi===
## S – Project ka goal
Yeh course ka final project hai, aur interview mein dikhane layak. Aap apna ek chhota **portfolio/resume website** S3 pe host karoge, CloudFront se HTTPS link banaoge (optional), aur ek architecture diagram ke saath likhoge ki yeh secure, sasta aur reliable kyun hai.

## H – Kya karna hai
1. **Website files:** ek `index.html` (naam, skills, 2-3 projects, contact link) aur ek `error.html`. Simple HTML/CSS kaafi hai; AI se draft le sakte ho, par content apna rakho.
2. **S3 bucket:** Mumbai ya Hyderabad Region mein bucket banao (unique naam). Files upload karo.
3. **Static website hosting:** bucket Properties → Static website hosting enable karo; index aur error document set karo.
4. **Public access ka sahi tareeka (do mein se ek):**
   - **Recommended:** bucket private rakho aur **CloudFront** distribution banao (Origin Access Control ke saath). CloudFront ka HTTPS link milega.
   - **Simple:** sirf is website bucket ke liye Block Public Access band karo aur ek bucket policy lagao jo sirf `s3:GetObject` allow kare. Kisi aur bucket pe aisa mat karo.
5. **Cost check:** Budgets alert on hai na? Pricing Calculator se is setup ka monthly andaza likho.
6. **Architecture diagram:** draw.io/diagrams.net ya kaagaz pe: User → (CloudFront) → S3 bucket; Region, Budgets alert, aur IAM user dikhao.
7. **Write-up (Google Doc):**
   - Website ka link
   - Diagram
   - 6 Well-Architected pillars pe 1-1 line (jaise Security: bucket private + OAC; Cost: S3 + free tier/credits ka dhyan)
   - Shared responsibility: is project mein AWS ki zimmedari kya, aapki kya
   - Kaam khatam hone pe kya delete karoge taaki bill na bane

## J – Submit karne se pehle check
- Kya website link browser mein khulta hai?
- Kya sirf website bucket hi public/CloudFront se khula hai, baaki sab private?
- Kya kisi file ya screenshot mein access key, password ya account ID nahi hai?
- Kya write-up mein 6 pillars aur shared responsibility dono hain?

Doc ki sharing "Anyone with the link" pe rakho aur link neeche submit karo. Website link resume aur LinkedIn "Projects" mein daalo.
===en===
## S – Project goal
This is the course's final project and one worth showing in interviews. You'll host a small **portfolio/resume website** on S3, add an HTTPS link via CloudFront (optional), and explain with an architecture diagram why it's secure, cheap and reliable.

## H – What to do
1. **Website files:** an `index.html` (name, skills, 2-3 projects, contact link) and an `error.html`. Simple HTML/CSS is enough; you can draft with AI, but keep the content your own.
2. **S3 bucket:** create a bucket (unique name) in the Mumbai or Hyderabad Region. Upload the files.
3. **Static website hosting:** bucket Properties → enable Static website hosting; set the index and error documents.
4. **The right way to make it public (pick one):**
   - **Recommended:** keep the bucket private and create a **CloudFront** distribution (with Origin Access Control). You'll get an HTTPS link from CloudFront.
   - **Simple:** turn off Block Public Access for this website bucket only, and add a bucket policy that allows only `s3:GetObject`. Never do this on any other bucket.
5. **Cost check:** is your Budgets alert on? Note the Pricing Calculator monthly estimate for this setup.
6. **Architecture diagram:** in draw.io/diagrams.net or on paper: User → (CloudFront) → S3 bucket; show the Region, the Budgets alert and your IAM user.
7. **Write-up (Google Doc):**
   - The website link
   - The diagram
   - One line on each of the 6 Well-Architected pillars (e.g. Security: private bucket + OAC; Cost: S3, mindful of free tier/credits)
   - Shared responsibility: what AWS handles in this project, and what you do
   - What you'll delete when done so no bill builds up

## J – Check before you submit
- Does the website link open in a browser?
- Is only the website bucket public or behind CloudFront, with everything else private?
- Are there no access keys, passwords or account IDs in any file or screenshot?
- Does the write-up cover both the 6 pillars and shared responsibility?

Set the doc's sharing to "Anyone with the link" and submit the link below. Add the website link under "Projects" on your resume and LinkedIn.

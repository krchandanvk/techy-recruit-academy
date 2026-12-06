---
title: Capstone: full-stack job portal, login ke saath, live
type: task
minutes: 900
free: false
---
===hi===
## S – Project ka goal
Ek poora job portal banao aur internet pe live karo: candidates jobs dhoondh ke apply karein, recruiters jobs post aur applications manage karein. Yeh aapka main portfolio project hai; resume pe live link aur GitHub, interview mein demo.

## H – Kya karna hai
1. **Roles:** candidate aur recruiter (signup pe role chuno).
2. **Auth:** signup / login / logout, bcrypt hash, JWT / session httpOnly cookie, protected routes, role aur ownership checks.
3. **Recruiter:** job post / edit / close; apni jobs ki applications dekho; status badlo (Applied → Shortlisted → Rejected / Hired).
4. **Candidate:** jobs search (keyword, city, type, salary), filters, pagination; job detail; apply (ek job pe ek baar); "My applications" status ke saath; profile (skills, resume link).
5. **Database:** users, jobs, applications (relations / references, indexes).
6. **UI:** responsive (mobile-first), loading / empty / error states, 404 page, accessible forms (labels, alt text).
7. **Security:** server-side validation, rate limit on login, CORS sirf apne domain, secrets env mein.
8. **Deploy:** frontend Vercel / Netlify, backend Render / Railway, DB Atlas / Neon / Supabase; HTTPS; smoke test.
9. **Quality:** kam se kam 5 backend tests; README (features, live link, screenshots, tech stack, setup, "How I used AI"); demo video 3-4 minute.
10. **Bonus:** email notification on status change, admin dashboard, resume file upload (Cloudinary / S3).

## J – Submit karne se pehle check
- Live URL (frontend) + GitHub repo(s) + demo video link.
- Dono roles ke saath poora flow live pe kaam karta hai (test accounts README mein, dummy data).
- Koi secret repo mein nahi; `.env.example` diya hua.
- Mobile pe test kiya hua; console mein koi error nahi.
- LinkedIn pe live link, screenshots aur 5-line project summary.
===en===
## S – Project goal
Build a complete job portal and put it live on the internet: candidates search and apply for jobs, recruiters post jobs and manage applications. This is your main portfolio project: a live link and GitHub on your resume, a demo in interviews.

## H – What to do
1. **Roles:** candidate and recruiter (chosen at signup).
2. **Auth:** signup / login / logout, bcrypt hashing, a JWT / session httpOnly cookie, protected routes, role and ownership checks.
3. **Recruiter:** post / edit / close jobs; see applications for their jobs; change status (Applied → Shortlisted → Rejected / Hired).
4. **Candidate:** job search (keyword, city, type, salary), filters, pagination; job detail; apply (once per job); "My applications" with status; profile (skills, resume link).
5. **Database:** users, jobs, applications (relations / references, indexes).
6. **UI:** responsive (mobile-first), loading / empty / error states, a 404 page, accessible forms (labels, alt text).
7. **Security:** server-side validation, a rate limit on login, CORS for your own domain only, secrets in env.
8. **Deploy:** frontend on Vercel / Netlify, backend on Render / Railway, DB on Atlas / Neon / Supabase; HTTPS; a smoke test.
9. **Quality:** at least 5 backend tests; a README (features, live link, screenshots, tech stack, setup, "How I used AI"); a 3-4 minute demo video.
10. **Bonus:** an email notification on status change, an admin dashboard, resume file upload (Cloudinary / S3).

## J – Check before you submit
- The live URL (frontend) + GitHub repo(s) + a demo video link.
- The full flow works live for both roles (test accounts in the README, dummy data).
- No secrets in the repo; a `.env.example` provided.
- Tested on mobile; no errors in the console.
- A LinkedIn post with the live link, screenshots and a 5-line project summary.

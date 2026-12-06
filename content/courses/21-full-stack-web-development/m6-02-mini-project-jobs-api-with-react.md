---
title: Mini project: Jobs API + React frontend
type: task
minutes: 240
free: false
---
===hi===
## S – Project ka goal
Ab tak ka sab jodo: React frontend jo Express + database API se baat kare. Login abhi nahi (agle module mein); focus CRUD, data flow aur saaf structure pe.

## H – Kya karna hai
1. **Backend (Express + MongoDB / PostgreSQL):** Job model (title, company, city, salaryLpa, type: full-time / internship, description). Routes: list (city / type filter, pagination), detail, create, update, delete. Validation aur error handler.
2. **Frontend (React + Vite):** Jobs list page (cards, search, filters, pagination), job detail page (React Router), "Post a job" form (validation, success / error message), edit aur delete.
3. **Data flow:** loading aur error states har API call pe; API URL `.env` se.
4. **Structure:** backend mein routes / controllers / models; frontend mein components / pages.
5. **Test:** Thunder Client / Postman collection (5 requests) aur frontend se poora flow.
6. **Git:** feature branches, saaf commits, README (setup steps, screenshots).

## J – Submit karne se pehle check
- GitHub repo (ya do repos: client, server) with README aur `.env.example`.
- Saare 5 CRUD flows frontend se kaam karte hain; galat input pe saaf error.
- Database mein data restart ke baad bhi.
- Koi secret / connection string repo mein nahi.
===en===
## S – Project goal
Combine everything so far: a React frontend talking to an Express + database API. No login yet (next module); the focus is CRUD, data flow and clean structure.

## H – What to do
1. **Backend (Express + MongoDB / PostgreSQL):** a Job model (title, company, city, salaryLpa, type: full-time / internship, description). Routes: list (city / type filters, pagination), detail, create, update, delete. Validation and an error handler.
2. **Frontend (React + Vite):** a jobs list page (cards, search, filters, pagination), a job detail page (React Router), a "Post a job" form (validation, success / error message), edit and delete.
3. **Data flow:** loading and error states on every API call; the API URL from `.env`.
4. **Structure:** routes / controllers / models in the backend; components / pages in the frontend.
5. **Test:** a Thunder Client / Postman collection (5 requests) and the full flow from the frontend.
6. **Git:** feature branches, clean commits, a README (setup steps, screenshots).

## J – Check before you submit
- A GitHub repo (or two repos: client, server) with a README and `.env.example`.
- All 5 CRUD flows work from the frontend; clear errors on bad input.
- Data in the database survives a restart.
- No secrets / connection strings in the repo.

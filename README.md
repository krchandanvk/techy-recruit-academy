# Techy Recruit Academy

Web app for **academy.techyrecruit.com**: 50 career courses, Razorpay payments, automatic access and expiry, certificates, admin and marketing.

- PRD: https://claude.ai/artifact/4QwUzq1NwQmCv48F5CHyae
- UI/UX concepts: https://claude.ai/artifact/6Cm7xF8jrjvMRtjGwNjvqW
- Blueprint: https://claude.ai/artifact/DHSmQG9pX2Mn346pdoDjrp

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Prisma + PostgreSQL (Phase 1b) · Razorpay (Phase 2) · Vercel

## Status
Phase 1 (in progress): public site (home, 50-course catalog, course pages, career paths, pricing, verify, legal drafts), brand theme, data model (`prisma/schema.prisma`), pricing + GST logic (`src/lib/pricing.ts`).
Next: database, auth (email OTP + Google), admin course builder.

## Develop
npm install
npm run dev

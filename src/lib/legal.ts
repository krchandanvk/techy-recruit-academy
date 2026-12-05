import { COMPANY } from "@/lib/company";

export type LegalSection = { h: string; p?: string[]; list?: string[] };
export type LegalPage = { title: string; summary: string; sections: LegalSection[] };

export const LEGAL_UPDATED = "4 December 2026";

const who = `${COMPANY.brand} ("we", "us", "the Academy") is operated by ${COMPANY.legalName} (CIN ${COMPANY.cin}, GSTIN ${COMPANY.gstin}). Registered office: ${COMPANY.registeredOffice}. Principal place of business: ${COMPANY.shortAddress}.`;
const grievance = `Grievance Officer: ${COMPANY.director}, Director, ${COMPANY.legalName}. Email: ${COMPANY.email}. Phone: ${COMPANY.phone}. Address: ${COMPANY.shortAddress}. We acknowledge complaints within 48 hours and aim to resolve them within 30 days.`;

export const LEGAL: Record<string, LegalPage> = {
  terms: {
    title: "Terms and Conditions",
    summary: "The rules for using Techy Recruit Academy and buying our online courses.",
    sections: [
      { h: "1. About us", p: [who, `By creating an account or buying a course on ${COMPANY.academyUrl} you agree to these terms.`] },
      {
        h: "2. Account",
        list: [
          "You sign in with your email address (login link or one-time code) or Google. Keep access to your email secure; activity on your account is your responsibility.",
          "One account is for one person. Sharing an account or login is not allowed.",
          "If you are under 18, use the Academy only with the consent and supervision of a parent or guardian, who accepts these terms on your behalf.",
          "Give correct details, especially your name (printed on certificates) and state (used for GST on your invoice).",
        ],
      },
      {
        h: "3. Courses, plans and access",
        list: [
          "Courses are self-paced, pre-recorded online courses in Hinglish and English with quizzes, practice tasks and projects.",
          "Access periods: Single course 6 months; Career Course and Pick Any 10 one year; All-Access two years, as described on the Pricing page.",
          "Access starts when your payment is confirmed and ends automatically at the end of the plan period. After expiry the course is locked until you renew; your progress and notes are kept.",
          "We may update, reorder or improve course content during your access period to keep it current.",
        ],
      },
      {
        h: "4. Prices, taxes and payment",
        list: [
          "Prices are shown on the Pricing and course pages and are final: they already include GST at 18%, and no tax is added at checkout. Payments are charged in Indian Rupees. The GST invoice shows the taxable value and the GST contained in the price (CGST + SGST for buyers in Karnataka, IGST for buyers in other states). Prices shown in US Dollars are indicative for international buyers until international payments are enabled.",
          "Coupon and affiliate discounts apply only as stated and cannot reduce the price below the plan's final price.",
          "Affiliate program: approved affiliates earn a commission of 10% of the value (excluding GST) of each paid order made through their referral link or code, on the terms published on the Affiliate Program page (academy.techyrecruit.com/affiliate). Buyers pay the same price whether or not they use a referral link.",
          "Payments are processed securely by Razorpay. We do not see or store your card, UPI or bank login details.",
          "A GST invoice is issued for every successful payment.",
        ],
      },
      { h: "5. Refunds and cancellation", p: ["Purchases are final. Please read our Refund and Cancellation Policy before buying."] },
      {
        h: "6. Certificates",
        list: [
          "A free certificate is issued for each course when you complete all lessons, the required quizzes and project, and pass the final test with at least 60% marks.",
          "Certificates are skill certificates issued by the company. They are not government, university or vendor certifications.",
          "Every certificate can be verified on our Verify page. We may revoke a certificate obtained by cheating or misuse.",
        ],
      },
      {
        h: "7. Content protection and fair use",
        list: [
          "All course videos, text, quizzes and designs belong to the company. Your access is a personal, non-transferable licence to watch and learn.",
          "Downloading, recording, copying, screen-capturing, reselling or sharing course content is not allowed.",
          "Breaking these rules can lead to suspension or termination of your account without refund.",
        ],
      },
      {
        h: "8. Career guidance and jobs",
        p: [
          "Our courses aim to make you job-ready, and we offer career guidance. We do not guarantee a job, interview or salary. If you opt in, your profile may be shared with Techy Recruit's recruitment team for suitable openings.",
        ],
      },
      {
        h: "9. Third-party names and finance courses",
        list: [
          "Course names may mention third-party technologies and certifications (for example AWS, Microsoft, Google, CompTIA, PMI, SAP, Tally, Adobe). We are not affiliated with or endorsed by those companies.",
          "Courses on finance and stock markets are for education only and are not investment advice.",
        ],
      },
      {
        h: "10. Liability",
        p: [
          "We work to keep the platform available and accurate but provide it on an \"as is\" basis. To the extent allowed by law, our total liability for any claim is limited to the amount you paid for the plan concerned.",
        ],
      },
      {
        h: "11. Changes, law and disputes",
        p: [
          "We may update these terms; the date at the top shows the latest version. Changes do not reduce the access you have already paid for.",
          "These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction.",
        ],
      },
      { h: "12. Contact and grievances", p: [grievance] },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    summary: "What personal data we collect, why, and the choices you have.",
    sections: [
      { h: "1. Who we are", p: [who, "This policy follows India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000."] },
      {
        h: "2. Data we collect",
        list: [
          "Account details: name, email address, and optionally mobile number, state, language preference and reminder time.",
          "Purchase details: plan, amount, GST details, invoice and payment status. Card, UPI and bank details are handled by Razorpay, not by us.",
          "Learning activity: lessons watched, quiz and test results, notes you write and certificates issued.",
          "Technical data: login session cookies, device and browser type, and IP address, used for security and to keep you signed in.",
        ],
      },
      {
        h: "3. Why we use it",
        list: [
          "To create your account, give access to the courses you buy and lock them when the plan ends.",
          "To issue GST invoices and certificates, and to let employers verify certificates.",
          "To send login emails, receipts and study reminders. WhatsApp reminders are sent only if you turn them on.",
          "To improve courses, prevent fraud and content piracy, and meet legal and tax obligations.",
        ],
      },
      {
        h: "4. Who we share it with",
        list: [
          "Service providers that run the platform for us: Razorpay (payments), Supabase (database and login, hosted in Mumbai), Vercel (website hosting) and our email and messaging providers. They may use the data only to provide their service.",
          "Techy Recruit's recruitment team, only if you opt in to job opportunities in your profile.",
          "Government or law-enforcement authorities when required by law.",
          "We do not sell your personal data.",
        ],
      },
      {
        h: "5. How long we keep it",
        p: [
          "We keep account and learning data while your account is active. Invoice and payment records are kept for the period required by tax law (generally 8 years). Certificate records are kept so that they stay verifiable.",
        ],
      },
      {
        h: "6. Your rights",
        list: [
          "Access, correct or update your data (most of it from your Profile page).",
          "Withdraw consent for reminders or sharing your profile with our hiring team at any time from your Profile page.",
          `Ask us to delete your account by writing to ${COMPANY.email}. Records we must keep by law (such as invoices) are retained.`,
          "Nominate another person to exercise your rights, and raise a complaint with our Grievance Officer.",
        ],
      },
      {
        h: "7. Security and children",
        p: [
          "Data is encrypted in transit, access is limited by role, and admin actions are logged.",
          "If you are under 18, a parent or guardian must consent to your use of the Academy.",
        ],
      },
      { h: "8. Grievance Officer", p: [grievance] },
    ],
  },
  refund: {
    title: "Refund and Cancellation Policy",
    summary: "Our courses are priced far below market rates, so purchases are final. Payment errors are always corrected.",
    sections: [
      {
        h: "1. Purchases are final",
        p: [
          "All course and bundle plans are digital products priced far below market rates, and access starts immediately after payment. Once a plan is purchased it cannot be cancelled and the amount is not refundable, including when a course is partly or not used.",
          "Please watch the free preview lessons and read the course page before buying.",
        ],
      },
      {
        h: "2. When we do return money",
        list: [
          "Duplicate payment: you were charged more than once for the same order.",
          "Technical failure: your payment succeeded but course access was not given and we cannot fix it within 48 hours.",
          "Wrong amount: you were charged more than the price shown at checkout.",
        ],
      },
      {
        h: "3. How to request",
        p: [
          `Email ${COMPANY.email} (or call ${COMPANY.phone}) within 7 days of the payment with your registered email, the Razorpay payment ID and a short description. We reply within 2 business days.`,
          "Approved amounts are returned to the original payment method within 5 to 7 business days of approval. The time your bank takes to show it may vary.",
        ],
      },
      {
        h: "4. Failed payments",
        p: ["If money was debited but the payment failed, it is usually reversed automatically by your bank or Razorpay within 5 to 7 business days. If it is not, contact us with the payment details."],
      },
      {
        h: "5. Account termination",
        p: ["Accounts suspended for breaking our Terms (for example sharing logins or copying content) are not eligible for a refund."],
      },
      { h: "6. Contact", p: [grievance] },
    ],
  },
  delivery: {
    title: "Delivery and Shipping Policy",
    summary: "All our products are online courses. Nothing is shipped physically.",
    sections: [
      {
        h: "1. What you receive",
        p: ["Techy Recruit Academy sells online courses only. No physical goods are shipped, so there are no shipping charges."],
      },
      {
        h: "2. When you receive it",
        list: [
          "Access is delivered instantly after your payment is confirmed. The course appears under My courses in your dashboard at academy.techyrecruit.com.",
          "You also receive a payment confirmation and GST invoice by email.",
          `If the course does not appear within 2 hours of a successful payment, email ${COMPANY.email} or call ${COMPANY.phone} with your payment ID and we will fix it.`,
        ],
      },
      {
        h: "3. How long access lasts",
        p: [
          "Access lasts for the plan period you bought: 7 months (6 + 1 free) or 15 months (12 + 3 free). It then locks automatically until you renew.",
          "Certificates are delivered digitally on your dashboard, with a downloadable PDF and a public verification link.",
        ],
      },
      { h: "4. Contact", p: [grievance] },
    ],
  },
};

import type { Metadata } from "next";
import "./globals.css";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.academyUrl),
  title: {
    default: "Techy Recruit Academy | 50 Job-Ready Career Courses",
    template: "%s | Techy Recruit Academy",
  },
  description:
    "50 job-ready career courses in Hinglish and English: AI, Data, Cloud, Cybersecurity, Web Dev, Digital Marketing, Finance, Design. Verified certificate and recruiter-led career guidance.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

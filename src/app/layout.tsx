import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { COMPANY } from "@/lib/company";
import { RefCapture } from "@/components/RefCapture";

const DESCRIPTION =
  "Job-ready career courses built by hiring managers, in Hinglish and English: AI, Data, Cloud, Cybersecurity, Web Dev, Testing, Digital Marketing, Finance, BFSI, HR, Sales, Design. Verified certificate and career guidance.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.academyUrl),
  title: {
    default: `Techy Recruit Academy | ${COMPANY.tagline}`,
    template: "%s | Techy Recruit Academy",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: COMPANY.academyUrl,
    siteName: COMPANY.brand,
    locale: "en_IN",
    title: `Techy Recruit Academy | ${COMPANY.tagline}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `Techy Recruit Academy | ${COMPANY.tagline}`,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi-Latn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script
          // Apply the saved language before first paint (default: Hinglish).
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("tra-lang")==="en"){document.documentElement.dataset.lang="en";document.documentElement.lang="en"}if(localStorage.getItem("tra-cur")==="USD"){document.documentElement.dataset.cur="usd"}}catch(e){}`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <RefCapture />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

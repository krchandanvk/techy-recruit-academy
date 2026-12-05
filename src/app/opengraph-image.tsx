import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/company";

// Link preview image (WhatsApp, LinkedIn, X, etc.). 1200x630, but WhatsApp's
// small preview crops to the centre square (x 285-915), so the logo, name and
// tagline and URL sit inside that square.
export const alt = `${COMPANY.brand}: ${COMPANY.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#1e2148", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="54" height="54" viewBox="0 0 24 24" fill="#F07467">
            <path d="M2 5c3-1.5 6.5-1.5 9.5.5V20c-3-2-6.5-2-9.5-.5zM22 5c-3-1.5-6.5-1.5-9.5.5V20c3-2 6.5-2 9.5-.5z" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 700, color: "#F07467" }}>Techy Recruit Academy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 34, lineHeight: 1.05 }}>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#ffffff" }}>Learn.</div>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#ffffff" }}>Upskill.</div>
          <div style={{ fontSize: 56, fontWeight: 800, color: "#F07467", marginTop: 8 }}>Be Industry-Ready.</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "center", fontSize: 26, color: "#E2E4F3" }}>
          academy.techyrecruit.com
        </div>
      </div>
    ),
    size,
  );
}

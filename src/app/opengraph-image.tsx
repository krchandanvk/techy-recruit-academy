import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/company";

// Link preview image (WhatsApp, LinkedIn, X, etc.).
export const alt = `${COMPANY.brand}: ${COMPANY.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1e2148", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 24 24" fill="#F07467">
            <path d="M2 5c3-1.5 6.5-1.5 9.5.5V20c-3-2-6.5-2-9.5-.5zM22 5c-3-1.5-6.5-1.5-9.5.5V20c3-2 6.5-2 9.5-.5z" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#F07467" }}>Techy Recruit Academy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 800, color: "#ffffff", lineHeight: 1.1 }}>{COMPANY.tagline}</div>
          <div style={{ fontSize: 34, color: "#E2E4F3", lineHeight: 1.35 }}>Job-ready career courses built by hiring managers, in Hinglish and English.</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Certificate", "Career guidance", "Real projects"].map((t) => (
            <div key={t} style={{ display: "flex", fontSize: 26, fontWeight: 700, color: "#1e2148", background: "#F07467", borderRadius: 999, padding: "10px 26px" }}>{t}</div>
          ))}
          <div style={{ display: "flex", marginLeft: "auto", fontSize: 28, color: "#E2E4F3", alignItems: "center" }}>academy.techyrecruit.com</div>
        </div>
      </div>
    ),
    size,
  );
}

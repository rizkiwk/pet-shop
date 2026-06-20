import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

// Renders the image shown when the site is shared on social media / chat apps.
export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0d9488 0%, #115e59 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: "80px",
          textAlign: "center",
        }}
      >
        {/* Paw badge built from plain shapes (reliable, no emoji/font needed) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: 132,
            height: 132,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.16)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          <div style={{ display: "flex", gap: 10, marginBottom: 6 }}>
            <div style={{ width: 20, height: 26, borderRadius: 9999, background: "white" }} />
            <div style={{ width: 20, height: 26, borderRadius: 9999, background: "white" }} />
            <div style={{ width: 20, height: 26, borderRadius: 9999, background: "white" }} />
          </div>
          <div style={{ width: 54, height: 40, borderRadius: 9999, background: "white" }} />
        </div>

        <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -1 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 36, marginTop: 16, color: "#ccfbf1" }}>
          {siteConfig.tagline}
        </div>
        <div
          style={{
            marginTop: 44,
            fontSize: 24,
            padding: "12px 28px",
            borderRadius: 9999,
            background: "#f59e0b",
            color: "#3b2f0b",
            fontWeight: 700,
          }}
        >
          Food · Toys · Supplies
        </div>
      </div>
    ),
    { ...size },
  );
}

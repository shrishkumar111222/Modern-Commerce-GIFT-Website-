import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #EFF6FF 0%, #FFF7ED 100%)",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          marginBottom: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 84,
            height: 84,
            borderRadius: 22,
            background: "#2563EB",
            color: "white",
            fontSize: 44,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          🎁
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: "#111827" }}>
          {siteConfig.name}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#2563EB" }}>
        {siteConfig.tagline}
      </div>
      <div style={{ display: "flex", fontSize: 22, color: "#4B5563", marginTop: 20 }}>
        Gifts &nbsp;•&nbsp; Toys &nbsp;•&nbsp; Baby Essentials &nbsp;•&nbsp; Celebrations
      </div>
    </div>,
    { ...size },
  );
}

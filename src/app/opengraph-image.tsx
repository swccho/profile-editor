import { ImageResponse } from "next/og";

import { site } from "@/data/site";

export const alt = `${site.siteName} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const host = site.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const role = site.author.role ?? "Full Stack Developer";
  const blurb =
    site.defaultDescription.length > 200
      ? `${site.defaultDescription.slice(0, 197)}…`
      : site.defaultDescription;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 56,
          background: "linear-gradient(155deg, #070a12 0%, #0d1118 42%, #0a1624 100%)",
          color: "#e2e8f0",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            {site.author.name}
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, color: "#5eead4" }}>{role}</div>
          <div
            style={{
              marginTop: 8,
              fontSize: 22,
              color: "#94a3b8",
              maxWidth: 920,
              lineHeight: 1.45,
            }}
          >
            {blurb}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 20,
            color: "#64748b",
          }}
        >
          <span>{host}</span>
          <span style={{ color: "#22d3ee", fontWeight: 600 }}>Portfolio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

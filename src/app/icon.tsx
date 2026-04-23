import { ImageResponse } from "next/og";

import { site } from "@/data/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0]!}${parts[parts.length - 1]![0]!}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "—";
}

export default function Icon() {
  const mark = initials(site.author.name);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1e1e1e",
          color: "#22d3ee",
          fontSize: 15,
          fontWeight: 700,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
          letterSpacing: -0.5,
        }}
      >
        {mark}
      </div>
    ),
    { ...size },
  );
}

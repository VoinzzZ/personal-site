import { ImageResponse } from "next/og";
import { site } from "@/constants";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #FF6E20, #E64C00)",
          color: "#09090B",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase" }}>
          {site.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 140, fontWeight: 900, lineHeight: 0.9, textTransform: "uppercase" }}>
          <span>Antony</span>
          <span>Kurniawan</span>
        </div>
        <div style={{ fontSize: 30 }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}

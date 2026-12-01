import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0b", color: "#f4f4f5", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 30, color: "#8b7dff" }}>{`${site.brand}.`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#9a9aa5", marginTop: 12 }}>{`${site.role} · ${site.headline}`}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9a9aa5" }}>{site.location}</div>
      </div>
    ),
    size,
  );
}

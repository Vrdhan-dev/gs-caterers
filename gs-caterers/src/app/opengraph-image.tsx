import { ImageResponse } from "next/og";

export const alt = "G.S Caterer & Planner, catering and event planning in Ambala Cantt";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#5A1428", color: "#fff" }}>
        <div style={{ fontSize: 30, color: "#F4A300", marginBottom: 24 }}>Ambala Cantt, Haryana</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>G.S Caterer &amp; Planner</div>
        <div style={{ fontSize: 38, marginTop: 28, color: "#f3dfe4" }}>Wedding and event catering</div>
        <div style={{ marginTop: 48, width: 160, height: 8, background: "#F4A300" }} />
      </div>
    ),
    size
  );
}

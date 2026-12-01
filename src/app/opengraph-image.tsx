import { ImageResponse } from "next/og";

export const alt = "Abhimanyu Patel: valuation and deal modelling, I build valuation models and write essays.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", background: "#05080E", color: "#E2EAF4", paddingLeft: 140, position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 60, top: 0, bottom: 0, width: 2, background: "#22D3EE" }} />
                <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -3 }}>Abhimanyu Patel</div>
        <div style={{ marginTop: 36, fontSize: 36, maxWidth: 880, lineHeight: 1.3, color: "#8394AA" }}>
          I model markets and write essays. Both begin by asking what a thing is actually worth.
        </div>
        <div style={{ marginTop: 48, fontSize: 28, color: "#22D3EE" }}>poet philosopher</div>
      </div>
    ),
    size,
  );
}

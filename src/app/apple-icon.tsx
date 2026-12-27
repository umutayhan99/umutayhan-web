import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#05070d",
          border: "6px solid rgba(255, 30, 66, 0.78)",
          borderRadius: "36px",
          fontSize: "64px",
          fontWeight: 700,
          letterSpacing: "-2px",
          color: "#ffffff",
        }}
      >
        <span style={{ color: "#ff4d6d", marginRight: "4px" }}>{"//"}</span>
        <span>UA</span>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";

export const alt = "Umut Ayhan — Backend Developer & Data Analyst";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#05070d",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(255, 30, 66, 0.24), transparent 42%), linear-gradient(to right, rgba(255, 30, 66, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 30, 66, 0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
          color: "#ffffff",
          border: "2px solid rgba(255, 30, 66, 0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: "28px" }}>
            <span style={{ color: "#ff4d6d", fontWeight: 700, marginRight: "10px" }}>
              {"//"}
            </span>
            <span style={{ fontWeight: 700 }}>UMUT</span>
            <span style={{ color: "#a1a1aa", marginLeft: "8px", fontWeight: 400 }}>
              AYHAN
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(0, 210, 148, 0.45)",
              backgroundColor: "rgba(0, 210, 148, 0.12)",
              color: "#7cf2cc",
              borderRadius: "999px",
              padding: "8px 18px",
              fontSize: "18px",
            }}
          >
            SYS // ONLINE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "14px",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
            }}
          >
            <span>Backend Developer &amp;</span>
            <span style={{ color: "#ff4d6d" }}>Data Analyst</span>
          </div>
          <div style={{ fontSize: "28px", color: "#a1a1aa" }}>
            Python · Django · SQL · PostgreSQL · Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#d4d4d8",
          }}
        >
          <span>umutayhan-web.vercel.app</span>
          <span style={{ color: "#ff4d6d" }}>Kayseri, Türkiye · TR / EN</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

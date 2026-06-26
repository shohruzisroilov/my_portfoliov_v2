import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Shohruz Isroilov";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1C1C1A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 60,
            fontWeight: "bold",
            color: "#FAFAF8",
            marginBottom: 20,
          }}
        >
          Shohruz<span style={{ color: "#A3A895" }}>.</span>
        </div >
        <div
          style={{
            fontSize: 24,
            color: "rgba(250, 250, 248, 0.6)",
          }}
        >
          Developer Portfolio & Blog
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

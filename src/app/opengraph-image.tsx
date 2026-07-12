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
          background: "#000000",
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
            color: "#FFFFFF",
            marginBottom: 20,
          }}
        >
          Shohruz&apos;s blog
        </div >
        <div
          style={{
            fontSize: 24,
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          Notes from my learning journey
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

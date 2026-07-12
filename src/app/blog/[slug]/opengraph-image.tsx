import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/actions/posts";

export const alt = "Shohruz Isroilov — Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug).catch(() => null);
  const title = post?.title ?? "Shohruz's blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#ffffff",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000000",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Shohruz&apos;s blog
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            color: "#ffffff",
            fontSize: title.length > 70 ? 56 : 72,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.55)",
            fontSize: 24,
          }}
        >
          <span>shohruzisroilov.uz</span>
          <span>Frontend Developer</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";
import { SITE } from "@/lib/site";
import type { PostFrontmatter } from "@/types";

export const alt = "文章分享图";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const fm: PostFrontmatter | undefined = post?.frontmatter;

  if (!fm) {
    // Slug not on file (or a draft in production) — generic card.
    return new ImageResponse(
      fallbackCard(SITE.name, SITE.description),
      { ...size },
    );
  }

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
          background: "linear-gradient(135deg, #020111 0%, #1a0b2e 55%, #00001a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top row: site name + category */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>
            CSY<span style={{ color: "#60a5fa", display: "flex" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#93c5fd",
              border: "1px solid rgba(147,197,253,0.4)",
              borderRadius: 999,
              padding: "8px 24px",
            }}
          >
            {fm.category}
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            fontSize: 58,
            fontWeight: 700,
            lineHeight: 1.3,
            maxWidth: 1020,
          }}
        >
          {fm.title}
        </div>

        {/* Bottom row: date + summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.65)" }}>
            {new Date(fm.date).toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.4,
              maxWidth: 1020,
              overflow: "hidden",
            }}
          >
            {trimSummary(fm.summary, 74)}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

/** ImageResponse text nodes clip rather than wrap reliably; hard-truncate. */
function trimSummary(summary: string | undefined, max: number): string {
  if (!summary) return "";
  return summary.length > max ? `${summary.slice(0, max - 1)}…` : summary;
}

function fallbackCard(title: string, description: string) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
        padding: 72,
        background: "linear-gradient(135deg, #020111 0%, #1a0b2e 55%, #00001a 100%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 32, color: "rgba(255,255,255,0.75)" }}>
        {description}
      </div>
    </div>
  );
}

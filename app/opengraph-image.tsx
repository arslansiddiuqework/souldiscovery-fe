import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_CAPTION, BRAND_NAME } from "@/lib/branding";

/**
 * Site-wide 1200x630 share image (Open Graph and X/Twitter), rendered once at
 * build time. Uses only local assets and the built-in font, so builds never
 * depend on a network fetch.
 */
export const alt = `${BRAND_NAME}: ${BRAND_CAPTION}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "app/_og/mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #FBF9FF 0%, #F6E8F1 45%, #E9E4FB 100%)",
          color: "#3B2140",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={180} height={180} alt="" />
        <div
          style={{
            marginTop: 36,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -1,
            color: "#B74783",
          }}
        >
          {BRAND_NAME}
        </div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#5B4462" }}>
          {BRAND_CAPTION}
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 26,
            color: "#7A6680",
            letterSpacing: 1,
          }}
        >
          Free mental wellness check-ins · AI companion · Professional support
        </div>
      </div>
    ),
    size,
  );
}

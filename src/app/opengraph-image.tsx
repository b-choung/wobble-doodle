import { ImageResponse } from "next/og";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

// Default share image for every page; an article's coverImage overrides it.
// Text stays English: the built-in image font has no Korean glyphs.
export const alt = `${SITE_NAME} — Make. Break. Doodle.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHARCOAL = "#292722";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#F5F1E8",
          color: CHARCOAL,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            transform: "rotate(-3deg)",
            background: "#F7E8A6",
            border: `3px solid ${CHARCOAL}`,
            borderRadius: 14,
            boxShadow: `6px 6px 0 ${CHARCOAL}`,
            padding: "10px 22px",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          A little wobbly, a lot curious.
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 116, fontWeight: 800, letterSpacing: -4 }}>
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", width: 560, height: 14, marginTop: 8, borderRadius: 7, background: "#CDBBFA" }} />
        <div style={{ display: "flex", marginTop: 40, fontSize: 38, opacity: 0.85 }}>{SITE_DESCRIPTION}</div>
        <div
          style={{
            position: "absolute",
            right: 96,
            top: 90,
            width: 150,
            height: 150,
            borderRadius: 75,
            background: "#C8E8A4",
            border: `4px solid ${CHARCOAL}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 200,
            width: 70,
            height: 70,
            borderRadius: 35,
            background: "#F4B9B2",
            border: `4px solid ${CHARCOAL}`,
          }}
        />
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

// Home-screen icon: full-bleed (iOS rounds the corners itself), same mark as icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7E8A6" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path
            d="M8 11 L11.75 22.5 L16 14.5 L20.25 22.5 L24 11"
            fill="none"
            stroke="#292722"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="7" r="3" fill="#CDBBFA" stroke="#292722" strokeWidth="1.5" />
        </svg>
      </div>
    ),
    size,
  );
}

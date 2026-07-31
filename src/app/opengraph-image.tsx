import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          backgroundColor: "#F4F3F0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 48,
            height: 1,
            backgroundColor: "#6E1A24",
            opacity: 0.6,
          }}
        />
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "0.15em",
            color: "#111111",
            fontFamily: "serif",
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.25em",
            color: "#666666",
            marginTop: 24,
            textTransform: "uppercase",
          }}
        >
          {SITE.tagline}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 48,
            height: 1,
            backgroundColor: "#111111",
            opacity: 0.1,
          }}
        />
      </div>
    ),
    { ...size }
  );
}

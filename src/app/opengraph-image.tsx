import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site-config";

export const runtime = "edge";
export const alt = "3D DAIC — Professional 3D Printing & CAD Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "20px",
              height: "60px",
              backgroundColor: "#FFD100",
              borderRadius: "4px",
            }}
          />
          <span
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.08em",
            }}
          >
            {SITE_NAME}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <span
            style={{
              fontSize: "72px",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "900px",
            }}
          >
            {SITE_TAGLINE}
          </span>
          <span style={{ fontSize: "30px", color: "#B5B5B5" }}>
            Rapid prototyping · Custom products · Printed in-house in Goa
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "26px", color: "#FFD100", fontWeight: 600 }}>
            Order on WhatsApp
          </span>
          <span style={{ fontSize: "26px", color: "#8A8A8A" }}>
            +91 93705 95209
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}

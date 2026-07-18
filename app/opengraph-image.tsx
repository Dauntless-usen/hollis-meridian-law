import { ImageResponse } from "next/og";
import { firm } from "@/lib/site-config";

export const runtime = "edge";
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
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#26362B",
          color: "#E8E1D0",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#B8873D",
            display: "flex",
          }}
        >
          {firm.location}
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 600,
            marginTop: 24,
            display: "flex",
          }}
        >
          {firm.tagline}
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 24,
            color: "#E8E1D0CC",
            display: "flex",
          }}
        >
          {firm.name}
        </div>
        <div
          style={{
            width: 96,
            height: 4,
            backgroundColor: "#B8873D",
            marginTop: 40,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}

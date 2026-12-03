/** Generates the branded Open Graph and X preview image for the portfolio. */
import { ImageResponse } from "next/og";

export const alt = "Akash Dhanwate — AI and Data Science portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Returns a share preview with the portfolio name and areas of focus. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#121212",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#999999",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
          }}
        >
          Portfolio · India
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.065em",
            }}
          >
            Akash Dhanwate
          </div>
          <div style={{ display: "flex", color: "#b5b5b5", fontSize: 34 }}>
            AI · Data Science · Software
          </div>
        </div>
        <div
          style={{
            display: "flex",
            color: "#999999",
            fontSize: 20,
            letterSpacing: "0.08em",
          }}
        >
          Building at the intersection of AI and software.
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const iconData = await readFile(join(process.cwd(), "app/icon.png"), "base64");
const iconSrc = `data:image/png;base64,${iconData}`;

export const alt = "Scudio — Your school journey. In one place.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 82px",
          background: "#f6f5f1",
          color: "#171c19",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Satori supports data URLs for local image assets. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iconSrc} alt="" width={68} height={68} />
          <div style={{ fontSize: 54, fontWeight: 700, letterSpacing: "-2px" }}>
            Scudio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              maxWidth: 940,
              fontSize: 84,
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: "-5px",
            }}
          >
            Your school journey. In one place.
          </div>
          <div style={{ color: "#2f7355", fontSize: 28, fontWeight: 700 }}>
            Free for students · iOS · Android · Web
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#5f6861",
            fontSize: 22,
          }}
        >
          <span>A product by Novoken</span>
          <span>scudio.org</span>
        </div>
      </div>
    ),
    size,
  );
}


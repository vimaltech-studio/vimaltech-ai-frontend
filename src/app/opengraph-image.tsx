import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoWhiteBase64 = fs
  .readFileSync(path.join(process.cwd(), "public", "logo-white.png"))
  .toString("base64");
const logoWhiteDataUri = `data:image/png;base64,${logoWhiteBase64}`;

const geistRegular = fs.readFileSync(
  path.join(
    process.cwd(),
    "node_modules",
    "next",
    "dist",
    "compiled",
    "@vercel",
    "og",
    "Geist-Regular.ttf"
  )
);

const montserratExtraBoldItalic = fs.readFileSync(
  path.join(
    process.cwd(),
    "src",
    "app",
    "fonts",
    "Montserrat-ExtraBoldItalic.ttf"
  )
);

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
          backgroundColor: "#090d16",
          color: "#f8fafc",
          padding: "64px 72px",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoWhiteDataUri}
            alt=""
            width={76}
            height={52}
            style={{ objectFit: "contain" }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 1.05,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "10px",
                fontFamily: "Montserrat",
                fontSize: "30px",
                fontWeight: 800,
                fontStyle: "italic",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              <span style={{ color: "#ffffff" }}>Vimal</span>
              <span style={{ color: "#EF5A00" }}>Tech</span>
            </div>
            <span
              style={{
                marginTop: "4px",
                fontSize: "13px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#3b82f6",
              }}
            >
              AI SERVICES
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#60a5fa",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Practical AI Development, Consulting &amp; Integration
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>ai.vimaltech.dev</span>
          <span>Custom AI Systems for Businesses</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: geistRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Montserrat",
          data: montserratExtraBoldItalic,
          weight: 800,
          style: "italic",
        },
      ],
    }
  );
}

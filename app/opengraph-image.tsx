import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const size = { width: 1200, height: 630 };
export const alt = "Seereen AI | AI agents, automation and custom software";
export const contentType = "image/png";

export default async function SocialCard() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#170f0a",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 72,
        color: "#fff7ed",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 680 }}>
        <div style={{ display: "flex", fontSize: 104, letterSpacing: -6 }}>
          Seereen<span style={{ color: "#efcc9d", marginLeft: 22 }}>AI</span>
        </div>
        <div
          style={{
            fontSize: 44,
            lineHeight: 1.35,
            marginTop: 30,
            color: "#efcc9d",
          }}
        >
          AI agents, automation and custom software
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderRadius: "50%",
          background: "#efcc9d",
          padding: 14,
        }}
      >
        <img
          alt=""
          src={"data:image/png;base64," + logo.toString("base64")}
          width={330}
          height={330}
        />
      </div>
    </div>,
    size,
  );
}

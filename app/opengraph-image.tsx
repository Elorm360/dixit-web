import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OgMark } from "@/components/brand/og-mark";

export const alt = "DIXIT, a bespoke fashion house in Accra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/brand/dixit-hero.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#050505", color: "#f6f1e7" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={406} height={630} style={{ width: 406, height: 630 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 80px" }}>
          <OgMark size={96} radius={14} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 128, letterSpacing: 18, lineHeight: 1 }}>DIXIT</div>
            <div style={{ width: 120, height: 3, background: "#d5a51c", marginTop: 36, marginBottom: 32 }} />
            <div style={{ fontSize: 38, color: "rgba(246,241,231,0.82)" }}>Bespoke fashion, made to measure.</div>
            <div style={{ fontSize: 26, marginTop: 14, color: "rgba(246,241,231,0.5)", letterSpacing: 4, textTransform: "uppercase" }}>Accra · Ghana</div>
          </div>
          <div style={{ fontSize: 26, color: "#d5a51c", letterSpacing: 2 }}>dixitgh.com</div>
        </div>
      </div>
    ),
    size,
  );
}

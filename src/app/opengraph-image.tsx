import { ImageResponse } from "next/og";
import { dataPortofolio } from "@/data/portfolio";

export const alt = dataPortofolio.seo.judul;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function GambarOpenGraph() {
  const { profil } = dataPortofolio;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#FFFFFF",
        color: "#191918",
      }}
    >
      <div style={{ display: "flex", width: 96, height: 8, background: "#C84B31" }} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 104, lineHeight: 1 }}>{profil.nama}</div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#615D59", maxWidth: 900 }}>
          {profil.headline}
        </div>
      </div>
    </div>,
    size,
  );
}

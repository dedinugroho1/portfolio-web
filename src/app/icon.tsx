import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Ikon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#191918",
        borderRadius: 8,
      }}
    >
      <div style={{ width: 10, height: 10, borderRadius: 5, background: "#C84B31" }} />
    </div>,
    size,
  );
}

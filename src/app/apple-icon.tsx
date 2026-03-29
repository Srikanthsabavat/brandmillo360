import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #fffbeb 0%, #fde68a 42%, #f59e0b 100%)",
          borderRadius: 40,
        }}
      >
        <span
          style={{
            fontSize: 76,
            fontWeight: 800,
            color: "#78350f",
            letterSpacing: "-0.06em",
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          BM
        </span>
      </div>
    ),
    { ...size },
  );
}
